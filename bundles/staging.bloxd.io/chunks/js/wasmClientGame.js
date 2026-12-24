export const id = 81;
export const ids = [81];
export const modules = {
  54337: (ii, ui, Ui) => {
    var ei = {
      "./bedwars/bedwarsClient": [65320, 191, 226, 148, 230, 10],
      "./bridgeBattle/bridgeBattleClient": [65449, 11],
      "./buildAFactory2/buildAFactory2Client": [65452, 103, 102, 104, 100, 227, 12],
      "./carDash/carDashClient": [65510, 104, 13],
      "./classic/classicClient": [65519, 14],
      "./classic/smp2/smp2Client": [65522, 15],
      "./clutch/clutchClient": [65544, 16],
      "./containmentBreach/containmentBreachClient": [65553, 17],
      "./cooking/cookingClient": [65696, 18],
      "./defusal/defusalClient": [65704, 19],
      "./frontline/frontlineClient": [65706, 103, 102, 104, 100, 20],
      "./goalRush/goalRushClient": [65734, 21],
      "./greenville/greenvilleClient": [65743, 180, 22],
      "./hideseek/hideseekClient": [65830, 23],
      "./luckyBedwars/luckyBedwarsClient": [65832, 191, 226, 148, 230, 24],
      "./murderMystery/murderMysteryClient": [65835, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [65842, 26],
      "./oneBlock/oneBlockClient": [65849, 27],
      "./plots/plotsClient": [65866, 227, 28],
      "./pvpCiv/pvpCivClient": [65948, 29],
      "./secretSanta/secretSantaClient": [65953, 30],
      "./shooting/shootingClient": [65970, 226, 148, 31],
      "./skyIslands/skyIslandsClient": [65976, 32],
      "./skyblock/skyblockClient": [65980, 103, 322, 132, 180, 33],
      "./snowballForts/snowballFortsClient": [66065, 226, 34],
      "./tsunami/tsunamiClient": [66074, 35]
    };

    function Ri(ii) {
      if (!Ui.o(ei, ii)) return Promise.resolve().then((() => {
        var ui = new Error("Cannot find module '" + ii + "'");
        throw ui.code = "MODULE_NOT_FOUND", ui
      }));
      var ui = ei[ii],
        Ri = ui[0];
      return Promise.all(ui.slice(1).map(Ui.e)).then((() => Ui(Ri)))
    }
    Ri.keys = () => Object.keys(ei), Ri.id = 54337, ii.exports = Ri
  },
  54330: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      f: () => Gi,
      i: () => Xi,
      l: () => zi,
      o: () => Zi
    });
    var ei = Ui(903),
      Ri = Ui(3952),
      Wi = Ui(3307),
      mi = Ui(424);
    const li = Object.freeze({
      wearers: null,
      shownBand: ei.j,
      nearBand: ei.j
    });

    function Gi() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function Ii(ii) {
      for (const ui of Ri.n) ii[ui] = 0
    }
    const vi = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let Si = 0,
      Pi = 0;

    function Di(ii, ui) {
      var Ui, ei;
      const Ri = ii[ui];
      return void 0 !== Ri && "default" !== (null !== (Ui = null === (ei = (0, Wi.i)(ui, Ri)) || void 0 === ei ? void 0 : ei.cosmeticPack) && void 0 !== Ui ? Ui : "default")
    }

    function Zi(ii, ui, Ui, ei) {
      ii.players++, ii.aura += Ui ? 1 : 0, ii.pet += ei ? 1 : 0, ii.cape += void 0 !== ui.cape && ui.cape !== mi.e ? 1 : 0, ii.other += Di(ui, "walk") || Di(ui, "hands") ? 1 : 0
    }

    function Xi(ii, ui) {
      for (const Ui of Ri.n) vi[Ui] += ii[Ui];
      Si += ui, Pi++
    }

    function Qi(ii, ui, Ui) {
      const ei = Math.round(ii),
        Ri = ui.findIndex((ii => ei < ii));
      return Ui[Ri < 0 ? ui.length : Ri]
    }

    function zi() {
      if (0 === Pi) return li;
      const ii = {
        wearers: Ri.n.map((ii => vi[ii] / Pi)),
        shownBand: Qi(Si / Pi, [1, 4, 12], ei.U),
        nearBand: Qi(vi.players / Pi, [2, 6, 16], ei.I)
      };
      return Ii(vi), Si = 0, Pi = 0, ii
    }
  },
  45326: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      g: () => mi
    });
    var ei = Ui(159),
      Ri = Ui(39371);

    function Wi(ii, ui) {
      return "pet" === ii || "aura" === ii ? (0, Ri.e)(ui, ii) : null
    }

    function mi(ii, ui) {
      var Ui, Wi, mi;
      return null !== (Ui = null !== (Wi = (0, ei.e)(ii, ui)) && void 0 !== Wi ? Wi : null === (mi = (0, Ri.h)(ui)) || void 0 === mi ? void 0 : mi.ownInFirstPerson) && void 0 !== Ui && Ui
    }
  },
  10450: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      h: () => Wi
    });
    var ei = Ui(10435);
    let Ri = {
      open: async () => {
        throw new Error(ei.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Wi(ii) {
      Ri = ii
    }

    function mi() {
      return Ri
    }
  },
  54316: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ri
    });
    const ei = new Map;

    function Ri(ii, ui) {
      ei.set(ii, ui)
    }

    function Wi(ii) {
      return ii ? ei.get(ii) : void 0
    }
  },
  10435: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi,
      d: () => Ii,
      h: () => vi,
      j: () => Gi
    });
    var ei = Ui(31);
    const Ri = 1500,
      Wi = 1e3,
      mi = {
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
      li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));

    function Gi(ii) {
      return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
    }

    function Ii(ii) {
      ei.h.dS("hideBottomMessage", ii.text)
    }

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
      ei.h.dS("showBottomMessage", {
        message: ii.text,
        timeoutLength: Ui,
        type: ii.type
      })
    }
  },
  42084: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => li,
      h: () => Ii,
      k: () => Gi,
      l: () => di
    });
    var ei = Ui(467),
      Ri = Ui(2373),
      Wi = Ui(8128);
    class mi {
      constructor(ii, ui) {
        this.width = ii, this.capacity = ui, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ii * ui)
      }
      push(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ui = this.data,
          ei = this.next * this.width;
        for (let Ri = 0; Ri < this.width; Ri++) Ui[ei + Ri] = ii[ui + Ri];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Ui = [],
          ei = (this.next - this.size + this.capacity) % this.capacity;
        for (let Ri = 0; Ri < this.size; Ri++) {
          const Wi = (ei + Ri) % this.capacity * this.width;
          this.data[Wi + ii] >= ui && Ui.push(Array.from(this.data.subarray(Wi, Wi + this.width)))
        }
        return Ui
      }
      lines() {
        return this.rows().map((ii => ii.join(",")))
      }
    }
    const li = 16,
      Gi = {
        idle: 0,
        OS: 1,
        Fii: 2,
        xii: 3,
        KD: 4
      },
      Ii = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      vi = {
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
      Si = 12e3,
      Pi = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Di = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Zi = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Xi = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Qi = ["nowMs", "change", "count"];

    function zi(ii) {
      return "js" === ii ? vi.jsClient : vi.wasmClient
    }
    class Yi {
      constructor() {
        this.steps = new mi(li, Si), this.events = new mi(Di.length, Si), this.frames = new mi(Zi.length, Si), this.cameraSets = new mi(Wi.q, 256), this.changes = new mi(Qi.length, 256)
      }
    }
    const di = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Di.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ii, ui) {
        this.startedClient = ii, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zi(ii)) : ui && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(vi.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Yi, null !== this.startedClient && this.changeAt(this.startedAtMs, zi(this.startedClient), 1))
      }
      step(ii, ui) {
        var Ui;
        ii[ui + 6] !== Gi.KD && (null === (Ui = this.rings) || void 0 === Ui || Ui.steps.push(ii, ui))
      }
      cameraSet(ii, ui) {
        var Ui;
        null === (Ui = this.rings) || void 0 === Ui || Ui.cameraSets.push(ii, ui)
      }
      mouseMove(ii, ui) {
        const Ui = this.rings;
        if (null === Ui) return;
        const ei = this.sample;
        ei[0] = ii.timeStamp, ei[1] = performance.now(), ei[2] = ii.movementX, ei[3] = ii.movementY, ei[4] = ui ? 1 : 0, Ui.events.push(ei)
      }
      frame(ii, ui, Ui, ei) {
        const Ri = this.rings;
        if (null === Ri || ei === Ii.none) return;
        const Wi = this.sample;
        Wi[0] = performance.now(), Wi[1] = ii, Wi[2] = ui, Wi[3] = Ui, Wi[4] = ei, Ri.frames.push(Wi)
      }
      change(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ii, ui)
      }
      changeAt(ii, ui, Ui) {
        const ei = this.rings;
        if (null === ei) return;
        const Ri = this.sample;
        Ri[0] = ii, Ri[1] = ui, Ri[2] = Ui, ei.changes.push(Ri)
      }
      dumpText() {
        var ii, ui;
        const Ui = this.rings;
        return [`look records (${this.startedClient}): ${Pi.join(",")}`, ...null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.steps.lines()) && void 0 !== ii ? ii : [], `mousemove events: ${Di.join(",")}`, ...null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.events.lines()) && void 0 !== ui ? ui : []].join("\n")
      }
      toJson(ii, ui) {
        var Ui;
        const Ri = ii - 6e4,
          Wi = this.rings,
          mi = function(ii, ui) {
            var Ui;
            let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Wi = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.rows(ei, Ri)) && void 0 !== Ui ? Ui : [];
            return {
              columns: ui,
              fromMs: 0 === Wi.length ? null : Wi[0][ei],
              rows: Wi
            }
          };
        return {
          version: ei.b,
          client: null !== (Ui = this.startedClient) && void 0 !== Ui ? Ui : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ii,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ED: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ui,
          outcomes: Gi,
          frameKinds: Ii,
          changes: vi,
          lookSteps: mi(null === Wi || void 0 === Wi ? void 0 : Wi.steps, Pi),
          mouseMoves: mi(null === Wi || void 0 === Wi ? void 0 : Wi.events, Di, 1),
          frames: mi(null === Wi || void 0 === Wi ? void 0 : Wi.frames, Zi),
          cameraSets: mi(null === Wi || void 0 === Wi ? void 0 : Wi.cameraSets, Xi),
          pageChanges: mi(null === Wi || void 0 === Wi ? void 0 : Wi.changes, Qi)
        }
      }
      save(ii) {
        const ui = JSON.stringify(this.toJson(performance.now(), ii));
        (0, Ri.c)(new Blob([ui], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45319: (ii, ui, Ui) => {
    function ei(ii) {
      switch (ii.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Ui.d(ui, {
      c: () => Wi,
      d: () => mi,
      f: () => Ri,
      j: () => ei
    });
    const Ri = 8,
      Wi = 4,
      mi = 3
  },
  54322: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return ui < 0 || ii < ui ? ii : ii - ui
    }
    Ui.d(ui, {
      d: () => ei
    })
  },
  13473: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(22),
      Ri = Ui(1139),
      Wi = Ui(121);

    function mi() {
      const ii = ei.c.get("clientEscMenuOptions");
      return ei.c.get("isTouchScreen") || (0, Wi.isMobile)() ? (0, Ri.s)(ii) : ii.mouseSensitivity
    }
  },
  54312: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      g: () => Ri
    });
    const ei = ["recording", "freecam", "keyframe"];

    function Ri() {
      const ii = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ii[1]) << 32n | BigInt(ii[0])
    }
  },
  43937: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      h: () => Gi,
      j: () => li
    });
    var ei = Ui(1545),
      Ri = Ui(43919);
    const Wi = new TextDecoder,
      mi = new TextEncoder;

    function li(ii, ui) {
      const Ui = ii.queries.entityName(ui);
      if (Ui === Ri.Fc) return;
      const mi = ii.memoryData(ii.scratch(), 4 + Ui, 4, "entity_name's answer");
      if (!mi) return;
      const li = mi.getUint32(0, !0),
        Gi = Wi.decode(new Uint8Array(mi.buffer, mi.byteOffset + 4, Ui));
      return (0, ei.e)(Gi, !1, li === Ri.Kd ? null : li)
    }

    function Gi(ii, ui, Ui) {
      const ei = mi.encode(Ui);
      if (ei.length > Ri.Eb) return !1;
      const Wi = ii.memoryView(Uint8Array, ii.scratch(), ei.length, "has_effect's name");
      return !!Wi && (Wi.set(ei), 1 === ii.queries.hasEffect(ui, ei.length))
    }

    function Ii(ii, ui, Ui, ei) {
      const mi = ii.queries.blockData(ui, Ui, ei);
      if (mi === Ri.Fc) return;
      const li = ii.memoryView(Uint8Array, ii.scratch(), mi, "block_data's answer");
      return li ? JSON.parse(Wi.decode(li)) : void 0
    }
  },
  39220: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      i: () => Gi
    });
    var ei = Ui(22);
    const Ri = 24,
      Wi = "farNametags",
      mi = 1e5;

    function li() {
      var ii;
      return null === (ii = ei.c.get("showDistantNametags")) || void 0 === ii || ii
    }

    function Gi() {
      var ii;
      return null !== (ii = function() {
        const ii = new URLSearchParams(window.location.search).get(Wi),
          ui = null === ii || "" === ii ? NaN : Number(ii);
        return Number.isFinite(ui) && ui >= 0 ? Math.min(ui, mi) : null
      }()) && void 0 !== ii ? ii : li() ? 0 : Ri
    }
  },
  45313: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      blockIdOf: () => OZ,
      clearWasmCameraScreen: () => gl,
      creativeItemIds: () => zm.creativeItemIds,
      decodeMapSettings: () => TZ,
      drainTextRerasters: () => TS.c,
      enchantmentPerksOf: () => zm.enchantmentPerksOf,
      endGameHost: () => fZ,
      followCursorAim: () => tZ,
      followMenuPrefs: () => kG,
      loadAudio: () => jZ,
      loadClientGame: () => kZ,
      loadTextIcons: () => TS.d,
      rasterText: () => tS.e,
      readBoardToEdit: () => sZ,
      readDrawCensus: () => qZ.d,
      reloadTextImages: () => TS.i,
      setTextHost: () => TS.k,
      setTextLocalPlayer: () => TS.n,
      showInCreativeInvenOf: () => zm.showInCreativeInvenOf,
      startGameHost: () => EZ,
      startShellAnalytics: () => oD,
      startSkyFeed: () => WP,
      textChanged: () => TS.q,
      warmText: () => tS.j,
      wasmCameraScreen: () => hl,
      watchTouchWalkKeys: () => uZ
    });
    var ei = Ui(96),
      Ri = (Ui(42249), Ui(1329)),
      Wi = Ui(42449),
      mi = Ui(171);
    const li = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Gi = Ui(31),
      Ii = Ui(6706),
      vi = Ui(42444),
      Si = Ui(1598),
      Pi = Ui(442),
      Di = Ui(179),
      Zi = Ui(451);
    const Xi = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Zi.s.map((ii => `${ii} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Di.l, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var Qi = Ui(8120),
      zi = Ui(41884),
      Yi = Ui(43919);
    const di = Yi.Jb / 4,
      si = Yi.n.PlaySound,
      Oi = Yi.n.SoundReset,
      ti = Qi.kb.ReplayFailed,
      Ti = Qi.kb.RecorderEvent;
    class qi {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ii, this.memory = ui, this.audio = Ui, this.serverIds = new Int32Array(256).fill(Yi.Sc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Yi.v.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Yi.$(ii, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.J_(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ii, ui) {
        const Ui = this.eventView();
        return new Uint8Array(Ui.buffer, Ui.byteOffset + ii, ui)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Yi.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return Yi.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ii = this.apiView,
          ui = Yi.v.entRenderPtr(ii, 0),
          Ui = Yi.v.entVisPtr(ii, 0),
          ei = Yi.v.entCapacity(ii, 0);
        if (ui !== this.renderPtr || Ui !== this.visPtr || ei !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = ui, this.visPtr = Ui, this.capacity = ei, this.renderBuffer = this.buffer;
          const ii = this.memoryView(Float32Array, ui, ei * di, "the render array"),
            Ri = this.memoryView(Uint8Array, Ui, ei, "the visibility array");
          this.renderCapacity = ii && Ri ? ei : 0, this.render = ii && Ri ? ii : new Float32Array(0), this.vis = ii && Ri ? Ri : new Uint8Array(0)
        }
      }
      memoryView(ii, ui, Ui, ei) {
        try {
          return (0, zi.m)(ii, this.memory().buffer, ui, Ui, ei)
        } catch (Ri) {
          return this.keepCorruption(Ri), null
        }
      }
      memoryData(ii, ui, Ui, ei) {
        try {
          return (0, zi.f)(this.memory().buffer, ii, ui, Ui, ei)
        } catch (Ri) {
          return this.keepCorruption(Ri), null
        }
      }
      scratchData(ii, ui) {
        const Ui = this.scratch(),
          ei = this.scratchView;
        return (null === ei || void 0 === ei ? void 0 : ei.buffer) === this.memory().buffer && ei.byteOffset === Ui && ei.byteLength >= ii ? ei : (this.scratchView = this.memoryData(Ui, ii, 8, ui), this.scratchView)
      }
      reportCorruption(ii) {
        this.keepCorruption(new zi.d(ii))
      }
      keepCorruption(ii) {
        if (!(ii instanceof zi.d)) throw ii;
        this.corruption ??= ii
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ii, ui, Ui) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: ei,
          len: Ri
        } = ii;
        this.eventsPtr = ei, this.eventsLen = Ri, this.eventsBuffer = null;
        const Wi = this.eventView();
        for (let Ii = 0; Ii < Ri;) {
          const ii = Wi.getUint32(Ii, !0),
            Ui = 65535 & ii,
            ei = ii >>> 16,
            Ri = Ii + Qi.ib;
          if (Ui === Yi.n.EntitySpawned) {
            var mi;
            if (ei !== Yi.Ob.BYTES) throw ni(Ui, Ii, ei);
            const ii = Yi.Ob.serverId(Wi, Ri);
            this.spawned(ii, Yi.Ob.index(Wi, Ri), Yi.Ob.kind(Wi, Ri)), null === (mi = ui.entityAdded) || void 0 === mi || mi.call(ui, ii)
          } else if ((Ui === Yi.n.ChunkSlot || Ui === Yi.n.EntityInfoChanged) && !(0, Yi.be)(Ui, Wi, Ri, ei, ui)) throw ni(Ui, Ii, ei);
          Ii = Ri + (0, Qi.Ve)(ei)
        }
        try {
          var li;
          null === (li = ui.afterPrescan) || void 0 === li || li.call(ui), this.throwCorruption(), !Ui() && this.dispatch(ii, ui, Ui) && (this.throwCorruption(), this.applyListener(), void 0 !== ii.afterWalkMs && (ii.afterWalkMs = performance.now()), ui.afterWalk(ii.kind)), this.throwCorruption()
        } catch (Gi) {
          throw Gi instanceof zi.d && (this.corruption ??= Gi), Gi
        } finally {
          Ui() || null !== this.corruption || this.applyDespawns(Ri, ui)
        }
      }
      applyDespawns(ii, ui) {
        const Ui = this.eventView();
        for (let Ri = 0; Ri < ii;) {
          const ii = Ui.getUint32(Ri, !0),
            Wi = Ri + Qi.ib;
          if ((65535 & ii) === Yi.n.EntityDespawned && ii >>> 16 === Yi.Ob.BYTES) {
            const ii = Yi.Ob.serverId(Ui, Wi);
            var ei;
            if (this.despawned(ii, Yi.Ob.index(Ui, Wi))) null === (ei = ui.entityRemoved) || void 0 === ei || ei.call(ui, ii)
          }
          Ri = Wi + (0, Qi.Ve)(ii >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ii, ui, Ui) {
        const {
          len: ei,
          net: Ri,
          netOffsets: Wi
        } = ii;
        let mi = this.eventView(),
          li = 0;
        const Gi = ui.netBatch;
        for (let qi = 0; qi < ei;) {
          const ii = mi.getUint32(qi, !0),
            gi = 65535 & ii,
            ri = ii >>> 16,
            ki = qi + Qi.ib,
            Vi = li < Ri.length && Wi[li] === qi;
          if (Vi && null !== Gi && void 0 !== Gi && Gi.joins(Ri[li])) {
            const ii = li;
            let Ii = ki + (0, Qi.Ve)(ri);
            for (li++; Ii < ei && li < Ri.length && Wi[li] === Ii && Gi.joins(Ri[li]);) Ii += Qi.ib + (0, Qi.Ve)(mi.getUint32(Ii, !0) >>> 16), li++;
            const vi = li;
            if (Gi.run((() => {
                for (let ei = ii; ei < vi && !Ui(); ei++) ui.netEvent(Ri[ei])
              })), Ui()) return !1;
            mi = this.eventView(), qi = Ii;
            continue
          }
          let Hi = !1;
          if (Vi) ui.netEvent(Ri[li]), li++, Hi = !0;
          else if (gi === Qi.kb.LocalPlayerBound) {
            var Ii;
            if (ri !== Qi.ac) throw ni(gi, qi, ri);
            null === (Ii = ui.localPlayerBound) || void 0 === Ii || Ii.call(ui, mi.getInt32(ki, !0)), Hi = !0
          } else if (gi === Qi.kb.LocalHurt) {
            var vi;
            if (ri !== Qi.Yb) throw ni(gi, qi, ri);
            null === (vi = ui.localHurt) || void 0 === vi || vi.call(ui, mi.getInt32(ki, !0), mi.getFloat32(ki + 4, !0), mi.getUint32(ki + 8, !0)), Hi = !0
          } else if (gi === Qi.kb.AttackHit) {
            var Si;
            if (ri !== Qi.j) throw ni(gi, qi, ri);
            const ii = mi.getFloat32(ki, !0),
              Ui = mi.getFloat32(ki + 4, !0),
              ei = mi.getFloat32(ki + 8, !0),
              Ri = mi.getUint32(ki + 12, !0);
            null === (Si = ui.attackHit) || void 0 === Si || Si.call(ui, ii, Ui, ei, 0 !== (Ri & Qi.x.Crit), 0 !== (Ri & Qi.x.HitSelf))
          } else if (gi === Qi.kb.PhysicsType) {
            var Pi;
            if (ri !== Qi.Dc) throw ni(gi, qi, ri);
            null === (Pi = ui.physicsType) || void 0 === Pi || Pi.call(ui, mi.getUint32(ki, !0), mi.getInt32(ki + 4, !0)), Hi = !0
          } else if (gi === Qi.kb.VehicleEffect) {
            var Di;
            const ii = ji(mi, ki, ri);
            if (null === ii) throw ni(gi, qi, ri);
            null === (Di = ui.vehicleEffect) || void 0 === Di || Di.call(ui, ii.op, ii.name, ii.icon, ii.level, ii.durationMs), Hi = !0
          } else if (gi === Qi.kb.ZoomChanged) {
            var Zi;
            if (ri !== Qi.Be) throw ni(gi, qi, ri);
            null === (Zi = ui.zoomChanged) || void 0 === Zi || Zi.call(ui, mi.getFloat32(ki, !0), mi.getUint8(ki + 4)), Hi = !0
          } else if (gi === Qi.kb.ZoomDisabled) {
            var Xi;
            if (0 !== ri) throw ni(gi, qi, ri);
            null === (Xi = ui.zoomDisabled) || void 0 === Xi || Xi.call(ui), Hi = !0
          } else if (gi === Qi.kb.BhopDisabled) {
            var zi;
            if (0 !== ri) throw ni(gi, qi, ri);
            null === (zi = ui.bhopDisabled) || void 0 === zi || zi.call(ui), Hi = !0
          } else if (gi === Qi.kb.GameCamera) {
            var di;
            null === (di = ui.gameCamera) || void 0 === di || di.call(ui, new Uint8Array(mi.buffer, mi.byteOffset + ki, ri).slice()), Hi = !0
          } else if (gi === Yi.n.ChunkSlot || gi === Yi.n.EntityInfoChanged);
          else if (gi >= si && gi <= Oi) {
            if (this.audio && !this.audio.onAudioEvent(gi, mi, ki, ri)) throw ni(gi, qi, ri)
          } else if (gi >= ti && gi <= Ti) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(gi, mi, ki, ri)) throw ni(gi, qi, ri);
              Hi = !0
            }
          } else if (gi >= Yi.id && gi <= Yi.kd && gi !== Qi.kb.EnvLighting) {
            if (!(0, Yi.be)(gi, mi, ki, ri, ui)) throw ni(gi, qi, ri);
            Hi = !0
          }
          if (Hi) {
            if (Ui()) return !1;
            mi = this.eventView()
          }
          qi = ki + (0, Qi.Ve)(ri)
        }
        return !Ui()
      }
      applyListener() {
        var ii;
        if (!this.audio) return;
        const ui = Yi.v.audioViewPtr(this.apiView, 0),
          Ui = this.memory().buffer;
        let ei = this.audioView;
        (null === (ii = ei) || void 0 === ii ? void 0 : ii.buffer) === Ui && ei.byteOffset === ui || (ei = (0, zi.f)(Ui, ui, Yi.z.BYTES, 8, "the audio view"), this.audioView = ei), ei && this.audio.applyListener(ei)
      }
      indexOf(ii) {
        return this.indexById.get("number" === typeof ii ? ii : +ii)
      }
      isLocal(ii) {
        return ii !== Yi.Sc && ii === Yi.v.localId(this.apiView, 0)
      }
      bY(ii) {
        const ui = [0, 0, 0];
        return this.readPosition("number" === typeof ii ? ii : +ii, ui) ? ui : null
      }
      readPosition(ii, ui) {
        const Ui = this.apiView;
        if (void 0 !== this.indexById.get(ii) && this.isLocal(ii)) {
          for (let ii = 0; ii < 3; ii++) ui[ii] = Yi.v.localPos(Ui, 0, ii);
          return !0
        }
        return this.readDrawnPosition(ii, ui)
      }
      readDrawnPosition(ii, ui) {
        const Ui = this.apiView,
          ei = this.indexById.get(ii);
        if (void 0 === ei || ei >= this.renderCapacity) return ui[0] = ui[1] = ui[2] = NaN, !1;
        const Ri = ei * di;
        for (let Wi = 0; Wi < 3; Wi++) ui[Wi] = this.render[Ri + Wi] + Yi.v.origin(Ui, 0, Wi);
        return !0
      }
      checkValid(ii) {
        return void 0 !== this.indexOf(ii)
      }
      isAlive(ii) {
        const ui = this.indexOf(ii);
        if (void 0 === ui) return null;
        if (this.ensureViews(), ui >= this.renderCapacity) return null;
        const Ui = this.vis[ui];
        return 0 === Ui ? null : 0 !== (Ui & Yi.$d.Alive)
      }
      getEntityType(ii) {
        const ui = this.indexOf(ii);
        return void 0 === ui ? this.isLocal("number" === typeof ii ? ii : +ii) ? "Player" : null : ri(this.kinds[ui])
      }
      spawned(ii, ui, Ui) {
        if (ui >= 1048576) throw new zi.d(`entity ${ii} spawned at index ${ui}`);
        this.ensureIndex(ui), this.serverIds[ui] === ii && null !== this.idStr[ui] || (this.idStr[ui] = String(ii)), this.serverIds[ui] = ii, this.kinds[ui] = Ui, this.indexById.set(ii, ui)
      }
      despawned(ii, ui) {
        let Ui = !1;
        return this.indexById.get(ii) === ui && (this.indexById.delete(ii), Ui = !0), ui < this.serverIds.length && this.serverIds[ui] === ii && (this.serverIds[ui] = Yi.Sc, this.kinds[ui] = 0, this.idStr[ui] = null), Ui
      }
      ensureIndex(ii) {
        const ui = this.serverIds.length;
        if (ii < ui) return;
        let Ui = 2 * ui;
        for (; Ui <= ii;) Ui *= 2;
        const ei = new Int32Array(Ui).fill(Yi.Sc);
        ei.set(this.serverIds), this.serverIds = ei;
        const Ri = new Uint16Array(Ui);
        Ri.set(this.kinds), this.kinds = Ri;
        for (let Wi = ui; Wi < Ui; Wi++) this.idStr.push(null)
      }
      eventView() {
        const ii = this.memory().buffer;
        return ii !== this.eventsBuffer && (this.eventsBuffer = ii, this.events = new DataView(ii, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ii = this.memory().buffer;
        this.buffer = ii, this.viewPtr < 0 && (this.viewPtr = this.core.jB()), this.view = new DataView(ii, this.viewPtr, Yi.v.BYTES), this.rereadDirectory()
      }
    }

    function gi(ii) {
      return ii >>> Yi.b === Yi.r.Item
    }

    function ri(ii) {
      var ui, Ui;
      const ei = ii & Yi.f;
      switch (ii >>> Yi.b) {
        case Yi.r.Lifeform:
          return null !== (ui = Pi.f[ei]) && void 0 !== ui ? ui : null;
        case Yi.r.Throwable:
          return null !== (Ui = Xi[ei]) && void 0 !== Ui ? Ui : null;
        case Yi.r.Mesh:
          return "Mesh";
        case Yi.r.Audio:
          return "AudioEntity";
        case Yi.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const ki = new TextDecoder;

    function ji(ii, ui, Ui) {
      if (Ui < Qi.de.HEAD_BYTES) return null;
      const ei = ii.getUint32(ui, !0),
        Ri = ii.getUint32(ui + 20, !0),
        Wi = ii.getUint32(ui + 24, !0),
        mi = Qi.de.HEAD_BYTES + (0, Qi.Ve)(Ri);
      if (ei !== Qi.de.UPDATE && ei !== Qi.de.REMOVE || Ri > Ui || mi + Wi > Ui) return null;
      const li = (Ui, ei) => ki.decode(new Uint8Array(ii.buffer, ii.byteOffset + ui + Ui, ei)),
        Gi = ii.getFloat64(ui + 12, !0);
      return {
        op: ei,
        level: ii.getFloat64(ui + 4, !0),
        durationMs: Number.isNaN(Gi) ? null : Gi,
        name: li(Qi.de.HEAD_BYTES, Ri),
        icon: li(mi, Wi)
      }
    }

    function ni(ii, ui, Ui) {
      return new zi.d(`event ${ii} at ${ui} of ${Ui} bytes`)
    }
    var Vi = Ui(42605),
      Hi = Ui(764),
      Ei = Ui(44001);
    var fi = Ui(39027),
      Ni = Ui(42471),
      yi = Ui(2624),
      Ki = Ui(13197),
      ci = Ui(44288),
      oi = Ui(2573),
      Fi = Ui(42378);
    const xi = ["linear", "easeIn", "easeOut", "easeInOut"],
      ai = ["feet", "eye"],
      Ai = ["movement", "camera", "cursor"],
      Mi = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function bi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ii === ui || Number.isNaN(ii) && Number.isNaN(ui)) return !0;
      if ("object" !== typeof ii || "object" !== typeof ui || null === ii || null === ui || Array.isArray(ii) !== Array.isArray(ui)) return !1;
      const ei = ii,
        Ri = ui;
      for (const Wi of new Set([...Object.keys(ei), ...Object.keys(Ri)]))
        if (!Ui.includes(Wi) && !bi(ei[Wi], Ri[Wi])) return !1;
      return !0
    }
    const Ji = 1e4,
      wi = 10,
      Bi = 120,
      Li = 128,
      Ci = 5e3,
      iu = 1e4,
      uu = 5e3,
      Uu = 200,
      eu = 333,
      Ru = 180,
      Wu = 64,
      mu = 6e5,
      lu = 64,
      Gu = 128,
      Iu = 360,
      vu = 90,
      Su = 1e6,
      Pu = 1e-6,
      Du = -1,
      Zu = 2,
      Xu = "#000000";
    var Qu = Ui(42658);

    function zu(ii, ui, Ui, ei) {
      if (!(ei > 0)) return ui;
      const Ri = ui > ii ? Math.min(ui, ii + Ui / ei) : Math.max(ui, ii - Ui / ei);
      return Math.abs(ui - Ri) < 1e-9 ? ui : Ri
    }
    class Yu {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fY = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Xu,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ii) {
        !this.isGoingOut() && this.sinceTurnMs < eu ? this.waiting = {
          turn: "out",
          transition: ii
        } : (this.waiting = null, this.startOut(ii))
      }
      fadeIn(ii) {
        this.isGoingOut() ? this.sinceTurnMs < eu ? this.waiting = {
          turn: "in",
          minMs: ii
        } : (this.waiting = null, this.startIn(ii)) : this.waiting = null
      }
      advance(ii) {
        const ui = this.waiting;
        if (null === ui) return this.step(ii);
        const Ui = eu - this.sinceTurnMs;
        if (Ui > ii) return this.step(ii);
        const ei = this.step(Ui);
        return this.waiting = null, "out" === ui.turn ? this.startOut(ui.transition) : this.startIn(ui.minMs), this.step(ii - Ui) || ei
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ii) {
        ("in" === this.phase || null === this.phase && this.clearMs < eu) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ii.colour), this.outMs = ii.outMs, this.holdMs = ii.holdMs, this.inMs = ii.inMs
      }
      startIn(ii) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ii, this.inMs)
      }
      step(ii) {
        const ui = this.screen;
        this.sinceTurnMs += ii, null === this.phase && (this.clearMs += ii);
        let Ui = !1,
          ei = ii;
        if ("out" === this.phase) {
          const Ri = (1 - ui.alpha) * this.outMs;
          if (ui.alpha = zu(ui.alpha, 1, ii, this.outMs), ui.alpha < 1) return !1;
          this.phase = "hold", this.fY = 0, ei = Math.max(0, ii - Ri), Ui = !0
        }
        let Ri = ii;
        if ("hold" === this.phase) {
          this.fY += ei;
          const ii = Math.min(this.fY - this.holdMs, this.sinceTurnMs - eu);
          if (ii < 0 || Ui) return Ui;
          this.phase = "in", this.sinceTurnMs = ii, Ri = ii
        }
        return "in" === this.phase && (ui.alpha = zu(ui.alpha, 0, Ri, this.inMs), ui.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Ui
      }
    }
    const du = {
      Ry: 0,
      Wy: 0
    };

    function su(ii, ui) {
      return ui[0] = ii[0], ui[1] = ii[1], ui[2] = ii[2], ui
    }

    function Ou(ii, ui) {
      return su(ii.position, ui.position), ui.heading = ii.heading, ui.pitch = ii.pitch, ui.fov = ii.fov, ui
    }

    function tu(ii, ui) {
      return Array.isArray(ii) && ii.length === ui && ii.every(Number.isFinite)
    }

    function Tu(ii) {
      return tu(ii.position, 3) && Number.isFinite(ii.heading) && Number.isFinite(ii.pitch) && Number.isFinite(ii.fov)
    }
    const qu = xi,
      hu = Ai,
      gu = ai;

    function ru(ii, ui, Ui, ei) {
      return Number.isFinite(ii) ? Math.min(Ui, Math.max(ui, ii)) : ei
    }

    function ku(ii, ui, Ui) {
      return void 0 !== ii && Number.isFinite(ii) ? Math.min(Ui, Math.max(ui, ii)) : void 0
    }

    function ju(ii) {
      const ui = Su;
      return [Math.min(ui, Math.max(-ui, ii[0])), Math.min(ui, Math.max(-ui, ii[1])), Math.min(ui, Math.max(-ui, ii[2]))]
    }

    function nu(ii) {
      return "string" === typeof ii ? ii : tu(ii, 3) ? ju(ii) : void 0
    }
    const Vu = new RegExp("^-[1-9][0-9]*$");

    function Hu(ii) {
      return "string" === typeof ii && Vu.test(ii)
    }

    function Eu(ii) {
      const ui = [];
      if (!Array.isArray(ii)) return ui;
      for (const Ui of ii.slice(0, lu)) {
        const ii = nu(Ui);
        void 0 === ii || "string" === typeof ii && !Hu(ii) || ui.push(ii)
      }
      return ui
    }

    function fu(ii) {
      if (!tu(ii, 3)) return;
      const ui = Math.max(Math.abs(ii[0]), Math.abs(ii[1]), Math.abs(ii[2])),
        Ui = Math.hypot(ii[0] / ui, ii[1] / ui, ii[2] / ui);
      return 0 === ui || ui * Ui < Pu ? void 0 : [ii[0] / ui / Ui, ii[1] / ui / Ui, ii[2] / ui / Ui]
    }

    function Nu(ii) {
      if (void 0 !== ii) return "string" === typeof ii ? qu.includes(ii) ? ii : void 0 : tu(ii, 4) ? [ru(ii[0], 0, 1, 0), ru(ii[1], Du, Zu, 0), ru(ii[2], 0, 1, 1), ru(ii[3], Du, Zu, 1)] : "linear"
    }

    function yu(ii) {
      if (ii) return {
        maxYaw: ru(ii.maxYaw, 0, Ru, 0),
        maxPitch: ru(ii.maxPitch, 0, Ru, 0),
        returnMs: ku(ii.returnMs, 0, iu)
      }
    }
    const Ku = new RegExp("^#[0-9a-fA-F]{6}$");

    function cu(ii) {
      var ui;
      if ("object" !== typeof ii || null === ii) return;
      const Ui = uu,
        ei = Uu;
      return {
        colour: "string" === typeof ii.colour && Ku.test(ii.colour) ? ii.colour : Xu,
        outMs: ru(ii.outMs, ei, Ui, ei),
        holdMs: ru(null !== (ui = ii.holdMs) && void 0 !== ui ? ui : 0, 0, Ui, 0),
        inMs: ru(ii.inMs, ei, Ui, ei)
      }
    }

    function ou(ii) {
      return !0 === ii || void 0
    }

    function Fu(ii) {
      if ("object" !== typeof ii || null === ii) return !1;
      const ui = ii.lookAt;
      return Number.isFinite(ii.timeMs) && tu(ii.position, 3) && (void 0 === ui || "string" === typeof ui || tu(ui, 3))
    }

    function xu(ii) {
      return {
        ...ii,
        timeMs: ru(ii.timeMs, 0, mu, 0),
        position: ju(ii.position),
        lookAt: nu(ii.lookAt),
        lookDirection: fu(ii.lookDirection),
        fov: ku(ii.fov, wi, Bi),
        easing: Nu(ii.easing)
      }
    }

    function au(ii) {
      const ui = [];
      if (!Array.isArray(ii)) return ui;
      for (const Ui of ii.slice(0, Wu)) {
        if (!Fu(Ui)) continue;
        const ii = xu(Ui);
        (0 === ui.length || ii.timeMs > ui[ui.length - 1].timeMs) && ui.push(ii)
      }
      return ui
    }
    var Au = Ui(42666),
      Mu = Ui(42322);

    function bu(ii, ui) {
      for (let Ui = 0; Ui < ui.length; Ui++) ui[Ui] = ii[Ui]
    }

    function Ju(ii, ui) {
      var Ui;
      return null !== (Ui = ii.fov) && void 0 !== Ui ? Ui : ui.getDefaultFov()
    }

    function wu(ii, ui, Ui, ei, Ri) {
      const Wi = 2 / ei,
        mi = Math.exp(-Wi * Ri);
      for (let li = 0; li < ii.length; li++) {
        const ei = ii[li] - Ui[li],
          Gi = (ui[li] + Wi * ei) * Ri;
        ii[li] = Ui[li] + (ei + Gi) * mi, ui[li] = (ui[li] - Wi * Gi) * mi
      }
    }
    class Bu {
      constructor(ii, ui, Ui, ei) {
        var Ri, Wi, mi, li, Gi;
        this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.jH = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Fi.x)((0, oi.j)(null !== (Ri = ii.viewHeading) && void 0 !== Ri ? Ri : 0)),
          pitch: (0, Fi.n)((0, oi.j)(null !== (Wi = ii.viewElevation) && void 0 !== Wi ? Wi : 45))
        }, this.closestDistance = null !== (mi = ii.closestDistance) && void 0 !== mi ? mi : Math.min(6, null !== (li = ii.furthestDistance) && void 0 !== li ? li : 1 / 0), this.furthestDistance = null !== (Gi = ii.furthestDistance) && void 0 !== Gi ? Gi : Math.max(64, this.closestDistance);
        const Ii = (0, Fi.j)(this.base.heading, this.base.pitch, this.forward),
          vi = ei.position,
          Si = this.closestDistance;
        this.goal = [vi[0] + Ii[0] * Si, vi[1] + Ii[1] * Si, vi[2] + Ii[2] * Si, Si, this.base.heading, this.base.pitch]
      }
      update(ii, ui, Ui) {
        var ei, Ri;
        this.placeGoal(null !== (ei = this.settings.fov) && void 0 !== ei ? ei : this.MS.getBaseFov()), this.goal[4] = (0, Fi.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Wi = null !== (Ri = this.settings.smoothMs) && void 0 !== Ri ? Ri : 400;
        !this.started || Wi < 1 ? (bu(this.goal, this.smoothed), this.jH.fill(0), this.started = !0) : wu(this.smoothed, this.jH, this.goal, Wi, ii), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Fi.n)(this.smoothed[5]), ui.apply(this.angles, Ui);
        const mi = (0, Fi.j)(Ui.heading, Ui.pitch, this.forward);
        for (let li = 0; li < 3; li++) Ui.position[li] = this.smoothed[li] - mi[li] * this.smoothed[3];
        Ui.fov = Ju(this.settings, this.MS)
      }
      continueFrom(ii) {
        ii instanceof Bu && (bu(ii.goal, this.goal), bu(ii.smoothed, this.smoothed), bu(ii.jH, this.jH), this.framedTargets = ii.framedTargets, this.started = ii.started)
      }
      reset() {
        this.jH.fill(0), this.started = !1
      }
      placeGoal(ii) {
        var ui;
        let Ui = 0;
        for (const Ii of this.settings.targets) {
          const ii = this.targets.currentAimPoint(Ii);
          ii && su(ii, this.pointAt(Ui++))
        }
        if (Ui > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ii = this.targets.aimPoint(this.MS.localPlayerId);
          ii && su(ii, this.pointAt(Ui++))
        }
        const ei = this.goal;
        if (0 === Ui) return void(ei[3] = this.withinDistances(ei[3]));
        for (let Ii = 0; Ii < 3; Ii++) {
          let ii = 1 / 0,
            ui = -1 / 0;
          for (let ei = 0; ei < Ui; ei++) ii = Math.min(ii, this.points[ei][Ii]), ui = Math.max(ui, this.points[ei][Ii]);
          ei[Ii] = (ii + ui) / 2
        }
        let Ri = 0;
        for (let Ii = 0; Ii < Ui; Ii++) {
          const ii = this.points[Ii];
          Ri = Math.max(Ri, Math.hypot(ii[0] - ei[0], ii[1] - ei[1], ii[2] - ei[2]))
        }
        const Wi = Math.tan((0, oi.j)(ii) / 2),
          mi = Math.atan(Wi * (!0 === this.settings.letterbox ? Mu.f : 1)),
          li = Math.atan(Wi * this.MS.getAspectRatio()),
          Gi = (Ri + (null !== (ui = this.settings.padding) && void 0 !== ui ? ui : 2)) / Math.sin(Math.min(mi, li));
        ei[3] = this.withinDistances(Gi)
      }
      withinDistances(ii) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ii))
      }
      pointAt(ii) {
        return ii === this.points.length && this.points.push([0, 0, 0]), this.points[ii]
      }
    }
    class pu {
      constructor(ii) {
        this.limits = ii, this.yawOffset = 0, this.pitchOffset = 0, this.iK = 0, this.pointedAt = null
      }
      continueFrom(ii) {
        this.limits && (this.yawOffset = ii.yawOffset, this.pitchOffset = ii.pitchOffset, this.iK = ii.iK)
      }
      update(ii, ui) {
        const Ui = this.limits;
        if (!Ui) return;
        const ei = Number.isFinite(ui.Ry) ? ui.Ry : 0,
          Ri = Number.isFinite(ui.Wy) ? ui.Wy : 0;
        if (ui.pointedAt) this.iK = 0, this.pointedAt = {
          heading: ui.pointedAt.heading,
          pitch: ui.pointedAt.pitch
        };
        else if (0 !== ei || 0 !== Ri) this.iK = 0, this.yawOffset += ei, this.pitchOffset += Ri;
        else {
          const ui = Math.max(0, this.iK + ii - 200) - Math.max(0, this.iK - 200);
          if (this.iK += ii, void 0 !== Ui.returnMs && ui > 0) {
            const ii = Ui.returnMs > 0 ? Math.exp(-3 * ui / Ui.returnMs) : 0;
            this.yawOffset *= ii, this.pitchOffset *= ii
          }
        }
        this.clampOffsets(Ui)
      }
      clampOffsets(ii) {
        if (ii.maxYaw >= 180) this.yawOffset = (0, Fi.y)(0, this.yawOffset);
        else {
          const ui = (0, oi.j)(ii.maxYaw);
          this.yawOffset = Math.max(-ui, Math.min(ui, this.yawOffset))
        }
        const ui = (0, oi.j)(ii.maxPitch);
        this.pitchOffset = Math.max(-ui, Math.min(ui, this.pitchOffset))
      }
      apply(ii, ui) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Fi.y)(ii.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ii.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Ui = (0, Fi.n)(ii.pitch + this.pitchOffset);
        this.pitchOffset = Ui - ii.pitch, ui.heading = (0, Fi.x)(ii.heading + this.yawOffset), ui.pitch = Ui
      }
      unapply(ii, ui) {
        ui.heading = (0, Fi.x)(ii.heading - this.yawOffset), ui.pitch = (0, Fi.n)(ii.pitch - this.pitchOffset)
      }
    }
    const Lu = 1e-6;

    function Cu(ii) {
      return Math.sqrt(ii[0] * ii[0] + ii[1] * ii[1] + ii[2] * ii[2])
    }

    function iU(ii, ui, Ui, ei, Ri) {
      const Wi = Ri * Ri,
        mi = Wi * Ri;
      return (2 * mi - 3 * Wi + 1) * ii + (mi - 2 * Wi + Ri) * ui + (-2 * mi + 3 * Wi) * Ui + (mi - Wi) * ei
    }

    function uU(ii, ui, Ui, ei, Ri) {
      const Wi = Ri * Ri;
      return (6 * Wi - 6 * Ri) * ii + (3 * Wi - 4 * Ri + 1) * ui + (-6 * Wi + 6 * Ri) * Ui + (3 * Wi - 2 * Ri) * ei
    }

    function UU(ii, ui) {
      const Ui = ui[0] - ii[0],
        ei = ui[1] - ii[1],
        Ri = ui[2] - ii[2];
      return Math.sqrt(Ui * Ui + ei * ei + Ri * Ri)
    }

    function eU(ii, ui, Ui, ei, Ri, Wi) {
      for (let mi = 0; mi < 3; mi++) Wi[mi] = Ri ? ii[mi] * ei : Ui[mi] - ui[mi];
      return Ri && function(ii, ui) {
        const Ui = Cu(ii);
        if (Ui > ui) {
          const ei = ui / Ui;
          ii[0] *= ei, ii[1] *= ei, ii[2] *= ei
        }
      }(Wi, 3 * UU(ui, Ui)), Wi
    }

    function RU(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < 3; Ri++) ei[Ri] = 6 * (ui[Ri] - ii[Ri]) - 2 * Ui[Ri];
      if (Cu(ei) < Lu)
        for (let Ri = 0; Ri < 3; Ri++) ei[Ri] = ui[Ri] - ii[Ri];
      return ei
    }

    function WU(ii, ui) {
      return [2 * ui[0] - ii[0], 2 * ui[1] - ii[1], 2 * ui[2] - ii[2]]
    }

    function mU(ii, ui, Ui, ei, Ri, Wi, mi) {
      if (!Wi && !mi) return 0;
      const li = Wi ? ii : 2 * ui - Ui,
        Gi = mi ? Ui : 2 * ui - ii,
        Ii = Wi ? ei : Ri,
        vi = mi ? Ri : ei,
        Si = (ui - li) / Ii,
        Pi = (Gi - ui) / vi;
      if (Si * Pi <= 0) return 0;
      const Di = (Gi - li) / (Ii + vi),
        Zi = 3 * Math.min(Math.abs(Si), Math.abs(Pi));
      return Math.max(-Zi, Math.min(Zi, Di))
    }

    function lU(ii, ui, Ui, ei, Ri, Wi, mi) {
      const {
        u: li,
        segmentMs: Gi
      } = ii;
      if (!ii.curved) return Ui + (ei - Ui) * li;
      return iU(Ui, mU(ui, Ui, ei, ii.beforeMs, Gi, Wi, !0) * Gi, ei, mU(Ui, ei, Ri, Gi, ii.afterMs, !0, mi) * Gi, li)
    }

    function GU(ii) {
      return Math.abs(ii.pitch) >= Fi.c
    }
    class IU {
      constructor(ii, ui, Ui, ei, Ri) {
        this.nodes = ii, this.prevNodes = Ui, this.nextNodes = ei, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = ii.map(((ii, Ui) => this.nodeTangent(ui, Ri, Ui)))
      }
      sample(ii, ui, Ui) {
        const {
          index: ei,
          toIndex: Ri,
          segmentMs: Wi,
          curved: mi
        } = ii, li = this.fromAngles, Gi = this.toAngles, Ii = this.nodeAngles(ei, Ui.position, ui, li), vi = this.nodeAngles(Ri, Ui.position, ui, Gi);
        if (Wi > 0 && "aim" !== Ii && "aim" !== vi && this.liveTangent(ii, li)) return Ui.heading = (0, Fi.x)(li.heading), void(Ui.pitch = li.pitch);
        if ("none" === Ii && "none" === vi) return;
        !mi && Wi > 0 && ("tangent" === Ii && this.liveTangent(ii, li), "tangent" === vi && this.liveTangent(ii, Gi)), "none" === Ii ? (0, Fi.q)(Gi, li) : "none" === vi && (0, Fi.q)(li, Gi);
        const Si = mi && ii.beforeIndex >= 0 && "none" !== this.nodeAngles(ii.beforeIndex, Ui.position, ui, this.beforeAngles),
          Pi = mi && ii.afterIndex >= 0 && "none" !== this.nodeAngles(ii.afterIndex, Ui.position, ui, this.afterAngles),
          Di = (0, Fi.A)(li.heading, Gi.heading),
          Zi = lU(ii, Si ? (0, Fi.A)(li.heading, this.beforeAngles.heading) : 0, li.heading, Di, Pi ? (0, Fi.A)(Di, this.afterAngles.heading) : 0, Si, Pi);
        Ui.heading = (0, Fi.x)(Zi), Ui.pitch = (0, Fi.n)(lU(ii, this.beforeAngles.pitch, li.pitch, Gi.pitch, this.afterAngles.pitch, Si, Pi))
      }
      nodeAngles(ii, ui, Ui, ei) {
        const Ri = this.rawNodeAngles(ii, ui, Ui, ei);
        return "none" !== Ri && GU(ei) && !this.borrowHeading(this.prevNodes[ii], ui, Ui, ei) && this.borrowHeading(this.nextNodes[ii], ui, Ui, ei), Ri
      }
      borrowHeading(ii, ui, Ui, ei) {
        const Ri = this.borrowedAngles;
        return !(ii < 0 || "none" === this.rawNodeAngles(ii, ui, Ui, Ri) || GU(Ri)) && (ei.heading = Ri.heading, !0)
      }
      rawNodeAngles(ii, ui, Ui, ei) {
        const Ri = this.nodes[ii].keyframe;
        if (Ri.lookDirection) return (0, Fi.u)(Ri.lookDirection, ei), "aim";
        if (void 0 !== Ri.lookAt) {
          const ii = Ui(Ri.lookAt);
          if (ii) return (0, Fi.w)(ui, ii, ei), "aim"
        }
        const Wi = this.tangents[ii];
        return Wi ? ((0, Fi.q)(Wi, ei), "tangent") : "none"
      }
      liveTangent(ii, ui) {
        const Ui = this.nodes[ii.index].position,
          ei = this.nodes[ii.toIndex].position,
          Ri = this.derivative;
        for (let Wi = 0; Wi < 3; Wi++) Ri[Wi] = uU(Ui[Wi], ii.fromTangent[Wi], ei[Wi], ii.toTangent[Wi], ii.u);
        return Cu(Ri) > 1e-9 ? ((0, Fi.u)(Ri, ui), !0) : !(UU(Ui, ei) < Lu) && ((0, Fi.u)(RU(Ui, ei, ii.u < .5 ? ii.toTangent : ii.fromTangent, Ri), ui), !0)
      }
      nodeTangent(ii, ui, Ui) {
        var ei;
        const Ri = ii[Ui];
        if (Cu(Ri) > 1e-9) return (0, Fi.u)(Ri, {
          heading: 0,
          pitch: 0
        });
        const Wi = null !== (ei = this.restDirectionTo(Ui, Ui + 1, ii, ui)) && void 0 !== ei ? ei : this.restDirectionTo(Ui, Ui - 1, ii, ui);
        return Wi ? (0, Fi.u)(Wi, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ii, ui, Ui, ei) {
        const Ri = this.nodes[ii],
          Wi = this.nodes[ui];
        if (!Wi || UU(Ri.position, Wi.position) < Lu) return null;
        const [mi, li] = ui > ii ? [Ri, Wi] : [Wi, Ri], Gi = eU(Ui[ui], mi.position, li.position, li.timeMs - mi.timeMs, ei, [0, 0, 0]);
        return RU(mi.position, li.position, Gi, [0, 0, 0])
      }
    }

    function vU(ii, ui) {
      const Ui = ii.lookDirection || ui.lookDirection ? function(ii, ui) {
        if (!ii || !ui) return ii === ui;
        const Ui = Cu(ii),
          ei = Cu(ui);
        return Math.hypot(ii[0] / Ui - ui[0] / ei, ii[1] / Ui - ui[1] / ei, ii[2] / Ui - ui[2] / ei) < Lu
      }(ii.lookDirection, ui.lookDirection) : (ei = ii.lookAt, Ri = ui.lookAt, "object" !== typeof ei || "object" !== typeof Ri ? ei === Ri : UU(ei, Ri) < Lu);
      var ei, Ri;
      return UU(ii.position, ui.position) < Lu && ii.fov === ui.fov && Ui
    }
    class SU {
      constructor(ii, ui, Ui) {
        if (this.smooth = ui, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === ii.length) throw new Error("A camera path needs at least one keyframe");
        for (let mi = 1; mi < ii.length; mi++)
          if (!(ii[mi].timeMs > ii[mi - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ii.map((ii => {
          var ui;
          return {
            timeMs: ii.timeMs,
            position: [...ii.position],
            keyframe: ii,
            easing: (0, Qu.r)(null !== (ui = ii.easing) && void 0 !== ui ? ui : "linear")
          }
        }));
        const ei = this.nodes[0],
          Ri = this.nodes[this.nodes.length - 1],
          Wi = Ui && this.nodes.length > 1;
        Wi && !vU(ei.keyframe, Ri.keyframe) && this.nodes.push({
          ...ei,
          timeMs: Ri.timeMs + (Ri.timeMs - ei.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Wi ? this.nodes[this.nodes.length - 1].timeMs - ei.timeMs : 0, this.prevNodes = this.nodes.map(((ii, ui) => this.neighbour(ui, -1))), this.nextNodes = this.nodes.map(((ii, ui) => this.neighbour(ui, 1))), this.prevGaps = this.prevNodes.map(((ii, ui) => ii >= 0 ? this.gapMs(ui, -1) : 0)), this.nextGaps = this.nextNodes.map(((ii, ui) => ii >= 0 ? this.gapMs(ui, 1) : 0)), this.velocities = this.nodes.map(((ii, ui) => {
          const Ui = this.prevNodes[ui],
            ei = this.nextNodes[ui];
          return function(ii, ui, Ui, ei, Ri, Wi) {
            if (Wi[0] = 0, Wi[1] = 0, Wi[2] = 0, !ii && !Ui) return Wi;
            const mi = null !== ii && void 0 !== ii ? ii : WU(null !== Ui && void 0 !== Ui ? Ui : ui, ui),
              li = null !== Ui && void 0 !== Ui ? Ui : WU(null !== ii && void 0 !== ii ? ii : ui, ui),
              Gi = ii ? ei : Ri,
              Ii = Ui ? Ri : ei,
              vi = UU(mi, ui),
              Si = UU(ui, li);
            if (vi < Lu || Si < Lu) return Wi;
            const Pi = Math.sqrt(vi),
              Di = Math.sqrt(Si),
              Zi = (Pi + Di) / (Gi + Ii);
            for (let Xi = 0; Xi < 3; Xi++) {
              const ii = (ui[Xi] - mi[Xi]) / Pi - (li[Xi] - mi[Xi]) / (Pi + Di) + (li[Xi] - ui[Xi]) / Di;
              Wi[Xi] = ii * Zi
            }
            return Wi
          }(Ui >= 0 ? this.nodes[Ui].position : null, ii.position, ei >= 0 ? this.nodes[ei].position : null, this.prevGaps[ui], this.nextGaps[ui], [0, 0, 0])
        })), this.aim = new IU(this.nodes, this.velocities, this.prevNodes, this.nextNodes, ui)
      }
      sample(ii, ui, Ui, ei) {
        const Ri = this.findSegment(this.pathTime(ii));
        this.samplePosition(Ri, ei.position), this.aim.sample(Ri, ui, ei);
        const {
          beforeIndex: Wi,
          afterIndex: mi
        } = Ri;
        ei.fov = lU(Ri, Wi >= 0 ? this.fovAt(Wi, Ui) : 0, this.fovAt(Ri.index, Ui), this.fovAt(Ri.toIndex, Ui), mi >= 0 ? this.fovAt(mi, Ui) : 0, Wi >= 0, mi >= 0)
      }
      pathTime(ii) {
        const ui = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ii <= ui) return ii;
        const Ui = ii - ui;
        return ui + Ui - this.loopMs * Math.floor(Ui / this.loopMs)
      }
      findSegment(ii) {
        const ui = this.nodes,
          Ui = this.segment;
        let ei = Ui.index;
        for (ii < ui[ei].timeMs && (ei = 0); ei < ui.length - 2 && ui[ei + 1].timeMs <= ii;) ei++;
        const Ri = Math.min(ei + 1, ui.length - 1),
          Wi = ui[Ri].timeMs - ui[ei].timeMs;
        return Ui.index = ei, Ui.toIndex = Ri, Ui.segmentMs = Wi, Ui.u = Wi > 0 ? (0, Qu.o)((ii - ui[ei].timeMs) / Wi, ui[ei].easing) : 1, Ui.curved = this.smooth && Wi > 0, Ui.beforeIndex = this.prevNodes[ei], Ui.afterIndex = this.nextNodes[Ri], Ui.beforeMs = this.prevGaps[ei], Ui.afterMs = this.nextGaps[Ri], Ui
      }
      samplePosition(ii, ui) {
        const {
          fromTangent: Ui,
          toTangent: ei,
          curved: Ri
        } = ii, Wi = this.nodes[ii.index].position, mi = this.nodes[ii.toIndex].position;
        eU(this.velocities[ii.index], Wi, mi, ii.segmentMs, Ri, Ui), eU(this.velocities[ii.toIndex], Wi, mi, ii.segmentMs, Ri, ei);
        const li = ii.u;
        for (let Gi = 0; Gi < 3; Gi++) ui[Gi] = Ri ? iU(Wi[Gi], Ui[Gi], mi[Gi], ei[Gi], li) : Wi[Gi] + (mi[Gi] - Wi[Gi]) * li
      }
      fovAt(ii, ui) {
        var Ui;
        return null !== (Ui = this.nodes[ii].keyframe.fov) && void 0 !== Ui ? Ui : ui
      }
      neighbour(ii, ui) {
        const Ui = this.nodes.length - 1,
          ei = ii + ui;
        return ei >= 0 && ei <= Ui ? ei : this.loopMs <= 0 || Ui < 2 ? -1 : ei < 0 ? Ui - 1 : 1
      }
      gapMs(ii, ui) {
        const Ui = this.nodes.length - 1;
        if (1 === ui) {
          const ui = ii === Ui ? 0 : ii;
          return this.nodes[ui + 1].timeMs - this.nodes[ui].timeMs
        }
        const ei = 0 === ii ? Ui : ii;
        return this.nodes[ei].timeMs - this.nodes[ei - 1].timeMs
      }
    }

    function PU(ii, ui, Ui) {
      return null !== Ui && Number.isFinite(Ui) ? (ii.set(ui, Ui), Ui) : ii.get(ui)
    }
    class DU {
      constructor(ii) {
        this.MS = ii, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ui => ii.getEntityPosition(ui), this.readAimPoint = ui => ii.getEntityAimPoint(ui)
      }
      aimPoint(ii) {
        return "string" !== typeof ii ? tu(ii, 3) ? ii : null : this.resolve(ii, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ii) {
        const ui = "string" === typeof ii ? this.MS.getEntityAimPoint(ii) : ii;
        return ui && tu(ui, 3) ? ui : null
      }
      feetPosition(ii) {
        return this.resolve(ii, this.readFeet, this.lastFeet)
      }
      heading(ii) {
        const ui = PU(this.lastHeadings, ii, this.MS.getEntityHeading(ii));
        return void 0 !== ui ? ui : ii === this.MS.localPlayerId ? 0 : this.heading(this.MS.localPlayerId)
      }
      pitch(ii) {
        var ui;
        return null !== (ui = PU(this.lastPitches, ii, this.MS.getEntityPitch(ii))) && void 0 !== ui ? ui : 0
      }
      lookHeading(ii) {
        var ui;
        return null !== (ui = PU(this.lastLookHeadings, ii, this.MS.getEntityLookHeading(ii))) && void 0 !== ui ? ui : this.heading(ii)
      }
      resolve(ii, ui, Ui) {
        const ei = ui(ii);
        let Ri = Ui.get(ii);
        return ei && tu(ei, 3) ? (Ri || (Ri = [0, 0, 0], Ui.set(ii, Ri)), Ri[0] = ei[0], Ri[1] = ei[1], Ri[2] = ei[2], Ri) : Ri || (ii === this.MS.localPlayerId ? null : this.resolve(this.MS.localPlayerId, ui, Ui))
      }
    }
    const ZU = 20 * Math.PI / 180,
      XU = Math.cos(ZU);
    class QU {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ii, ui, Ui, ei) {
        this.advance(ei);
        const Ri = this.slice;
        ii < ui && (ii < this.nearest[Ri] || !this.holdsAlong(Ri, Ui)) && (this.nearest[Ri] = ii, this.nearestDir.set(Ui, 3 * Ri));
        let Wi = Math.min(ii, ui);
        for (let Gi = 0; Gi < 8; Gi++) this.nearest[Gi] < Wi && this.holdsAlong(Gi, Ui) && (Wi = this.nearest[Gi]);
        const mi = this.distance,
          li = mi < 0 || Wi <= mi ? Wi : Wi + (mi - Wi) * Math.exp(-ei / 150);
        return ui - li < .001 ? (this.reset(), ui) : (this.distance = li, li)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      aii(ii) {
        this.distance = ii.distance, this.nearest.set(ii.nearest), this.nearestDir.set(ii.nearestDir), this.slice = ii.slice, this.sliceLeftMs = ii.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ii, ui) {
        const Ui = 3 * ii;
        return ui[0] * this.nearestDir[Ui] + ui[1] * this.nearestDir[Ui + 1] + ui[2] * this.nearestDir[Ui + 2] >= XU
      }
      advance(ii) {
        if (ii >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ii; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function zU(ii) {
      return {
        heading: ii.heading,
        pitch: ii.pitch
      }
    }

    function YU(ii, ui) {
      Number.isFinite(ii.heading) && Number.isFinite(ii.pitch) || (0, Fi.q)(ui, ii)
    }

    function dU(ii, ui, Ui, ei, Ri) {
      if (ui) return void(0, Fi.u)(ui, Ri);
      const Wi = ei.aimPoint(Ui);
      Wi && (0, Fi.w)(ii, Wi, Ri)
    }
    class sU {
      constructor(ii, ui, Ui, ei) {
        this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.base = zU(ei)
      }
      update(ii, ui, Ui) {
        var ei;
        const Ri = this.settings;
        su(Ri.position, Ui.position), dU(Ri.position, Ri.lookDirection, null !== (ei = Ri.lookAt) && void 0 !== ei ? ei : this.MS.localPlayerId, this.targets, this.base), ui.apply(this.base, Ui), Ui.fov = Ju(Ri, this.MS)
      }
      continueFrom(ii) {
        ii instanceof sU && (0, Fi.q)(ii.base, this.base)
      }
      reset(ii) {
        YU(this.base, ii)
      }
    }
    class OU {
      constructor(ii, ui, Ui, ei) {
        this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.jH = [0, 0, 0], this.started = !1, this.pull = new QU, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new Au.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = zU(ei), this.goal = [...ei.position]
      }
      update(ii, ui, Ui, ei) {
        var Ri, Wi;
        const mi = this.settings,
          li = null !== (Ri = mi.target) && void 0 !== Ri ? Ri : this.MS.localPlayerId,
          Gi = this.targets.feetPosition(li),
          Ii = "eye" === mi.anchor,
          vi = Ii && !mi.lookDirection && void 0 === mi.lookAt;
        this.drag.update(ei);
        let Si = !1;
        var Pi, Di;
        Gi && (Si = this.foundFeet && UU(this.lastFeet, Gi) > 32 + .1 * ii, su(Gi, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Pi = Ii ? this.targets.aimPoint(li) : null) && void 0 !== Pi ? Pi : Gi, li), vi || this.drag.orbit(this.goal, null !== (Di = this.targets.aimPoint(li)) && void 0 !== Di ? Di : Gi));
        const Zi = null !== (Wi = mi.smoothMs) && void 0 !== Wi ? Wi : 0;
        !this.started || Zi < 1 || Si ? (su(this.goal, this.smoothed), this.jH.fill(0), this.started = !0) : wu(this.smoothed, this.jH, this.goal, Zi, ii), Si && this.pull.reset(), su(this.smoothed, Ui.position);
        const Xi = !0 === mi.avoidTerrain ? this.pullIn(li, ii, Ui) : 1;
        let Qi = this.goal;
        if ("target" === mi.offsetSpace) Qi = Ui.position;
        else if (Xi < 1) {
          Qi = this.aimOrigin;
          for (let ii = 0; ii < 3; ii++) Qi[ii] = Ui.position[ii] + (this.goal[ii] - this.smoothed[ii]) * Xi
        }
        if (vi) {
          const ui = this.targets.lookHeading(li),
            Ui = this.targets.pitch(li),
            ei = 1 - Math.exp(-ii / 50),
            Ri = (0, Fi.x)(this.eyeHeading + (0, Fi.y)(this.eyeHeading, ui) * ei),
            Wi = this.eyePitch + (Ui - this.eyePitch) * ei,
            mi = li !== this.MS.localPlayerId && Number.isFinite(Ri) && Number.isFinite(Wi) && !Si;
          this.eyeHeading = mi ? Ri : (0, Fi.x)(ui), this.eyePitch = mi ? Wi : Ui, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var zi;
          this.eyeHeading = NaN, this.eyePitch = NaN, dU(Qi, mi.lookDirection, null !== (zi = mi.lookAt) && void 0 !== zi ? zi : li, this.targets, this.base)
        }
        ui.apply(vi && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Ui), Ui.fov = Ju(mi, this.MS)
      }
      continueFrom(ii) {
        ii instanceof OU && bi(ii.settings.target, this.settings.target) && ((0, Fi.q)(ii.base, this.base), su(ii.goal, this.goal), su(ii.lastFeet, this.lastFeet), this.foundFeet = ii.foundFeet, su(ii.smoothed, this.smoothed), su(ii.jH, this.jH), this.started = ii.started, this.eyeHeading = ii.eyeHeading, this.eyePitch = ii.eyePitch, ii.settings.anchor === this.settings.anchor && this.drag.aii(ii.drag), !0 === ii.settings.avoidTerrain && this.pull.aii(ii.pull))
      }
      reset(ii) {
        YU(this.base, ii), this.jH.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ii, ui, Ui) {
        const ei = this.targets.aimPoint(ii),
          Ri = Ui.position,
          Wi = ei ? UU(ei, Ri) : NaN;
        if (!ei || !(Wi > 0)) return this.pull.reset(), 1;
        const mi = this.toCamera;
        for (let Gi = 0; Gi < 3; Gi++) mi[Gi] = (Ri[Gi] - ei[Gi]) / Wi;
        const li = this.pull.update(function(ii, ui, Ui, ei) {
          const Ri = ii.raycastTerrain(ui, Ui, ei);
          return null !== Ri && Number.isFinite(Ri) ? Math.min(ei, Math.max(0, Ri - .2)) : ei
        }(this.MS, ei, mi, Wi), Wi, mi, ui);
        if (li >= Wi) return 1;
        for (let Gi = 0; Gi < 3; Gi++) Ri[Gi] = ei[Gi] + mi[Gi] * li;
        return li / Wi
      }
      placeGoal(ii, ui) {
        const Ui = this.settings.offset;
        let ei = Ui[0],
          Ri = Ui[2];
        if ("target" === this.settings.offsetSpace) {
          const ii = this.targets.heading(ui),
            Wi = Math.cos(ii),
            mi = Math.sin(ii);
          ei = Ui[0] * Wi + Ui[2] * mi, Ri = -Ui[0] * mi + Ui[2] * Wi
        }
        this.goal[0] = ii[0] + ei, this.goal[1] = ii[1] + Ui[1], this.goal[2] = ii[2] + Ri
      }
    }
    class tU {
      constructor(ii, ui, Ui, ei) {
        var Ri, Wi;
        this.settings = ii, this.MS = ui, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ii.keyframes.length > 0 ? new SU(ii.keyframes, null === (Ri = ii.smooth) || void 0 === Ri || Ri, null !== (Wi = ii.loop) && void 0 !== Wi && Wi) : null, this.base = Ou(ei, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = ii => Ui.aimPoint(ii)
      }
      update(ii, ui, Ui) {
        this.elapsedMs += ii;
        const ei = Ju(this.settings, this.MS);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, ei, this.base) : this.base.fov = ei, su(this.base.position, Ui.position), Ui.fov = this.base.fov, ui.apply(this.base, Ui)
      }
      continueFrom(ii) {
        ii instanceof tU && bi(ii.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ii.elapsedMs, Ou(ii.base, this.base))
      }
      reset(ii) {
        YU(this.base, ii), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function TU(ii, ui) {
      return function(ii, ui) {
        return bi(ii, ui, Mi)
      }(ii, ui)
    }
    class qU {
      constructor(ii, ui, Ui) {
        var ei;
        this.settings = ii, this.MS = ui, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Ri = null !== Ui && Ui.settings.mode === ii.mode,
          Wi = Ri ? Ui.pose : ui.getDefaultPose();
        this.pose = Ou(Wi, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = Ou(Ri ? Ui.lastGoodPose : Wi, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new pu(ii.playerLook), this.targets = null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.targets) && void 0 !== ei ? ei : new DU(ui);
        const mi = Ou(Wi, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Ri && Ui.look.unapply(mi, mi), this.mode = function(ii, ui, Ui, ei) {
          switch (ii.mode) {
            case "fixed":
              return new sU(ii, ui, Ui, ei);
            case "follow":
              return new OU(ii, ui, Ui, ei);
            case "path":
              return new tU(ii, ui, Ui, ei);
            case "frame":
              return new Bu(ii, ui, Ui, ei)
          }
        }(ii, ui, this.targets, mi), Ri && (this.look.continueFrom(Ui.look), this.mode.continueFrom(Ui.mode))
      }
      update(ii, ui) {
        return this.look.update(ii, ui), this.mode.update(ii, this.look, this.pose, ui), Tu(this.pose) ? Ou(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), Ou(this.lastGoodPose, this.pose), this.mode.reset(Tu(this.lastGoodPose) ? this.lastGoodPose : this.MS.getDefaultPose())), this.pose
      }
    }

    function hU(ii) {
      return [0, 0, ii[2], ii[3]]
    }
    class gU {
      constructor(ii) {
        this.MS = ii, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Yu, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(ii) {
        const ui = function(ii) {
          if ("object" !== typeof ii || null === ii) return {
            mode: "default"
          };
          const ui = {
              blendInMs: ku(ii.blendInMs, 0, Ji),
              blendEasing: Nu(ii.blendEasing),
              transition: cu(ii.transition),
              letterbox: ou(ii.letterbox),
              hideHud: ou(ii.hideHud)
            },
            Ui = {
              mode: "default",
              ...ui
            };
          if ("default" === ii.mode || "fixed" === ii.mode && !tu(ii.position, 3)) return Ui;
          const ei = {
            ...ui,
            fov: ku(ii.fov, wi, Bi),
            playerFacing: (Ri = ii.playerFacing, hu.includes(Ri) ? Ri : void 0),
            playerLook: yu(ii.playerLook)
          };
          var Ri, Wi, mi;
          switch (ii.mode) {
            case "fixed":
              return {
                ...ii, ...ei, position: ju(ii.position), lookAt: nu(ii.lookAt), lookDirection: fu(ii.lookDirection)
              };
            case "follow":
              return {
                ...ii, ...ei, target: "string" === typeof ii.target ? ii.target : void 0, anchor: (mi = ii.anchor, gu.includes(mi) ? mi : void 0), lookAt: nu(ii.lookAt), offset: (Wi = ii.offset, Array.isArray(Wi) ? [ru(Wi[0], -Li, Li, 0), ru(Wi[1], -Li, Li, 0), ru(Wi[2], -Li, Li, 0)] : [0, 0, 0]), lookDirection: fu(ii.lookDirection), smoothMs: ku(ii.smoothMs, 0, Ci)
              };
            case "path":
              return {
                ...ii, ...ei, keyframes: au(ii.keyframes)
              };
            case "frame":
              return {
                ...ii, ...ei, targets: Eu(ii.targets), viewHeading: ku(ii.viewHeading, -Iu, Iu), viewElevation: ku(ii.viewElevation, 0, vu), padding: ku(ii.padding, 0, Gu), closestDistance: ku(ii.closestDistance, 0, Gu), furthestDistance: ku(ii.furthestDistance, 0, Gu), smoothMs: ku(ii.smoothMs, 0, Ci)
              };
            default:
              return Ui
          }
        }(ii);
        if (bi(ui, this.pending ? this.pending.settings : this.settings)) return;
        const Ui = TU(this.settings, ui);
        if (void 0 !== ui.transition && !Ui) return this.pending = {
          settings: ui,
          shot: "default" === ui.mode ? null : new qU(ui, this.MS, null)
        }, void this.fade.fadeOut(ui.transition);
        const ei = null !== this.pending;
        this.pending = null, !ei && Ui || this.fade.fadeIn(Uu), this.show(ui, !1)
      }
      show(ii, ui) {
        var Ui, ei;
        if (bi(ii, this.settings)) return;
        const Ri = !ui && TU(this.settings, ii);
        this.settings = ii;
        const Wi = null !== this.blend && this.blend.elapsedMs > 0,
          mi = Ou(this.hasOutput ? this.output : this.MS.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === ii.mode ? null : new qU(ii, this.MS, ui ? null : this.shot), Ri) return;
        const li = ui || !this.shot && !this.hasOutput ? 0 : null !== (Ui = ii.blendInMs) && void 0 !== Ui ? Ui : 0;
        if (li <= 0) return void(this.blend = null);
        const Gi = (0, Qu.r)(null !== (ei = ii.blendEasing) && void 0 !== ei ? ei : "easeInOut");
        this.blend = {
          from: mi,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: li,
          easing: Wi ? hU(Gi) : Gi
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
      update(ii, ui) {
        const Ui = Number.isFinite(ii) && ii > 0 ? ii : 0;
        if (this.fade.advance(Ui) && null !== this.pending) {
          const {
            settings: ii
          } = this.pending;
          this.pending = null, this.show(ii, !0)
        }
        this.loadingPositions.length = 0;
        const ei = this.pending;
        if (null !== ei && void 0 !== ei && ei.shot) {
          const ii = "path" === ei.settings.mode ? 0 : Ui;
          this.noteLoadingPosition(ei.shot.update(ii, du).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Ri = this.shot ? this.shot.update(Ui, ui) : this.MS.getDefaultPose();
        this.shot && this.noteLoadingPosition(Ri.position);
        const Wi = this.blend;
        if (!Wi) return this.writeOutput(Ri);
        Wi.elapsedMs += Ui;
        const mi = Math.min(1, Wi.elapsedMs / Wi.durationMs);
        if (Wi.headingDelta = Number.isFinite(Wi.headingDelta) ? (0, Fi.A)(Wi.headingDelta, Ri.heading - Wi.from.heading) : (0, Fi.y)(Wi.from.heading, Ri.heading), function(ii, ui, Ui, ei, Ri) {
            for (let Wi = 0; Wi < 3; Wi++) Ri.position[Wi] = ii.position[Wi] + (ui.position[Wi] - ii.position[Wi]) * ei;
            Ri.heading = (0, Fi.x)(ii.heading + Ui * ei), Ri.pitch = ii.pitch + (ui.pitch - ii.pitch) * ei, Ri.fov = ii.fov + (ui.fov - ii.fov) * ei
          }(Wi.from, Ri, Wi.headingDelta, (0, Qu.o)(mi, Wi.easing), this.mixed), mi >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Wi.fromScripted && this.noteLoadingPosition(Wi.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ii) {
        if (ii.every(Number.isFinite)) {
          const ui = this.loadingPositions;
          ui.push(su(ii, this.loadingSlots[ui.length]))
        }
      }
      writeOutput(ii) {
        const ui = this.output;
        Tu(ii) ? Ou(ii, ui) : this.hasOutput || Ou(this.MS.getDefaultPose(), ui), ui.pitch = (0, Fi.n)(ui.pitch);
        const Ui = this.MS.getDefaultFov(),
          ei = Number.isFinite(Ui) && Ui > 0 && Ui < 180,
          Ri = ei ? Math.min(wi, Ui) : wi,
          Wi = ei ? Math.max(Bi, Ui) : Bi;
        return ui.fov = Number.isFinite(ui.fov) ? Math.min(Wi, Math.max(Ri, ui.fov)) : Wi, this.hasOutput = !0, ui
      }
    }
    var rU = Ui(43952),
      kU = Ui(4506),
      jU = Ui(476);

    function nU(ii, ui) {
      switch (ii) {
        case jU.v.next:
          return 1;
        case jU.v.previous:
          return -1;
        case jU.v.view:
          return ui.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class VU {
      constructor(ii, ui) {
        this.now = ii, this.core = ui, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var ii, ui;
        return null !== (ii = null === (ui = this.predicted) || void 0 === ui ? void 0 : ui.settings) && void 0 !== ii ? ii : null
      }
      serverCamera(ii) {
        const ui = this.afterReset || null === ii || void 0 === ii ? void 0 : ii.switchSeq;
        this.afterReset = !1;
        const Ui = "number" === typeof ui && Number.isInteger(ui) && ui >= 0 ? ui : void 0,
          ei = this.serverSeq;
        if (this.serverSeq = Ui, void 0 === Ui || void 0 !== ei && Ui < ei) return this.sent = null !== Ui && void 0 !== Ui ? Ui : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, Ui);
        const Ri = this.predicted;
        return null === Ri || ("follow" !== (null === ii || void 0 === ii ? void 0 : ii.mode) ? (this.drop(), !0) : !(Ui < Ri.seq) && (this.predicted = null, !0))
      }
      click(ii, ui, Ui, ei) {
        var Ri, Wi;
        if (!ui || null === nU(ii, ui) || void 0 === this.serverSeq) return null;
        const mi = this.now();
        mi - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = mi;
        const li = ++this.sent,
          Gi = function(ii, ui, Ui, ei) {
            const Ri = nU(ii, ui),
              {
                order: Wi
              } = ui;
            if (null === Ri || 0 === Ri || "follow" !== Ui.mode || void 0 === Ui.target) return null;
            const mi = (0, jU.Uc)(Wi, Ui.target, Ri);
            if (null === mi || mi === Ui.target) return null;
            const li = ei(mi);
            if (null === li) return null;
            const [Gi, Ii, vi] = li, Si = Wi.includes(Ui.target) ? ei(Ui.target) : null, Pi = null !== Si && Math.hypot(Si[0] - Gi, Si[1] - Ii, Si[2] - vi) <= jU.z;
            return {
              ...Ui,
              target: mi,
              blendInMs: Pi ? jU.B : 0
            }
          }(ii, ui, null !== (Ri = null === (Wi = this.predicted) || void 0 === Wi ? void 0 : Wi.settings) && void 0 !== Ri ? Ri : Ui, ei);
        if ("follow" !== (null === Gi || void 0 === Gi ? void 0 : Gi.mode) || void 0 === Gi.target) return null;
        this.predicted = {
          seq: li,
          settings: Gi
        };
        const Ii = Number(Gi.target);
        var vi;
        Number.isInteger(Ii) && (null === (vi = this.core) || void 0 === vi || vi.predict(Ii, li));
        return Gi
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var ii;
        null !== this.predicted && (this.predicted = null, null === (ii = this.core) || void 0 === ii || ii.clear())
      }
    }

    function HU(ii) {
      if (!Hu(ii)) return null;
      const ui = Number(ii);
      return (0 | ui) === ui ? ui : null
    }
    class EU {
      constructor(ii) {
        this.api = ii, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.ke = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Yi.Sc, this.localName = String(Yi.Sc)
      }
      readView() {
        this.defaultPoseRead = !1, this.ke = null;
        const ii = this.api.queries.directorView() >= Yi.Cb.BYTES ? this.api.scratchData(Yi.Cb.BYTES, "the director's view") : null;
        null !== ii && (this.defaultFov = (0, oi.u)(Yi.Cb.fov(ii, 0)), this.baseFov = (0, oi.u)(Yi.Cb.baseFov(ii, 0)), this.aspect = Yi.Cb.aspect(ii, 0), this.bodyHeading = Yi.Cb.bodyHeading(ii, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ii) {
        this.viewHeading = ii
      }
      get localPlayerId() {
        const ii = Yi.v.localId(this.api.apiView, 0);
        return ii !== this.localId && (this.localId = ii, this.localName = String(ii)), this.localName
      }
      getEntityPosition(ii) {
        return this.readEntity(ii) ? this.entityFeet : null
      }
      getEntityAimPoint(ii) {
        return this.readEntity(ii) ? this.entityAim : null
      }
      getEntityHeading(ii) {
        const ui = HU(ii);
        if (null === ui) return null;
        const Ui = Yi.v.localId(this.api.apiView, 0);
        return ui === Ui && Ui !== Yi.Sc ? this.viewHeading : this.readEntity(ii) ? this.entityHeading : null
      }
      getEntityPitch(ii) {
        return this.readEntity(ii) ? this.entityPitch : null
      }
      getEntityLookHeading(ii) {
        return this.readEntity(ii) ? this.entityLookHeading : null
      }
      raycastTerrain(ii, ui, Ui) {
        const ei = this.api.queries.cameraSweep(ii[0], ii[1], ii[2], ui[0], ui[1], ui[2], Ui);
        return ei < Ui - 1e-6 ? ei : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ii = this.defaultPose;
        ii.fov = this.defaultFov;
        const ui = this.api.queries.directorDefaultPose() >= Yi.xb.BYTES ? this.api.scratchData(Yi.xb.BYTES, "the director's default pose") : null;
        if (null === ui) return ii;
        for (let Ui = 0; Ui < 3; Ui++) ii.position[Ui] = Yi.xb.eye(ui, 0, Ui);
        return ii.heading = Yi.xb.heading(ui, 0), ii.pitch = Yi.xb.pitch(ui, 0), ii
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
      readEntity(ii) {
        const ui = HU(ii);
        if (null === ui) return !1;
        if (ui === this.ke) return this.entityLive;
        this.ke = ui;
        const Ui = this.api.queries.directorEntity(ui) >= Yi.Ab.BYTES ? this.api.scratchData(Yi.Ab.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Ui, null === Ui) return !1;
        for (let Wi = 0; Wi < 3; Wi++) this.entityFeet[Wi] = Yi.Ab.feet(Ui, 0, Wi), this.entityAim[Wi] = this.entityFeet[Wi];
        this.entityAim[1] += Yi.Ab.eyeHeight(Ui, 0), this.entityHeading = Yi.Ab.heading(Ui, 0);
        const ei = Yi.Ab.pitch(Ui, 0);
        this.entityPitch = Number.isNaN(ei) ? null : ei;
        const Ri = Yi.Ab.lookHeading(Ui, 0);
        return this.entityLookHeading = Number.isNaN(Ri) ? null : Ri, !0
      }
    }
    const fU = {
        mode: "default"
      },
      NU = {
        show: () => {},
        clear: () => {}
      };

    function yU() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class KU {
      constructor(ii) {
        this.options = ii, this.MS = void 0, this.director = void 0, this.latest = fU, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Ry: 0,
          Wy: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Yi.ub.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.qE = new Int32Array(3 * Yi.Gd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Yi.Gd), this.switchPrediction = void 0, this.MS = new EU(ii.api), this.director = new gU(this.MS), this.switchPrediction = new VU((() => this.now()), ii.watched)
      }
      settingsChanged(ii) {
        let ui = fU;
        if (ii.length > 0) try {
          ui = (0, rU.c)(ii)
        } catch {}
        this.latest = ui, this.switchPrediction.serverCamera(ui) && (this.pending = ui)
      }
      predictSpectatorSwitch(ii, ui) {
        const Ui = this.switchPrediction.click(ii, ui, this.latest, (ii => this.MS.getEntityPosition(ii)));
        null !== Ui && (this.pending = Ui)
      }
      call(ii, ui, Ui, ei, Ri, Wi) {
        var mi, li;
        this.holding = !1;
        const Gi = this.answeredPose && 0 === (ei & Yi.Bb.Held);
        let Ii;
        try {
          Ii = this.answer(ii, ui, Ui, ei, Ri, Wi), this.threw = !1
        } catch (vi) {
          this.options.reportError(vi);
          Ii = !this.threw && this.answeredPose && !Gi ? this.sendLastPose() : Yi.ub.None, this.threw = !0
        }
        return this.answeredPose = Ii !== Yi.ub.None, this.holding = this.answeredPose && !Gi, null === (mi = (li = this.options).showFacing) || void 0 === mi || mi.call(li, this.holding ? this.facing : null), Ii
      }
      holdsView() {
        return this.holding
      }
      answer(ii, ui, Ui, ei, Ri, Wi) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          MS: mi
        } = this;
        mi.readView();
        if (0 !== (ei & Yi.Bb.Held) || mi.setViewHeading((0, Fi.x)(mi.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const ii = this.pending;
          this.pending = void 0, this.director.setSettings(ii), this.syncShownSettings()
        }
        this.readLook((0, kU.b)(ui), (0, kU.b)(Ui), ei, (0, kU.b)(Ri), (0, kU.b)(Wi));
        const li = this.director.update(ii / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !li) return Yi.ub.None;
        const Gi = this.lastPose;
        return su(li.position, Gi.position), Gi.heading = (0, Fi.x)(li.heading), Gi.pitch = (0, Fi.n)(li.pitch), Gi.fovRadians = (0, oi.j)(li.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Yi.ub.Pose;
        switch (this.facing) {
          case "camera":
            return Yi.ub.FaceCamera;
          case "cursor":
            return Yi.ub.FaceCursor;
          default:
            return Yi.ub.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ii,
          heading: ui,
          pitch: Ui,
          fovRadians: ei
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ii[0], ii[1], ii[2], ui, Ui, ei) ? Yi.ub.None : this.lastAnswer
      }
      afterFrame(ii) {
        ii ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = fU, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const ii = this.holding;
        this.idle(), this.holding = ii
      }
      idle() {
        var ii, ui, Ui;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new gU(this.MS), this.pending = null !== (ii = this.switchPrediction.shown()) && void 0 !== ii ? ii : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ui = (Ui = this.options).showFacing) || void 0 === ui || ui.call(Ui, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ii = this.director.getSettings();
        if (ii === this.shownSettings) return;
        this.shownSettings = ii;
        const ui = function(ii) {
          var ui;
          const Ui = "default" === ii.mode ? "movement" : null !== (ui = ii.playerFacing) && void 0 !== ui ? ui : "movement";
          return "cursor" === Ui ? {
            facing: Ui,
            mouseTurns: null
          } : {
            facing: Ui,
            mouseTurns: "default" !== ii.mode && void 0 !== ii.playerLook ? "look" : "view"
          }
        }(ii);
        this.facing = ui.facing, this.mouseTurns = ui.mouseTurns
      }
      readLook(ii, ui, Ui, ei, Ri) {
        const Wi = this.look;
        (0, Au.i)(Wi);
        const mi = 0 !== (Ui & Yi.Bb.LookPointed);
        if (null === this.mouseTurns && !mi) return Wi.Ry = 0, Wi.Wy = 0, void(Wi.pointedAt = void 0);
        let li;
        mi && (this.pointedAt.heading = ei, this.pointedAt.pitch = Ri, li = this.pointedAt);
        const {
          MS: Gi
        } = this;
        Gi.setViewHeading(function(ii, ui, Ui, ei, Ri, Wi) {
          return Wi.Ry = 0, Wi.Wy = 0, Wi.pointedAt = void 0, void 0 !== ei ? Ri ? (Wi.pointedAt = ei, ii) : (0, Fi.x)(ei.heading) : Ri ? (Wi.Ry = ui, Wi.Wy = Ui, ii) : (0, Fi.x)(ii + ui)
        }(Gi.getViewHeading(), ii, ui, li, "look" === this.mouseTurns, Wi))
      }
      writeCentres(ii) {
        const ui = this.next,
          Ui = Math.min(ii.length, Yi.Gd);
        for (let ei = 0; ei < Ui; ei++)
          for (let Ui = 0; Ui < 3; Ui++) ui[3 * ei + Ui] = Math.floor(ii[ei][Ui] / Yi.H);
        this.setCentres(Ui)
      }
      setCentres(ii) {
        const {
          qE: ui,
          next: Ui
        } = this;
        let ei = ii === this.centresLen;
        for (let Ri = 0; ei && Ri < 3 * ii; Ri++) ei = ui[Ri] === Ui[Ri];
        ei || (ui.fill(0), ui.set(Ui.subarray(0, 3 * ii)), this.centresLen = ii, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ii = this.options.cmd();
        null !== ii && (0, Yi.Cf)(ii, 0, this.qE, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ii, ui, Ui;
        return null !== (ii = null === (ui = (Ui = this.options).screen) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : NU
      }
      hidden() {
        var ii;
        return (null !== (ii = this.options.isPageHidden) && void 0 !== ii ? ii : yU)()
      }
      now() {
        var ii, ui, Ui;
        return null !== (ii = null === (ui = (Ui = this.options).now) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : performance.now()
      }
    }
    var cU = Ui(914);
    var oU = Ui(41896);
    const FU = Yi.H * Yi.H * Yi.H,
      xU = Math.log2(Yi.H),
      aU = Yi.H - 1,
      AU = 65535,
      MU = Yi.V.BYTES / 4,
      bU = new Uint16Array(FU);

    function JU(ii, ui, Ui) {
      return ii * Yi.H * Yi.H + ui * Yi.H + Ui
    }
    class wU {
      constructor(ii) {
        this.chunk = ii
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ii, ui, Ui) {
        return JU(ii, ui, Ui)
      }
    }
    class BU {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class pU {
      constructor(ii, ui, Ui, ei) {
        this.table = ii, this.slot = ui, this.generation = Ui, this.epoch = ei, this.XD = new wU(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = bU, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get bii() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Aii() {
        const ii = this.gameVoxels(),
          ui = this.layers ??= new Uint16Array(Yi.H);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Ui = 0; 0 !== this.staleLayers; Ui++) {
          const ei = 1 << Ui;
          0 !== (this.staleLayers & ei) && (this.staleLayers &= ~ei, ui[Ui] = LU(ii, Ui))
        }
        return ui
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ii = this.voxelData(),
          ui = this.writes;
        if (null === ui || 0 === ui.ids.size) return ii;
        if (ui.from !== ii) {
          const Ui = ui.patched ??= new Uint16Array(FU);
          Ui.set(ii);
          for (const [ii, ei] of ui.ids) Ui[ii] = ei;
          ui.from = ii
        }
        return ui.patched
      }
      written(ii) {
        var ui;
        return null === (ui = this.writes) || void 0 === ui ? void 0 : ui.ids.get(ii)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ii, ui, Ui) {
        const ei = this.writes ??= new BU;
        ei.ids.set(ii, ui), Ui && ei.cleared.add(ii), null !== ei.from && (ei.patched[ii] = ui);
        const Ri = 1 << (ii >> xU & aU);
        ei.layers |= Ri, this.staleLayers |= Ri, this.writeCount++
      }
      clearWrites() {
        const ii = this.writes;
        null !== ii && (this.staleLayers |= ii.layers, ii.ids.clear(), ii.cleared.clear(), ii.layers = 0, ii.from = null)
      }
      dataCleared(ii) {
        var ui;
        return !0 === (null === (ui = this.writes) || void 0 === ui ? void 0 : ui.cleared.has(ii))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ii = this.table.slotWords(),
          ui = this.slot * MU;
        if (this.epoch !== this.table.epoch || ui + MU > ii.length || 0 === ii[ui + 3] || ii[ui + 2] !== this.generation) return this.data = bU, this.dataPtr = 0, bU;
        this.version = ii[ui + 1];
        const Ui = ii[ui + 0],
          ei = ii.buffer;
        return Ui === this.dataPtr && ei === this.dataBuffer || (this.dataPtr = Ui, this.dataBuffer = ei, this.data = this.table.voxelsAt(ei, Ui)), this.data
      }
    }

    function LU(ii, ui) {
      const Ui = ii[ui * Yi.H];
      for (let ei = 0; ei < Yi.H; ei++) {
        const Ri = JU(ei, ui, 0);
        for (let ui = 0; ui < Yi.H; ui++)
          if (ii[Ri + ui] !== Ui) return AU
      }
      return Ui
    }
    const CU = new Uint32Array(0);

    function ie(ii, ui, Ui) {
      return JU(ii & aU, ui & aU, Ui & aU)
    }
    class ue {
      constructor(ii, ui) {
        this.memory = ii, this.apiView = ui, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = CU, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = CU, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ii, ui, Ui, ei, Ri, Wi) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Wi === Yi.Y.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (Wi !== Yi.Y.Stored && Wi !== Yi.Y.Unloaded) throw new zi.d(`ChunkSlot flags ${Wi}`);
        const mi = (0, oU.e)(ii, ui, Ui);
        if (mi < 0) return null;
        if (Wi === Yi.Y.Unloaded) return this.chunks.delete(mi), null;
        const li = this.chunks.get(mi);
        return (null === li || void 0 === li ? void 0 : li.slot) === ei && li.generation === Ri || this.chunks.set(mi, new pU(this, ei, Ri, this.epoch)), void 0 === li ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ii = this.apiView(),
          ui = Yi.v.chunkSlotsPtr(ii, 0),
          Ui = Yi.v.chunkSlotsLen(ii, 0);
        ui === this.slotsPtr && Ui === this.slotsLen || (this.slotsPtr = ui, this.slotsLen = Ui, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ii = this.apiView(),
          ui = Yi.v.walkThroughPtr(ii, 0),
          Ui = Yi.v.walkThroughLen(ii, 0);
        ui === this.walkPtr && Ui === this.walkLen || (this.walkPtr = ui, this.walkLen = Ui, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ii of this.written) ii.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ii = this.memory().buffer;
        var ui;
        ii !== this.slotsBuffer && (this.slotsBuffer = ii, this.slots = null !== (ui = (0, zi.m)(Uint32Array, ii, this.slotsPtr, this.slotsLen * MU, "the chunk directory")) && void 0 !== ui ? ui : CU);
        return this.slots
      }
      voxelsAt(ii, ui) {
        try {
          var Ui;
          return null !== (Ui = (0, zi.m)(Uint16Array, ii, ui, FU, "a chunk's voxels")) && void 0 !== Ui ? Ui : bU
        } catch (ei) {
          if (!(ei instanceof zi.d)) throw ei;
          return this.corruption ??= ei, bU
        }
      }
      chunk(ii, ui, Ui) {
        var ei;
        return null !== (ei = this.chunks.get((0, oU.e)(ii, ui, Ui))) && void 0 !== ei ? ei : null
      }
      isLoaded(ii, ui, Ui) {
        return void 0 !== this.chunkAt(Math.floor(ii), Math.floor(ui), Math.floor(Ui))
      }
      ov(ii, ui, Ui) {
        var ei;
        const Ri = Math.floor(ii),
          Wi = Math.floor(ui),
          mi = Math.floor(Ui),
          li = this.chunkAt(Ri, Wi, mi);
        if (!li) return 0;
        const Gi = ie(Ri, Wi, mi);
        return null !== (ei = li.written(Gi)) && void 0 !== ei ? ei : li.voxelData()[Gi]
      }
      setOverlay(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Wi = this.chunkAt(ii, ui, Ui);
        return !!Wi && (Wi.hasWrites() || this.written.push(Wi), Wi.write(ie(ii, ui, Ui), ei, Ri), !0)
      }
      version(ii, ui, Ui) {
        var ei, Ri;
        return null !== (ei = null === (Ri = this.chunks.get((0, oU.e)(ii, ui, Ui))) || void 0 === Ri ? void 0 : Ri.bii) && void 0 !== ei ? ei : null
      }
      scan(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        const Gi = Yi.H;
        let Ii = 0;
        for (let vi = Math.floor(ui / Gi); vi * Gi < Ri; vi++) {
          const Si = vi * Gi,
            Pi = Math.min(Ri - Si, Gi);
          for (let Ri = Math.floor(ii / Gi); Ri * Gi < ei; Ri++) {
            const Di = Ri * Gi,
              Zi = Math.min(ei - Di, Gi);
            for (let ei = Math.floor(Ui / Gi); ei * Gi < Wi; ei++) {
              const Xi = this.chunks.get((0, oU.e)(Ri, vi, ei));
              if (!Xi) continue;
              const Qi = ei * Gi,
                zi = Math.max(Ui - Qi, 0),
                Yi = Math.min(Wi - Qi, Gi),
                di = Xi.Aii,
                si = Xi.gameVoxels();
              for (let Ui = Math.max(ui - Si, 0); Ui < Pi; Ui++) {
                const ui = di[Ui];
                if (ui === AU || 0 !== mi[ui]) {
                  Ii++;
                  for (let ui = Math.max(ii - Di, 0); ui < Zi; ui++) {
                    const ii = JU(ui, Ui, 0);
                    for (let ei = zi; ei < Yi; ei++) {
                      const Ri = si[ii + ei];
                      0 !== mi[Ri] && li.push(Di + ui, Si + Ui, Qi + ei, Ri)
                    }
                  }
                }
              }
            }
          }
        }
        return Ii
      }
      columnTops(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        ! function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi) {
          const Si = cU.e.HS,
            Pi = Ri - Ui;
          let Di = Pi * (Wi - ei);
          Ii.fill(0, 0, Di);
          for (let Zi = Math.floor((li - 1) / Si);
            (Zi + 1) * Si > mi; Zi--) {
            const Xi = Zi * Si;
            for (let Qi = Math.floor(Ui / Si); Qi * Si < Ri; Qi++) {
              const zi = Qi * Si,
                Yi = Math.max(Ui - zi, 0),
                di = Math.min(Ri - zi, Si);
              for (let Ri = Math.floor(ei / Si); Ri * Si < Wi; Ri++) {
                const si = ii(Qi, Zi, Ri);
                if (!si) continue;
                const Oi = Ri * Si,
                  ti = Math.max(ei - Oi, 0),
                  Ti = Math.min(Wi - Oi, Si),
                  qi = si.Aii,
                  gi = si.XD,
                  ri = gi.data;
                for (let ii = Math.min(li - 1 - Xi, Si - 1); ii >= Math.max(mi - Xi, 0); ii--) {
                  const Ri = qi[ii],
                    Wi = Ri === ui;
                  if (Wi || 0 !== Gi[Ri]) {
                    for (let ui = Yi; ui < di; ui++)
                      for (let mi = ti; mi < Ti; mi++) {
                        const li = (Oi + mi - ei) * Pi + zi + ui - Ui;
                        if (0 !== Ii[li]) continue;
                        const Si = Wi ? ri[gi.index(ui, ii, mi)] : Ri;
                        0 !== Gi[Si] && (Ii[li] = Si, vi[li] = Xi + ii, Di--)
                      }
                    if (0 === Di) return
                  }
                }
              }
            }
          }
        }(((ii, ui, Ui) => {
          var ei;
          return null !== (ei = this.chunks.get((0, oU.e)(ii, ui, Ui))) && void 0 !== ei ? ei : null
        }), AU, ii, ui, Ui, ei, Ri, Wi, mi, li, Gi)
      }
      dataCleared(ii, ui, Ui) {
        var ei;
        const Ri = Math.floor(ii),
          Wi = Math.floor(ui),
          mi = Math.floor(Ui);
        return !0 === (null === (ei = this.chunkAt(Ri, Wi, mi)) || void 0 === ei ? void 0 : ei.dataCleared(ie(Ri, Wi, mi)))
      }
      isWalkThrough(ii) {
        if (!Number.isInteger(ii) || ii < 0 || ii > 65535) return !1;
        const ui = this.walkWords(),
          Ui = ii >>> 5;
        return Ui < ui.length && 1 === (ui[Ui] >>> (31 & ii) & 1)
      }
      walkWords() {
        const ii = this.memory().buffer;
        var ui;
        ii !== this.walkBuffer && (this.walkBuffer = ii, this.walk = null !== (ui = (0, zi.m)(Uint32Array, ii, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ui ? ui : CU);
        return this.walk
      }
      chunkAt(ii, ui, Ui) {
        if ((0 | ii) !== ii || (0 | ui) !== ui || (0 | Ui) !== Ui) return;
        const ei = (0, oU.e)(ii >> xU, ui >> xU, Ui >> xU);
        return ei !== this.lastKey && (this.lastKey = ei, this.lastChunk = this.chunks.get(ei)), this.lastChunk
      }
    }
    var Ue = Ui(45319),
      ee = Ui(54297),
      Re = Ui(10003),
      We = Ui(54304);
    const me = {
        uv: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(mi.lc.map((ii => [ii, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(mi.lc.map((ii => [ii, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      le = {
        [Vi.d.WOOD]: {},
        [Vi.d.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Vi.d.SPEED]: {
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
      Ge = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Ie = {
        uv: 2.5,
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
        steering: Ge
      },
      ve = {
        ...Ge,
        gripStrength: 5,
        turnRate: 2.2
      },
      Se = {
        uv: 3,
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
        steering: ve,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Pe(ii, ui) {
      return {
        ...Se,
        speedMultiplier: ui,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: ii
        },
        horizontalBounciness: 0,
        steering: {
          ...ve,
          turnRate: 1.65
        }
      }
    }
    const De = {
      [Vi.e.KART]: {},
      [Vi.e.OFF_ROADER]: Se,
      [Vi.e.CAR]: {
        uv: 2.75,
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
          ...Ge,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((ii => [ii, .6])))
      },
      [Vi.e.GOLD_MINING_DRILL]: Pe("Gold Mining Drill", 5),
      [Vi.e.IRON_MINING_DRILL]: Pe("Iron Mining Drill", 4),
      [Vi.e.DIAMOND_MINING_DRILL]: Pe("Diamond Mining Drill", 6),
      [Vi.e.MOONSTONE_MINING_DRILL]: Pe("Moonstone Mining Drill", 7),
      [Vi.e.ARMORED_CAR]: {
        uv: 4.5,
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
          ...Ge,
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

    function Ze(ii) {
      return {
        model: "cameraDirection",
        maxSpeed: ii,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Xe = {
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
          activeMovementType: Vi.j.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Ze(13)
      },
      Qe = {
        [Vi.i.WOOD]: {},
        [Vi.i.IRON]: {
          airborneMovement: Ze(17)
        },
        [Vi.i.GOLD]: {
          airborneMovement: Ze(21)
        },
        [Vi.i.DIAMOND]: {
          airborneMovement: Ze(25)
        }
      },
      ze = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...de("Red"),
        airborneMode: {
          activeMovementType: Vi.j.FLOATING,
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
      Ye = {
        [Vi.b.YELLOW]: de("Yellow"),
        [Vi.b.WHITE]: de("White"),
        [Vi.b.RED]: de("Red"),
        [Vi.b.PURPLE]: de("Purple"),
        [Vi.b.PINK]: de("Pink"),
        [Vi.b.ORANGE]: de("Orange"),
        [Vi.b.MAGENTA]: de("Magenta"),
        [Vi.b.LIME]: de("Lime"),
        [Vi.b.LIGHT_GRAY]: de("Light Gray"),
        [Vi.b.LIGHT_BLUE]: de("Light Blue"),
        [Vi.b.GREEN]: de("Green"),
        [Vi.b.GRAY]: de("Gray"),
        [Vi.b.CYAN]: de("Cyan"),
        [Vi.b.BROWN]: de("Brown"),
        [Vi.b.BLUE]: de("Blue"),
        [Vi.b.BLACK]: de("Black")
      };

    function de(ii) {
      return {
        effect: {
          name: "Floating",
          icon: `${ii} Balloon`,
          duration: 16e3
        }
      }
    }
    const se = {
      [Vi.o.ROTATION_1]: {
        fixedHeading: 0
      },
      [Vi.o.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Vi.o.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Vi.o.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Oe = function(ii) {
      return ii[ii.Unset = 0] = "Unset", ii[ii.Off = 1] = "Off", ii[ii.On = 2] = "On", ii
    }(Oe || {});
    class te {
      constructor(ii, ui) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...We.e,
          ...ii
        };
        const Ui = {};
        for (const Gi in ui) {
          const ii = Number(Gi);
          Ui[ii] = {
            ...this.baseSettings,
            ...ui[ii]
          }
        }
        this.tierSettings = {
          ...Ui
        };
        const ei = {},
          Ri = {};
        for (const Gi in this.baseSettings) {
          const ii = this.baseSettings[Gi];
          if ("number" !== typeof ii) continue;
          let ui = ii,
            Ui = ii;
          for (const ei in this.tierSettings) {
            const ii = this.tierSettings[ei][Gi];
            "number" === typeof ii && (ii > Ui && (Ui = ii), ii < ui && (ui = ii))
          }
          ei[Gi] = ui, Ri[Gi] = Ui
        }
        this.minSettings = {
          ...ei
        }, this.maxSettings = {
          ...Ri
        };
        const Wi = this.buildTierLookups((ii => ii.speedMultiplierByBlock), Te),
          mi = this.buildTierLookups((ii => ii.canAutoStepByBlock), qe);
        this.baseBlockLookups = {
          speedMultiplier: Wi.base,
          canAutoStep: mi.base
        };
        const li = {};
        for (const Gi in this.tierSettings) {
          const ii = Number(Gi);
          li[ii] = {
            speedMultiplier: Wi.tiers[ii],
            canAutoStep: mi.tiers[ii]
          }
        }
        this.tierBlockLookups = li
      }
      getAllSettingsForTier(ii) {
        return null === ii ? this.baseSettings : this.tierSettings[ii]
      }
      getBlockLookupsForTier(ii) {
        return null === ii ? this.baseBlockLookups : this.tierBlockLookups[ii]
      }
      getMinSetting(ii) {
        return this.minSettings[ii]
      }
      getMaxSetting(ii) {
        return this.maxSettings[ii]
      }
      buildTierLookups(ii, ui) {
        const Ui = ii(this.baseSettings),
          ei = ui(Ui),
          Ri = {};
        for (const Wi in this.tierSettings) {
          const mi = Number(Wi),
            li = ii(this.tierSettings[mi]);
          Ri[mi] = li === Ui ? ei : ui(li)
        }
        return {
          base: ei,
          tiers: Ri
        }
      }
    }

    function Te(ii) {
      return (0, mi.qc)(ii) ? null : (0, mi.Q)(Re.u, (ui => {
        var Ui;
        return null !== (Ui = ii[(0, Re.j)(ui)]) && void 0 !== Ui ? Ui : 1
      }), Float64Array)
    }

    function qe(ii) {
      return (0, mi.qc)(ii) ? null : (0, mi.Q)(Re.u, (ui => {
        const Ui = ii[(0, Re.j)(ui)];
        return void 0 === Ui ? Oe.Unset : Ui ? Oe.On : Oe.Off
      }), Uint8Array)
    }
    const he = {
      [Vi.n.DEFAULT]: new te(We.e, {}),
      [Vi.n.BOAT]: new te(me, le),
      [Vi.n.GLIDER]: new te(Xe, Qe),
      [Vi.n.BALLOON]: new te(ze, Ye),
      [Vi.n.SLEEPING]: new te({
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
      }, se),
      [Vi.n.RIDING_MOB]: new te({
        uv: 1,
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
      [Vi.n.CAR]: new te(Ie, De),
      [Vi.n.HOVERCRAFT]: new te({
        uv: .5,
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
    const ge = (0, Re.q)("Water"),
      re = (0, Re.q)("Lava"),
      ke = ((0, Re.q)("Air"), (0, Re.q)("River Water"), {
        physicsState: {
          type: Vi.n.CAR,
          tier: Vi.e.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      je = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function ne(ii, ui, Ui) {
      return {
        meshItemName: `INTERNAL_MESH_${ii}`,
        physicsState: {
          type: Vi.n.CAR,
          tier: ui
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
            icon: ii
          },
          ...Ui
        }
      }
    }
    const Ve = (He = Vi.n.CAR, Ee = Vi.e.OFF_ROADER, he[He].getAllSettingsForTier(Ee));
    var He, Ee;
    const fe = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: Vi.n.BOAT,
          tier: Vi.d.WOOD
        },
        validBlockIds: [ge, re],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: Vi.n.BOAT,
          tier: Vi.d.OBSIDIAN
        },
        validBlockIds: [ge, re],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: Vi.n.BOAT,
          tier: Vi.d.SPEED
        },
        validBlockIds: [ge],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: Vi.n.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...ke,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: Vi.n.CAR,
          tier: Vi.e.OFF_ROADER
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
        ...je,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: Vi.n.CAR,
          tier: Vi.e.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...je,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: Vi.n.CAR,
          tier: Vi.e.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...je,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: Vi.n.CAR,
          tier: Vi.e.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...je,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: Vi.n.CAR,
          tier: Vi.e.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: Vi.n.CAR,
          tier: Vi.e.ARMORED_CAR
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
          type: Vi.n.CAR,
          tier: Vi.e.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": ne("City Mini", Vi.e.CAR),
      "Muscle Car": ne("Muscle Car", Vi.e.CAR),
      "Police Car": ne("Police Car", Vi.e.CAR),
      "F1 Racer": ne("F1 Racer", Vi.e.KART),
      Truck: ne("Truck", Vi.e.ARMORED_CAR),
      "Monster Truck": ne("Monster Truck", Vi.e.OFF_ROADER),
      "Amphibious Buggy": {
        ...ne("Amphibious Buggy", Vi.e.OFF_ROADER, {
          uv: .5,
          jumpMultiplier: .5 * Ve.jumpMultiplier / Ve.uv,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...Ve.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: ne("Motorcycle", Vi.e.KART)
    };
    Object.values(fe).map((ii => ii.meshItemName));
    const Ne = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      ye = {
        "Yellow Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.YELLOW
          }
        },
        "White Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.WHITE
          }
        },
        "Red Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.RED
          }
        },
        "Purple Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.PURPLE
          }
        },
        "Pink Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.PINK
          }
        },
        "Orange Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.LIME
          }
        },
        "Light Gray Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.GREEN
          }
        },
        "Gray Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.GRAY
          }
        },
        "Cyan Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.CYAN
          }
        },
        "Brown Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.BROWN
          }
        },
        "Blue Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.BLUE
          }
        },
        "Black Balloon": {
          ...Ne,
          physicsState: {
            type: Vi.n.BALLOON,
            tier: Vi.b.BLACK
          }
        }
      };
    const Ke = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      ce = {
        "Wood Hang Glider": {
          ...Ke,
          physicsState: {
            type: Vi.n.GLIDER,
            tier: Vi.i.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Ke,
          physicsState: {
            type: Vi.n.GLIDER,
            tier: Vi.i.IRON
          }
        },
        "Gold Hang Glider": {
          ...Ke,
          physicsState: {
            type: Vi.n.GLIDER,
            tier: Vi.i.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Ke,
          physicsState: {
            type: Vi.n.GLIDER,
            tier: Vi.i.DIAMOND
          }
        }
      };
    const oe = new Set(Object.values(ye).map((ii => ii.physicsState.type))),
      Fe = new Set(Object.values(ce).map((ii => ii.physicsState.type)));

    function xe(ii) {
      return ii === Vi.n.DEFAULT || function(ii) {
        return oe.has(ii) || Fe.has(ii)
      }(ii)
    }
    var ae = Ui(22),
      Ae = Ui(45326),
      Me = Ui(42363),
      be = Ui(39235),
      Je = Ui(45332);
    const we = {
        now: () => performance.now(),
        after: (ii, ui) => {
          const Ui = setTimeout(ui, ii);
          return () => {
            clearTimeout(Ui)
          }
        }
      },
      Be = Je.e / Je.j * 1e3 + 200;
    class pe {
      constructor(ii, ui, Ui) {
        this.send = ii, this.isSuspended = ui, this.clock = Ui, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ii, ui) {
        const Ui = (0, Je.l)(ii, ui);
        null !== Ui && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ii)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Ui,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Ui))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Je.e || this.clock.now() - this.sentAt[0] >= Be
      }
      sendNow(ii) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Je.e && this.sentAt.shift(), this.send(ii)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Je.i) return;
        const ii = this.held.map((ii => {
          let {
            message: ui
          } = ii;
          return ui.mI
        }));
        this.held.length = 0, console.warn(`Dropping ${ii.length} game messages, the oldest held over ${Je.i} ms: ${JSON.stringify(ii)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ii = this.isSuspended() ? 250 : this.sentAt[0] + Be - this.clock.now();
        this.cancelFlush = this.clock.after(ii, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ii = this.held[0];
            this.held.shift(), this.sendNow(ii.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var Le = Ui(4616),
      Ce = Ui.n(Le);
    const iR = [1, 1, 1];

    function uR(ii) {
      if (!ii) return [...iR];
      try {
        const [ui, Ui, ei] = Ce()(ii).rgb().array();
        return [ui / 255, Ui / 255, ei / 255]
      } catch (ui) {
        return console.warn(`Invalid groundArrowPath colour "${ii}":`, ui), [...iR]
      }
    }
    var UR = Ui(8195),
      eR = Ui(952);
    const RR = {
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
      WR = new Map,
      mR = new WeakMap;

    function lR(ii, ui) {
      let {
        howl: Ui,
        id: ei,
        restore: Ri,
        input: Wi,
        masterGain: mi
      } = ui;
      Ui.off("stop", Ri, ei), Ui.off("end", Ri, ei), mR.delete(ii), ii.disconnect(Wi), ii.connect(mi)
    }

    function GR(ii, ui, Ui) {
      const ei = WR.get(Ui);
      if ((null === ei || void 0 === ei ? void 0 : ei.context) === ii) return ei;
      const {
        hz: Ri,
        dry: Wi,
        wet: mi
      } = RR[Ui], li = ii.createBiquadFilter();
      li.type = "lowpass", li.frequency.value = Ri;
      const Gi = ii.createGain();
      if (Gi.gain.value = Wi, li.connect(Gi).connect(ui), mi > 0) {
        const Ui = ii.createConvolver();
        Ui.buffer = function(ii) {
          const ui = Math.round(2.2 * ii.sampleRate),
            Ui = ii.createBuffer(2, ui, ii.sampleRate);
          for (let ei = 0; ei < 2; ei++) {
            const ii = Ui.getChannelData(ei);
            for (let Ui = 0; Ui < ui; Ui++) ii[Ui] = (2 * Math.random() - 1) * (1 - Ui / ui) ** 3
          }
          return Ui
        }(ii);
        const ei = ii.createGain();
        ei.gain.value = mi, li.connect(Ui).connect(ei).connect(ui)
      }
      return WR.set(Ui, li), li
    }
    var IR = Ui(39041);
    const vR = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      SR = [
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
      PR = SR.map((ii => {
        let [ui] = ii;
        return ui
      })),
      DR = Uint8Array.from(SR, (ii => {
        let [, ui] = ii;
        return ui
      })),
      ZR = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      XR = 8,
      QR = [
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
    var zR = Ui(13794),
      YR = Ui(39015),
      dR = Ui(1653),
      sR = Ui(42381);
    const OR = "waterEnter",
      tR = "waterDive",
      TR = "waterSwim",
      qR = "waterUnder",
      hR = "waterMove",
      gR = "waterBubble",
      rR = [qR, hR],
      kR = [OR, tR, TR, gR, ...rR];

    function jR(ii, ui) {
      const Ui = ii.getDurationMs();
      return Ui > 0 ? ii.loudness * Math.max(0, 1 - (ui - ii.startMs) / Ui) : 0
    }
    class nR {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ii, this.maxPerGroup = ui, this.voices = []
      }
      admit(ii) {
        if (this.voices = this.voices.filter((ii => ii.isAlive())), null !== ii.group) {
          const ui = this.voices.filter((ui => ui.group === ii.group));
          if (ui.length >= this.maxPerGroup && !this.dropLeastWorth(ui, ii)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ii)) && (this.voices.push(ii), !0)
      }
      dropLeastWorth(ii, ui) {
        let Ui = null,
          ei = 1 / 0;
        for (const Ri of ii) {
          if (!Ri.canStop()) continue;
          const ii = jR(Ri, ui.startMs);
          ii < ei && (Ui = Ri, ei = ii)
        }
        return !(!Ui || ui.loudness < ei) && (this.voices.splice(this.voices.indexOf(Ui), 1), Ui.stop(), !0)
      }
    }
    class VR {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eR.f;
        this.sound = ii, this.onError = ui, this.idle = Ui, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ii => {
          this.cancelIdle = null;
          try {
            if (ii.timeRemaining() >= 1) {
              let ii = this.queue.shift();
              for (; void 0 !== ii && !this.load(ii);) ii = this.queue.shift()
            }
          } catch (ui) {
            this.onError(ui)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ii) {
        const ui = [...ii].sort(((ii, ui) => ii - ui));
        for (const Ui of ui) this.asked.has(Ui) || (this.asked.add(Ui), this.queue.push(Ui));
        this.schedule()
      }
      cancel() {
        var ii;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ii = this.cancelIdle) || void 0 === ii || ii.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ii) {
        const ui = this.sound(ii, !1),
          Ui = this.sound(ii, !0),
          [ei, Ri] = "unloaded" === ui.state() && "unloaded" !== Ui.state() ? [Ui, ui] : [ui, Ui],
          Wi = this.gen,
          mi = () => {
            try {
              Wi === this.gen && "unloaded" === Ri.state() && Ri.load()
            } catch (ii) {
              this.onError(ii)
            }
          },
          li = ei.state();
        return "unloaded" === li ? (ei.once("load", mi), ei.load(), !0) : "unloaded" === Ri.state() && ("loading" === li ? (ei.once("load", mi), !1) : (Ri.load(), !0))
      }
    }
    var HR = Ui(44111);

    function ER(ii) {
      var ui;
      const Ui = function(ii) {
        let ui = 0,
          Ui = PR.length;
        for (; ui < Ui;) {
          const ei = ui + Ui >>> 1;
          PR[ei] < ii ? ui = ei + 1 : Ui = ei
        }
        return ui
      }(ii);
      if ("" === ii || null === (ui = PR[Ui]) || void 0 === ui || !ui.startsWith(ii)) return null;
      if (PR[Ui] === ii) return [Ui, 1];
      let ei = Ui + 1;
      for (; ei < PR.length && PR[ei].startsWith(ii);) ei++;
      return [Ui, ei - Ui]
    }

    function fR(ii) {
      let [ui, Ui] = ii, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Ui ? ui : ui + Math.floor(ei() * Ui)
    }

    function NR(ii) {
      for (const ui of QR)
        if (ui[0] <= ii && ii < ui[0] + ui[1]) return ui;
      return null
    }

    function yR(ii) {
      const ui = [];
      for (const Ui of ii) {
        const ii = ER(Ui);
        if (null !== ii)
          for (let Ui = ii[0]; Ui < ii[0] + ii[1]; Ui++) ui.push(Ui)
      }
      return ui
    }

    function KR(ii) {
      const ui = [];
      for (let Ui = 0; Ui < DR.length; Ui++) DR[Ui] === ii && ui.push(Ui);
      return ui
    }
    const cR = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      oR = cU.e.oD * cU.e.playerEyeToHeightRatio,
      FR = [0, 0, -1, 0, 1, 0],
      xR = vR.indexOf("note");

    function aR(ii) {
      return ii >= 0 ? Math.min(1, ii) : 0
    }
    class AR {
      constructor(ii, ui, Ui, ei, Ri) {
        this.group = ii, this.loudness = ui, this.startMs = Ui, this.howl = ei, this.host = Ri, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ii = this.host.alive(this.id);
        return ii ? 1e3 * this.howl.duration(this.id) / ii.rate : 0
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
    class MR {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          ei = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ii, this.listener = ui, this.now = Ui, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new nR, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ii => this.aliveVoice(ii),
          started: ii => this.started.has(ii),
          drop: ii => {
            var ui;
            null === (ui = this.live.get(ii)) || void 0 === ui || ui.howl.stop(ii), this.forget(ii)
          }
        }, this.handlers = {
          playSound: (ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) => {
            if (ei >= PR.length) return;
            const Ii = 0 !== (Ri & Yi.Td.Loop);
            (0, dR.q)("audio") && PR[ei].startsWith("water") && (0, dR.m)("audio", `water: play ${PR[ei]} volume ${mi.toFixed(2)}${Ii?" loop":""}${Ri&Yi.Td.TwoD?"":" spatial (not the local player's)"}`), Ri & Yi.Td.TwoD ? this.start(ei, !1, mi, Wi, li, Ii, NR(ei)) : this.startSpatial(ei, mi, Wi, li, Ii, ii, ui, Ui, Gi, this.earDistSq(ii, ui, Ui), NR(ei))
          },
          soundPos: (ii, ui, Ui, ei) => {
            const Ri = this.core.get(ei);
            var Wi;
            void 0 !== Ri && (null === (Wi = this.live.get(Ri)) || void 0 === Wi || Wi.howl.pos(Ui, ui, ii, Ri))
          },
          soundSet: (ii, ui, Ui, ei) => {
            const Ri = this.core.get(ii),
              Wi = void 0 === Ri ? void 0 : this.live.get(Ri);
            void 0 !== Ri && Wi && (this.setRel(Ri, ui), Wi.rate = Ui, Wi.howl.rate(Ui, Ri), Wi.spatial && Wi.howl.pannerAttr({
              refDistance: ei
            }, Ri))
          },
          soundFade: (ii, ui, Ui, ei) => {
            const Ri = this.core.get(ii);
            void 0 !== Ri && this.fade(Ri, ui, Ui, 0 !== (ei & Yi.Qd.StopAfter))
          },
          soundStop: ii => {
            const ui = this.core.get(ii);
            var Ui;
            void 0 !== ui && (null === (Ui = this.live.get(ui)) || void 0 === Ui || Ui.howl.stop(ui), this.forget(ui))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new VR(((ii, ui) => this.howl(ii, ui)), (ii => {
          this.errors++, console.error("Audio preload failed", ii)
        }), ei)
      }
      preload(ii) {
        this.loader.preload(ii)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ii = 0; ii < PR.length; ii++) {
          if (YR.d.has(vR[DR[ii]])) continue;
          const ui = [];
          for (const Ui of [!1, !0]) {
            const ei = bR(ii, Ui),
              Ri = this.howls.get(ei);
            void 0 !== Ri && "loading" !== Ri.state() && ui.push({
              key: ei,
              howl: Ri
            })
          }
          if (ui.some((ii => {
              let {
                howl: ui
              } = ii;
              return "loaded" === ui.state()
            })))
            for (const {
                key: ii,
                howl: Ui
              }
              of ui) this.howls.delete(ii), "loaded" === Ui.state() ? (0, zR.f)(Ui) : Ui.unload()
        }
      }
      onAudioEvent(ii, ui, Ui, ei) {
        if (ii < Yi.n.PlaySound || ii > Yi.n.SoundReset) return !1;
        try {
          return (0, Yi.be)(ii, ui, Ui, ei, this.handlers)
        } catch (Ri) {
          return this.errors++, console.error("Audio event failed", Ri), !0
        }
      }
      applyListener(ii) {
        const ui = 0 !== Yi.z.underwater(ii, 0);
        ui !== this.underwater && (this.underwater = ui, this.listener.muffle(ui));
        const Ui = 0 !== Yi.z.waterNear(ii, 0);
        if (Ui !== this.waterNear && (this.waterNear = Ui, Ui)) try {
          for (const ii of yR(rR)) {
            const ui = this.howl(ii, !1);
            "unloaded" === ui.state() && ui.load()
          }
        } catch (Wi) {
          this.errors++, console.error("Audio preload failed", Wi)
        }
        const ei = this.nextPose;
        for (let mi = 0; mi < 3; mi++) ei[2 - mi] = Yi.z.listener(ii, 0, mi), ei[5 - mi] = Yi.z.forward(ii, 0, mi), ei[8 - mi] = Yi.z.up(ii, 0, mi);
        0 === ei[3] && 0 === ei[4] && 0 === ei[5] && ei.set(this.posed ? this.pose.subarray(3) : FR, 3);
        for (let mi = 0; mi < 9; mi++)
          if (!Number.isFinite(ei[mi])) return;
        const Ri = this.pose;
        if (this.posed) {
          let ii = !0;
          for (let ui = 0; ui < 9 && ii; ui++) ii = ei[ui] === Ri[ui];
          if (ii) return
        }
        this.listener.apply(ei) && (Ri.set(ei), this.posed = !0)
      }
      playGame(ii, ui, Ui, ei, Ri, Wi, mi) {
        const li = ER(ii);
        if (null === li) return HR.b;
        const Gi = fR(li),
          Ii = li[1] > 1 ? li : null;
        if (!Ui) {
          const {
            howl: ii,
            id: Ui
          } = this.start(Gi, !1, ui, 0, 1, mi, Ii);
          return this.gameSound(ii, Ui, !1)
        }
        const vi = Ui[0],
          Si = Ui[1] + oR,
          Pi = Ui[2];
        if (!Number.isFinite(vi) || !Number.isFinite(Si) || !Number.isFinite(Pi)) return HR.b;
        let Di;
        if (ei) {
          const ii = vi - ei[0],
            ui = Si - ei[1],
            Ui = Pi - ei[2];
          if (Di = ii * ii + ui * ui + Ui * Ui, Di > Ri * Ri) return HR.b
        } else Di = this.earDistSq(vi, Si, Pi);
        const Zi = this.startSpatial(Gi, ui, 0, 1, mi, vi, Si, Pi, Wi, Di, Ii);
        return Zi ? this.gameSound(Zi.howl, Zi.id, !0) : HR.b
      }
      setMaster(ii, ui) {
        this.level = aR(ii);
        const Ui = ui ? this.level : 0;
        if (Ui !== this.master) {
          this.master = Ui;
          for (const [ii, ui] of this.live) ui.fadeMs = 0, ui.gain = ui.rel * this.master, (0, zR.c)(ui.howl, ui.gain, ii)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const ui of [...this.core.values()]) {
          var ii;
          null === (ii = this.live.get(ui)) || void 0 === ii || ii.howl.stop(ui)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ii, ui] of [...this.live]) ui.howl.stop(ii), this.forget(ii);
        this.core.clear()
      }
      gameSound(ii, ui, Ui) {
        const ei = {
          stop: () => (this.live.has(ui) && ii.stop(ui), ei),
          fade: (ii, Ui, Ri) => {
            var Wi, mi;
            const li = this.level > 0 ? Ui / this.level : Ui > 0 && null !== (Wi = null === (mi = this.live.get(ui)) || void 0 === mi ? void 0 : mi.rel) && void 0 !== Wi ? Wi : 0;
            return this.fade(ui, li, Ri, !1), ei
          },
          rate: Ui => {
            const Ri = this.live.get(ui);
            return Ri && (Ri.rate = function(ii) {
              return ii > 0 && ii < 1 / 0 ? ii : 1
            }(Ui), ii.rate(Ri.rate, ui)), ei
          },
          getVolume: () => {
            var ii, Ui;
            return (null !== (ii = null === (Ui = this.live.get(ui)) || void 0 === Ui ? void 0 : Ui.rel) && void 0 !== ii ? ii : 0) * this.level
          },
          getRelativeVolume: () => {
            var ii, Ui;
            return null !== (ii = null === (Ui = this.live.get(ui)) || void 0 === Ui ? void 0 : Ui.rel) && void 0 !== ii ? ii : 0
          },
          setRelativeVolume: ii => (this.setRel(ui, ii), ei),
          setPannerAttr: Ri => {
            if (Ui && this.live.has(ui)) {
              const Ui = {
                ...cR,
                refDistance: 3
              };
              for (const [ii, ui] of Object.entries(Ri)) "number" !== typeof ui && "string" !== typeof ui || (Ui[ii] = ui);
              ii.pannerAttr({
                coneOuterAngle: Ui.coneOuterAngle
              }, ui), ii.pannerAttr(Ui, ui)
            }
            return ei
          },
          setPosition: Ri => (Ui && this.live.has(ui) && Number.isFinite(Ri[0] + Ri[1] + Ri[2]) && ii.pos(Ri[2], Ri[1], Ri[0], ui), ei),
          setMuffle: Ui => (this.live.has(ui) && this.listener.muffleSound(ii, ui, Ui), ei)
        };
        return ei
      }
      startSpatial(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi) {
        const Si = this.howl(ii, !0);
        let Pi = null;
        if (!Ri) {
          if (this.failed.has(Si)) return null;
          const Ui = DR[ii] === xR ? null : (Di = PR[ii]).replace(/[_\-\s]*\d+$/, "") || Di,
            ei = function(ii, ui, Ui) {
              return Ui <= 0 ? 0 : ii * Ui / Math.max(ui, Ui)
            }(aR(ui), Math.sqrt(Ii), Gi);
          if (Pi = new AR(Ui, ei, this.now(), Si, this.voiceHost), !this.voices.admit(Pi)) return null
        }
        var Di;
        this.loadOnFirstPlay(Si, vi, !0);
        const Zi = function(ii, ui, Ui, ei, Ri) {
          if ("loaded" !== ii.state() || 0 !== ii._queue.length || !Number.isFinite(ui + Ui + ei)) return Ri();
          ii._pos = [ei, Ui, ui];
          try {
            return Ri()
          } finally {
            ii._pos = null
          }
        }(Si, Wi, mi, li, (() => this.start(ii, !0, ui, Ui, ei, Ri, vi)));
        return Pi && (Pi.id = Zi.id, Pi.direct = "loaded" === Si.state() && !Si._playLock), Si.pannerAttr({
          coneOuterAngle: 360
        }, Zi.id), Si.pannerAttr({
          ...cR,
          refDistance: Gi
        }, Zi.id), Si.pos(li, mi, Wi, Zi.id), !Ri && this.posed && (0, sR.e)() && (0, sR.d)(vR[DR[ii]], PR[ii], Wi - this.pose[2], li - this.pose[0]), Zi
      }
      aliveVoice(ii) {
        const ui = this.live.get(ii);
        if (!ui) return;
        const Ui = ui.howl._soundById(ii);
        if (Ui && !Ui._ended) return ui;
        this.forget(ii)
      }
      earDistSq(ii, ui, Ui) {
        if (!this.posed) return 0;
        const ei = ii - this.pose[2],
          Ri = ui - this.pose[1],
          Wi = Ui - this.pose[0];
        return ei * ei + Ri * Ri + Wi * Wi
      }
      start(ii, ui, Ui, ei, Ri, Wi, mi) {
        const li = aR(Ui),
          Gi = this.howl(ii, ui);
        this.loadOnFirstPlay(Gi, mi, ui);
        const Ii = Gi.play(zR.b),
          vi = li * this.master;
        return (0, zR.c)(Gi, vi, Ii), this.live.set(Ii, {
          howl: Gi,
          rel: li,
          gain: vi,
          fadeFrom: vi,
          fadeAt: 0,
          fadeMs: 0,
          rate: Ri,
          handle: ei,
          spatial: ui,
          stopTimer: void 0
        }), 0 !== ei && this.core.set(ei, Ii), 1 !== Ri && Gi.rate(Ri, Ii), Wi && Gi.loop(!0, Ii), {
          howl: Gi,
          id: Ii
        }
      }
      loadOnFirstPlay(ii, ui, Ui) {
        "unloaded" === ii.state() && (ii.load(), null !== ui && this.loadPick(ui, Ui))
      }
      loadPick(ii, ui) {
        let [Ui, ei] = ii;
        for (let Wi = Ui; Wi < Ui + ei; Wi++) {
          var Ri;
          const ii = this.howl(Wi, ui);
          "unloaded" === ii.state() && "loading" !== (null === (Ri = this.howls.get(bR(Wi, !ui))) || void 0 === Ri ? void 0 : Ri.state()) && ii.load()
        }
      }
      howl(ii, ui) {
        const Ui = bR(ii, ui);
        let ei = this.howls.get(Ui);
        if (!ei) {
          const Ri = this.createHowl(PR[ii], ui);
          Ri.on("end", (ii => {
            Ri.loop(ii) || this.forget(ii)
          })), Ri.on("stop", (ii => {
            this.forget(ii)
          })), Ri.on("play", (ii => {
            this.live.has(ii) && this.started.add(ii)
          })), Ri.on("loaderror", (ii => {
            if ("loaded" !== Ri.state()) {
              this.failed.add(Ri);
              for (const [ii, ui] of this.live) ui.howl === Ri && this.forget(ii)
            } else "number" === typeof ii && this.forget(ii)
          })), this.howls.set(Ui, Ri), ei = Ri
        }
        return ei
      }
      setRel(ii, ui) {
        const Ui = this.live.get(ii);
        Ui && (JR(Ui), Ui.fadeMs = 0, Ui.rel = aR(ui), Ui.gain = Ui.rel * this.master, (0, zR.c)(Ui.howl, Ui.gain, ii))
      }
      fade(ii, ui, Ui, ei) {
        const Ri = this.live.get(ii);
        if (!Ri) return;
        JR(Ri);
        const {
          howl: Wi
        } = Ri, mi = this.gainNow(Ri);
        Ri.rel = aR(ui), Ri.gain = Ri.rel * this.master;
        const li = Ui > 0 ? Math.min(Ui, 65535) : 0,
          Gi = "loaded" !== Wi.state() || Wi._playLock,
          Ii = 0 === li || mi === Ri.gain || Gi && Wi._queue.some((ii => "fade" === ii.event));
        Ri.fadeMs = Ii ? 0 : li, Ii ? (0, zR.c)(Wi, Ri.gain, ii) : (Ri.fadeFrom = mi, Ri.fadeAt = this.now(), Wi.fade(mi, Ri.gain, li, ii)), ei && (Ii ? Wi.stop(ii) : Ri.stopTimer = setTimeout((() => {
          Ri.stopTimer = void 0, Wi.stop(ii)
        }), li))
      }
      gainNow(ii) {
        if (ii.fadeMs > 0) {
          const ui = (this.now() - ii.fadeAt) / ii.fadeMs;
          if (ui < 1) return ii.fadeFrom + (ii.gain - ii.fadeFrom) * Math.max(0, ui);
          ii.fadeMs = 0
        }
        return ii.gain
      }
      forget(ii) {
        this.started.delete(ii);
        const ui = this.live.get(ii);
        ui && (JR(ui), this.live.delete(ii), 0 !== ui.handle && this.core.get(ui.handle) === ii && this.core.delete(ui.handle))
      }
    }

    function bR(ii, ui) {
      return 2 * ii + (ui ? 1 : 0)
    }

    function JR(ii) {
      void 0 !== ii.stopTimer && (clearTimeout(ii.stopTimer), ii.stopTimer = void 0)
    }
    var wR = Ui(43937);

    function BR(ii, ui) {
      return ui.set(ii), ui
    }
    class pR {
      constructor(ii, ui, Ui, ei) {
        this.key = ii, this.model = ui, this.host = ei, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Qy = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.JD = !1, this.capacity = Math.max(1, Math.ceil(Ui)), this.records = new Float32Array(this.capacity * Ue.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Yi.rc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(ei.cmd())
      }
      setOrigin(ii, ui, Ui) {
        this.origin[0] = ii, this.origin[1] = ui, this.origin[2] = Ui
      }
      markDirty(ii) {
        !this.JD && ii >= 0 && ii < this.capacity && ii < Yi.rc.Max && this.iN(ii, ii + 1)
      }
      commit(ii) {
        if (this.JD) return;
        (ii = Math.min(Math.max(Math.floor(ii), 0), this.capacity, Yi.rc.Max)) > this.count && this.iN(this.count, ii), this.count = ii;
        const {
          origin: ui,
          sentOrigin: Ui,
          dirtyList: ei
        } = this, Ri = this.Qy !== ii, Wi = Ui[0] !== ui[0] || Ui[1] !== ui[1] || Ui[2] !== ui[2];
        if (0 === ei.length && !Ri && !Wi) return;
        const mi = this.host.cmd();
        if (!mi || !this.make(mi)) return;
        const li = ei.length,
          {
            records: Gi,
            tailView: Ii
          } = this;
        for (let vi = 0; vi < li; vi++) {
          const ii = ei[vi],
            ui = ii * Ue.c,
            Ui = vi * Yi.rc.Bytes,
            Ri = 0 !== Gi[ui + Ue.d] ? Yi.rc.Hidden : 0;
          Ii.setUint32(Ui, (ii | Ri) >>> 0, !0), Ii.setFloat32(Ui + 4, Gi[ui], !0), Ii.setFloat32(Ui + 8, Gi[ui + 1], !0), Ii.setFloat32(Ui + 12, Gi[ui + 2], !0)
        }
        if ((0, Yi.De)(mi, 0, this.key, ii, ui, li, this.tailOf(li))) {
          for (let ii = 0; ii < li; ii++) this.isDirty[ei[ii]] = 0;
          ei.length = 0, this.Qy = ii, Ui[0] = ui[0], Ui[1] = ui[1], Ui[2] = ui[2]
        }
      }
      grow(ii) {
        (ii = Math.ceil(ii)) <= this.capacity || this.JD || (this.records = BR(this.records, new Float32Array(ii * Ue.c)), this.isDirty = BR(this.isDirty, new Uint8Array(ii)), this.tail = new Uint8Array(ii * Yi.rc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ii)
      }
      dispose() {
        this.JD || (this.JD = !0, this.host.JD(this, this.made ? this.key : null))
      }
      make(ii) {
        if (!this.made && ii) {
          const {
            item: ui,
            scale: Ui,
            yaw: ei
          } = this.model;
          this.made = (0, Yi.Je)(ii, 0, this.key, ui, Ui, ei)
        }
        return this.made
      }
      tailOf(ii) {
        const ui = ii * Yi.rc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === ui || (this.tailCut = this.tail.subarray(0, ui)), this.tailCut
      }
      iN(ii, ui) {
        const {
          dirtyList: Ui,
          isDirty: ei
        } = this;
        for (let Ri = ii; Ri < ui; Ri++) 0 === ei[Ri] && (ei[Ri] = 1, Ui.push(Ri))
      }
    }
    var LR = Ui(45334);
    const CR = new TextEncoder,
      iW = new Uint8Array(0),
      uW = [0, 0, 0];
    class UW {
      constructor(ii, ui) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ii,
          serverId: ui,
          owes: ii => {
            this.owing.add(ii)
          },
          settled: (ii, ui) => {
            this.owing.delete(ii), ui && this.live.delete(ii)
          }
        }
      }
      create(ii, ui) {
        return function(ii) {
          return Zi.l.includes(ii)
        }(ii) ? this.add({
          lifeform: Pi.f.indexOf(ii)
        }, ui) : null
      }
      createCosmetic(ii, ui) {
        const Ui = LR.COSMETIC_MODEL_KEYS.get(ii);
        return void 0 === Ui ? null : this.add({
          attachment: Ui
        }, ui)
      }
      add(ii, ui) {
        const Ui = new eW(++this.keys, ii, ui, this.host);
        return this.live.add(Ui), Ui
      }
      disposeAll() {
        for (const ii of [...this.live]) ii.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ii = this.host.cmd();
        for (const ui of this.owing)
          if (!ui.sync(ii)) return
      }
    }
    class eW {
      constructor(ii, ui, Ui, ei) {
        this.key = ii, this.source = ui, this.scale = Ui, this.host = ei, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = iW, this.perch = null, this.opacity = 1, this.owed = 1, this.JD = !1, this.sync()
      }
      setPose(ii, ui) {
        this.JD || (this.feet[0] = ii[0], this.feet[1] = ii[1], this.feet[2] = ii[2], this.yaw = ui, this.owed |= 2, this.sync())
      }
      setVisible(ii) {
        this.JD || ii === this.visible || (this.visible = ii, this.owed |= 4, this.sync())
      }
      setClip(ii) {
        this.JD || ii === this.clip || (this.clip = ii, this.clipBytes = null === ii ? iW : CR.encode(ii), this.owed |= 16, this.sync())
      }
      setPerch(ii) {
        this.JD || (this.perch = ii, this.owed |= 32, this.sync())
      }
      setOpacity(ii) {
        !this.JD && ii !== this.opacity && Number.isFinite(ii) && (this.opacity = ii, this.owed |= 64, this.sync())
      }
      dispose() {
        this.JD || (this.JD = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ii) ? (this.host.settled(this, this.JD), !0) : (this.host.owes(this), !1)
      }
      write(ii) {
        if (!ii) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Yi.Se)(ii, 0, this.key, this.source.lifeform, this.scale) : (0, Yi.ke)(ii, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: ui,
          perch: Ui
        } = this, ei = (2 & ui ? Yi.Nc.Pose : 0) | (4 & ui ? Yi.Nc.Visible : 0) | (16 & ui ? Yi.Nc.Clip : 0) | (32 & ui ? Yi.Nc.Perch : 0) | (64 & ui ? Yi.Nc.Opacity : 0);
        if (0 !== ei) {
          var Ri, Wi;
          if (!(0, Yi.Re)(ii, 0, this.key, ei, this.visible ? 1 : 0, Ui ? 1 : 0, this.feet, this.yaw, Ui ? this.host.serverId(Ui.ke) : 0, null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.offset) && void 0 !== Ri ? Ri : uW, null !== (Wi = null === Ui || void 0 === Ui ? void 0 : Ui.yaw) && void 0 !== Wi ? Wi : 0, this.opacity, 16 & ui ? this.clipBytes : iW)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, Yi.Ne)(ii, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var RW = Ui(44264);

    function WW(ii, ui, Ui, ei) {
      return (0, RW.d)(), (0, Yi.Ef)(ii, ui, Ui, ei)
    }
    var mW = Ui(43931),
      lW = Ui(44279);
    const GW = [0, 0, 0],
      IW = [0, 0, 0],
      vW = [0, 0, 0],
      SW = [0, 0, 0],
      PW = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      DW = [0, 0, 0],
      ZW = [0, 0],
      XW = [1, 1, 1],
      QW = 1 / 3;
    const zW = ee.e;

    function YW(ii) {
      const ui = ee.d[ii],
        Ui = ui && ee.e[ui.mainMultiblock];
      return Ui && {
        main: Ui,
        x: ui.compX,
        y: ui.compY,
        z: ui.compZ
      }
    }

    function dW(ii) {
      if (null === ii || void 0 === ii) return Yi.Sc;
      const ui = +ii;
      return Number.isInteger(ui) && ui >= -2147483648 && ui <= 2147483647 && String(ui) === String(ii) ? ui : Yi.Sc
    }

    function sW(ii, ui, Ui) {
      return (0, Yi.Jf)(ii, 0, ui, null !== Ui && void 0 !== Ui ? Ui : Number.NaN)
    }
    class OW {
      constructor(ii) {
        this.deps = ii, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new UW((() => this.deps.cmd()), dW), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * Ue.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new pe((ii => {
          const ui = this.deps.sendCmd();
          null !== ui && WW(ui, 0, mW.e.GameCodeMessage, (0, rU.d)((0, mW.B)(ii)))
        }), (() => this.deps.connectionSuspended()), we), this.poolHost = {
          cmd: () => this.deps.cmd(),
          JD: (ii, ui) => {
            this.livePools.delete(ii), null !== ui && (this.owedFrees.push(ui), this.flushOwed())
          }
        }, this.api = ii.api, this.live = ii.live, this.chunks = ii.chunks, this.items = ii.items, this.tables = ii.tables
      }
      isLocal(ii) {
        return null !== ii && void 0 !== ii && +ii === this.api.localId
      }
      assertLocal(ii, ui) {
        if (!this.isLocal(ii)) throw new Error(`Attempted to ${ui} for a player that is not the local player`)
      }
      bY(ii) {
        const ui = this.api.bY(ii);
        if (!ui) throw new Error(`Entity ${ii} has no replicated position`);
        return ui
      }
      checkValid(ii) {
        return !!this.deps.isSessionLive() && (null === ii || void 0 === ii || this.api.checkValid(ii))
      }
      isAlive(ii) {
        return !1 !== this.api.isAlive(ii)
      }
      getItemStat(ii, ui, Ui) {
        return this.isLocal(ii) || null !== ii && "Player" === this.api.getEntityType(ii) ? this.tables.getItemStat(ui, Ui) : this.tables.getDefaultItemStat(ui, Ui)
      }
      getClientOption(ii, ui) {
        return this.assertLocal(ii, "get a client option"), this.tables.getClientOption(ui)
      }
      openShop(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ii, "open shop"), Gi.h.dS("showShopFromServer", {
          toggle: ui,
          jW: Ui
        }, !0)
      }
      sendMessage(ii, ui, Ui) {
        this.assertLocal(ii, "send a message");
        const ei = "string" === typeof ui ? [{
          str: ui,
          style: Ui
        }] : ui;
        Gi.h.dS("chat", {
          content: ei
        }, !0)
      }
      getEntityType(ii) {
        return this.api.getEntityType(ii)
      }
      getEntityName(ii) {
        const ui = dW(ii);
        return ui === Yi.Sc ? void 0 : (0, wR.j)(this.api, ui)
      }
      hasEffect(ii, ui) {
        const Ui = dW(ii);
        return Ui !== Yi.Sc && (0, wR.h)(this.api, Ui, ui)
      }
      getMetaInfo(ii) {
        return this.tables.getMetaInfo(ii)
      }
      getPlayerDbId(ii) {
        return this.assertLocal(ii, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ii, ui, Ui) {
        if (!this.chunks.dataCleared(ii, ui, Ui)) return (0, wR.e)(this.api, ii, ui, Ui)
      }
      DP(ii, ui, Ui, ei) {
        this.setBlockId(ii, ui, Ui, this.tables.getItemId(ei))
      }
      setOtherEntitySetting(ii, ui, Ui, ei) {
        if (!this.isLocal(ii)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Yi.ed, Ui)) throw new Error(`Unknown other-entity setting ${Ui}`);
        const Ri = Yi.ed[Ui],
          Wi = dW(ui);
        if (Wi === Yi.Sc || !this.deps.beforeWrite()) return;
        const mi = (0, rU.d)(ei);
        if (mi.length > 16384) throw new Error(`The other-entity setting ${Ui}'s value is over 16384 bytes`);
        const li = this.api.memoryView(Uint8Array, this.api.scratch(), mi.length, "set_other_entity_setting's value");
        li && (li.set(mi), this.api.queries.setOtherEntitySetting(Wi, Ri, mi.length))
      }
      getPositionView(ii) {
        return this.live.position(+ii)
      }
      readDrawnPosition(ii, ui) {
        return this.api.readDrawnPosition(dW(ii), ui)
      }
      getDrawnHeading(ii) {
        const ui = this.drawnEntity(ii);
        if (!ui) return null;
        if (1 === Yi.Ab.headingIsDrawn(ui, 0)) return Yi.Ab.heading(ui, 0);
        const Ui = this.api.apiView;
        return this.isLocal(ii) && 0 === (Yi.v.playerFlags(Ui, 0) & Yi.yd.FreeCam) ? Yi.v.heading(Ui, 0) : null
      }
      getDrawnEyeHeight(ii) {
        const ui = this.drawnEntity(ii),
          Ui = ui ? Yi.Ab.eyeHeight(ui, 0) : 0;
        return Ui > 0 ? Ui : null
      }
      getServerOpacity(ii) {
        const ui = this.drawnEntity(ii);
        return ui ? Yi.Ab.opacity(ui, 0) : 1
      }
      isArmourPartWorn(ii, ui) {
        const Ui = this.drawnEntity(ii);
        return null !== Ui && 0 !== (Yi.Ab.armourWorn(Ui, 0) & 1 << Pi.b.indexOf(ui))
      }
      drawnEntity(ii) {
        const ui = dW(ii);
        return ui === Yi.Sc || this.api.queries.directorEntity(ui) < Yi.Ab.BYTES ? null : this.api.scratchData(Yi.Ab.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ii) {
        const ui = dW(ii);
        return ui !== Yi.Sc && 1 === this.api.queries.entityDrawn(ui)
      }
      getPlayerIds() {
        return lW.f.ids()
      }
      getPlayerCosmetics(ii) {
        var ui;
        return null !== (ui = (0, lW.i)(ii)) && void 0 !== ui ? ui : null
      }
      getLocalPlayerMovement() {
        const ii = Yi.v.playerFlags(this.api.apiView, 0);
        return 0 === (ii & Yi.yd.Replay) && this.api.readDrawnPosition(this.api.localId, vW) ? {
          onGround: 0 !== (ii & Yi.yd.OnGround),
          jumpHeld: 0 !== (ii & Yi.yd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !xe(ii = this.deps.localPhysicsType()) && ii !== Vi.n.SLEEPING;
        var ii
      }
      jK(ii) {
        return this.isLocal(ii) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ii, ui;
        return "Gun" === (null === (ii = this.aliveHeld()) || void 0 === ii || null === (ui = ii.typeObj) || void 0 === ui ? void 0 : ui.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ii, ui;
        const Ui = (0, Me.e)(ae.c.get("crosshairGameView"), ae.c.get("crosshairShownOverride"));
        if (null !== Ui) return Ui;
        const ei = null === (ii = this.aliveHeld()) || void 0 === ii ? void 0 : ii.typeObj,
          Ri = "Gun" === (null === ei || void 0 === ei ? void 0 : ei.type),
          Wi = Ri || !0 === (null === ei || void 0 === ei ? void 0 : ei.showsAimingUi),
          mi = 0 === (Yi.v.playerFlags(this.api.apiView, 0) & Yi.yd.ZoomFirstPerson),
          li = null !== (ui = this.tables.getClientOption("gunshotOrigin")) && void 0 !== ui ? ui : null;
        return (0, Me.j)({
          gun: Ri,
          aimable: Wi
        }, mi, (0, be.e)(), li)
      }
      setCrosshairShown(ii) {
        ae.c.set({
          crosshairShownOverride: ii
        })
      }
      getInventoryFreeSlotCount(ii) {
        return this.isLocal(ii) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ii) {
        return this.isLocal(ii) ? this.items.selectedSlot : null
      }
      getItemSlot(ii, ui) {
        return this.isLocal(ii) ? this.items.slot(ui) : null
      }
      swapInventorySlots(ii, ui) {
        return this.items.swap(ii, ui)
      }
      isPlayerCrouching(ii) {
        if (this.isLocal(ii)) return 0 !== (Yi.v.playerFlags(this.api.apiView, 0) & Yi.yd.Crouching);
        const ui = dW(ii);
        return ui !== Yi.Sc && 1 === this.api.queries.entityCrouching(ui)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Yi.v.playerFlags(this.api.apiView, 0) & Yi.yd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.bK()
      }
      getActionRay() {
        const ii = this.api.apiView;
        for (let ui = 0; ui < 3; ui++) PW.origin[ui] = Yi.v.Jii(ii, 0, ui), PW.direction[ui] = Yi.v.actionDir(ii, 0, ui);
        return PW
      }
      canModifyBlockAt(ii, ui, Ui) {
        return 1 === this.api.queries.canModify(ii, ui, Ui)
      }
      isSolidToPlayerBlockId(ii) {
        return this.tables.isSolidBlockId(ii) && !this.chunks.isWalkThrough(ii)
      }
      blockNameToBlockId(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ii, ui)
      }
      blockIdToBlockName(ii) {
        return this.tables.nameOfId(ii)
      }
      wii(ii, ui, Ui, ei, Ri) {
        return 1 === this.api.queries.terrainBlocked(ei, ii, ui, Ui, dW(null !== Ri && void 0 !== Ri ? Ri : null))
      }
      getChunkVersion(ii, ui, Ui) {
        return this.chunks.version(ii, ui, Ui)
      }
      scanBlocks(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        return this.chunks.scan(ii, ui, Ui, ei, Ri, Wi, mi, li)
      }
      readColumnTops(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        this.chunks.columnTops(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ii, ui, Ui) {
        return this.chunks.isLoaded(ii, ui, Ui)
      }
      getBlockId(ii, ui, Ui) {
        return this.chunks.ov(ii, ui, Ui)
      }
      playSound(ii, ui, Ui, ei, Ri) {
        let Wi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ii)) return null;
        const mi = this.playSoundFrom(ui, Ui, Ri, Wi);
        return 1 === ei ? mi : mi.rate(ei)
      }
      preloadSounds(ii) {
        var ui, Ui;
        null === (ui = (Ui = this.deps).preloadSounds) || void 0 === ui || ui.call(Ui, ii)
      }
      prepareSoundMuffle(ii) {
        ! function(ii) {
          (0, UR.whenAudioOutput)((() => {
            (0, eR.f)((() => {
              const {
                ctx: ui,
                masterGain: Ui
              } = UR.howlerOutput;
              ui && Ui && GR(ui, Ui, ii)
            }))
          }))
        }(ii)
      }
      setLavaMuffle(ii) {
        (0, IR.h)(ii)
      }
      playSoundFrom(ii, ui, Ui, ei) {
        var Ri, Wi;
        const mi = this.deps.playSound;
        if (!mi) return HR.b;
        const li = null === Ui || void 0 === Ui ? void 0 : Ui.Ki,
          Gi = null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.maxHearDist) && void 0 !== Ri ? Ri : 15,
          Ii = null !== (Wi = null === Ui || void 0 === Ui ? void 0 : Ui.refDistance) && void 0 !== Wi ? Wi : 3;
        let vi = null;
        if (Array.isArray(li)) GW[0] = li[0], GW[1] = li[1], GW[2] = li[2], vi = GW;
        else if (void 0 !== li && null !== li) {
          const ii = dW(li);
          if (!this.api.isLocal(ii)) {
            if (!this.api.readPosition(ii, GW)) return HR.b;
            vi = GW
          }
        }
        return mi(ii, ui, vi, vi && this.ear(), Gi, Ii, ei)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, IW)) IW[1] += oR;
        else {
          const ii = this.api.apiView;
          if (0 === Yi.v.viewProj(ii, 0, 3) && 0 === Yi.v.viewProj(ii, 0, 7) && 0 === Yi.v.viewProj(ii, 0, 11)) return null;
          for (let ui = 0; ui < 3; ui++) IW[ui] = Yi.v.eye(ii, 0, ui)
        }
        return Number.isFinite(IW[0] + IW[1] + IW[2]) ? IW : null
      }
      setBlockId(ii, ui, Ui, ei) {
        if (!Number.isInteger(ei) || ei < 0 || ei > 65535) throw new Error(`Invalid block id ${ei}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ii, ui, Ui)) return;
        const Ri = Math.floor(ii),
          Wi = Math.floor(ui),
          mi = Math.floor(Ui),
          li = this.predictedCells(Ri, Wi, mi, ei);
        if (1 === this.api.queries.DP(Ri, Wi, mi, ei)) {
          for (let ii = 0; ii < li.length; ii += 5) this.chunks.setOverlay(li[ii], li[ii + 1], li[ii + 2], li[ii + 3], 1 === li[ii + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(ii) {
        return (0, Ae.g)(ae.c.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ii)
      }
      createParticles(ii, ui) {
        return this.deps.particles.create(ii, ui)
      }
      playParticleEffect(ii) {
        this.deps.particles.playEffect(ii)
      }
      burstParticlePreset(ii, ui, Ui) {
        this.deps.particles.burstPreset(ii, ui, Ui)
      }
      createGameMesh(ii, ui, Ui) {
        const ei = ++this.meshKeys,
          Ri = this.deps.cmd();
        if (!Ri) return ei;
        const {
          look: Wi,
          colour: mi
        } = function(ii) {
          switch (ii.kind) {
            case void 0:
            case "flatEmissive":
              return ii.onTop ? {
                look: Yi._b.FlatOnTop,
                colour: [...ii.rgb, ii.alpha]
              } : ii.opaque ? {
                look: Yi._b.FlatOpaque,
                colour: [...ii.rgb, 1]
              } : {
                look: Yi._b.Flat,
                colour: [...ii.rgb, ii.alpha]
              };
            case "chevronPath":
              return {
                look: Yi._b.Chevrons, colour: [...uR(ii.colour), ii.alpha]
              };
            case "furnaceFire":
              return {
                look: Yi._b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(ui), li = Math.floor(ii.positions.length / 3), Gi = function(ii, ui) {
          const Ui = Math.floor(ii.positions.length / 3),
            ei = ii.indices.length,
            Ri = Ui * (ui ? 5 : 3),
            Wi = new Uint8Array(4 * (Ri + ei)),
            mi = new DataView(Wi.buffer);
          for (let Ii = 0; Ii < 3 * Ui; Ii++) mi.setFloat32(4 * Ii, ii.positions[Ii], !0);
          if (ui) {
            var li;
            const ui = null !== (li = ii.uvs) && void 0 !== li ? li : [];
            for (let ii = 0; ii < 2 * Ui; ii++) {
              var Gi;
              mi.setFloat32(4 * (3 * Ui + ii), null !== (Gi = ui[ii]) && void 0 !== Gi ? Gi : 0, !0)
            }
          }
          for (let Ii = 0; Ii < ei; Ii++) mi.setUint32(4 * (Ri + Ii), ii.indices[Ii], !0);
          return Wi
        }(ii, (0, Ue.j)(ui));
        return (0, Yi.te)(Ri, 0, ei, Wi, mi, Ui, li, ii.indices.length, Gi) && this.liveMeshes.add(ei), ei
      }
      setGameMesh(ii, ui) {
        var Ui;
        const ei = this.deps.cmd();
        if (!ei) return;
        let Ri = 0;
        ui.anchor && (Ri |= Yi.$b.Anchor, DW[0] = ui.anchor[0], DW[1] = ui.anchor[1], DW[2] = ui.anchor[2]), void 0 !== ui.visible && (Ri |= Yi.$b.Visible), ui.uvOffset && (Ri |= Yi.$b.UvOffset, ZW[0] = ui.uvOffset[0], ZW[1] = ui.uvOffset[1]);
        const Wi = null !== (Ui = ui.visibility) && void 0 !== Ui ? Ui : 1;
        void 0 !== ui.visibility && (Ri |= Yi.$b.Visibility), ui.scale && (Ri |= Yi.$b.Scale, XW[0] = ui.scale[0], XW[1] = ui.scale[1], XW[2] = ui.scale[2]), 0 !== Ri && (0, Yi.xe)(ei, 0, ii, Ri, ui.visible ? 1 : 0, DW, ZW, Wi, XW)
      }
      disposeGameMesh(ii) {
        const ui = this.deps.cmd();
        ui && !(0, Yi.we)(ui, 0, ii) || this.liveMeshes.delete(ii)
      }
      hasPackModel(ii) {
        var ui, Ui, ei;
        return null !== (ui = null === (Ui = (ei = this.deps).hasPackModel) || void 0 === Ui ? void 0 : Ui.call(ei, ii)) && void 0 !== ui && ui
      }
      disposeGameOutput() {
        const ii = ii => {
          try {
            ii()
          } catch (ui) {
            console.error("Error freeing client game output", ui)
          }
        };
        for (const ui of [...this.liveMeshes]) ii((() => {
          this.disposeGameMesh(ui)
        }));
        for (const ui of [...this.livePools]) ii((() => {
          ui.dispose()
        }));
        ii((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), ii((() => {
          this.setGroundArrowStyle(null)
        })), ii((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ii((() => {
          this.setCrosshairShown(null)
        })), ii((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ii((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ii, ui) {
        const Ui = this.tables.idOf(ii.item);
        if (void 0 === Ui) return null;
        const ei = new pR(++this.poolKeys, {
          item: Ui,
          scale: ii.scale,
          yaw: ii.yaw
        }, ui, this.poolHost);
        return this.livePools.add(ei), ei
      }
      createMobModel(ii, ui) {
        return this.mobModels.create(ii, ui)
      }
      createCosmeticModel(ii, ui) {
        return this.mobModels.createCosmetic(ii, ui)
      }
      setRouteChevrons(ii) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ii || 0 === ii.cells.length) return;
        const ui = `${ii.colour} ${ii.alpha}`;
        ui !== this.routeLook && (this.routeLook = ui, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ii) {
          const [ui, Ui, ei] = ii[0].pos, Ri = [], Wi = [], mi = [];
          return ii.forEach(((ii, li) => {
            let {
              pos: Gi,
              way: [Ii, vi]
            } = ii;
            const Si = Gi[0] - ui + .5,
              Pi = Gi[1] - Ui + .04,
              Di = Gi[2] - ei + .5,
              [Zi, Xi] = [.35 * -vi, .35 * Ii],
              [Qi, zi] = [li * QW, (li + 1) * QW],
              Yi = Ri.length / 3;
            Ri.push(Si - .5 * Ii + Zi, Pi, Di - .5 * vi + Xi), Ri.push(Si - .5 * Ii - Zi, Pi, Di - .5 * vi - Xi), Ri.push(Si + .5 * Ii + Zi, Pi, Di + .5 * vi + Xi), Ri.push(Si + .5 * Ii - Zi, Pi, Di + .5 * vi - Xi), Wi.push(0, Qi, 1, Qi, 0, zi, 1, zi), mi.push(Yi, Yi + 1, Yi + 2, Yi + 1, Yi + 3, Yi + 2)
          })), {
            positions: Ri,
            uvs: Wi,
            indices: mi
          }
        }(ii.cells), {
          kind: "chevronPath",
          colour: ii.colour,
          alpha: ii.alpha
        }, ii.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ii) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ii, 250) / 1e3 * 1.2 * QW) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ii) {
        this.pendingStyle = ii, this.flushOwed()
      }
      setLavaLights(ii, ui) {
        const Ui = 4 * Math.max(0, Math.min(ui, Ue.f));
        for (let ei = 0; ei < this.pendingLava.length; ei++) this.pendingLava[ei] = ei < Ui ? ii[ei] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ii = this.owedFrees;
        if (0 === ii.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const ui = this.deps.cmd();
        if (!ui) return ii.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Ui = 0;
        for (; Ui < ii.length && (0, Yi.Ge)(ui, 0, ii[Ui]);) Ui++;
        ii.splice(0, Ui);
        const ei = this.pendingStyle;
        if (void 0 !== ei) {
          (ei ? (0, Yi.Kf)(ui, 0, ei.width, ei.alpha, 1, ei.endAtSolidFace ? 1 : 0) : (0, Yi.Kf)(ui, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Ri = this.pendingFar;
        void 0 !== Ri && (0, Yi.Hf)(ui, 0, null !== Ri && void 0 !== Ri ? Ri : 0, null === Ri ? 1 : 0) && (this.pendingFar = void 0);
        const Wi = this.pendingTurn;
        void 0 !== Wi && (0, Yi.de)(ui, 0, Wi.direction, Wi.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Yi.Nf)(ui, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(ii, ui) {
        const Ui = this.deps.cmd(),
          ei = dW(ii);
        Ui && ei !== Yi.Sc && (0, Yi.Uf)(Ui, 0, ei, ui)
      }
      setFacingTolerance(ii, ui) {
        const Ui = this.deps.cmd(),
          ei = dW(ii);
        Ui && ei !== Yi.Sc && sW(Ui, ei, ui)
      }
      forEachEntity(ii) {
        const {
          api: ui
        } = this;
        for (let Ui = 0; Ui < ui.idStr.length; Ui++) {
          const ei = ui.idStr[Ui];
          null === ei || gi(ui.kinds[Ui]) || ii(ei)
        }
      }
      getEntityInfo(ii) {
        return this.deps.entityInfo.get(ii)
      }
      isEntityInteractable(ii) {
        const ui = dW(ii);
        return ui !== Yi.Sc && 1 === this.api.queries.entityInteractable(ui)
      }
      isLocalPlayer(ii) {
        return this.isLocal(ii)
      }
      getLineOwner(ii) {
        var ui;
        const Ui = null === (ui = this.deps.entityInfo.get(ii)) || void 0 === ui ? void 0 : ui.meshOpts;
        if (!Ui) return null;
        try {
          const {
            lineToEId: ii
          } = JSON.parse(Ui);
          return null !== ii && void 0 !== ii ? ii : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ii = this.api.apiView;
        return SW[0] = Yi.v.eye(ii, 0, 0), SW[1] = Yi.v.eye(ii, 0, 1), SW[2] = Yi.v.eye(ii, 0, 2), SW
      }
      getCameraFar() {
        return Yi.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ii) {
        null !== ii && (this.farSet = !0), this.pendingFar = ii, this.flushOwed()
      }
      turnCamera(ii, ui) {
        this.writeTurn({
          direction: [ii[0], ii[1], ii[2]],
          ms: ui
        })
      }
      writeTurn(ii) {
        const ui = this.deps.cmd();
        this.pendingTurn = ui && !(0, Yi.de)(ui, 0, ii.direction, ii.ms) ? ii : void 0
      }
      clearPickupDelay(ii) {
        const ui = this.deps.cmd(),
          Ui = dW(ii);
        ui && Ui !== Yi.Sc && (0, Yi.fe)(ui, 0, Ui)
      }
      sendChat(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ui = this.deps.sendCmd();
        return null !== Ui && WW(Ui, 0, mW.e.Chat, (0, rU.d)((0, mW.p)({
          Bv: ii,
          pv: ui
        })))
      }
      sendMessageToServer(ii, ui) {
        this.gameMessages.push(ii, ui)
      }
      predictedCells(ii, ui, Ui, ei) {
        const Ri = this.chunks,
          Wi = [],
          mi = (ii, ui, Ui, ei, Ri) => {
            Wi.push(ii, ui, Ui, ei, this.tables.blockRootId(Ri) === this.tables.blockRootId(ei) ? 0 : 1)
          },
          li = Ri.ov(ii, ui, Ui),
          Gi = YW(li);
        if (Gi) {
          const [ei, Wi, Ii] = [ii - Gi.x, ui - Gi.y, Ui - Gi.z], vi = zW[Ri.ov(ei, Wi, Ii)], Si = null === vi || void 0 === vi ? void 0 : vi.positions.some((ii => ii.id === li && ii.x === Gi.x && ii.y === Gi.y && ii.z === Gi.z));
          for (const ii of (Si && vi ? vi : Gi.main).positions) Ri.ov(ei + ii.x, Wi + ii.y, Ii + ii.z) === ii.id && mi(ei + ii.x, Wi + ii.y, Ii + ii.z, 0, ii.id)
        }
        const Ii = YW(ei);
        if (Ii)
          for (const Si of Ii.main.positions) {
            const [ei, Wi, li] = [ii + Si.x - Ii.x, ui + Si.y - Ii.y, Ui + Si.z - Ii.z];
            mi(ei, Wi, li, Si.id, Ri.ov(ei, Wi, li))
          } else mi(ii, ui, Ui, ei, li);
        const vi = this.tables;
        if ((0 !== vi.attachedTopOf(li) || 0 !== vi.attachedTopOf(ei)) && Ri.isLoaded(ii, ui + 1, Ui)) {
          let Gi = Ri.ov(ii, ui + 1, Ui);
          for (let ei = 0; ei < Wi.length; ei += 5) Wi[ei] === ii && Wi[ei + 1] === ui + 1 && Wi[ei + 2] === Ui && (Gi = Wi[ei + 3]);
          const Ii = this.attachedTopWrite(li, ei, Gi);
          void 0 !== Ii && mi(ii, ui + 1, Ui, Ii, Gi)
        }
        return Wi
      }
      attachedTopWrite(ii, ui, Ui) {
        const ei = this.tables,
          Ri = ei.attachedTopOf(ii),
          Wi = ei.attachedTopOf(ui),
          mi = 0 !== Ri && 0 !== Ui && ei.blockRootId(Ui) === ei.blockRootId(Ri);
        return 0 !== Ri && 0 !== Wi && ei.blockRootId(ii) === ei.blockRootId(ui) ? mi && Ui !== Wi ? Wi : void 0 : 0 === Wi || !mi && 0 !== Ui ? mi ? 0 : void 0 : Wi
      }
    }
    const tW = Yi.kc + Yi.nc * Yi.uc.BYTES,
      TW = 2147483647,
      qW = new TextDecoder,
      hW = new TextEncoder,
      gW = Object.freeze({
        YS: 0,
        hG: null,
        amountAddedToSlot: 0
      }),
      rW = new Proxy({}, {
        get: () => () => Yi.bd
      });

    function kW(ii) {
      return Number.isInteger(ii) && ii >= 0 && ii <= 65535
    }

    function jW(ii) {
      return Number.isInteger(ii) && ii >= 0 && ii <= 4294967295
    }
    class nW {
      constructor(ii) {
        this.deps = ii, this.Ue = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Yi.nc), this.ids = new Uint16Array(Yi.nc), this.amounts = new Uint16Array(Yi.nc), this.attrRead = new Float64Array(Yi.nc).fill(-1), this.stale = new Uint16Array(Yi.nc), this.staleVersion = new Uint32Array(Yi.nc), this.instances = new Uint32Array(Yi.nc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(ii) {
        var ui;
        return Number.isInteger(ii) && ii >= 0 && ii < this.len && 0 !== this.ids[ii] && null !== (ui = this.facades[ii]) && void 0 !== ui ? ui : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ii = [];
        for (let ui = 0; ui < Math.min(Yi.ld, this.len); ui++) ii.push(this.slot(ui));
        return ii
      }
      freeSlots() {
        let ii = 0;
        for (let ui = 0; ui < Math.min(Yi.ld - Yi.h, this.len); ui++) 0 === this.ids[ui] && ii++;
        return ii
      }
      amountOf(ii) {
        let ui = 0;
        for (let ei = 0; ei < Math.min(Yi.ld, this.len); ei++) {
          const Ri = this.slot(ei);
          var Ui;
          if ((null === Ri || void 0 === Ri ? void 0 : Ri.name) === ii) ui += null !== (Ui = Ri.amount) && void 0 !== Ui ? Ui : 1
        }
        return ui
      }
      instance(ii) {
        var ui;
        return null !== (ui = this.instances[ii]) && void 0 !== ui ? ui : 0
      }
      watch(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      touch() {
        this.version++
      }
      flush(ii) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Ui of [...this.listeners]) try {
            Ui()
          } catch (ui) {
            ii(ui)
          }
        }
      }
      chestOpened(ii, ui, Ui) {
        this.Ue[0] = ii, this.Ue[1] = ui, this.Ue[2] = Ui, this.version++
      }
      refresh() {
        const ii = this.deps.api.apiView,
          ui = Yi.v.inventoryViewPtr(ii, 0),
          Ui = Yi.v.inventoryVersion(ii, 0),
          ei = Yi.v.selectedSlot(ii, 0);
        ei !== this.selected && (this.selected = ei, this.version++);
        const Ri = Yi.v.slotIcon(ii, 0);
        if (Ri !== this.slotIconId && (this.slotIconId = Ri, this.iconChanged = !0), ui === this.viewPtr && Ui === this.viewVersion) return;
        this.viewPtr = ui, this.viewVersion = Ui;
        const Wi = this.deps.api.memoryData(ui, tW, 4, "the inventory view"),
          mi = Wi ? Math.min(Wi.getUint32(0, !0), Yi.nc) : 0;
        mi !== this.len && (this.len = mi, this.version++);
        let li = 0;
        for (let Gi = 0; Gi < Yi.nc; Gi++) {
          const ii = Yi.kc + Gi * Yi.uc.BYTES,
            ui = null !== Wi && Gi < mi ? Yi.uc.item(Wi, ii) : 0;
          if (0 === ui || null === Wi) {
            0 !== this.ids[Gi] && (this.ids[Gi] = 0, this.attrRead[Gi] = -1, this.instances[Gi]++, this.version++);
            continue
          }
          const Ui = Yi.uc.amount(Wi, ii),
            ei = Yi.uc.attrVersion(Wi, ii);
          ui === this.ids[Gi] && Ui === this.amounts[Gi] || this.fill(Gi, ui, Ui), ei !== this.attrRead[Gi] && (this.stale[li] = Gi, this.staleVersion[li] = ei, li++)
        }
        li > 0 && this.fetchAttributes(li)
      }
      fill(ii, ui, Ui) {
        const {
          tables: ei
        } = this.deps, Ri = ui !== this.ids[ii];
        let Wi = this.facades[ii];
        Wi || (Wi = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ii] = Wi), Ri && (Wi.name = ei.nameOfId(ui), Wi.typeObj = ei.itemType(ui), Wi.attributes = {
          customAttributes: {}
        }, this.attrRead[ii] = -1, this.instances[ii]++), Wi.amount = 0 === Ui ? null : Ui, this.ids[ii] = ui, this.amounts[ii] = Ui, this.version++
      }
      fetchAttributes(ii) {
        const {
          api: ui,
          onError: Ui
        } = this.deps, ei = ui.memoryView(Uint16Array, ui.scratch(), ii, "item_attributes_batch's slots");
        if (!ei) return void this.markRead(ii);
        ei.set(this.stale.subarray(0, ii));
        const Ri = ui.queries.itemAttributesBatch(ii),
          Wi = 4294967295 === Ri ? null : ui.memoryData(ui.scratch(), Ri, 4, "item_attributes_batch's answer");
        if (!Wi) return void this.markRead(ii);
        const mi = new Uint8Array(Wi.buffer, Wi.byteOffset, Ri);
        for (let Gi = 0; Gi + 8 <= Ri;) {
          const ii = Wi.getUint16(Gi, !0),
            ui = Wi.getUint32(Gi + 4, !0),
            ei = mi.subarray(Gi + 8, Gi + 8 + ui);
          Gi += 8 + (0, Qi.Ve)(ui);
          const Ri = this.facades[ii];
          if (Ri && 0 !== this.ids[ii] && 0 !== ui) {
            try {
              Ri.attributes = JSON.parse(qW.decode(ei))
            } catch (li) {
              Ui(li)
            }
            this.version++
          }
        }
        this.markRead(ii)
      }
      markRead(ii) {
        for (let ui = 0; ui < ii; ui++) this.attrRead[this.stale[ui]] = this.staleVersion[ui]
      }
      swap(ii, ui) {
        return kW(ii) && kW(ui) && this.settle(this.queries().invSwap(ii, ui))
      }
      move(ii, ui, Ui) {
        return kW(ii) && kW(ui) && jW(Ui) && this.settle(this.queries().invMove(ii, ui, Ui))
      }
      quickMove(ii, ui, Ui, ei) {
        var Ri, Wi;
        if (!kW(ii) || !kW(ui) || !kW(Ui) || null !== ei && !jW(ei)) return null;
        const mi = this.queries().invQuickMove(ii, ui, Ui, null === ei ? -1 : Math.min(ei, TW)),
          li = mi === Yi.bd ? Yi.Nb : null !== (Ri = null === (Wi = this.extras()) || void 0 === Wi ? void 0 : Wi[1]) && void 0 !== Ri ? Ri : Yi.Nb;
        return this.settle(mi), li === Yi.Nb ? null : li
      }
      remove(ii, ui, Ui) {
        return kW(ii) && jW(ui) && this.settle(this.queries().invRemove(ii, ui, Ui ? 1 : 0))
      }
      selectSlot(ii) {
        return kW(ii) && this.settle(this.queries().selectSlot(ii))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ii, ui, Ui) {
        if (!kW(ii) || !Number.isInteger(ui)) return !1;
        const [ei, Ri, Wi] = Ui;
        return this.settle(this.queries().invEnchant(ii, ui, Math.floor(ei), Math.floor(Ri), Math.floor(Wi)))
      }
      craft(ii, ui, Ui) {
        let ei;
        try {
          ei = this.deps.tables.getItemId(ii)
        } catch {
          return gW
        }
        if (!kW(ui) || null !== Ui && (Number.isNaN(Ui) || Ui < 0)) return gW;
        const Ri = null === Ui || Ui > TW ? -1 : Math.floor(Ui),
          Wi = this.queries().craft(ei, ui, Ri);
        let mi = gW;
        const li = Wi === Yi.bd ? null : this.extras();
        if (li) {
          const [ii, ui, Ui] = li;
          mi = {
            YS: ii,
            hG: ui === Yi.Nb ? null : ui,
            amountAddedToSlot: Ui
          }
        }
        return this.settle(Wi), mi
      }
      salvage(ii, ui, Ui) {
        let ei;
        try {
          ei = this.deps.tables.getItemId(ui)
        } catch {
          return !1
        }
        return kW(ii) && Number.isInteger(Ui) && this.settle(this.queries().salvage(ii, ei, Math.max(Math.min(Ui, TW), -TW)))
      }
      craftingView(ii, ui, Ui) {
        var ei;
        if (this.stopped) return null;
        const {
          api: Ri,
          onError: Wi
        } = this.deps, mi = ii ? hW.encode(ii) : null;
        if (null !== mi) {
          if (mi.length > 1024) return Wi(new Error(`The crafting station ${ii}'s name is over 1024 bytes`)), null;
          const ui = Ri.memoryView(Uint8Array, Ri.scratch(), mi.length, "crafting_view's station");
          if (!ui) return null;
          ui.set(mi)
        }
        const li = kW(ui) && kW(Ui),
          Gi = Ri.queries.craftingView(null !== (ei = null === mi || void 0 === mi ? void 0 : mi.length) && void 0 !== ei ? ei : 0, li ? ui : 0, li ? Ui : 0);
        return Gi < Yi.tb.BYTES ? (Ri.reportCorruption(`crafting_view's answer of ${Gi} bytes`), null) : Ri.memoryData(Ri.scratch(), Gi, 1, "crafting_view's answer")
      }
      queries() {
        var ii, ui;
        return !1 === (null === (ii = (ui = this.deps).beforeOp) || void 0 === ii ? void 0 : ii.call(ui)) ? (this.stopped = !0, rW) : this.deps.api.queries
      }
      extras() {
        const {
          api: ii
        } = this.deps;
        return ii.memoryView(Uint32Array, ii.scratch(), 3, "a sync query's extra words")
      }
      settle(ii) {
        if (ii === Yi.$c)(0, RW.d)();
        else if (ii !== Yi.bd) {
          const ui = this.deps.cmd();
          ui && function(ii, ui, Ui) {
            return (0, RW.d)(), (0, Yi.fg)(ii, ui, Ui)
          }(ui, 0, ii) || this.deps.onError(new Error(`Sync op ${ii}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ii !== Yi.bd
      }
    }
    const VW = 1 / .6,
      HW = [0, 1, 0],
      EW = [0, 0, 0],
      fW = new Uint8Array(0),
      NW = 1.2 * cU.e.cD,
      yW = new TextEncoder,
      KW = [0, 0, 0],
      cW = [0, 0, 0],
      oW = new Map;

    function FW(ii) {
      let ui = oW.get(ii);
      return ui || (oW.size >= 64 && oW.clear(), ui = yW.encode(`{"emitRate":${ii}}`), oW.set(ii, ui)), ui
    }

    function xW(ii) {
      return Number.isFinite(ii) && ii > 0 ? ii : 0
    }

    function aW(ii, ui) {
      for (let Ui = 0; Ui < 3; Ui++) {
        const ei = Math.abs(ui[Ui]);
        KW[Ui] = ii[Ui] - ei, cW[Ui] = 2 * ei
      }
      return Number.isFinite(KW[0] + KW[1] + KW[2] + cW[0] + cW[1] + cW[2])
    }

    function AW(ii, ui) {
      return "pos1" === ii || "pos2" === ii ? void 0 : ui
    }

    function MW(ii, ui, Ui) {
      return ii.length > Yi.vd.MaxOpts ? (Ui(new Error(`${ui}'s particle opts are over ${Yi.vd.MaxOpts} bytes of JSON`)), null) : ii
    }
    const bW = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class JW {
      constructor(ii) {
        this.deps = ii, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ii, ui) {
        var Ui;
        const ei = this.sink(),
          Ri = null !== (Ui = ui.half) && void 0 !== Ui ? Ui : EW;
        if (!ei || this.live >= Yi.vd.MaxLiveKeys || this.nextKey > Yi.vd.MaxKey || !aW(ui.pos, Ri)) return bW;
        const Wi = this.nextKey,
          mi = MW(function(ii) {
            var ui, Ui, ei;
            const Ri = JSON.stringify({
              texture: "string" === typeof ii.texture ? ii.texture : "smokePuff",
              capacity: ii.capacity,
              minLifeTime: ii.minLifeTime,
              maxLifeTime: ii.maxLifeTime,
              minSize: ii.minSize,
              maxSize: ii.maxSize,
              minEmitPower: ii.minEmitPower,
              maxEmitPower: ii.maxEmitPower,
              emitRate: xW(ii.emitRate),
              gravity: null !== (ui = ii.gravity) && void 0 !== ui ? ui : EW,
              dir1: null !== (Ui = ii.dir1) && void 0 !== Ui ? Ui : HW,
              dir2: null !== (ei = ii.dir2) && void 0 !== ei ? ei : HW,
              colorGradients: ii.colorGradients,
              blendMode: ii.blendMode,
              shrinkFrom: ii.shrinkFrom
            });
            return yW.encode(Ri)
          }(ii), "createParticles", this.deps.onError),
          li = ii.isLocal ? Yi.vd.Local : 0;
        return mi && (0, Yi.af)(ei, 0, Wi, 0, Yi.vd.PresetNone, li, KW, cW, mi) ? (this.nextKey++, this.live++, this.started = !0, new wW(this, this.session, Wi, ii, Ri)) : bW
      }
      playEffect(ii) {
        const ui = this.sink(),
          {
            pos1: Ui,
            pos2: ei
          } = ii;
        if (!ui || !Ui || !ei) return;
        for (let Wi = 0; Wi < 3; Wi++) KW[Wi] = Math.min(Ui[Wi], ei[Wi]), cW[Wi] = Math.abs(ei[Wi] - Ui[Wi]);
        if (!Number.isFinite(KW[0] + KW[1] + KW[2] + cW[0] + cW[1] + cW[2])) return;
        const Ri = MW(yW.encode(JSON.stringify(ii, AW)), "playParticleEffect", this.deps.onError);
        Ri && (0, Yi.Xe)(ui, 0, 0, Yi.vd.PresetNone, Yi.vd.HasBox, 0, KW, cW, Ri)
      }
      burstPreset(ii, ui, Ui) {
        const ei = this.sink(),
          Ri = Math.min(Math.floor(Ui), Yi.vd.MaxBurst);
        if (!ei || !Object.hasOwn(Yi.ac, ii) || !(Ri > 0)) return;
        const Wi = NW;
        for (let mi = 0; mi < 3; mi++) KW[mi] = ui[mi] - Wi / 2, cW[mi] = Wi;
        Number.isFinite(KW[0] + KW[1] + KW[2]) && (0, Yi.Xe)(ei, 0, 0, Yi.ac[ii], Yi.vd.HasBox, Ri, KW, cW, fW)
      }
      sessionEnded() {
        this.session++;
        const ii = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ii || (0, Yi.df)(ii, 0)
      }
      isSession(ii) {
        return ii === this.session
      }
      sinkFor(ii) {
        return this.isSession(ii) ? this.deps.cmd() : null
      }
      stop(ii, ui) {
        const Ui = this.sinkFor(ii);
        Ui && (0, Yi.hf)(Ui, 0, ui) && this.live--
      }
    }
    class wW {
      constructor(ii, ui, Ui, ei, Ri) {
        this.owner = ii, this.session = ui, this.key = Ui, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Ri[0]), Math.abs(Ri[1]), Math.abs(Ri[2])], this.rate = xW(ei.emitRate), this.emitted = this.rate > 0;
        const Wi = ei.maxLifeTime * VW * 1e3 + 250;
        this.stopDelayMs = Wi >= 0 ? Math.min(Wi, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ii, ui) {
        const Ui = this.sink();
        if (Ui) {
          if (ui)
            for (let ii = 0; ii < 3; ii++) this.half[ii] = Math.abs(ui[ii]);
          aW(ii, this.half) && (0, Yi.jf)(Ui, 0, this.key, Yi.vd.HasBox, KW, cW, fW)
        }
      }
      setEmitRate(ii) {
        const ui = this.sink(),
          Ui = xW(ii);
        ui && Ui !== this.rate && (0, Yi.jf)(ui, 0, this.key, 0, EW, EW, FW(Ui)) && (this.rate = Ui, this.emitted ||= Ui > 0)
      }
      emit(ii) {
        const ui = this.sink(),
          Ui = Math.min(Math.floor(ii), Yi.vd.MaxBurst);
        ui && Ui > 0 && (0, Yi.Xe)(ui, 0, this.key, Yi.vd.PresetNone, 0, Ui, EW, EW, fW) && (this.emitted = !0)
      }
      emitPoints(ii, ui, Ui) {
        const ei = this.sink(),
          Ri = Math.min(Math.floor(Ui), Yi.vd.MaxPoints, Math.floor(ui.length / 4));
        if (!ei || !(Ri > 0) || !Number.isFinite(ii[0] + ii[1] + ii[2])) return;
        const Wi = new Uint8Array(ui.buffer, ui.byteOffset, Ri * Yi.vd.PointBytes);
        (0, Yi._e)(ei, 0, this.key, Ri, ii, Wi) && (this.emitted = !0)
      }
      setDirections(ii, ui) {
        const Ui = this.sink();
        if (!Ui || !Number.isFinite(ii[0] + ii[1] + ii[2] + ui[0] + ui[1] + ui[2])) return;
        const ei = yW.encode(JSON.stringify({
          dir1: [ii[0], ii[1], ii[2]],
          dir2: [ui[0], ui[1], ui[2]]
        }));
        (0, Yi.jf)(Ui, 0, this.key, 0, EW, EW, ei)
      }
      stop() {
        const ii = this.sink();
        this.stopped = !0, ii && (this.emitted ? (this.rate > 0 && (0, Yi.jf)(ii, 0, this.key, 0, EW, EW, FW(0)), setTimeout((() => {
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
    const BW = Zi.p,
      pW = new TextDecoder;

    function LW(ii, ui) {
      const {
        serverIds: Ui,
        kinds: ei
      } = ii;
      let Ri = 0;
      for (let Wi = 0; Wi < Ui.length; Wi++) {
        const ii = Ui[Wi];
        if (ii !== Yi.Sc && !gi(ei[Wi])) {
          if (Ri === ui.length) {
            const ii = new Int32Array(Math.max(64, 2 * Ri));
            ii.set(ui), ui = ii
          }
          ui[Ri++] = ii
        }
      }
      return {
        ids: ui,
        count: Ri
      }
    }

    function CW(ii, ui) {
      return ii.length >= ui ? ii : new Int32Array(Math.max(ui, 2 * ii.length))
    }

    function im(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < Ui; Ri += 4096) {
        const Wi = Math.min(4096, Ui - Ri),
          mi = ii.memoryView(Int32Array, ii.scratch(), Wi, "entity_info_batch's ids");
        if (!mi) return !1;
        mi.set(ui.subarray(Ri, Ri + Wi));
        const li = ii.queries.entityInfoBatch(Wi),
          Gi = 4294967295 === li ? null : ii.memoryData(ii.scratch(), li, 4, "entity_info_batch's records");
        if (!Gi) return !1;
        for (let ii = 0; ii + Yi.Tb.BYTES <= li;) {
          const ui = Yi.Tb.len(Gi, ii);
          ei(Yi.Tb.serverId(Gi, ii), um(Gi, ii, ui)), ii += Yi.Tb.BYTES + (0, Qi.Ve)(ui)
        }
      }
      return !0
    }

    function um(ii, ui, Ui) {
      var ei, Ri, Wi;
      const mi = Yi.Tb.kind(ii, ui),
        li = 0 === mi ? null : ri(mi);
      if (null === li) return null;
      const Gi = Yi.Tb.variation(ii, ui),
        Ii = Yi.Tb.pose(ii, ui),
        vi = Yi.Tb.meta(ii, ui),
        Si = Yi.Tb.mesh(ii, ui),
        Pi = 0 !== (Yi.Tb.flags(ii, ui) & Yi.Pb.HasOpts),
        Di = BW[li];
      return Object.freeze({
        type: li,
        variation: Gi === Yi.Yc ? void 0 : null !== (ei = null !== (Ri = null === Di || void 0 === Di ? void 0 : Di[Gi]) && void 0 !== Ri ? Ri : null === Di || void 0 === Di ? void 0 : Di[0]) && void 0 !== ei ? ei : "default",
        pose: Ii === Yi.hc ? void 0 : null !== (Wi = Yi.Ib[Ii]) && void 0 !== Wi ? Wi : Yi.Ib[0],
        metaInfo: vi === Yi.hc ? void 0 : Yi.Mc[vi],
        meshKind: Si === Yi.hc ? void 0 : Yi.Lc[Si],
        meshOpts: Pi ? pW.decode(new Uint8Array(ii.buffer, ii.byteOffset + ui + Yi.Tb.BYTES, Ui)) : void 0
      })
    }
    const Um = 1,
      em = 2;
    class Rm {
      constructor(ii) {
        this.deps = ii, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ii, ui) {
        this.wanted = ui ? this.wanted | ii : this.wanted & ~ii;
        const Ui = 0 !== this.wanted;
        if (Ui === this.held) return;
        const ei = this.deps.cmd();
        null !== ei ? (0, Yi.mg)(ei, 0, Ui ? 1 : 0) ? (this.held = Ui, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Wm {
      constructor(ii) {
        this.deps = ii, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ii) {
        var ui;
        return this.complete || this.fill(), null !== (ui = this.entries.get("string" === typeof ii ? ii : String(ii))) && void 0 !== ui ? ui : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ii) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ii = new Int32Array(2 * this.pending.length);
            ii.set(this.pending), this.pending = ii
          }
          this.pending[this.pendingCount++] = ii
        }
      }
      removed(ii) {
        this.entries.size > 0 && this.entries.delete(String(ii))
      }
      refresh() {
        const ii = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ii > 0 && this.complete) {
          const {
            api: ui
          } = this.deps;
          let Ui = 0;
          const ei = this.ids = CW(this.ids, ii);
          for (let Ri = 0; Ri < ii; Ri++) {
            const ii = this.pending[Ri],
              Wi = ui.indexById.get(ii);
            void 0 === Wi || gi(ui.kinds[Wi]) ? this.entries.delete(String(ii)) : ei[Ui++] = ii
          }
          Ui > 0 && !this.batch(ei, Ui) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Um, !1)
      }
      fill() {
        const {
          api: ii
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ii
          } = this.deps, ui = ii.on;
          ii.want(Um, !0), !ui && ii.on && (this.refill = this.midFrame)
        }
        const {
          ids: ui,
          count: Ui
        } = LW(ii, this.ids);
        this.ids = ui, Ui > 0 && !this.batch(ui, Ui) && (this.refill = !0)
      }
      batch(ii, ui) {
        return im(this.deps.api, ii, ui, ((ii, ui) => {
          null === ui ? this.entries.delete(String(ii)) : this.entries.set(String(ii), ui)
        }))
      }
    }
    var mm = Ui(8128);

    function lm(ii) {
      if ("message" !== ii.type || ii.Bv !== mm.Dc.NewClientOptions || ii.payloadKind !== Qi.Jc.Msgpack) return null;
      const ui = (0, rU.c)(ii.payload);
      if (null === ui || "object" !== typeof ui || Array.isArray(ui)) throw new Error("NewClientOptions whose body isn't an object of options");
      return ui
    }
    var Gm = Ui(780),
      Im = Ui(1774),
      Sm = Ui(42369);

    function Pm(ii, ui, Ui, ei, Wi, mi, li) {
      var Ii, vi, Si;
      switch (ii) {
        case Yi.Wd.ToggleMenu: {
          const ii = Yi.L[ui];
          Ri.h.toggleDialog("inventory", null !== ii && void 0 !== ii ? ii : null);
          break
        }
        case Yi.Wd.EditBoard:
          Gi.h.dS("EditBoard", {
            pos: 0 === ui ? null : Ui
          });
          break;
        case Yi.Wd.EditCodeBlock:
        case Yi.Wd.ViewCodeBlock:
          Gi.h.dS("EditCodeBlock", {
            pos: Ui,
            canChangePos: ii === Yi.Wd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Yi.Wd.EditCustomLobbyBlock:
          Gi.h.dS("EditCustomLobbyBlock", {
            pos: Ui
          });
          break;
        case Yi.Wd.OpenIronChest:
          Gi.h.dS("OpenIronChest", {
            pos: Ui
          });
          break;
        case Yi.Wd.EditNameTag:
          Gi.h.dS("EditNameTag", null !== (Ii = null === (vi = Wi.held()) || void 0 === vi || null === (Si = vi.attributes.customAttributes) || void 0 === Si ? void 0 : Si.text) && void 0 !== Ii ? Ii : "");
          break;
        case Yi.Wd.EditBook: {
          var Pi, Di, Zi;
          const ii = null === (Pi = Wi.held()) || void 0 === Pi ? void 0 : Pi.attributes;
          Gi.h.dS("EditBook", {
            pages: (0, Gm.W)(null === ii || void 0 === ii || null === (Di = ii.customAttributes) || void 0 === Di ? void 0 : Di.pages),
            title: null !== (Zi = null === ii || void 0 === ii ? void 0 : ii.customDisplayName) && void 0 !== Zi ? Zi : "Title",
            isPublished: !(null === ii || void 0 === ii || !ii.customDescription)
          });
          break
        }
        case Yi.Wd.CantChangeBlock:
          0 === ui && (0, Im.g)(),
            function(ii, ui) {
              const Ui = ui.getClientOption("cantChangeError"),
                ei = ui.getClientOption(ii ? "cantBuildError" : "cantBreakError"),
                Ri = ii ? Ui : ei;
              (ui.getClientOption("canChange") || Ri || "You cannot modify this block" !== Ui) && Gi.h.dS("showBottomMessage", {
                message: ei || Ui,
                type: "Error"
              })
            }(1 === ui, mi);
          break;
        case Yi.Wd.MiddleBarStart:
          Gi.h.dS("middleScreenBarInitiate", {
            duration: ei,
            sR: 1 === Ui[0],
            horizBarRemOffset: ui
          });
          break;
        case Yi.Wd.MiddleBarStop:
          Gi.h.dS("middleScreenBarRemove");
          break;
        case Yi.Wd.Hitmarker:
          Gi.h.dS("localGunHitmarker", {
            kR: 1 === ui
          });
          break;
        case Yi.Wd.ShotsLeft:
          Gi.h.dS("localPlayerNewShotsLeft", ei);
          break;
        case Yi.Wd.AimingOverlay:
          Gi.h.dS("aimingOverlay", 3 === (3 & ui) ? "sniper" : "none");
          break;
        case Yi.Wd.BottomMessage:
          Gi.h.dS("showBottomMessage", JSON.parse(li()));
          break;
        case Yi.Wd.Crosshair:
          Wi.inaccuracy = (0, kU.b)(ei), (0, Sm.c)().crosshairAccuracy(Wi.inaccuracy);
          break;
        case Yi.Wd.ChargeStage:
          break;
        case Yi.Wd.EmoteWheelClose:
          Gi.h.dS("requestEmoteWheelClose");
          break;
        case Yi.Wd.BlockMined:
          Gi.h.dS("localBlockMined");
          break;
        default:
          throw new zi.d(`UiEvent of no kind: what ${ii}`)
      }
    }

    function Dm(ii, ui) {
      var Ui;
      ui || (ui = {});
      const ei = null !== (Ui = ui.customAttributes) && void 0 !== Ui ? Ui : {};
      var Ri, Wi, mi;
      "Gun" === (null === ii || void 0 === ii ? void 0 : ii.type) && (ei.shotsLeft = null !== (Ri = null !== (Wi = ei.shotsLeft) && void 0 !== Wi ? Wi : null === (mi = ei.gunStats) || void 0 === mi ? void 0 : mi.clipSize) && void 0 !== Ri ? Ri : ii.clipSize);
      if (ei.enchantmentTier && (ei.enchantmentTier = ei.enchantmentTier.toString()), ei.enchantments)
        for (const Si in ei.enchantments) {
          const ii = ei.enchantments[Si];
          if ("number" !== typeof ii) {
            const ui = parseInt(ii);
            isNaN(ui) || ui < 0 ? ei.enchantments[Si] = void 0 : ei.enchantments[Si] = ui > 1e9 ? 1e9 : ui
          }
        }
      if (ei.enchantmentData)
        for (const Si in ei.enchantmentData) {
          const ii = ei.enchantmentData[Si];
          if (!ii) continue;
          if ("object" !== typeof ii) {
            ei.enchantmentData[Si] = void 0;
            continue
          }
          const ui = ii.icon,
            Ui = ii.description;
          var li, Gi, Ii, vi;
          if ("string" !== typeof ui) ei.enchantmentData[Si].icon = null !== (li = null === ui || void 0 === ui || null === (Gi = ui.toString) || void 0 === Gi ? void 0 : Gi.call(ui)) && void 0 !== li ? li : void 0;
          if ("string" !== typeof Ui) ei.enchantmentData[Si].description = null !== (Ii = null === Ui || void 0 === Ui || null === (vi = Ui.toString) || void 0 === vi ? void 0 : vi.call(Ui)) && void 0 !== Ii ? Ii : void 0
        }
      return ui.customAttributes = ei, ui
    }
    var Zm = Ui(39303),
      Xm = Ui(2640),
      Qm = Ui(42439),
      zm = Ui(39328),
      Ym = Ui(8104);
    const dm = 10,
      sm = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Om = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      tm = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function Tm(ii, ui) {
      let Ui, ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Wi = () => (Ui = (0, Xm.p)(Ui, ui()), Ui);
      return {
        current: Wi,
        watch(ui) {
          const Ui = () => {
              ui(Wi())
            },
            mi = [ii.watch(Ui)];
          return null !== ei && mi.push((0, Xm.t)((ii => {
            ii.some(ei) && Ui()
          }))), null !== Ri && mi.push(Ri(Ui)), () => {
            for (const ii of mi) ii()
          }
        }
      }
    }

    function qm(ii) {
      return ii && {
        name: ii.name,
        amount: ii.amount,
        attributes: ii.attributes
      }
    }
    const hm = new WeakMap;

    function gm(ii) {
      let ui = hm.get(ii);
      return void 0 === ui && (ui = (0, zm.creativeItemIds)().map((ui => ({
        name: ii.nameOfId(ui),
        amount: ii.isStackableId(ui) ? 1 : null,
        attributes: Dm("Gun" === (0, zm.itemTypeOf)(ui) ? {
          type: "Gun",
          clipSize: (0, zm.clipSizeOf)(ui)
        } : void 0)
      }))), hm.set(ii, ui)), ui
    }

    function rm(ii, ui, Ui, ei) {
      const Ri = ui => (ii.flush(ei), ui),
        Wi = Ui => {
          var ei, Ri, Wi, mi, li, Gi, Ii;
          const vi = ii.slot(Ui);
          if (!vi) return null;
          const {
            rootName: Si,
            metaStr: Pi
          } = ui.getMetaInfo(vi.name);
          return {
            name: vi.name,
            amount: vi.amount,
            attributes: vi.attributes,
            instance: ii.instance(Ui),
            displayName: null !== (ei = vi.attributes.customDisplayName) && void 0 !== ei ? ei : ui.getDisplayName(Si),
            requiresAmmo: "RequiresAmmo" === Pi,
            clipSize: null !== (Ri = null !== (Wi = null === (mi = vi.attributes.customAttributes) || void 0 === mi || null === (li = mi.gunStats) || void 0 === li ? void 0 : li.clipSize) && void 0 !== Wi ? Wi : null === (Gi = ui.getGunStats(Si)) || void 0 === Gi ? void 0 : Gi.clipSize) && void 0 !== Ri ? Ri : null === (Ii = vi.typeObj) || void 0 === Ii ? void 0 : Ii.clipSize
          }
        },
        mi = function(ii, ui) {
          let Ui = null,
            ei = {
              focus: null,
              recipes: [],
              detail: null
            },
            Ri = -1,
            Wi = !1;
          const mi = new Set;
          return {
            read() {
              var mi, li, Gi;
              if (null === Ui) return null !== ei.focus && (ei = {
                ...ei,
                focus: null
              }), ei;
              const Ii = Ri === ii.changes;
              if (ei.focus === Ui && Ii) return ei;
              const vi = Ii && Wi && (null === (mi = ei.focus) || void 0 === mi ? void 0 : mi.station) === Ui.station ? ei.recipes : null;
              if (Ri = ii.changes, 0 === ii.length) return ei = {
                focus: Ui,
                recipes: [],
                detail: null
              }, ei;
              let Si = 0;
              if (null !== Ui.recipe) try {
                Si = ui.getItemId(Ui.recipe.name)
              } catch {}
              const Pi = ii.craftingView(Ui.station, Si, null !== (li = null === (Gi = Ui.recipe) || void 0 === Gi ? void 0 : Gi.zS) && void 0 !== li ? li : 0);
              return Wi = null !== Pi, ei = null === Pi ? {
                focus: Ui,
                recipes: [],
                detail: null
              } : function(ii, ui, Ui, ei) {
                const Ri = null === ei ? function(ii, ui) {
                    let Ui = Yi.tb.BYTES;
                    const ei = [];
                    for (let Ri = Yi.tb.recipes(ii, 0); Ri > 0; Ri--) {
                      const Ri = Yi.ib.flags(ii, Ui),
                        Wi = {
                          name: ui.nameOfId(Yi.ib.item(ii, Ui)),
                          zS: Yi.ib.recipe(ii, Ui),
                          requires: [],
                          produces: Yi.ib.produces(ii, Ui),
                          haveIngredients: 0 !== (Ri & Yi.fb.HaveIngredients),
                          listed: 0 !== (Ri & Yi.fb.Listed)
                        };
                      Ui = Hm(ii, Ui, ((Ui, ei, Ri) => {
                        Wi.requires.push({
                          items: nm(ii, ei, Ui, ui),
                          amt: Ri
                        })
                      })), ei.push(Wi)
                    }
                    return {
                      recipes: ei,
                      at: Ui
                    }
                  }(ii, ui) : {
                    recipes: ei,
                    at: Vm(ii)
                  },
                  {
                    recipes: Wi
                  } = Ri;
                let {
                  at: mi
                } = Ri;
                const li = Yi.tb.flags(ii, 0);
                if (null === Ui.recipe || 0 === (li & Yi.pb.Detail)) return {
                  focus: Ui,
                  recipes: Wi,
                  detail: null
                };
                const Gi = {},
                  Ii = {};
                for (let Pi = Yi.tb.ingredients(ii, 0); Pi > 0; Pi--) {
                  const Ui = Yi.bb.item(ii, mi),
                    ei = Yi.bb.from(ii, mi),
                    Ri = Yi.bb.amount(ii, mi);
                  mi += Yi.bb.BYTES;
                  const Wi = ei === Yi.I ? null : nm(ii, mi, ei, ui);
                  if (null !== Wi && (mi += 2 * ei), 0 === Ui) continue;
                  const li = ui.nameOfId(Ui);
                  Gi[li] = Ri, null !== Wi && (Ii[li] = Wi)
                }
                const {
                  name: vi,
                  zS: Si
                } = Ui.recipe;
                return {
                  focus: Ui,
                  recipes: Wi,
                  detail: {
                    name: vi,
                    zS: Si,
                    craftAllTimes: Yi.tb.craftAllTimes(ii, 0),
                    roomForOne: 0 !== (li & Yi.pb.RoomForOne),
                    resultStackable: Boolean(ui.getItemStat(vi, "stackable")),
                    amounts: Gi,
                    ingredientsCraftedFrom: Ii
                  }
                }
              }(Pi, ui, Ui, vi), ei
            },
            setFocus(ii) {
              Ui = ii;
              for (const ui of [...mi]) ui()
            },
            watchFocus: ii => (mi.add(ii), () => {
              mi.delete(ii)
            })
          }
        }(ii, ui);
      return {
        states: {
          inventory: Tm(ii, (() => {
            const Ui = ii.length;
            if (0 === Ui) return sm;
            const ei = [];
            for (let ui = 0; ui < Yi.ld; ui++) ei.push(qm(ii.slot(ui)));
            const Ri = ii.slotIcon,
              Wi = ei[ii.selectedSlot];
            0 !== Ri && Wi && (ei[ii.selectedSlot] = {
              ...Wi,
              icon: ui.nameOfId(Ri)
            });
            const mi = (0, Ei.f)((ii => ui.getClientOption(ii)));
            let li = [],
              Gi = null;
            if (Ui > Yi.ld) {
              for (let ui = Yi.ld; ui < Ui; ui++) li.push(qm(ii.slot(ui)));
              Gi = {
                type: null,
                pos: [...ii.Ue],
                numSlots: Ui - Yi.ld,
                ironChest: null
              }
            } else mi && (li = gm(ui));
            return {
              player: ei,
              chestOrCreative: li,
              chest: Gi,
              creative: mi,
              selectedSlot: ii.selectedSlot,
              freeSlots: ii.freeSlots()
            }
          }), (0, Xm.k)(...Ei.b)),
          hotbar: Tm(ii, (() => {
            if (0 === ii.length) return Om;
            const ui = [];
            for (let ii = 0; ii < dm; ii++) ui.push(Wi(ii));
            return {
              items: ui,
              ammo: ii.amountOf("Ammo"),
              selectedSlot: ii.selectedSlot
            }
          }), (0, Xm.g)("DisplayName", "GunStats")),
          crafting: Tm(ii, mi.read, null, mi.watchFocus),
          heldItemAim: Tm(ii, (() => {
            var ei;
            if (!Ui()) return tm;
            const Ri = null === (ei = ii.held()) || void 0 === ei ? void 0 : ei.typeObj,
              Wi = "Gun" === (null === Ri || void 0 === Ri ? void 0 : Ri.type),
              mi = void 0 !== Ri && void 0 !== ui.getItemStat(Ri.name, "dashImpulse");
            return {
              gun: Wi,
              aimable: Wi || !0 === (null === Ri || void 0 === Ri ? void 0 : Ri.showsAimingUi),
              chargeName: "Chargeable" === (null === Ri || void 0 === Ri ? void 0 : Ri.type) ? Ri.name : null,
              dashName: mi ? Ri.name : null
            }
          }), null, (ii => function(ii, ui) {
            let Ui = ii();
            return (0, Ym.A)((() => {
              const ei = ii();
              ei !== Ui && (Ui = ei, ui(ei))
            }))
          }(Ui, ii)))
        },
        events: {
          hotbarSlotRequested: (0, Xm.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Xm.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, Xm.d)("numkeyPressed"),
          inventoryDropRequested: (0, Xm.d)("DropInvenItem"),
          chestToggled: (0, Xm.d)("chestToggleFromServer"),
          chestRefreshed: (0, Xm.d)("chestRefreshedFromServer", jm),
          inventorySynced: (0, Xm.d)("syncedInvenFromServer", jm),
          enchantingTableOpened: (0, Xm.d)("enchantingTable", (ii => {
            let {
              position: Ui,
              ov: ei
            } = ii;
            return {
              position: [...Ui],
              blockName: ui.getMetaInfo(ei).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(ui) {
            ii.selectSlot(ui), ii.flush(ei)
          },
          removeInventoryItem(ui) {
            let {
              slot: Ui,
              amount: ei,
              drop: Wi
            } = ui;
            return Ri(ii.remove(Ui, ei, Wi))
          },
          swapInventorySlots(ui) {
            let {
              a: Ui,
              b: ei
            } = ui;
            return Ri(ii.swap(Ui, ei))
          },
          moveInventoryItem(ui) {
            let {
              from: Ui,
              to: ei,
              amount: Wi
            } = ui;
            return Ri(ii.move(Ui, ei, Wi))
          },
          quickMoveInventoryItem(ui) {
            let {
              slot: Ui,
              start: ei,
              end: Wi,
              amount: mi
            } = ui;
            return Ri(ii.quickMove(Ui, ei, Wi, mi))
          },
          closeChest() {
            ii.closeChest(), ii.flush(ei), Gi.h.dS("chestClosedByPlayer")
          },
          focusCrafting(ii) {
            mi.setFocus(ii)
          },
          craftRecipe(ui) {
            let {
              name: Ui,
              zS: ei,
              times: Wi
            } = ui;
            return Ri(ii.craft(Ui, ei, Wi))
          },
          salvageItem(ui) {
            let {
              slot: Ui,
              name: ei,
              amount: Wi
            } = ui;
            return Ri(ii.salvage(Ui, ei, Wi))
          },
          enchantItem(ui) {
            let {
              slot: Ui,
              level: ei,
              tablePos: Ri
            } = ui;
            ii.enchant(Ui, ei, Ri)
          }
        },
        queries: {
          enchantingOffer(Ui) {
            let {
              slot: ei,
              blockName: Ri
            } = Ui;
            return function(ii, ui, Ui, ei) {
              const Ri = ii.slot(Ui);
              if (!Ri || !ui.getClientOption("canCraft") || !(0, Zm.j)(ei) || (0, Zm.i)(Ri.attributes)) return km;
              const Wi = (0, zm.enchantmentPerksOf)(ui.getItemId(Ri.name));
              if (0 === Wi.length) return km;
              const mi = [];
              for (let li = 0; li < Qm.d; li++) {
                const {
                  commonProb: ii,
                  uncommonProb: ui,
                  rareProb: Ui,
                  epicProb: Ri,
                  legendaryProb: Wi,
                  level: Gi
                } = (0, Zm.e)(ei, li);
                mi.push({
                  level: Gi,
                  odds: [ii, ui, Ui, Ri, Wi].map((ii => 100 * ii))
                })
              }
              return {
                perks: [...Wi],
                options: mi
              }
            }(ii, ui, ei, Ri)
          }
        }
      }
    }
    const km = Object.freeze({
      perks: [],
      options: []
    });

    function jm() {
      return null
    }

    function nm(ii, ui, Ui, ei) {
      const Ri = [];
      for (let Wi = 0; Wi < Ui; Wi++) {
        const Ui = ii.getUint16(ui + 2 * Wi, !0);
        0 !== Ui && Ri.push(ei.nameOfId(Ui))
      }
      return Ri
    }

    function Vm(ii) {
      let ui = Yi.tb.BYTES;
      for (let Ui = Yi.tb.recipes(ii, 0); Ui > 0; Ui--) ui = Hm(ii, ui);
      return ui
    }

    function Hm(ii, ui, Ui) {
      let ei = Yi.ib.requires(ii, ui);
      for (ui += Yi.ib.BYTES; ei > 0; ei--) {
        const ei = Yi.lb.items(ii, ui);
        null === Ui || void 0 === Ui || Ui(ei, ui + Yi.lb.BYTES, Yi.lb.amount(ii, ui)), ui += Yi.lb.BYTES + 2 * ei
      }
      return ui
    }
    class Em {
      constructor(ii) {
        this.api = ii, this.positions = new Map, this.targeted = {
          SF: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          OE: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ii) {
        let ui = this.positions.get(ii);
        return ui || (this.api.checkValid(ii) || this.api.isLocal(ii) ? (ui = [NaN, NaN, NaN], this.api.readPosition(ii, ui), this.positions.set(ii, ui), ui) : null)
      }
      bK() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [ui, Ui] of this.positions) this.api.readPosition(ui, Ui) || this.api.checkValid(ui) || this.api.isLocal(ui) || this.positions.delete(ui);
        const ii = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Yi.v.playerFlags(ii, 0) & Yi.yd.Breaking) && Yi.v.breakingProgress(ii, 0) >= 0, this.isBreaking)
          for (let ui = 0; ui < 3; ui++) this.breaking[ui] = Yi.v.breakingPos(ii, 0, ui)
      }
      refreshTarget() {
        const ii = this.api.apiView,
          ui = Yi.v.targetBlockId(ii, 0);
        if (this.hasTarget = ui !== Yi.Wc, this.hasTarget) {
          const Ui = this.targeted;
          Ui.SF = ui;
          for (let ui = 0; ui < 3; ui++) Ui.position[ui] = Yi.v.targetBlock(ii, 0, ui), Ui.normal[ui] = Yi.v.targetNormal(ii, 0, ui), Ui.OE[ui] = Yi.v.targetAdjacent(ii, 0, ui)
        }
      }
      despawned(ii) {
        const ui = this.positions.get(ii);
        ui && !this.api.isLocal(ii) && (ui.fill(NaN), this.positions.delete(ii))
      }
    }
    var fm = Ui(43957),
      Nm = Ui(43943),
      ym = Ui(42084),
      Km = Ui(39046);
    const cm = 1,
      om = 2;
    class Fm {
      constructor() {
        this.game = new Km.c, this.client = new Km.c, this.held = 0, this.movesFly = null
      }
      setGame(ii) {
        if (null === ii || "object" !== typeof ii) return !1;
        const {
          key: ui,
          value: Ui
        } = ii;
        return "string" === typeof ui && (this.game.setBooleanType(ui, Boolean(Ui)), !0)
      }
      setClient(ii, ui) {
        this.client.setBooleanType(ii, ui)
      }
      clearGame() {
        this.game = new Km.c, this.movesFly = null
      }
      setMovesFly(ii) {
        this.movesFly = ii
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? cm : 0) | (this.client._getTotalBooleanVal() ? om : 0)
      }
      write(ii) {
        const ui = this.perms(),
          {
            movesFly: Ui
          } = this;
        if (ui === this.held && null === Ui) return !0;
        let ei = Yi.Xb.Keep;
        return null !== Ui && (ei = Ui ? Yi.Xb.On : Yi.Xb.Off), !(!ii || !(0, Yi.pe)(ii, 0, ei, ui, Ui ? 1 : 0)) && (this.held = ui, this.movesFly = null, !0)
      }
    }
    var xm = Ui(44154);
    class am {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ii, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Ii.e,
          get y() {
            return ui()
          }
        }
      }
      get hasView() {
        const ii = this.api.apiView,
          ui = Yi.v.viewProj;
        return 0 !== ui(ii, 0, 3) || 0 !== ui(ii, 0, 7) || 0 !== ui(ii, 0, 11) || 0 !== ui(ii, 0, 15)
      }
      get cameraPosition() {
        const ii = this.api.apiView,
          {
            eye: ui
          } = this;
        for (let Ui = 0; Ui < 3; Ui++) ui[Ui] = Yi.v.eye(ii, 0, Ui);
        return ui
      }
      get cameraDirection() {
        const ii = this.api.apiView,
          ui = Yi.v.viewProj,
          Ui = ui(ii, 0, 3),
          ei = ui(ii, 0, 7),
          Ri = ui(ii, 0, 11),
          Wi = Math.hypot(Ui, ei, Ri),
          {
            forward: mi
          } = this;
        return Wi > 0 && (mi[0] = Ui / Wi, mi[1] = ei / Wi, mi[2] = Ri / Wi), mi
      }
      get cameraHeading() {
        return Yi.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Yi.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Yi.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Yi.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ii) {
        return this.screenPos(ii, !0)
      }
      screenPos(ii, ui) {
        this.clip(ii, ui);
        const {
          clipX: Ui,
          clipY: ei,
          clipW: Ri
        } = this;
        if (Ri > 0) {
          const ii = Ui / Ri * 50,
            ui = -ei / Ri * 50;
          return Math.abs(ii) <= this.screenBandPct.x && Math.abs(ui) <= this.screenBandPct.y ? {
            x: 50 + ii,
            y: 50 + ui
          } : this.clampToBand(ii, ui)
        }
        const Wi = this.cameraPosition,
          mi = Math.hypot(ii[0] - Wi[0], ii[1] - Wi[1], ii[2] - Wi[2]),
          li = this.api.apiView,
          Gi = Yi.v.viewProj,
          Ii = mi > 0 ? Ui / mi : 0,
          vi = mi > 0 ? -ei / mi : 0,
          Si = Math.hypot(Gi(li, 0, 1), Gi(li, 0, 5), Gi(li, 0, 9)),
          Pi = Ii / Math.hypot(Gi(li, 0, 0), Gi(li, 0, 4), Gi(li, 0, 8)),
          Di = vi / Si,
          Zi = !(Math.abs(Pi) >= .001 || Math.abs(Di) >= .001);
        return this.clampToBand(Ii, Zi ? -(Si || 1) : vi)
      }
      projectDirectionToScreenPos(ii) {
        if (!this.hasView) return;
        const ui = this.cameraPosition,
          Ui = this.along;
        for (let ei = 0; ei < 3; ei++) Ui[ei] = ui[ei] + 10 * ii[ei];
        return this.screenPos(Ui, !1)
      }
      projectWorldPosToViewport(ii) {
        this.clip(ii, !0);
        const {
          clipX: ui,
          clipY: Ui,
          clipW: ei
        } = this;
        return ei > 0 ? {
          x: 50 + ui / ei * 50,
          y: 50 - Ui / ei * 50
        } : null
      }
      clip(ii, ui) {
        ui && (0, xm.d)();
        const Ui = this.api.apiView,
          ei = ii[0] - Yi.v.origin(Ui, 0, 0),
          Ri = ii[1] - Yi.v.origin(Ui, 0, 1),
          Wi = ii[2] - Yi.v.origin(Ui, 0, 2),
          mi = Yi.v.viewProj;
        this.clipX = mi(Ui, 0, 0) * ei + mi(Ui, 0, 4) * Ri + mi(Ui, 0, 8) * Wi + mi(Ui, 0, 12), this.clipY = mi(Ui, 0, 1) * ei + mi(Ui, 0, 5) * Ri + mi(Ui, 0, 9) * Wi + mi(Ui, 0, 13), this.clipW = mi(Ui, 0, 3) * ei + mi(Ui, 0, 7) * Ri + mi(Ui, 0, 11) * Wi + mi(Ui, 0, 15)
      }
      clampToBand(ii, ui) {
        return (0, Ii.h)(ii, ui, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Am = Ui(8140);
    const Mm = new TextEncoder,
      bm = new Uint8Array(Yi.S * Yi.P);
    class Jm {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(ii) {
        this.buttons = ii, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(ii) {
        if (this.held) return;
        const ui = new Uint8Array(Yi.S),
          Ui = new Uint8Array(Yi.S);
        let ei = 0,
          Ri = 0;
        for (const {
            id: Wi,
            keycode: mi
          }
          of this.buttons) {
          if (ei === Yi.S) break;
          const {
            read: ii,
            written: li
          } = Mm.encodeInto(Wi, bm.subarray(Ri, Ri + Yi.P));
          if (ii < Wi.length) continue;
          const Gi = Am.i[mi];
          ui[ei] = "number" === typeof Gi ? Gi : 0, Ui[ei] = li, ei++, Ri += li
        }
        this.held = (0, Yi.ce)(ii, 0, ei, ui, Ui, bm.subarray(0, Ri))
      }
    }

    function wm(ii, ui, Ui) {
      const ei = Mm.encode(ui);
      return ei.length <= Yi.P && function(ii, ui, Ui, ei) {
        return (0, RW.d)(), (0, Yi.nf)(ii, ui, Ui, ei)
      }(ii, 0, Ui ? 1 : 0, ei)
    }
    const Bm = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      pm = new TextDecoder,
      Lm = new TextEncoder,
      Cm = new Uint8Array(0),
      il = [0, 0, 0],
      ul = {
        off: Yi.Ad.Off,
        key: Yi.Ad.Key,
        touch: Yi.Ad.Touch
      };
    class Ul {
      constructor(ii) {
        var ui;
        this.options = ii, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Jm, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Vi.n.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Fm, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = ii => {
          if ((0, zi.h)(ii)) throw ii;
          this.onError(ii)
        }, this.api = ii.api, this.tables = ii.tables, this.onError = null !== (ui = ii.onError) && void 0 !== ui ? ui : ii => {
          console.error("Error in client game callback", ii)
        };
        const Ui = ii.batchUpdates;
        this.netBatch = Ui ? function(ii, ui) {
          return {
            joins: ii => "message" === ii.type && ii.Bv === mm.Dc.NewClientOptions,
            run: Ui => {
              const ei = {};
              try {
                ii((() => {
                  try {
                    Ui()
                  } catch (ii) {
                    ei.threw = !0, ei.error = ii
                  }
                }))
              } catch (Ri) {
                ui(Ri)
              }
              if (ei.threw) throw ei.error
            }
          }
        }(Ui, this.onError) : void 0, this.renderFrame = new am(this.api, ii.screenBandY), this.live = new Em(this.api), this.chunks = new ue(this.api.memory, (() => this.api.apiView)), this.items = new nW({
          api: this.api,
          tables: ii.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ii.beforeOp
        });
        const ei = () => this.stopped() ? null : this.cmd,
          Ri = () => this.sessionLive;
        this.entityInfoWatch = new Rm({
          cmd: ei,
          onError: this.onError
        }), this.entityInfo = new Wm({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Ri
        }), this.particles = new JW({
          cmd: ei,
          isSessionLive: Ri,
          onError: this.onError
        }), this.clientApi = new OW({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ii.tables,
          cmd: ei,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Ri,
          beforeWrite: () => {
            var ui;
            if (this.stopped()) return !1;
            const Ui = this.generation;
            return !1 !== (null === (ui = ii.beforeWrite) || void 0 === ui ? void 0 : ui.call(ii)) && Ui === this.generation
          },
          playerDbId: () => {
            const ii = this.session;
            if (null === ii) throw new Error("No game session has started, so the local player has no DB id");
            return ii.playerDbId
          },
          playSound: ii.playSound,
          preloadSounds: ii.preloadSounds,
          hasPackModel: ii.hasPackModel,
          connectionSuspended: ii.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new KU({
          api: this.api,
          reportError: ui => {
            var Ui;
            this.report(ui), null === (Ui = ii.reportCameraFault) || void 0 === Ui || Ui.call(ii, ui)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ii.cameraScreen,
          showFacing: ii.showCameraFacing,
          watched: {
            predict: (ii, ui) => {
              this.predictFollowTarget(ii, ui)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= rm(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(ii) {
        const ui = this.sessionLive ? this.sendCmd() : null;
        return null !== ui && (Ui = ui, ei = 0, Ri = ii[0], Wi = ii[1], mi = ii[2], (0, RW.d)(), (0, Yi.he)(Ui, ei, Ri, Wi, mi));
        var Ui, ei, Ri, Wi, mi
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ii) {
        const ui = this.liveCmd();
        return null === ui ? (this.pendingZoom = ii, !1) : (this.pendingZoom = null, (0, Yi.bg)(ui, 0, ii, 1))
      }
      qN(ii) {
        const ui = this.stopped() ? null : this.cmd;
        return null !== ui && (0, Yi.Xf)(ui, 0, ii ? 1 : 0)
      }
      respawn() {
        const ii = this.sessionLive ? this.sendCmd() : null;
        return null !== ii && (ui = ii, Ui = 0, (0, RW.d)(), (0, Yi.yf)(ui, Ui));
        var ui, Ui
      }
      bindCustomButtonKeys(ii) {
        this.customButtons.set(ii)
      }
      pressCustomButton(ii, ui) {
        const Ui = this.sessionLive ? this.sendCmd() : null;
        return null !== Ui && wm(Ui, ii, ui)
      }
      predictSpectatorSwitch(ii, ui) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(ii, ui)
      }
      padMove(ii, ui, Ui, ei, Ri, Wi) {
        const mi = this.liveCmd();
        return null !== mi && (0, Yi.Te)(mi, 0, ii, ui, Ui, ei, Ri, Wi)
      }
      thirdPersonFor(ii) {
        const ui = this.liveCmd();
        return null !== ui && (0, Yi.jg)(ui, 0, null !== ii && void 0 !== ii ? ii : 1 / 0)
      }
      predictFollowTarget(ii, ui) {
        const Ui = this.liveCmd();
        return null !== Ui && (0, Yi.lf)(Ui, 0, ii, ui, 0)
      }
      clearFollowPrediction() {
        const ii = this.liveCmd();
        return null !== ii && (0, Yi.lf)(ii, 0, 0, 0, 1)
      }
      send(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ei = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== ei && WW(ei, Ui ? Qi.Qd : 0, ii, (0, rU.d)(ui))
      }
      socketAttached(ii) {
        this.openSocket = ii, this.socketLeftSinceAttach = !1
      }
      socketDetached(ii) {
        this.openSocket === ii && (this.openSocket = 0)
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
      attach(ii) {
        const ui = () => ii.isStopped;
        this.stopped = ui, this.cmd = ii.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Ui = this.api.apiView;
        this.overflowGen = Yi.v.eventOverflowGen(Ui, 0), this.resyncOwed = 0 !== Yi.v.eventOverflowMask(Ui, 0), ii.setGameHost(this), ii.setEventWalker((ii => {
          this.api.walk(ii, this, ui)
        }))
      }
      watchPromptPick(ii) {
        this.promptWatch = ii, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : el(Yi.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Yi.tc.None : Yi.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Yi.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ii || ii >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ii, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ii) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ii)
      }
      netEvent(ii) {
        "connection" === ii.type ? ii.phase === Qi.W.Activated && ii.conn !== this.activeConn && ii.conn > this.closedThrough ? (this.endSession(), this.activeConn = ii.conn, this.endGameGrants(), this.dropGameCamera()) : ii.phase !== Qi.W.Left && ii.phase !== Qi.W.Closed || ii.conn !== this.activeConn ? ii.phase === Qi.W.Resumed && 0 !== this.activeConn && ii.conn > this.closedThrough && (this.activeConn = ii.conn) : this.closeGame() : ii.conn === this.activeConn && 0 !== ii.conn && (ii.Bv === Nm.t ? this.gunHit(ii.payload) : ii.Bv === mm.Dc.EditItemCraftingRecipes || ii.Bv === Nm.S ? this.items.touch() : (this.serverOptions(ii), this.gameMessage(ii)));
        const ui = this.options.onNetEvent;
        ui && this.guard((() => {
          ui(ii)
        }))
      }
      serverOptions(ii) {
        const ui = this.options.serverOptions,
          Ui = ui ? this.decoded(lm, ii) : null;
        if (ui && Ui) {
          this.guard((() => {
            ui.applyNewClientOptions(Ui)
          }));
          const ii = Ui.holdThirdPerson;
          void 0 !== ii && (this.thirdPersonWanted = ii, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ii) {
        let ui = null;
        try {
          ui = function(ii) {
            if ("message" !== ii.type || ii.Bv !== mm.Dc.GameCodeMessage || ii.payloadKind !== Qi.Jc.Msgpack) return null;
            const ui = (0, rU.c)(ii.payload);
            if (null === ui || "object" !== typeof ui || "string" !== typeof ui.messageType) throw new Error("GameCodeMessage without a messageType");
            return ui
          }(ii)
        } catch (Ui) {
          this.sessionLive && this.onError(Ui)
        }
        if (ui) {
          const {
            messageType: ii,
            data: Ui
          } = ui;
          if ((0, Ni.d)(ii)) return void this.guard((() => {
            (0, Ni.c)(ii, Ui)
          }));
          "freeCamPerms" === ii && this.freeCam.setGame(Ui) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (ui => {
            ui.onReceivedMessageFromServer(ii, Ui)
          }))
        }
      }
      decoded(ii, ui) {
        try {
          return ii(ui)
        } catch (Ui) {
          return this.onError(Ui), null
        }
      }
      setClientFreeCameraGrant(ii, ui) {
        this.freeCam.setClient(ii, ui), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ii) {
        this.freeCam.setMovesFly(ii), this.writeFreeCam()
      }
      setBlockHighlight(ii) {
        this.highlight = ii, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ii = this.thirdPersonWanted;
        ii !== this.thirdPersonHeld && this.thirdPersonFor(ii ? void 0 : 0) && (this.thirdPersonHeld = ii)
      }
      writeOwedHighlight() {
        const ii = this.liveCmd();
        if (null === ii || !this.highlightOwed) return;
        const ui = this.highlight;
        this.highlightOwed = null === ui ? !(0, Yi.Ae)(ii, 0, il, il, 0) : !(0, Yi.Ae)(ii, 0, ui.pos, ui.normal, 1)
      }
      localPlayerBound(ii) {
        var ui, Ui;
        if (0 === this.activeConn || this.sessionLive && ii === this.boundId) return;
        const ei = this.sessionLive;
        let Ri, Wi, li, Gi;
        this.endSession(), ei && this.restartGameCamera();
        try {
          var Ii;
          this.session = null;
          const ii = this.options.sessionInfo(this.activeConn);
          if (this.session = ii, !ii) return;
          Ri = ii.gameNameWithVariation, Wi = null !== (Ii = (0, mi.Fb)(Ri)) && void 0 !== Ii ? Ii : void 0, li = (0, Hi.q)(ii.lobbyName), Gi = (0, Hi.G)(ii.lobbyName)
        } catch (di) {
          return void this.onError(di)
        }
        const vi = {
          localPlayerId: String(ii)
        };
        let Si = {},
          Pi = [];
        try {
          var Di, Zi;
          Si = null !== (Di = null === (Zi = this.options.gameFactory((0, mi.Lb)(Ri))) || void 0 === Zi ? void 0 : Zi(Gi, li, Wi, vi)) && void 0 !== Di ? Di : {}
        } catch (di) {
          this.report(di)
        }
        try {
          var Xi, Qi;
          Pi = function(ii, ui) {
            return Object.values({
              ...ii,
              ...ui
            }).filter((ii => null !== ii))
          }(null === (Xi = (Qi = this.options).defaultPlugins) || void 0 === Xi ? void 0 : Xi.call(Qi, Gi, li, Wi, vi), Si.plugins)
        } catch (di) {
          this.report(di)
        }
        const zi = [Si, ...Pi];
        this.owners = zi, this.tickers = zi.filter((ii => void 0 !== ii.xS)), this.renderers = zi.filter((ii => void 0 !== ii.onAfterRender)), this.receivers = zi.filter((ii => void 0 !== ii.onReceivedMessageFromServer)), this.writeAltVeto(zi), this.writeHooks(zi), this.writePublicLobby(Gi), this.writeLocalDbId(null !== (ui = null === (Ui = this.session) || void 0 === Ui ? void 0 : Ui.playerDbId) && void 0 !== ui ? ui : null), this.boundId = ii, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(zi, (ii => {
          var ui;
          null === (ui = ii.onCreate) || void 0 === ui || ui.call(ii, this.clientApi)
        }));
        const Yi = this.generation;
        setTimeout((() => {
          if (Yi !== this.generation) return;
          (0, Ei.f)((ii => this.tables.getClientOption(ii))) && gm(this.tables)
        }), 0)
      }
      chunkSlot(ii, ui, Ui, ei, Ri, Wi) {
        const mi = this.chunks.apply(ii, ui, Ui, ei, Ri, Wi);
        "arrived" === mi ? (0, fi.g)() : "reset" === mi && (0, fi.d)()
      }
      entityAdded(ii) {
        var ui;
        this.entityInfo.stale(ii), null === (ui = this.options.replayEntities) || void 0 === ui || ui.entityAdded(ii)
      }
      entityInfoChanged(ii) {
        var ui;
        this.entityInfo.stale(ii), null === (ui = this.options.replayEntities) || void 0 === ui || ui.entityInfoChanged(ii)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ii = performance.now();
          this.round(this.tickers, Rl), (0, Ym.e)(performance.now() - ii)
        }
      }
      afterWalk(ii) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const ui = this.options.replayEntities;
        ui && this.guard((() => {
          this.entityInfoWatch.want(em, ui.wantsWatch), ui.flush(this.entityInfoWatch.on)
        }));
        const Ui = this.api.apiView,
          ei = Yi.v.frameMs(Ui, 0);
        ym.l.frame(ei, Yi.v.heading(Ui, 0), Yi.v.pitch(Ui, 0), ym.h[ii]);
        const Ri = (0, Ym.n)(ii, ei);
        if (null !== Ri) {
          const ii = this.renderFrame;
          this.guard((() => {
            (0, Sm.c)().turnDamageIndicators(ii.cameraHeading), (0, Sm.c)().turnSoundCues(ii.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Ri)
          })), this.round(this.renderers, (ui => {
            ui.onAfterRender(Ri, ii)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Ri)
        } catch (mi) {
          this.report(mi)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const Wi = this.ticks;
        this.ticks = 0, (0, Ym.j)(Wi, ii, Ri, this.report)
      }
      entityRemoved(ii) {
        this.live.despawned(ii), this.entityInfo.removed(ii)
      }
      ackEventOverflow() {
        const ii = this.api.apiView,
          ui = Yi.v.eventOverflowGen(ii, 0),
          Ui = ui - this.overflowGen >>> 0;
        if (0 === Ui && !this.resyncOwed) return;
        this.overflowGen = ui;
        const ei = Yi.v.eventOverflowMask(ii, 0),
          Ri = this.cmd;
        0 === ei || null === Ri || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Yi.me)(Ri, 0, ei);
        const Wi = this.options.onEventOverflow;
        0 !== Ui && Wi && this.guard((() => {
          Wi(ei, Ui)
        }))
      }
      gameCall(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        if (ii === Yi.gc.Director) try {
          return this.scriptedCamera.call(ui, Ui, ei, Ri, Wi, mi)
        } catch (Ii) {
          return this.report(Ii), Yi.ub.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ii === Yi.gc.AltVeto ? Yi.k.Allow : 0;
        try {
          return this.callGames(ii, ui, Ui, ei, Ri, Wi, mi, li)
        } catch (Ii) {
          throw (0, zi.h)(Ii) && (this.fault = Ii), Ii
        }
      }
      takeFault() {
        const ii = this.fault;
        return this.fault = void 0, ii
      }
      callGames(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Gi
        } = this.options, Ii = String(this.boundId);
        switch (ii) {
          case Yi.gc.AltVeto:
          case Yi.gc.AltAction: {
            const li = 0 !== mi,
              [vi, Si, Pi] = li ? [ui, Ui, ei] : [void 0, void 0, void 0],
              Di = li ? Gi.nameOfId(Ri) : "Air",
              Zi = el(Wi);
            if (ii === Yi.gc.AltAction) return this.first((ii => {
              var ui;
              return null === (ui = ii.onPlayerAltAction) || void 0 === ui ? void 0 : ui.call(ii, Ii, vi, Si, Pi, Di, Zi)
            })), 0;
            const Xi = this.first((ii => {
              var ui;
              return null === (ui = ii.onPlayerAttemptAltAction) || void 0 === ui ? void 0 : ui.call(ii, Ii, vi, Si, Pi, Di, Zi)
            }));
            return "preventAction" === Xi ? Yi.k.Prevent : "preventPlacement" === Xi ? Yi.k.PreventPlacement : Yi.k.Allow
          }
          case Yi.gc.Click: {
            const ii = li,
              vi = 0 !== (ii & Yi.Z.Alt),
              Si = 0 !== (ii & Yi.Z.HasPos),
              Pi = Si ? Gi.nameOfId(Ri) : "Air",
              [Di, Zi, Xi] = Si ? [ui, Ui, ei] : [null, null, null],
              Qi = el(Wi),
              zi = 0 !== (ii & Yi.Z.Up),
              di = el(mi);
            if (0 === (ii & Yi.Z.AttackOnly) && this.first((ii => {
                var ui, Ui;
                return zi ? null === (ui = ii.onPlayerClickUp) || void 0 === ui ? void 0 : ui.call(ii, Ii, vi, Di, Zi, Xi, Pi, Qi) : null === (Ui = ii.onPlayerClick) || void 0 === Ui ? void 0 : Ui.call(ii, Ii, vi, Di, Zi, Xi, Pi, Qi)
              })), !zi && !vi && null !== di) {
              const ii = this.clientApi.getPositionView(di),
                ui = ii ? [ii[0], ii[1], ii[2]] : [0, 0, 0];
              this.first((ii => {
                var Ui;
                return null === (Ui = ii.onPlayerAttackEntity) || void 0 === Ui ? void 0 : Ui.call(ii, Ii, di, ui)
              }))
            }
            return 0
          }
          case Yi.gc.ChangeBlock: {
            const ii = Gi.nameOfId(Ri),
              mi = Gi.nameOfId(Wi);
            return this.first((Ri => {
              var Wi;
              return null === (Wi = Ri.onPlayerChangeBlock) || void 0 === Wi ? void 0 : Wi.call(Ri, Ii, ui, Ui, ei, ii, mi)
            })), 0
          }
          case Yi.gc.DropItem: {
            const ii = Gi.nameOfId(ui);
            return this.first((ui => {
              var Ri;
              return null === (Ri = ui.onPlayerDropItem) || void 0 === Ri ? void 0 : Ri.call(ui, Ii, ii, Ui, ei)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ii}`)), 0
        }
      }
      changeBlockFail(ii, ui, Ui, ei, Ri, Wi, mi) {
        const li = Ri === Yi.Oc ? null : pm.decode(this.api.eventBytes(Wi, Math.min(Ri, mi)));
        this.failures.push({
          Be: [ii, ui, Ui],
          pe: ei,
          Le: li
        })
      }
      changeBlockFailEnd() {
        const ii = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (ui => {
          var Ui;
          null === (Ui = ui.onChangeBlockFail) || void 0 === Ui || Ui.call(ui, ii)
        })), this.dS("blockChangeRefused", null), this.dS("EditBoard", {
          pos: null
        }), this.dS("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ii, ui, Ui, ei, Ri, Wi) {
        ii === Yi.xc.ChestOpened ? this.items.chestOpened(Ui, ei, Ri) : ii !== Yi.xc.Synced && ii !== Yi.xc.ChestClosed && ii !== Yi.xc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ii, ui, Ui, ei) {
            switch (ii) {
              case Yi.xc.Synced:
                Gi.h.dS("syncedInvenFromServer");
                break;
              case Yi.xc.ChestOpened:
              case Yi.xc.ChestClosed:
                Gi.h.dS("chestToggleFromServer", ii === Yi.xc.ChestOpened, !0);
                break;
              case Yi.xc.ChestRefreshed:
                Gi.h.dS("chestRefreshedFromServer");
                break;
              case Yi.xc.EnchantingTable:
                Gi.h.dS("enchantingTable", {
                  ov: ei,
                  position: Ui
                });
                break;
              case Yi.xc.HotbarRequest:
                Gi.h.dS("setSelectedInventorySlotI", ui, !0);
                break;
              case Yi.xc.Scrolled:
                Gi.h.dS("ScrollInventorySlot", ui);
                break;
              case Yi.xc.NumberKey:
                Gi.h.dS("numkeyPressed", ui + 1);
                break;
              case Yi.xc.DropRequested:
                Gi.h.dS("DropInvenItem", 0 !== ui);
                break;
              default:
                throw new zi.d(`InventoryEvent of no kind: what ${ii}`)
            }
          }(ii, ui, [Ui, ei, Ri], Wi)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ii, ui, Ui, ei) {
        this.dS("shotPlayer", {
          playerId: String(ii),
          damage: ui,
          wasCrit: 0 !== ei,
          distance: Ui
        })
      }
      localHurt(ii, ui, Ui) {
        if (0 === (Ui & Qi.gc.Watched)) this.dS("closeShopOnDamaged", null);
        else if (!(0, Ki.e)()) return;
        this.guard((() => {
          Gi.h.dS("damagedByOtherPlayer", {
            RU: null,
            direction: Number.isNaN(ui) ? null : ui,
            wu: ii
          })
        }))
      }
      attackHit(ii, ui, Ui, ei, Ri) {
        this.guard((() => {
          Gi.h.dS("yourAttackHit", {
            kR: ei,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ii, ui, Ui]),
            hitSelf: Ri
          })
        }))
      }
      physicsType(ii) {
        this.localPhysicsType = ii, this.dS("PlayerPhysicsTypeUpdate", ii)
      }
      vehicleEffect(ii, ui, Ui, ei, Ri) {
        this.guard((() => {
          ii === Qi.de.UPDATE ? (0, ci.j)(ui, {
            icon: Ui,
            level: ei,
            displayName: null,
            durationMs: Ri
          }) : yi.c.remove(ui)
        }))
      }
      zoomChanged(ii) {
        this.zoom = ii, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.dS("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.dS("showBottomMessage", Bm)
      }
      showZoom() {
        const ii = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ii && this.zoomHeld || (this.zoomUnshown = !1, this.dS("cameraZoomSet", this.zoom)), this.zoomHeld = ii
      }
      gunHit(ii) {
        this.guard((() => {
          const {
            RU: ui,
            WU: Ui
          } = (0, fm.e)(Nm.t, ii);
          Gi.h.dS("damagedByOtherPlayer", {
            RU: ui,
            direction: Ui
          })
        }))
      }
      uiEvent(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        this.guard((() => {
          Pm(ii, ui, [Ui, ei, Ri], Wi, this.items, this.options.tables, (() => pm.decode(this.api.eventBytes(mi, li))))
        }))
      }
      writeAltVeto(ii) {
        const ui = this.cmd;
        if (!ui) return;
        let Ui;
        try {
          Ui = function(ii, ui) {
            const Ui = new Set;
            let ei = !1;
            for (const Ri of ii)
              if (Ri.onPlayerAttemptAltAction) {
                if (ei = !0, !Ri.altVetoBlocks) return {
                  mode: Yi.Zd.All,
                  roots: []
                };
                for (const ii of Ri.altVetoBlocks) Ui.add(ui.getMetaInfo(ii).rootId)
              } return ei ? Ui.size > Yi.Ic ? {
              mode: Yi.Zd.All,
              roots: []
            } : {
              mode: Yi.Zd.Filter,
              roots: [...Ui]
            } : {
              mode: Yi.Zd.Off,
              roots: []
            }
          }(ii, this.options.tables)
        } catch (Ri) {
          this.onError(Ri), Ui = {
            mode: Yi.Zd.All,
            roots: []
          }
        }
        if (Ui.mode === Yi.Zd.Off && !this.vetoSet) return;
        const ei = new Uint8Array(new Uint32Array(Ui.roots).buffer);
        (0, Yi.Ff)(ui, 0, Ui.mode, Ui.roots.length, ei) ? this.vetoSet = Ui.mode !== Yi.Zd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ii) {
        const ui = this.cmd;
        if (!ui) return;
        const Ui = function(ii) {
          let ui = 0;
          for (const Ui of ii) Ui.onPlayerAltAction && (ui |= 1 << Yi.gc.AltAction), (Ui.onPlayerClick || Ui.onPlayerClickUp || Ui.onPlayerAttackEntity) && (ui |= 1 << Yi.gc.Click), Ui.onPlayerChangeBlock && (ui |= 1 << Yi.gc.ChangeBlock), Ui.onPlayerDropItem && (ui |= 1 << Yi.gc.DropItem);
          return ui
        }(ii);
        (0 !== Ui || this.hooksSet) && ((0, Yi.Mf)(ui, 0, Ui) ? this.hooksSet = 0 !== Ui : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ii = this.cmd;
        ii && !this.stopped() && this.customButtons.write(ii)
      }
      writePromptWatch() {
        const ii = this.cmd,
          ui = this.promptWatch;
        ui !== this.promptWatchSent && ii && !this.stopped() && (0, Yi.qg)(ii, 0, ul[ui]) && (this.promptWatchSent = ui)
      }
      writePublicLobby(ii) {
        const ui = this.cmd;
        ui && ii !== this.writtenPublicLobby && ((0, Yi.Zf)(ui, 0, ii ? 1 : 0) ? this.writtenPublicLobby = ii : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ii) {
        const ui = this.cmd;
        ui && ((0, Yi.Qf)(ui, 0, null === ii ? 0 : 1, null === ii ? Cm : Lm.encode(ii)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ii) {
        const ui = this.generation;
        for (const ei of this.owners) {
          if (ui !== this.generation) break;
          try {
            const ui = ii(ei);
            if (void 0 !== ui) return ui
          } catch (Ui) {
            this.report(Ui)
          }
        }
      }
      dS(ii, ui) {
        this.guard((() => {
          Gi.h.dS(ii, ui)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ii) {
          this.report(ii)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ii) {
          this.report(ii)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Vi.n.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ii = this.owners;
        let ui;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (ei) {
          ui = ei
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (ei) {
          ui ??= ei
        }
        this.round(ii, Wl, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (ei) {
          ui ??= ei
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (ei) {
          ui ??= ei
        }
        const Ui = this.options.onSessionEnd;
        if (Ui) try {
          Ui()
        } catch (ei) {
          this.onError(ei)
        }
        void 0 !== ui && this.report(ui)
      }
      round(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ei = this.generation;
        for (const Wi of ii) {
          if (ei !== this.generation) break;
          try {
            ui(Wi)
          } catch (Ri) {
            Ui ? this.onError(Ri) : this.report(Ri)
          }
        }
      }
      guard(ii) {
        try {
          ii()
        } catch (ui) {
          this.report(ui)
        }
      }
    }

    function el(ii) {
      return ii === Yi.Pc ? null : String(ii)
    }

    function Rl(ii) {
      ii.xS(Qi.Yd)
    }

    function Wl(ii) {
      var ui;
      null === (ui = ii.onClose) || void 0 === ui || ui.call(ii)
    }

    function ml(ii, ui) {
      ii.watch((() => {
        const Ui = function(ii) {
          const ui = [],
            Ui = Math.min(dm, ii.length);
          for (let Ri = 0; Ri < Ui; Ri++) {
            var ei;
            const Ui = null === (ei = ii.slot(Ri)) || void 0 === ei ? void 0 : ei.typeObj,
              Wi = Ui ? (0, zm.gunTypeOf)(Ui.id) : void 0;
            void 0 !== Wi && ui.push(ZR[Wi])
          }
          return ui
        }(ii);
        Ui.length > 0 && (ui.preload(Ui.flatMap((ii => KR(ii)))), ui.preload(KR(XR)))
      }))
    }
    const ll = "lavaEnter",
      Gl = "lavaExit",
      Il = "lavaPop",
      vl = [ll, Gl, Il];
    const Sl = [...vl, ...kR];
    var Pl = Ui(39022),
      Dl = Ui(39007),
      Zl = Ui(13801),
      Xl = Ui(39034);

    function Ql(ii) {
      const ui = (0, Dl.countDecodesAs)(new UR.Howl({
          src: [...(0, Zl.n)(ii).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Ui = ui.load.bind(ui);
      return ui.load = () => (ui._preload = !0, (0, Xl.b)(ii), Ui()), ui
    }

    function zl(ii, ui, Ui) {
      const ei = ii.listener;
      if (ei.positionX) Yl(ei.positionX, ui, Ui, 0), Yl(ei.positionY, ui, Ui, 1), Yl(ei.positionZ, ui, Ui, 2), Yl(ei.forwardX, ui, Ui, 3), Yl(ei.forwardY, ui, Ui, 4), Yl(ei.forwardZ, ui, Ui, 5), Yl(ei.upX, ui, Ui, 6), Yl(ei.upY, ui, Ui, 7), Yl(ei.upZ, ui, Ui, 8);
      else {
        let ii = !1;
        for (let ei = 0; ei < 9; ei++) ii ||= ui[ei] !== Ui[ei];
        ii && (ei.setPosition(ui[0], ui[1], ui[2]), ei.setOrientation(ui[3], ui[4], ui[5], ui[6], ui[7], ui[8]), Ui.set(ui))
      }
    }

    function Yl(ii, ui, Ui, ei) {
      ui[ei] !== Ui[ei] && (ii.value = ui[ei], Ui[ei] = ui[ei])
    }
    class dl {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ii) {
        this.pose.set(ii);
        const ui = UR.Howler.ctx;
        return !!ui && (ui !== this.watchedCtx && (this.watchedCtx = ui, this.written.fill(Number.NaN), ui.addEventListener("statechange", (() => {
          "running" === ui.state && zl(ui, this.pose, this.written)
        }))), "running" === ui.state && zl(ui, ii, this.written), !0)
      }
      muffle(ii) {
        (0, IR.j)(ii)
      }
      muffleSound(ii, ui, Ui) {
        ! function(ii, ui, Ui) {
          var ei;
          const Ri = ii,
            Wi = Ri._webAudio ? null === (ei = Ri._soundById(ui)) || void 0 === ei ? void 0 : ei._node : void 0,
            {
              ctx: mi,
              masterGain: li
            } = UR.howlerOutput;
          if (!Wi || !mi || !li) return;
          const Gi = mR.get(Wi);
          if ((null === Gi || void 0 === Gi ? void 0 : Gi.id) === ui && Gi.muffle === Ui) return;
          if (Gi && lR(Wi, Gi), null === Ui) return;
          const Ii = GR(mi, li, Ui);
          Wi.disconnect(li), Wi.connect(Ii);
          const vi = () => {
            const ii = mR.get(Wi);
            (null === ii || void 0 === ii ? void 0 : ii.id) === ui && lR(Wi, ii)
          };
          mR.set(Wi, {
            howl: Ri,
            id: ui,
            muffle: Ui,
            restore: vi,
            input: Ii,
            masterGain: li
          }), Ri.once("stop", vi, ui), Ri.loop(ui) || Ri.once("end", vi, ui)
        }(ii, ui, Ui)
      }
    }
    var sl = Ui(42315);
    class Ol {
      constructor(ii) {
        this.screen = ii, this.hidesHud = !1
      }
      show(ii, ui) {
        this.screen.setFade(ii.colour, ii.alpha), this.screen.setLetterbox(!0 === ui.letterbox, ii.alpha < 1), this.setHudHidden(!0 === ui.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ii) {
        this.hidesHud !== ii && (this.hidesHud = ii, ae.c.set({
          isUiHiddenByCamera: ii
        }))
      }
    }
    let tl = null,
      Tl = null;

    function ql() {
      return null === tl && (tl = document.createElement("div"), tl.className = "WasmCameraLayer", tl.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(tl)), tl
    }

    function hl() {
      return Tl ??= new Ol(new sl.f(ql)), Tl
    }

    function gl() {
      var ii;
      null === (ii = Tl) || void 0 === ii || ii.clear(), rl(null)
    }

    function rl(ii) {
      ae.c.get("scriptedCameraFacing") !== ii && ae.c.set({
        scriptedCameraFacing: ii
      })
    }
    var kl = Ui(10132),
      jl = Ui(10042),
      nl = Ui(43987),
      Vl = Ui(44318),
      Hl = Ui(6599);
    const El = Object.entries(Yi.dc).reduce(((ii, ui) => {
      let [Ui, ei] = ui;
      return ii[ei] = Ui, ii
    }), []);

    function fl(ii, ui) {
      var Ui;
      return 0 !== ((null !== (Ui = ii.itemFlags[ui]) && void 0 !== Ui ? Ui : 0) & Yi.zc.Stackable)
    }
    const Nl = /^(0|[1-9][0-9]*)$/,
      yl = {
        displayName: (ii, ui) => (0, zm.displayNameOf)(ui),
        description: (ii, ui) => (0, zm.descriptionOf)(ui),
        type: (ii, ui) => (0, zm.itemTypeOf)(ui),
        clipSize: (ii, ui) => (0, zm.clipSizeOf)(ui),
        armourReduction: (ii, ui) => (0, zm.armourReductionOf)(ui),
        dashImpulse: (ii, ui) => (0, zm.dashImpulseOf)(ui),
        scopeType: (ii, ui) => (0, zm.scopeTypeOf)(ui),
        stackable: fl,
        harvestType: (ii, ui) => El[ii.blockHarvestTypes[ui]],
        harvestLevel: (ii, ui) => {
          const Ui = ii.blockHarvestLevels[ui];
          return Ui === Yi.Bc ? void 0 : Ui
        },
        harvests: (ii, ui) => {
          var Ui;
          const ei = null !== (Ui = ii.itemHarvests[ui]) && void 0 !== Ui ? Ui : 0;
          return 0 !== ei ? El[ei] : void 0 === (0, zm.harvestsNullLevelOf)(ui) ? void 0 : null
        },
        level: (ii, ui) => {
          var Ui, ei;
          const Ri = null !== (Ui = ii.itemLevels[ui]) && void 0 !== Ui ? Ui : Yi.Bc;
          return Ri !== Yi.Bc ? Ri : null !== (ei = (0, zm.harvestsNullLevelOf)(ui)) && void 0 !== ei ? ei : void 0
        }
      };

    function Kl(ii, ui, Ui) {
      return ol(new Uint8Array(Math.floor(ii.length / ui)), ii, ui, Ui)
    }

    function cl(ii, ui, Ui) {
      return ol(new Uint16Array(Math.floor(ii.length / ui)), ii, ui, Ui)
    }

    function ol(ii, ui, Ui, ei) {
      const Ri = new DataView(ui.buffer, ui.byteOffset, ui.byteLength);
      for (let Wi = 0; Wi < ii.length; Wi++) ii[Wi] = ei(Ri, Wi * Ui);
      return ii
    }
    class Fl {
      constructor(ii, ui) {
        this.options = ui, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ii => {
          const ui = this.idOf(ii);
          if (void 0 === ui) throw new Error(`No item is named ${ii}, an item's root`);
          return ui
        };
        const Ui = ui => {
            const Ui = ui();
            return new Uint8Array(ii.memory().buffer, ii.scratch(), Ui).slice()
          },
          ei = (new TextDecoder).decode(Ui((() => ii.queries.itemNames()))).split("\n"),
          Ri = Ui((() => ii.queries.blockProps())),
          Wi = Ui((() => ii.queries.itemProps()));
        this.props = {
          blockFlags: Kl(Ri, Yi.E.BYTES, Yi.E.flags),
          blockHarvestTypes: Kl(Ri, Yi.E.BYTES, Yi.E.harvestType),
          blockHarvestLevels: Kl(Ri, Yi.E.BYTES, Yi.E.harvestLevel),
          blockAttachedTops: cl(Ri, Yi.E.BYTES, Yi.E.attachedTop),
          itemFlags: Kl(Wi, Yi.Ac.BYTES, Yi.Ac.flags),
          itemHarvests: Kl(Wi, Yi.Ac.BYTES, Yi.Ac.harvests),
          itemLevels: Kl(Wi, Yi.Ac.BYTES, Yi.Ac.level)
        }, (0, Hl.l)(Object.freeze(ei)), (0, Vl.g)()
      }
      idOf(ii) {
        if ("number" === typeof ii) return void 0 === (0, Hl.d)(ii) ? void 0 : ii;
        const ui = (0, Hl.c)(ii);
        return void 0 === ui && Nl.test(ii) ? void 0 === (0, Hl.d)(+ii) ? void 0 : +ii : ui
      }
      getMetaInfo(ii) {
        if (!ii || ii === kl.e) return kl.h;
        const ui = this.idOf(ii);
        if (void 0 === ui) throw new Error(`Item ${ii} not found in registry`);
        return this.metaOf(ui)
      }
      blockRootId(ii) {
        return 0 !== ii && void 0 !== (0, Hl.d)(ii) ? this.metaOf(ii).rootId : ii
      }
      metaOf(ii) {
        return this.metas[ii] ??= (0, jl.i)((0, Hl.d)(ii), ii, this.rootIdOf, (0, zm.rootMetaDescOf)(ii))
      }
      getItemId(ii) {
        if (!ii || ii === kl.e) return 0;
        const ui = this.idOf(ii);
        if (void 0 === ui) throw new Error(`Invalid block name. You sent ${ii}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return ui
      }
      getItemName(ii) {
        if (!ii || ii === kl.e) return kl.e;
        const ui = this.idOf(ii);
        if (void 0 === ui) throw new Error(`Item ${ii} not found in registry`);
        return (0, Hl.d)(ui)
      }
      blockNameToBlockId(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ii === kl.e) return 0;
        let Ui = this.idOf(ii);
        if (void 0 === Ui || !this.isBlockId(Ui)) {
          const ui = ii.indexOf("|"),
            ei = ui > 0 ? (0, Hl.c)(ii.slice(0, ui)) : void 0;
          Ui = void 0 !== ei && this.isBlockId(ei) && (0, zm.rootMetaDescOf)(ei) === ii ? ei : void 0
        }
        if (void 0 !== Ui) return Ui;
        if (!ui) throw new Error(`Invalid block name. You sent ${ii}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ii) {
        return ii > 0 && ii < this.props.blockFlags.length
      }
      nameOfId(ii) {
        return 0 !== ii && (0, Hl.d)(ii) || kl.e
      }
      itemType(ii) {
        const ui = ii ? this.idOf(ii) : void 0;
        if (!ui) return null;
        let Ui = this.types.get(ui);
        return void 0 === Ui && (Ui = Object.freeze({
          id: ui,
          name: (0, Hl.d)(ui),
          meta: this.getMetaInfo(ui),
          stackable: fl(this.props, ui),
          type: (0, zm.itemTypeNameOf)(ui),
          clipSize: (0, zm.clipSizeOf)(ui),
          scopeType: (0, zm.scopeTypeOf)(ui),
          showsAimingUi: (0, zm.showsAimingUi)(ui)
        }), this.types.set(ui, Ui)), Ui
      }
      getItemStat(ii, ui) {
        if (nl.c.has(ui)) {
          const Ui = "minChargeStateToUse" === ui ? this.getMetaInfo(ii).rootName : this.getItemName(ii),
            ei = this.options.get((0, nl.f)(Ui, ui));
          if (null !== ei && void 0 !== ei) return ei
        }
        return this.defaultStat(ii, ui, this.statOf(ui))
      }
      getDisplayName(ii) {
        return this.getItemStat(ii, "displayName")
      }
      getDefaultItemStat(ii, ui) {
        return this.defaultStat(ii, ui, this.statOf(ui))
      }
      statOf(ii) {
        const ui = yl[ii];
        return void 0 === ui && function(ii, ui) {
          throw new Error(`ClientApi.${ii} is not available yet in the wasm client (${ui})`)
        }(`getItemStat("${ii}")`, `a table of the stat: the wasm client answers ${Object.keys(yl).join(", ")}`), ui
      }
      defaultStat(ii, ui, Ui) {
        const ei = this.idOf(ii),
          Ri = void 0 === ei ? void 0 : Ui(this.props, ei);
        return null !== Ri && void 0 !== Ri || "displayName" !== ui ? Ri : this.getItemName(ii)
      }
      getClientOption(ii) {
        return this.options.get(ii)
      }
      getGunStats(ii) {
        return this.getClientOption(`${ii}GunStats`)
      }
      watchClientOption(ii, ui) {
        return this.options.subscribe(ii, ui)
      }
      isSolidBlockId(ii) {
        var ui;
        return 0 !== ((null !== (ui = this.props.blockFlags[ii]) && void 0 !== ui ? ui : 0) & Yi.B.Solid)
      }
      isStackableId(ii) {
        return fl(this.props, ii)
      }
      isFluidBlockId(ii) {
        var ui;
        return 0 !== ((null !== (ui = this.props.blockFlags[ii]) && void 0 !== ui ? ui : 0) & Yi.B.Fluid)
      }
      canPlaceOverBlockId(ii) {
        var ui;
        return 0 !== ((null !== (ui = this.props.blockFlags[ii]) && void 0 !== ui ? ui : 0) & Yi.B.PlaceOver)
      }
      attachedTopOf(ii) {
        var ui;
        return null !== (ui = this.props.blockAttachedTops[ii]) && void 0 !== ui ? ui : 0
      }
      isDroplessBlockId(ii) {
        return (0, zm.dropsNothing)(ii)
      }
    }

    function xl(ii, ui) {
      const Ui = new Map;
      return (ei, Ri) => {
        const Wi = ui.idOf(ei),
          mi = void 0 === Wi ? null : (ei => {
            let Ri = Ui.get(ei);
            if (void 0 === Ri) {
              const Wi = ii.queries.salvageRecipe(ei),
                mi = new DataView(ii.memory().buffer, ii.scratch(), Wi),
                li = [];
              for (let ii = 0; ii + Yi.Ld.BYTES <= Wi; ii += Yi.Ld.BYTES) li.push(Object.freeze({
                item: ui.nameOfId(Yi.Ld.item(mi, ii)),
                amt: Yi.Ld.amount(mi, ii)
              }));
              Ri = 0 === li.length ? null : Object.freeze(li), Ui.set(ei, Ri)
            }
            return Ri
          })(Wi);
        if (null === mi || void 0 === Ri) return mi;
        const li = Ri <= 0 ? 1 : Ri;
        return mi.map((ii => {
          let {
            item: ui,
            amt: Ui
          } = ii;
          return {
            item: ui,
            amt: Ui * li
          }
        }))
      }
    }
    var al = Ui(41882),
      Al = Ui(1609),
      Ml = Ui(39276),
      bl = Ui(10450),
      Jl = Ui(10435),
      wl = Ui(42232),
      Bl = Ui(1194),
      pl = Ui(6333),
      Ll = Ui(42813),
      Cl = Ui(54312);
    const iG = -1,
      uG = new Uint8Array(0),
      UG = new TextEncoder;

    function eG(ii) {
      if (null === ii) return null;
      const ui = UG.encode(ii);
      return ui.byteLength < Qi.id ? ui : ui.subarray(0, Qi.id - 1)
    }
    class RG {
      constructor(ii) {
        this.deps = ii, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = iG, this.keyframesSettled = !1, this.reloadFrom = iG
      }
      reloadKeyframes() {
        var ii, ui;
        this.keyframesVersion = iG, this.reloadFrom = null !== (ii = null === (ui = this.view()) || void 0 === ui ? void 0 : ui.version) && void 0 !== ii ? ii : iG
      }
      setPlayback(ii) {
        const ui = 1 === this.deps.core.J3(ii);
        return ui && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = iG, this.reloadFrom = iG), ui
      }
      async open(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const ei = await this.deps.replay.open(ii, ui, Ui);
        return "opening" === ei && (this.reloadKeyframes(), this.deps.recorder.prefetch()), ei
      }
      follow(ii) {
        this.deps.replay.follow(ii)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ii)), ui)
      }
      setSpeed(ii) {
        this.deps.replay.setSpeed(ii)
      }
      setCameraMode(ii) {
        this.deps.replay.setCameraMode(Cl.c.indexOf(ii))
      }
      view() {
        var ii;
        const ui = Yi.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === ui) return this.lastView = null, null;
        const Ui = new DataView(this.deps.buffer(), ui, Yi.Cd.BYTES),
          ei = Yi.Cd.version(Ui, 0),
          Ri = this.lastView;
        if (null !== Ri && Ri.version === ei) return Ri;
        const Wi = Yi.Cd.markIn(Ui, 0),
          mi = {
            version: ei,
            state: Yi.Cd.state(Ui, 0),
            cameraMode: null !== (ii = Cl.c[Yi.Cd.cameraMode(Ui, 0)]) && void 0 !== ii ? ii : "recording",
            xS: Yi.Cd.xS(Ui, 0),
            totalTicks: Yi.Cd.totalTicks(Ui, 0),
            speed: Yi.Cd.speed(Ui, 0),
            mark: Wi === Yi.Bd ? null : {
              inTick: Wi,
              outTick: Yi.Cd.markOut(Ui, 0)
            },
            editVersion: Yi.Cd.editVersion(Ui, 0)
          };
        return this.lastView = mi, mi
      }
      keyframes() {
        const ii = this.view();
        if (null === ii) return [];
        ii.version !== this.reloadFrom && (this.reloadFrom = iG);
        const ui = this.reloadFrom === iG && ii.state !== Qi.Jd.Cropping && ii.state !== Qi.Jd.None,
          Ui = ui ? ii.editVersion : ii.version;
        if (Ui === this.keyframesVersion && ui === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: ei
        } = this.deps, Ri = ei.E_(), Wi = ei.VD(), mi = [];
        if (0 !== Wi && Ri > 0) {
          const ii = new DataView(this.deps.buffer(), Wi, Ri * Qi.Tc);
          for (let ui = 0; ui < Ri; ui++) {
            const Ui = ui * Qi.Tc,
              ei = ui => ii.getFloat64(Ui + ui, !0);
            mi.push({
              xS: ii.getUint32(Ui + Qi.ed, !0),
              position: [ei(Qi.ad), ei(Qi.ad + 8), ei(Qi.ad + 16)],
              direction: [ei(Qi.Xc), ei(Qi.Xc + 8), ei(Qi.Xc + 16)],
              easing: [ei(Qi.Zc), ei(Qi.Zc + 8), ei(Qi.Zc + 16), ei(Qi.Zc + 24)]
            })
          }
        }
        return this.keyframesVersion = Ui, this.keyframesSettled = ui, this.lastKeyframes = mi, mi
      }
      addKeyframe() {
        const ii = this.deps.apiView(),
          ui = [Yi.v.eye(ii, 0, 0), Yi.v.eye(ii, 0, 1), Yi.v.eye(ii, 0, 2)];
        return this.deps.replay.addKeyframe(ui, function(ii, ui) {
          const Ui = Math.cos(ui);
          return [Ui * Math.sin(ii), -Math.sin(ui), Ui * Math.cos(ii)]
        }(Yi.v.heading(ii, 0), Yi.v.pitch(ii, 0)))
      }
      setKeyframe(ii) {
        return this.deps.replay.setKeyframe(ii.xS, Float64Array.from([...ii.position, ...ii.direction, ...ii.easing]))
      }
      moveKeyframe(ii, ui) {
        return this.deps.replay.moveKeyframe(ii, ui)
      }
      deleteKeyframes(ii, ui) {
        return this.deps.replay.deleteKeyframes(ii, ui)
      }
      setMark(ii) {
        var ui, Ui;
        return this.deps.replay.setMark(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.inTick) && void 0 !== ui ? ui : -1, null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.outTick) && void 0 !== Ui ? Ui : -1)
      }
      crop(ii, ui) {
        const Ui = this.deps.replay.crop(ii, ui);
        return Ui && this.reloadKeyframes(), Ui
      }
      save(ii) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ii)
      }
      recorderControl(ii) {
        this.deps.recorder.control(ii)
      }
      recorderPrefs(ii, ui) {
        this.deps.recorder.prefs(ii, ui)
      }
      recorderOption(ii, ui) {
        const Ui = this.deps.cmd();
        return null !== Ui && (0, Yi.tf)(Ui, 0, ii, null === ui ? uG : UG.encode(ui))
      }
      recordFlyingText(ii, ui, Ui, ei) {
        const Ri = this.deps.cmd(),
          Wi = Math.max(0, Math.min(4294967295, Math.round(ei)));
        return null !== Ri && (0, Yi.of)(Ri, 0, ui, Ui, Wi, UG.encode(ii))
      }
      recordPlayerKilled(ii, ui, Ui, ei) {
        const Ri = this.deps.cmd();
        return null !== Ri && (0, Yi.uf)(Ri, 0, ii, ui, Math.max(0, Ui), UG.encode(ei))
      }
      recordKillfeed(ii, ui, Ui) {
        var ei, Ri;
        const Wi = this.deps.cmd(),
          mi = function(ii) {
            const ui = ii.reduce(((ii, ui) => {
                var Ui;
                return ii + mm.Pb + (null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.byteLength) && void 0 !== Ui ? Ui : 0)
              }), 0),
              Ui = new Uint8Array(ui),
              ei = new DataView(Ui.buffer);
            let Ri = 0;
            for (const mi of ii) {
              var Wi;
              ei.setUint16(Ri, null !== (Wi = null === mi || void 0 === mi ? void 0 : mi.byteLength) && void 0 !== Wi ? Wi : Qi.id, !0), Ri += mm.Pb, null !== mi && (Ui.set(mi, Ri), Ri += mi.byteLength)
            }
            return Ui
          }([eG(ii.name), eG(ii.colour), eG(ui.name), eG(ui.colour), eG(Ui)]);
        return null !== Wi && (0, Yi.rf)(Wi, 0, null !== (ei = ii.id) && void 0 !== ei ? ei : Yi.Sc, null !== (Ri = ui.id) && void 0 !== Ri ? Ri : Yi.Sc, mi)
      }
      recorderSession(ii, ui) {
        this.deps.recorder.session({
          session: ui,
          lobbyType: ii.lobbyType,
          game: ii.gameNameWithVariation,
          lobby: ii.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.q_()
      }
      filePartDone(ii, ui) {
        this.deps.recorder.filePartDone(ii, ui)
      }
      fileDone(ii) {
        this.deps.recorder.fileDone(ii)
      }
    }
    const WG = -2147483648;
    class mG {
      constructor(ii) {
        var ui;
        this.deps = ii, this.state = Qm.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ui = ii.now) && void 0 !== ui ? ui : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ii, ui, Ui;
        return null === (ii = null === (ui = (Ui = this.deps).live) || void 0 === ui ? void 0 : ui.call(Ui)) || void 0 === ii || ii
      }
      activated(ii) {
        var ui, Ui;
        this.live && (this.viewerShown(!0 === (null === (ui = (Ui = this.deps).viewerOpen) || void 0 === ui ? void 0 : ui.call(Ui))), this.deps.client.recorderSession(ii, (0, Cl.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ii, ui;
        this.live && (this.state.recording || !0 !== (null === (ii = (ui = this.deps).viewerOpen) || void 0 === ii ? void 0 : ii.call(ui))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Qi.sd.ToggleRecording)) : this.deps.notify(Jl.c.appCantSave) : this.deps.notify(Jl.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Qi.sd.SaveClip) : this.deps.notify(Jl.c.appCantSave) : this.deps.notify(Jl.c.clippingNotOn)
      }
      viewerShown(ii) {
        this.live && this.deps.client.recorderControl(ii ? Qi.sd.ViewerOpened : Qi.sd.ViewerClosed)
      }
      setPrefs(ii, ui) {
        if (this.live) {
          const Ui = ii && this.deps.canDownload();
          Ui && this.releaseOptions(), this.deps.client.recorderPrefs(Ui, ui)
        }
      }
      setAllOptions(ii) {
        var ui;
        this.live && (null === (ui = this.heldOptions) || void 0 === ui || ui.clear(), ii.forEach(((ii, ui) => {
          this.sendOption(ui, ii)
        })))
      }
      setOption(ii, ui) {
        this.live && (this.heldOptions ? this.heldOptions.set(ii, ui) : this.sendOption(ii, ui))
      }
      releaseOptions() {
        const ii = this.heldOptions;
        if (ii) {
          this.heldOptions = null;
          for (const [ui, Ui] of ii) this.sendOption(ui, Ui)
        }
      }
      sendOption(ii, ui) {
        var Ui;
        this.deps.client.recorderOption(ii, void 0 === ui || null === ui ? null : null !== (Ui = JSON.stringify(ui)) && void 0 !== Ui ? Ui : null)
      }
      recordFlyingText(ii, ui, Ui, ei) {
        this.live && this.deps.client.recordFlyingText(ii, ui, Ui, ei)
      }
      recordPlayerKilled(ii, ui, Ui, ei) {
        this.live && this.deps.client.recordPlayerKilled(ii, ui, Ui, ei)
      }
      recordKillfeed(ii, ui, Ui) {
        this.live && this.deps.client.recordKillfeed(ii, ui, Ui)
      }
      xS() {
        let ii = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ii = {
            ...ii,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const ui = Math.floor((this.now() - this.recordingSince) / 1e3);
          ui !== ii.seconds && (ii = {
            ...ii,
            seconds: ui
          })
        }
        this.set(ii)
      }
      onEvent(ii) {
        var ui, Ui;
        const {
          notify: ei
        } = this.deps, Ri = Jl.c;
        switch (ii.what) {
          case Qi.qd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), ei(Ri.recordingStarted);
            break;
          case Qi.qd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && ei(Ri.recordingStopped), this.saveState(Qi.Bd.Recording, "saving");
            break;
          case Qi.qd.RecordingDiscarded:
            this.stopRecording(), ei(Ri.recordingDiscarded);
            break;
          case Qi.qd.RecordingTurnedOff:
            this.stopRecording(), ei(Ri.recordingTurnedOff);
            break;
          case Qi.qd.LimitReached:
            this.deps.canDownload() && ei(Ri.limitReached);
            break;
          case Qi.qd.ClipSaved:
            this.saveState(Qi.Bd.Clip, "saving");
            break;
          case Qi.qd.ClipEmpty:
            ei(Ri.clipEmpty);
            break;
          case Qi.qd.ClippingNotOn:
            ei(Ri.clippingNotOn);
            break;
          case Qi.qd.Disallowed:
            ei(Ri.disallowed);
            break;
          case Qi.qd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Qi.qd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Qi.qd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Qi.qd.SaveBusy:
            null === (ui = (Ui = this.deps).onSaveState) || void 0 === ui || ui.call(Ui, ii.kind, "busy"), ei(Ri.saveBusy);
            break;
          case Qi.qd.CloseViewerFirst:
            ei(Ri.closeViewerFirst)
        }
      }
      fileReady(ii, ui) {
        if (!this.deps.canDownload()) return this.saveState(ii, "failed"), void this.deps.notify(Jl.c.appCantSave);
        this.deps.download(ui), this.saveState(ii, "done"), this.deps.notify(ii === Qi.Bd.Clip ? Jl.c.clipSaved : Jl.c.recordingSaved)
      }
      failed(ii) {
        this.saveState(ii, "failed"), this.deps.notify(ii === Qi.Bd.Clip ? Jl.c.clipFailed : Jl.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Qm.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ii, ui) {
        var Ui, ei;
        null === (Ui = (ei = this.deps).onSaveState) || void 0 === Ui || Ui.call(ei, ii, ui)
      }
      set(ii) {
        ii !== this.state && (this.state = ii, this.deps.onState(ii))
      }
    }
    const lG = new TextDecoder;

    function GG(ii, ui, Ui, ei) {
      const Ri = [];
      for (let Wi = 0; Wi < ei; Wi++) {
        if (ui + mm.Pb > Ui) return null;
        const ei = ii.getUint16(ui, !0);
        if (ui += mm.Pb, ei !== Qi.id) {
          if (ui + ei > Ui) return null;
          Ri.push(lG.decode(new Uint8Array(ii.buffer, ii.byteOffset + ui, ei))), ui += ei
        } else Ri.push(null)
      }
      return ui === Ui ? Ri : null
    }

    function IG(ii, ui) {
      let Ui = new DataView(new ArrayBuffer(0)),
        ei = !0;
      const Ri = {
        replayFailed: (ui, Ui, ei) => {
          ii.replayFailed({
            reason: ui,
            code: Ui,
            version: ei
          })
        },
        replayOption: (ui, Ri, Wi, mi) => {
          const li = function(ii, ui, Ui, ei) {
            switch (ui) {
              case Qi.Ed.Cleared:
                return 0 === ei ? null : void 0;
              case Qi.Ed.Text:
                return lG.decode(new Uint8Array(ii.buffer, ii.byteOffset + Ui, ei));
              case Qi.Ed.Int:
                return ei === Int32Array.BYTES_PER_ELEMENT ? ii.getInt32(Ui, !0) : void 0;
              case Qi.Ed.Double:
                return ei === Float64Array.BYTES_PER_ELEMENT ? ii.getFloat64(Ui, !0) : void 0;
              default:
                return
            }
          }(Ui, Ri, Wi, mi);
          void 0 !== li ? ii.replayOption({
            key: ui,
            value: li
          }) : ei = !1
        },
        replayUiEvent: (ui, Ri, Wi, mi, li, Gi) => {
          const Ii = function(ii, ui, Ui, ei, Ri, Wi, mi) {
            const li = Wi + mi;
            switch (ui) {
              case Qi.Gd.FlyingText: {
                const mi = GG(ii, Wi, li, 1);
                return null !== mi && null !== mi[0] ? {
                  what: ui,
                  fR: Ui,
                  ER: ei,
                  angle: Ri,
                  contentJson: mi[0]
                } : null
              }
              case Qi.Gd.PlayerKilled: {
                const ei = GG(ii, Wi, li, 3);
                return ei ? {
                  what: ui,
                  killstreak: Ui,
                  dead: ei[0],
                  killer: ei[1],
                  withItem: ei[2]
                } : null
              }
              case Qi.Gd.Killfeed: {
                const Ui = GG(ii, Wi, li, 7);
                return Ui ? {
                  what: ui,
                  killerId: Ui[0],
                  killerName: Ui[1],
                  killerColour: Ui[2],
                  victimId: Ui[3],
                  victimName: Ui[4],
                  victimColour: Ui[5],
                  withItem: Ui[6]
                } : null
              }
              default:
                return null
            }
          }(Ui, ui, Ri, Wi, mi, li, Gi);
          null !== Ii ? ii.replayUiEvent(Ii) : ei = !1
        },
        replayFilePart: (Ui, Ri, Wi, mi) => {
          const li = ui();
          Wi + mi > li.byteLength ? ei = !1 : ii.filePart(Ui, Ri, new Uint8Array(li, Wi, mi).slice())
        },
        replayFileReady: (ui, Ui, ei, Ri) => {
          ii.fileReady({
            save: ui,
            kind: Ui,
            parts: ei,
            bytes: Ri
          })
        },
        recorderEvent: (ui, Ui, ei) => {
          ii.recorderEvent({
            what: ui,
            kind: Ui,
            save: ei
          })
        },
        replayOpened: (ui, ei, Ri) => {
          ii.replayOpened(lG.decode(new Uint8Array(Ui.buffer, Ui.byteOffset + ei, Ri)))
        }
      };
      return (ii, ui, Wi, mi) => !(ii < Qi.kb.ReplayFailed || ii > Qi.kb.RecorderEvent) && (Ui = ui, ei = !0, (0, Yi.be)(ii, ui, Wi, mi, Ri) && ei)
    }

    function vG(ii) {
      let ui = null;
      const Ui = IG(ii, (() => {
        if (null === ui) throw new Error("a recorder event read outside recorderEventReader's call");
        return ui.buffer
      }));
      return (ii, ei) => {
        ui = ei;
        try {
          ! function(ii, ui) {
            const Ui = ii.slice(),
              ei = new DataView(Ui.buffer);
            for (let Ri = 0; Ri < Ui.byteLength;) {
              if (Ri + Qi.ib > Ui.byteLength) throw new Error(`the recorder module's events end mid-head at ${Ri}`);
              const ii = ei.getUint32(Ri, !0),
                Wi = 65535 & ii,
                mi = ii >>> 16,
                li = Ri + Qi.ib;
              if (li + mi > Ui.byteLength || !ui(Wi, ei, li, mi)) throw new Error(`the recorder module wrote a malformed event ${Wi} (${mi} bytes) at ${Ri}`);
              Ri = li + (0, Qi.Ve)(mi)
            }
          }(ii, Ui)
        } finally {
          ui = null
        }
      }
    }
    class SG {
      constructor(ii, ui) {
        this.acks = ii, this.handlers = ui, this.parts = new Map
      }
      onPart(ii, ui, Ui) {
        let ei = this.parts.get(ii);
        ei || (ei = [], this.parts.set(ii, ei)), ei[ui] = Ui, this.acks.filePartDone(ii, ui)
      }
      onReady(ii) {
        var ui;
        const Ui = null !== (ui = this.parts.get(ii.save)) && void 0 !== ui ? ui : [];
        this.parts.delete(ii.save);
        const ei = function(ii, ui, Ui) {
          if (ii.length !== ui) return null;
          let ei = 0;
          for (let mi = 0; mi < ui; mi++) {
            if (void 0 === ii[mi]) return null;
            ei += ii[mi].byteLength
          }
          if (ei !== Ui) return null;
          if (1 === ui) return ii[0];
          const Ri = new Uint8Array(Ui);
          let Wi = 0;
          for (const mi of ii) Ri.set(mi, Wi), Wi += mi.byteLength;
          return Ri
        }(Ui, ii.parts, ii.bytes);
        this.acks.fileDone(ii.save), null === ei ? this.handlers.fileIncomplete(ii.save, ii.kind) : this.handlers.fileReady(ii.save, ii.kind, ei)
      }
      onDiscarded(ii) {
        this.parts.delete(ii)
      }
    }

    function PG() {
      return Ui.e(85).then((() => Ui(65227)))
    }
    class DG {
      constructor(ii) {
        var ui;
        this.deps = ii, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Ui
        } = ii;
        this.recorder = new mG({
          client: Ui,
          live: () => {
            var ii;
            return !0 !== (null === (ii = this.viewer) || void 0 === ii ? void 0 : ii.inPlayback)
          },
          viewerOpen: ii.viewerOpen,
          notify: ii.notify,
          download: ui => {
            var Ui;
            null === (Ui = ii.download) || void 0 === Ui || Ui.call(ii, ui)
          },
          canDownload: null !== (ui = ii.canDownload) && void 0 !== ui ? ui : () => !0,
          onState: ii.onRecorderState,
          onSaveState: ii.onSaveState
        }), this.parts = new SG(Ui, {
          fileReady: (ii, ui, Ui) => {
            var ei;
            ui === Qi.Bd.Edited ? null === (ei = this.viewer) || void 0 === ei || ei.saveDone(Ui) : this.recorder.fileReady(ui, Ui)
          },
          fileIncomplete: (ii, ui) => {
            this.saveFailed(ui)
          }
        });
        const ei = {
          replayFailed: ii => {
            var ui;
            null === (ui = this.viewer) || void 0 === ui || ui.onFailed(ii)
          },
          replayOption: ui => {
            var Ui;
            null === (Ui = ii.onReplayOption) || void 0 === Ui || Ui.call(ii, ui)
          },
          replayUiEvent: ui => {
            var Ui;
            null === (Ui = ii.onReplayUiEvent) || void 0 === Ui || Ui.call(ii, ui)
          },
          filePart: (ii, ui, Ui) => {
            this.parts.onPart(ii, ui, Ui)
          },
          fileReady: ii => {
            this.parts.onReady(ii)
          },
          replayOpened: ui => {
            var Ui;
            null === (Ui = ii.onReplayOpened) || void 0 === Ui || Ui.call(ii, ui)
          },
          recorderEvent: ii => {
            var ui;
            switch (ii.what) {
              case Qi.qd.FileDiscarded:
                this.parts.onDiscarded(ii.save);
                break;
              case Qi.qd.SaveFailed:
                this.saveFailed(ii.kind);
                break;
              case Qi.qd.SaveBusy:
                if (null !== (ui = this.viewer) && void 0 !== ui && ui.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ii);
                break;
              default:
                this.recorder.onEvent(ii)
            }
          }
        };
        this.sink = function(ii, ui) {
          return {
            onReplayEvent: IG(ii, ui)
          }
        }(ei, ii.buffer), this.recorderEvents = vG(ei)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ii;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ii = this.deps.loadViewer) && void 0 !== ii ? ii : PG)().catch((ii => {
          throw this.viewerChunk = null, ii
        })), this.viewerChunk.then((ii => (this.viewer ??= new ii.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ii, ui;
            null === (ii = (ui = this.deps).onViewerChange) || void 0 === ii || ii.call(ui)
          }
        }), this.viewer))))
      }
      activated(ii) {
        this.recorder.activated(ii)
      }
      afterFrame(ii) {
        try {
          ii > 0 && this.recorder.xS()
        } finally {
          var ui;
          null === (ui = this.viewer) || void 0 === ui || ui.afterFrame()
        }
      }
      end() {
        var ii;
        null === (ii = this.viewer) || void 0 === ii || ii.end()
      }
      saveFailed(ii) {
        var ui;
        ii === Qi.Bd.Edited ? null === (ui = this.viewer) || void 0 === ui || ui.saveFailed(!1) : this.recorder.failed(ii)
      }
    }
    var ZG = Ui(43950),
      XG = Ui(43964),
      QG = Ui(8131),
      zG = Ui(44158);
    class YG {
      constructor(ii) {
        this.deps = ii, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ii, ui) {
        if (!this.deps.live() || 0 === ii && 0 === ui) return;
        const Ui = (0, kU.l)(0, performance.now()),
          ei = this.deps.dragScale();
        (0, zG.l)((() => {
          (0, kU.p)(Qi.Nb.MouseDown, 0, 0, 0, Ui), (0, kU.p)(Qi.Nb.MouseMove, 0, ii * ei, ui * ei, 0), (0, kU.p)(Qi.Nb.MouseUp, 0, 0, 0, Ui)
        }))
      }
      move(ii) {
        var ui, Ui;
        this.analogue[0] = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.x) && void 0 !== ui ? ui : 0, this.analogue[1] = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.y) && void 0 !== Ui ? Ui : 0, this.send()
      }
      holdVertical(ii, ui) {
        const Ui = "freeCamUp" === ii ? Yi.Zb.Up : Yi.Zb.Down;
        this.keys = ui ? this.keys | Ui : this.keys & ~Ui, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ii = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ii && !(0, Yi.qe)(ii, 0, this.analogue, this.keys)
      }
    }
    var dG = Ui(6867),
      sG = Ui(1139),
      OG = Ui(121),
      tG = Ui(13473),
      TG = Ui(39220),
      qG = Ui(13400),
      hG = Ui(6212);

    function gG() {
      const ii = ae.c.get("clientEscMenuOptions"),
        ui = (0, sG.s)(ii);
      return {
        mouse: (0, OG.isMobile)() ? ui : ii.mouseSensitivity,
        touch: ui,
        fovPercent: (0, sG.k)(ii)
      }
    }

    function rG() {
      const ii = (0, tG.d)(),
        ui = gG().mouse;
      return ui > 0 ? ii / ui : 1
    }

    function kG(ii) {
      const ui = () => {
        ii.setSoundPrefs(ae.c.get("soundVolume"), ae.c.get("soundOnFromAd"))
      };
      let Ui = null;
      const ei = () => {
        const {
          showFog: ui,
          enableLighting: ei,
          fogChunkDistance: Ri,
          chunkFadeIn: Wi
        } = ae.c.get("clientEscMenuOptions"), mi = {
          showFog: ui,
          lighting: ei,
          fogChunks: Ri,
          chunkFade: Wi,
          cellLight: (0, dG.l)("cellLight") ? (0, dG.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Ui && (0, Qi.Ie)(Ui) === (0, Qi.Ie)(mi) && Ui.fogChunks === Ri || (Ui = mi, ii.setEnvPrefs(Ui))
      };
      let Ri = null;
      const Wi = () => {
        const ui = function() {
          const ii = ae.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: ae.c.get("areNametagsHidden"),
            crouchToggle: ii.crouchIsToggle,
            bhopDisabled: ii.disableBunnyHopping,
            disableBobbing: ii.disableBobbing,
            ezTowering: ii.ezTowering,
            ezBridging: ii.ezBridging,
            showChunkBorders: ii.showChunkBorders,
            touchWalk: !(0, qG.g)(),
            edgeGuard: ii.touchEdgeGuard,
            nametagCutDistance: (0, TG.i)(),
            plainOthers: (0, hG.l)()
          }
        }();
        (0, mi.nd)(Ri, ui) || (Ri = ui, ii.setUiPrefs(ui))
      };
      let li = null;
      const Ii = () => {
        const ui = gG();
        (0, mi.nd)(li, ui) || (li = ui, ii.setLookPrefs(ui))
      };
      ui(), ei(), Wi(), Ii();
      const vi = [(0, Gi.k)("appManagerUpdated|soundVolume", ui), (0, Gi.k)("appManagerUpdated|soundOnFromAd", ui), (0, Gi.k)("appManagerUpdated|clientEscMenuOptions", (() => {
        ei(), Wi(), Ii()
      })), (0, Gi.k)(qG.d, Wi), (0, Gi.k)("appManagerUpdated|enabledDebugFeatures", ei), (0, Gi.k)("appManagerUpdated|areNametagsHidden", Wi), (0, Gi.k)("appManagerUpdated|showDistantNametags", Wi), (0, sG.u)(Ii)];
      return () => {
        for (const ii of vi) ii()
      }
    }
    var jG = Ui(44124),
      nG = Ui(44132);
    var VG = (0, nG.b)("lend"),
      HG = (0, nG.b)("starting"),
      EG = (0, nG.b)("generation"),
      fG = (0, nG.b)("end");
    class NG {
      constructor(ii) {
        this.deps = ii, Object.defineProperty(this, fG, {
          value: yG
        }), Object.defineProperty(this, VG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, EG, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, jG.e)(this, VG)[VG] || (0, jG.e)(this, HG)[HG]
      }
      async start(ii) {
        if (this.active) return "busy";
        const ui = (0, jG.e)(this, EG)[EG];
        (0, jG.e)(this, HG)[HG] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, jG.e)(this, HG)[HG] = !1
        }
        if (ui !== (0, jG.e)(this, EG)[EG]) return "refused";
        const Ui = this.deps.beginSave();
        if (!Ui) return "refused";
        const ei = Number(BigInt.asUintN(32, ii)),
          Ri = Number(BigInt.asUintN(32, ii >> 32n));
        let Wi = "refused";
        return this.deps.recorderCall(((ii, ui) => {
          const mi = Ui.editState,
            li = ii.stage(mi.length);
          0 !== li ? (new Uint8Array(ui.buffer, li, mi.length).set(mi), ii.Cii(Ui.headLen, ei, Ri) && (Wi = "sealing")) : Wi = "tooLarge"
        }), !0), "sealing" !== Wi ? (Ui.end(), Wi) : ((0, jG.e)(this, VG)[VG] = Ui, "sealing")
      }
      beforeRecorderStep() {
        const ii = (0, jG.e)(this, VG)[VG];
        if (!ii) return null;
        let ui = -1,
          Ui = 0;
        if (!this.deps.recorderCall((ii => {
            ui = ii.iui(), ui > 0 && (Ui = ii.uui())
          }))) return (0, jG.e)(this, fG)[fG](ii, "stopped");
        if (ui < 0) return (0, jG.e)(this, fG)[fG](ii, "read");
        if (0 === ui) return null;
        const ei = ii.head(Ui, ui);
        let Ri = !1;
        if (ei && this.deps.recorderCall(((ii, Ui) => {
            const Wi = ii.stage(ui);
            0 !== Wi && (new Uint8Array(Ui.buffer, Wi, ui).set(ei), Ri = !0)
          }), !0), Ri) return null;
        const Wi = ii.givenUp();
        this.deps.recorderCall((ii => {
          ii.Uui()
        }));
        const mi = (0, jG.e)(this, fG)[fG](ii, Wi ? "givenUp" : "stopped");
        return Wi && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), mi
      }
      stop() {
        (0, jG.e)(this, EG)[EG]++;
        const ii = (0, jG.e)(this, VG)[VG];
        ii && (this.deps.recorderCall((ii => {
          ii.Uui()
        })), (0, jG.e)(this, fG)[fG](ii, "stopped"))
      }
    }

    function yG(ii, ui) {
      return (0, jG.e)(this, VG)[VG] = null, ii.end(), ui
    }

    function KG(ii, ui) {
      const Ui = new Uint8Array(4),
        ei = new DataView(Ui.buffer);
      return ei.setUint8(0, ii ? 1 : 0), ei.setUint16(2, Math.max(0, Math.min(65535, Math.round(ui))), !0), Ui
    }

    function cG(ii, ui) {
      return ii > function(ii) {
        return 16777216 + 314572.8 * Math.max(0, ii)
      }(ui) + 33554432
    }
    let oG = null;

    function FG(ii) {
      return oG ??= async function(ii) {
        const ui = ii.loadInFlight();
        ui && await ui.catch((() => {}));
        if (ii.trapped()) return "trapped";
        if (ii.busy() || !cG(ii.memoryBytes(), ii.clipSeconds())) return "OS";
        ii.unload();
        let Ui = !1;
        try {
          Ui = await ii.load()
        } catch {
          Ui = !1
        }
        if (!Ui) return ii.trapped() ? "trapped" : ii.JD() ? "JD" : "failed";
        return "recycled"
      }(ii).finally((() => {
        oG = null
      })), oG
    }
    const xG = "Replay recording couldn't load, so try again.",
      aG = "Replay recording stopped working, so reload the page to record replays again.",
      AG = new Set([Qi.sd.ToggleRecording, Qi.sd.SaveClip]);
    let MG = 0;
    const bG = new WeakSet;
    var JG = (0, nG.b)("bindings"),
      wG = (0, nG.b)("module"),
      BG = (0, nG.b)("memory"),
      pG = (0, nG.b)("trapped"),
      LG = (0, nG.b)("busyAtStep"),
      CG = (0, nG.b)("JD"),
      iI = (0, nG.b)("recycleDue"),
      uI = (0, nG.b)("loading"),
      UI = (0, nG.b)("generation"),
      eI = (0, nG.b)("viewDrawn"),
      RI = (0, nG.b)("refusedByGame"),
      WI = (0, nG.b)("loadedAhead"),
      mI = (0, nG.b)("clip"),
      lI = (0, nG.b)("session"),
      GI = (0, nG.b)("control"),
      II = (0, nG.b)("deferred"),
      vI = (0, nG.b)("coreU8"),
      SI = (0, nG.b)("coreU32"),
      PI = (0, nG.b)("moduleU8"),
      DI = (0, nG.b)("edited"),
      ZI = (0, nG.b)("sendSession"),
      XI = (0, nG.b)("checkNotInEvents"),
      QI = (0, nG.b)("clipping"),
      zI = (0, nG.b)("busy"),
      YI = (0, nG.b)("useHeldClipping"),
      dI = (0, nG.b)("loadAhead"),
      sI = (0, nG.b)("reportLoad"),
      OI = (0, nG.b)("unloadOvertaken"),
      tI = (0, nG.b)("dropLoadAhead"),
      TI = (0, nG.b)("use"),
      qI = (0, nG.b)("ensureLoaded"),
      hI = (0, nG.b)("loadOnce"),
      gI = (0, nG.b)("recycleAfterStep"),
      rI = (0, nG.b)("settleRecycle"),
      kI = (0, nG.b)("load"),
      jI = (0, nG.b)("attach"),
      nI = (0, nG.b)("resendHeld"),
      VI = (0, nG.b)("recycle"),
      HI = (0, nG.b)("send"),
      EI = (0, nG.b)("unload"),
      fI = (0, nG.b)("moduleGone"),
      NI = (0, nG.b)("dropModule"),
      yI = (0, nG.b)("coreBytes"),
      KI = (0, nG.b)("coreWords"),
      cI = (0, nG.b)("moduleBytes"),
      oI = (0, nG.b)("loadFailed"),
      FI = (0, nG.b)("call"),
      xI = (0, nG.b)("guard"),
      aI = (0, nG.b)("trapOn");
    class AI {
      constructor(ii) {
        this.deps = ii, Object.defineProperty(this, aI, {
          value: sv
        }), Object.defineProperty(this, xI, {
          value: dv
        }), Object.defineProperty(this, FI, {
          value: Yv
        }), Object.defineProperty(this, oI, {
          value: zv
        }), Object.defineProperty(this, cI, {
          value: Qv
        }), Object.defineProperty(this, KI, {
          value: Xv
        }), Object.defineProperty(this, yI, {
          value: Zv
        }), Object.defineProperty(this, NI, {
          value: Dv
        }), Object.defineProperty(this, fI, {
          value: Pv
        }), Object.defineProperty(this, EI, {
          value: Sv
        }), Object.defineProperty(this, HI, {
          value: vv
        }), Object.defineProperty(this, VI, {
          value: Iv
        }), Object.defineProperty(this, nI, {
          value: Gv
        }), Object.defineProperty(this, jI, {
          value: lv
        }), Object.defineProperty(this, kI, {
          value: mv
        }), Object.defineProperty(this, rI, {
          value: Wv
        }), Object.defineProperty(this, gI, {
          value: Rv
        }), Object.defineProperty(this, hI, {
          value: ev
        }), Object.defineProperty(this, qI, {
          value: Uv
        }), Object.defineProperty(this, TI, {
          value: uv
        }), Object.defineProperty(this, tI, {
          value: iv
        }), Object.defineProperty(this, OI, {
          value: CI
        }), Object.defineProperty(this, sI, {
          value: LI
        }), Object.defineProperty(this, dI, {
          value: pI
        }), Object.defineProperty(this, YI, {
          value: BI
        }), Object.defineProperty(this, zI, {
          value: wI
        }), Object.defineProperty(this, QI, {
          value: JI
        }), Object.defineProperty(this, XI, {
          value: bI
        }), Object.defineProperty(this, ZI, {
          value: MI
        }), Object.defineProperty(this, JG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, BG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, CG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, iI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UI, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, eI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, RI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, mI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, II, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DI, {
          writable: !0,
          value: void 0
        }), (0, jG.e)(this, DI)[DI] = new NG({
          ensureLoaded: () => (0, jG.e)(this, qI)[qI]("edited"),
          recorderCall: (ii, ui) => {
            ui && (0, jG.e)(this, XI)[XI]("an edited save's stage");
            const Ui = (0, jG.e)(this, FI)[FI](((ui, Ui) => (ii(ui, Ui), !0)));
            return null !== Ui && void 0 !== Ui && Ui
          },
          beginSave: ii.beginSave,
          givenUp: ii.givenUp
        })
      }
      get active() {
        return null !== (0, jG.e)(this, wG)[wG]
      }
      get trapped() {
        return (0, jG.e)(this, pG)[pG]
      }
      get busy() {
        return (0, jG.e)(this, LG)[LG]
      }
      get loading() {
        return null !== (0, jG.e)(this, uI)[uI]
      }
      prefetch() {
        (0, jG.e)(this, CG)[CG] || (0, jG.e)(this, pG)[pG] || (0, jG.e)(this, wG)[wG] || (0, jG.e)(this, uI)[uI] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, jG.e)(this, eI)[eI] = !0, (0, jG.e)(this, YI)[YI]("clip")
      }
      gateOpened() {
        (0, jG.e)(this, RI)[RI] && (0, jG.e)(this, YI)[YI]("gate")
      }
      gateClosed() {
        (0, jG.e)(this, tI)[tI]()
      }
      prefs(ii, ui) {
        (0, jG.e)(this, mI)[mI] = {
          on: ii,
          seconds: ui
        }, (0, jG.e)(this, HI)[HI](Qi.od.Prefs, KG(ii, ui)), ii || (0, jG.e)(this, tI)[tI](), (0, jG.e)(this, YI)[YI]("clip")
      }
      control(ii) {
        const ui = function(ii) {
          return new Uint8Array([ii, 0, 0, 0])
        }(ii);
        if (AG.has(ii)) {
          if (!(0, jG.e)(this, pG)[pG]) return (0, jG.e)(this, wG)[wG] ? void(0, jG.e)(this, HI)[HI](Qi.od.Control, ui) : ((0, jG.e)(this, GI)[GI] = ui, void(0, jG.e)(this, TI)[TI]("press"));
          this.deps.failed(aG)
        } else(0, jG.e)(this, CG)[CG] || this.deps.coreCommand(Qi.od.Control, ui)
      }
      session(ii) {
        (0, jG.e)(this, lI)[lI] = ii, (0, jG.e)(this, ZI)[ZI](ii)
      }
      filePartDone(ii, ui) {
        (0, jG.e)(this, HI)[HI](Qi.od.FilePartDone, function(ii, ui) {
          const Ui = new Uint8Array(8),
            ei = new DataView(Ui.buffer);
          return ei.setUint32(0, ii, !0), ei.setUint32(4, ui, !0), Ui
        }(ii, ui))
      }
      fileDone(ii) {
        return (0, jG.e)(this, HI)[HI](Qi.od.FileDone, function(ii) {
          const ui = new Uint8Array(4);
          return new DataView(ui.buffer).setUint32(0, ii, !0), ui
        }(ii)), (0, jG.e)(this, gI)[gI]()
      }
      saveEdited(ii) {
        return (0, jG.e)(this, XI)[XI]("saveEdited"), (0, jG.e)(this, DI)[DI].start(ii)
      }
      afterFrame() {
        if (!(0, jG.e)(this, wG)[wG]) return;
        "read" === (0, jG.e)(this, DI)[DI].beforeRecorderStep() && (0, jG.e)(this, gI)[gI]();
        const ii = (0, jG.e)(this, iI)[iI];
        (0, jG.e)(this, iI)[iI] = null;
        const ui = (0, jG.e)(this, wG)[wG],
          Ui = (0, jG.e)(this, BG)[BG];
        if (!ui || !Ui) return void(null === ii || void 0 === ii || ii.resolve((0, jG.e)(this, pG)[pG] ? "trapped" : "OS"));
        const {
          core: ei
        } = this.deps, Ri = ei.Q_(2);
        let Wi, mi, li, Gi, Ii = 0,
          vi = 0;
        if (0 !== Ri) {
          var Si, Pi;
          const ii = (0, jG.e)(this, KI)[KI]();
          Ii = null !== (Si = ii[Ri >>> 2]) && void 0 !== Si ? Si : 0, vi = null !== (Pi = ii[1 + (Ri >>> 2)]) && void 0 !== Pi ? Pi : 0
        }
        try {
          if (vi > 0) {
            const ii = ui.feed(vi);
            0 !== ii && (0, jG.e)(this, cI)[cI](Ui).set((0, jG.e)(this, yI)[yI]().subarray(Ii, Ii + vi), ii)
          }
          Wi = ui.step(), mi = ui.mui(), li = ui.lui(), Gi = ui.Gui()
        } catch (Zi) {
          if (!(0, jG.e)(this, aI)[aI](Zi)) throw null === ii || void 0 === ii || ii.resolve("OS"), Zi;
          return void(null === ii || void 0 === ii || ii.resolve("trapped"))
        }
        if (Wi > 0) {
          const ii = ei.S_(2, Wi);
          0 !== ii && (0, jG.e)(this, yI)[yI]().set((0, jG.e)(this, cI)[cI](Ui).subarray(mi, mi + Wi), ii)
        }
        if (li > 0) {
          (0, jG.e)(this, II)[II] = [];
          try {
            this.deps.events(new Uint8Array(Ui.buffer, Gi, li), Ui)
          } catch (Zi) {
            throw null === ii || void 0 === ii || ii.resolve("OS"), Zi
          } finally {
            const ii = (0, jG.e)(this, II)[II];
            (0, jG.e)(this, II)[II] = null;
            for (const [ui, Ui] of ii)(0, jG.e)(this, HI)[HI](ui, Ui)
          }
        }
        const Di = (0, jG.e)(this, zI)[zI]();
        if (!(0, jG.e)(this, QI)[QI]() && !Di) return (0, jG.e)(this, EI)[EI](), void(null === ii || void 0 === ii || ii.resolve("OS"));
        Di !== (0, jG.e)(this, LG)[LG] && null !== (0, jG.e)(this, wG)[wG] && ((0, jG.e)(this, LG)[LG] = Di, this.deps.busyOrModuleChanged()), null === ii || void 0 === ii || ii.resolve((0, jG.e)(this, VI)[VI]())
      }
      dispose() {
        (0, jG.e)(this, CG)[CG] = !0, (0, jG.e)(this, EI)[EI]()
      }
    }

    function MI(ii) {
      (0, jG.e)(this, HI)[HI](Qi.od.Session, function(ii) {
        const ui = new TextEncoder,
          Ui = ui.encode(ii.game).subarray(0, 65535),
          ei = ui.encode(ii.lobby).subarray(0, 65535),
          Ri = new Uint8Array(22 + Ui.length + 2 + ei.length),
          Wi = new DataView(Ri.buffer);
        Wi.setFloat64(0, ii.unixMs, !0), Wi.setBigUint64(8, BigInt.asUintN(64, ii.session), !0), Wi.setUint8(16, ii.lobbyType);
        let mi = 20;
        for (const li of [Ui, ei]) Wi.setUint16(mi, li.length, !0), Ri.set(li, mi + 2), mi += 2 + li.length;
        return Ri
      }({
        ...ii,
        unixMs: this.deps.unixNow()
      }))
    }

    function bI(ii) {
      false
    }

    function JI() {
      var ii, ui;
      return null !== (ii = null === (ui = (0, jG.e)(this, mI)[mI]) || void 0 === ui ? void 0 : ui.on) && void 0 !== ii && ii
    }

    function wI() {
      const ii = (0, jG.e)(this, wG)[wG];
      let ui = !0;
      if (ii) try {
        ui = ii.busy()
      } catch (Ui) {
        if (!(0, jG.e)(this, aI)[aI](Ui)) throw Ui
      }
      return ui || (0, jG.e)(this, DI)[DI].active
    }

    function BI(ii) {
      (0, jG.e)(this, QI)[QI]() && ((0, jG.e)(this, eI)[eI] ? (0, jG.e)(this, TI)[TI](ii) : (0, jG.e)(this, dI)[dI]())
    }

    function pI() {
      if ((0, jG.e)(this, WI)[WI] || (0, jG.e)(this, CG)[CG] || (0, jG.e)(this, pG)[pG] || (0, jG.e)(this, wG)[wG] || (0, jG.e)(this, uI)[uI] || !this.deps.loadsAhead()) return;
      (0, jG.e)(this, WI)[WI] = !0;
      const ii = (0, jG.e)(this, UI)[UI],
        ui = ++MG,
        Ui = performance.now();
      this.deps.load().then((ei => {
        (0, jG.e)(this, sI)[sI](ei, "clip", "loading", Ui), ii !== (0, jG.e)(this, UI)[UI] && (0, jG.e)(this, OI)[OI](ui)
      }), (ii => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", ii)
      }))
    }

    function LI(ii, ui, Ui, ei) {
      try {
        const Ri = ii.eui();
        if ("object" !== typeof Ri || null === Ri || bG.has(Ri)) return;
        bG.add(Ri), this.deps.loaded(ui, Ui, performance.now() - ei)
      } catch (Ri) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", Ri)
      }
    }

    function CI(ii) {
      ii === MG && this.deps.unload()
    }

    function iv() {
      !(0, jG.e)(this, WI)[WI] || (0, jG.e)(this, wG)[wG] || (0, jG.e)(this, uI)[uI] || (0, jG.e)(this, EI)[EI]()
    }
    async function uv(ii) {
      if (!(0, jG.e)(this, CG)[CG]) return this.deps.allowed() ? void await (0, jG.e)(this, qI)[qI](ii) : ((0, jG.e)(this, GI)[GI] = null, void((0, jG.e)(this, RI)[RI] = !0));
      (0, jG.e)(this, GI)[GI] = null
    }

    function Uv(ii) {
      return (0, jG.e)(this, pG)[pG] || (0, jG.e)(this, CG)[CG] ? Promise.resolve(!1) : (0, jG.e)(this, wG)[wG] ? Promise.resolve(!0) : ((0, jG.e)(this, RI)[RI] = !1, (0, jG.e)(this, uI)[uI] ??= (0, jG.e)(this, hI)[hI](ii), (0, jG.e)(this, uI)[uI])
    }
    async function ev(ii) {
      let ui = !1;
      try {
        return ui = await (0, jG.e)(this, kI)[kI](ii), ui
      } finally {
        ui || ((0, jG.e)(this, GI)[GI] = null), (0, jG.e)(this, uI)[uI] = null
      }
    }

    function Rv() {
      if (!(0, jG.e)(this, wG)[wG]) return Promise.resolve((0, jG.e)(this, pG)[pG] ? "trapped" : "OS");
      if (!(0, jG.e)(this, iI)[iI]) {
        let ii = () => {};
        const ui = new Promise((ui => {
          ii = ui
        }));
        (0, jG.e)(this, iI)[iI] = {
          promise: ui,
          resolve: ii
        }
      }
      return (0, jG.e)(this, iI)[iI].promise
    }

    function Wv(ii) {
      const ui = (0, jG.e)(this, iI)[iI];
      (0, jG.e)(this, iI)[iI] = null, null === ui || void 0 === ui || ui.resolve(ii)
    }
    async function mv(ii) {
      let ui = (0, jG.e)(this, JG)[JG];
      if (!ui) {
        const Ui = (0, jG.e)(this, UI)[UI],
          Ri = ++MG,
          Wi = (0, jG.e)(this, eI)[eI] ? "in_game" : "loading",
          mi = performance.now();
        try {
          ui = await this.deps.load()
        } catch (ei) {
          return Ui === (0, jG.e)(this, UI)[UI] && await (0, jG.e)(this, oI)[oI](ei), !1
        }
        if ((0, jG.e)(this, sI)[sI](ui, ii, Wi, mi), Ui !== (0, jG.e)(this, UI)[UI]) return (0, jG.e)(this, OI)[OI](Ri), !1;
        const li = ui,
          Gi = (0, jG.e)(this, xI)[xI]((() => li.f_()));
        if (void 0 === Gi) return !1;
        const Ii = this.deps.core.N_();
        if (Gi !== Ii) return await (0, jG.e)(this, oI)[oI](new Error(`recorder port version ${Gi}, the core's ${Ii}`)), !1;
        (0, jG.e)(this, JG)[JG] = ui
      }
      const Ui = ui;
      try {
        if (!(0, jG.e)(this, xI)[xI]((() => ((0, jG.e)(this, wG)[wG] = new Ui.Wui, (0, jG.e)(this, BG)[BG] = Ui.eui(), !0)))) return !1;
        (0, jG.e)(this, nI)[nI]();
        const ii = (0, jG.e)(this, GI)[GI];
        return (0, jG.e)(this, GI)[GI] = null, ii && (0, jG.e)(this, HI)[HI](Qi.od.Control, ii), (0, jG.e)(this, jI)[jI]()
      } catch (ei) {
        return (0, jG.e)(this, EI)[EI](), await (0, jG.e)(this, oI)[oI](ei), !1
      }
    }

    function lv() {
      return this.deps.core.P_(0), 1 === this.deps.core.P_(1) || ((0, jG.e)(this, EI)[EI](), this.deps.failed(xG), !1)
    }

    function Gv() {
      (0, jG.e)(this, mI)[mI] && (0, jG.e)(this, HI)[HI](Qi.od.Prefs, KG((0, jG.e)(this, mI)[mI].on, (0, jG.e)(this, mI)[mI].seconds)), (0, jG.e)(this, lI)[lI] && (0, jG.e)(this, ZI)[ZI]((0, jG.e)(this, lI)[lI])
    }

    function Iv() {
      return FG({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ii, ui;
          return null !== (ii = null === (ui = (0, jG.e)(this, mI)[mI]) || void 0 === ui ? void 0 : ui.seconds) && void 0 !== ii ? ii : 0
        },
        trapped: () => (0, jG.e)(this, pG)[pG],
        busy: () => (0, jG.e)(this, zI)[zI](),
        loadInFlight: () => (0, jG.e)(this, uI)[uI],
        JD: () => (0, jG.e)(this, CG)[CG],
        unload: () => {
          (0, jG.e)(this, EI)[EI]()
        },
        load: () => (0, jG.e)(this, qI)[qI]("recycle")
      })
    }

    function vv(ii, ui) {
      (0, jG.e)(this, II)[II] ? (0, jG.e)(this, II)[II].push([ii, ui]): (0, jG.e)(this, FI)[FI](((Ui, ei) => {
        const Ri = Ui.Rui(ui.length);
        0 !== Ri && (new Uint8Array(ei.buffer, Ri, ui.length).set(ui), Ui.command(ii, ui.length))
      }))
    }

    function Sv() {
      (0, jG.e)(this, UI)[UI]++, (0, jG.e)(this, WI)[WI] = !1, (0, jG.e)(this, rI)[rI]("OS"), (0, jG.e)(this, DI)[DI].stop(), this.deps.core.P_(0), (0, jG.e)(this, NI)[NI](), (0, jG.e)(this, pG)[pG] || ((0, jG.e)(this, JG)[JG] = null, this.deps.unload()), (0, jG.e)(this, fI)[fI]()
    }

    function Pv() {
      (0, jG.e)(this, LG)[LG] = !1, this.deps.busyOrModuleChanged()
    }

    function Dv() {
      (0, jG.e)(this, FI)[FI]((ii => {
        ii.free()
      })), (0, jG.e)(this, wG)[wG] = null, (0, jG.e)(this, BG)[BG] = null, (0, jG.e)(this, PI)[PI] = null
    }

    function Zv() {
      var ii;
      const ui = this.deps.coreBuffer();
      return (null === (ii = (0, jG.e)(this, vI)[vI]) || void 0 === ii ? void 0 : ii.buffer) !== ui && ((0, jG.e)(this, vI)[vI] = new Uint8Array(ui)), (0, jG.e)(this, vI)[vI]
    }

    function Xv() {
      var ii;
      const ui = this.deps.coreBuffer();
      return (null === (ii = (0, jG.e)(this, SI)[SI]) || void 0 === ii ? void 0 : ii.buffer) !== ui && ((0, jG.e)(this, SI)[SI] = new Uint32Array(ui, 0, ui.byteLength >>> 2)), (0, jG.e)(this, SI)[SI]
    }

    function Qv(ii) {
      var ui;
      const Ui = ii.buffer;
      return (null === (ui = (0, jG.e)(this, PI)[PI]) || void 0 === ui ? void 0 : ui.buffer) !== Ui && ((0, jG.e)(this, PI)[PI] = new Uint8Array(Ui)), (0, jG.e)(this, PI)[PI]
    }
    async function zv(ii) {
      await this.deps.staleOr(ii, (() => {
        this.deps.failed(xG)
      }))
    }

    function Yv(ii) {
      const ui = (0, jG.e)(this, wG)[wG],
        Ui = (0, jG.e)(this, BG)[BG];
      if (ui && Ui) return (0, jG.e)(this, xI)[xI]((() => ii(ui, Ui)))
    }

    function dv(ii) {
      if (!(0, jG.e)(this, pG)[pG]) try {
        return ii()
      } catch (ui) {
        if (!(0, jG.e)(this, aI)[aI](ui)) throw ui;
        return
      }
    }

    function sv(ii) {
      return ii instanceof WebAssembly.RuntimeError && ((0, jG.e)(this, pG)[pG] = !0, (0, jG.e)(this, wG)[wG] = null, (0, jG.e)(this, BG)[BG] = null, (0, jG.e)(this, PI)[PI] = null, (0, jG.e)(this, JG)[JG] = null, (0, jG.e)(this, GI)[GI] = null, (0, jG.e)(this, fI)[fI](), (0, jG.e)(this, rI)[rI]("trapped"), this.deps.core.P_(0), (0, jG.e)(this, DI)[DI].stop(), this.deps.crash(this.deps.markTrapped(ii)), this.deps.failed(aG), !0)
    }
    var Ov = Ui(54316);
    const tv = new Map([
      ["skyblock", () => Ui.e(69).then((() => Ui(65307)))]
    ]);

    function Tv(ii) {
      const ui = tv.get(ii);
      return ui ? ui().then((() => {
        const ui = (0, Ov.c)(ii);
        if (!ui) throw new Error(`${ii}'s replay hook module registered no hook`);
        return ui
      })) : null
    }
    class qv {
      constructor(ii) {
        this.deps = ii, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ii) {
        if (this.pending.clear(), ii === this.game && null !== this.hook) return void(this.all = !0);
        const ui = ++this.generation;
        this.game = ii, this.hook = null, this.all = !1;
        const Ui = this.deps.loadHook(ii);
        null === Ui || void 0 === Ui || Ui.then((ii => {
          ui === this.generation && (this.hook = ii, this.all = !0)
        }), (ii => {
          ui === this.generation && this.deps.onError(ii)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ii) {
        null === this.hook || this.all || this.pending.set(ii, !0)
      }
      entityInfoChanged(ii) {
        null === this.hook || this.all || this.pending.has(ii) || this.pending.set(ii, !1)
      }
      flush(ii) {
        const {
          hook: ui
        } = this;
        if (null === ui || !ii || !this.all && 0 === this.pending.size) return;
        const Ui = this.deps.cmd();
        if (null === Ui) return;
        const {
          api: ei
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ii,
            count: ui
          } = LW(ei, this.ids);
          this.ids = ii;
          for (let Ui = 0; Ui < ui; Ui++) this.pending.set(ii[Ui], !0)
        }
        const Ri = this.ids = CW(this.ids, this.pending.size);
        let Wi = 0;
        for (const Ii of this.pending.keys()) Ri[Wi++] = Ii;
        const mi = [],
          li = im(ei, Ri, Wi, ((ii, ui) => {
            null !== ui && mi.push({
              serverId: ii,
              info: ui,
              spawned: !0 === this.pending.get(ii)
            })
          }));
        if (li) {
          this.pending.clear();
          for (const {
              serverId: ii,
              info: ei,
              spawned: Ri
            }
            of mi) try {
            ui(ei, {
              setFacingTolerance: ui => {
                null === ui && Ri || sW(Ui, ii, ui) || this.pending.set(ii, Ri)
              }
            })
          } catch (Gi) {
            this.deps.onError(Gi)
          }
        }
      }
    }
    var hv = (0, nG.b)("bindings"),
      gv = (0, nG.b)("module"),
      rv = (0, nG.b)("memory"),
      kv = (0, nG.b)("trapped"),
      jv = (0, nG.b)("generation"),
      nv = (0, nG.b)("loading"),
      Vv = (0, nG.b)("lend"),
      Hv = (0, nG.b)("givenUp"),
      Ev = (0, nG.b)("afterSave"),
      fv = (0, nG.b)("opens"),
      Nv = (0, nG.b)("saveAskedAt"),
      yv = (0, nG.b)("unload"),
      Kv = (0, nG.b)("dropModule"),
      cv = (0, nG.b)("loadFailed"),
      ov = (0, nG.b)("saveReadsBody"),
      Fv = (0, nG.b)("command"),
      xv = (0, nG.b)("call"),
      av = (0, nG.b)("guard"),
      Av = (0, nG.b)("trapOn");
    class Mv {
      constructor(ii) {
        this.deps = ii, Object.defineProperty(this, Av, {
          value: iS
        }), Object.defineProperty(this, av, {
          value: Cv
        }), Object.defineProperty(this, xv, {
          value: Lv
        }), Object.defineProperty(this, Fv, {
          value: pv
        }), Object.defineProperty(this, ov, {
          get: Bv,
          set: void 0
        }), Object.defineProperty(this, cv, {
          value: wv
        }), Object.defineProperty(this, Kv, {
          value: Jv
        }), Object.defineProperty(this, yv, {
          value: bv
        }), Object.defineProperty(this, hv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, jv, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, nv, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Vv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ev, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fv, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Nv, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, jG.e)(this, gv)[gv] && null === (0, jG.e)(this, Ev)[Ev]
      }
      async open(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, jG.e)(this, kv)[kv]) return Qi.Ad.ModuleTrap;
        let ei = (0, jG.e)(this, hv)[hv];
        if (!ei) {
          const ii = (0, jG.e)(this, jv)[jv];
          (0, jG.e)(this, nv)[nv]++;
          try {
            ei = await this.deps.load()
          } catch (Wi) {
            return (0, jG.e)(this, nv)[nv]--, ii !== (0, jG.e)(this, jv)[jv] ? "stopped" : (0, jG.e)(this, cv)[cv](Wi, ui)
          }
          if ((0, jG.e)(this, nv)[nv]--, ii !== (0, jG.e)(this, jv)[jv]) return (0, jG.e)(this, hv)[hv] || 0 !== (0, jG.e)(this, nv)[nv] || (0, jG.e)(this, kv)[kv] || this.deps.unload(), "stopped";
          if ((0, jG.e)(this, kv)[kv]) return Qi.Ad.ModuleTrap;
          const Ui = ei.f_(),
            Ri = this.deps.core.N_();
          if (Ui !== Ri) return (0, jG.e)(this, cv)[cv](new Error(`replay port version ${Ui}, the core's ${Ri}`), ui);
          (0, jG.e)(this, hv)[hv] = ei
        }
        if (!(0, jG.e)(this, gv)[gv]) {
          const ii = ei;
          if (!(0, jG.e)(this, av)[av]((() => {
              (0, jG.e)(this, gv)[gv] = new ii.Iui, (0, jG.e)(this, rv)[rv] = ii.Sui()
            }))) return Qi.Ad.ModuleTrap
        }
        let Ri = !1;
        return (0, jG.e)(this, xv)[xv](((ui, ei) => {
          null !== (0, jG.e)(this, Ev)[Ev] && ui.step(0, 0);
          const Wi = ui.stage(ii.length);
          0 !== Wi && (new Uint8Array(ei.buffer, Wi, ii.length).set(ii), ui.open(), null !== Ui && ui.Pui(Ui), (0, jG.e)(this, Hv)[Hv] = (0, jG.e)(this, Vv)[Vv], (0, jG.e)(this, Ev)[Ev] = null, (0, jG.e)(this, fv)[fv]++, Ri = !0)
        })) ? Ri ? "opening" : Qi.Ad.TooLarge : Qi.Ad.ModuleTrap
      }
      beforeFrame(ii) {
        const ui = (0, jG.e)(this, gv)[gv],
          Ui = (0, jG.e)(this, rv)[rv];
        if (!ui || !Ui || null !== (0, jG.e)(this, Ev)[Ev]) return;
        const {
          core: ei
        } = this.deps, Ri = ei.j_(ii);
        if (Ri < 0) return;
        const Wi = Math.floor(Ri);
        let mi, li;
        try {
          mi = ui.step(Wi, Ri - Wi), li = ui.mui()
        } catch (Ii) {
          return void(0, jG.e)(this, Av)[Av](Ii)
        }
        const Gi = ei.S_(1, mi);
        if (0 === Gi) {
          const ii = (0, jG.e)(this, xv)[xv]((ii => {
            ii.close()
          }));
          if (!ii) return;
          return (0, jG.e)(this, ov)[ov] ? (0, jG.e)(this, Ev)[Ev] = "drop" : (0, jG.e)(this, Kv)[Kv](), void ei.r_(Qi.Ad.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Gi, mi).set(new Uint8Array(Ui.buffer, li, mi))
      }
      follow(ii) {
        (0, jG.e)(this, Fv)[Fv]((ui => {
          ui.Pui(ii)
        }))
      }
      play() {
        (0, jG.e)(this, Fv)[Fv]((ii => {
          ii.play()
        }))
      }
      pause() {
        (0, jG.e)(this, Fv)[Fv]((ii => {
          ii.pause()
        }))
      }
      seek(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, jG.e)(this, Fv)[Fv]((Ui => {
          Ui.seek(ii, ui)
        }))
      }
      setMark(ii, ui) {
        return (0, jG.e)(this, Fv)[Fv]((Ui => {
          Ui.Dui(ii, ui)
        }))
      }
      addKeyframe(ii, ui) {
        return (0, jG.e)(this, Fv)[Fv]((Ui => {
          Ui.Zui(ii[0], ii[1], ii[2], ui[0], ui[1], ui[2])
        }))
      }
      setKeyframe(ii, ui) {
        return (0, jG.e)(this, Fv)[Fv]((Ui => {
          Ui.Xui(ii, ui)
        }))
      }
      moveKeyframe(ii, ui) {
        return (0, jG.e)(this, Fv)[Fv]((Ui => {
          Ui.Qui(ii, ui)
        }))
      }
      deleteKeyframes(ii, ui) {
        return (0, jG.e)(this, Fv)[Fv]((Ui => {
          Ui.zui(ii, ui)
        }))
      }
      crop(ii, ui) {
        return null === (0, jG.e)(this, Vv)[Vv] && (0, jG.e)(this, Fv)[Fv]((Ui => {
          Ui.crop(ii, ui)
        }))
      }
      beginSave() {
        const ii = (0, jG.e)(this, Nv)[Nv];
        if ((0, jG.e)(this, Nv)[Nv] = null, null !== ii && ii !== (0, jG.e)(this, fv)[fv]) return null;
        let ui = 0,
          Ui = null;
        if ((0, jG.e)(this, xv)[xv](((ii, ei) => {
            ui = ii.save(), 0 !== ui && (Ui = new Uint8Array(ei.buffer, ii.Yui(), ii.dui()).slice())
          })), 0 === ui || !Ui) return null;
        const ei = {
          headLen: ui,
          editState: Ui,
          givenUp: () => (0, jG.e)(this, Hv)[Hv] === ei,
          head: (ii, ui) => {
            if ((0, jG.e)(this, Vv)[Vv] !== ei || !(0, jG.e)(this, ov)[ov]) return null;
            let Ui = null;
            return (0, jG.e)(this, xv)[xv](((ei, Ri) => {
              const Wi = ei.Oui();
              0 !== Wi && ii >= 0 && ui >= 0 && ii + ui <= Wi && (Ui = new Uint8Array(Ri.buffer, ei.tui() + ii, ui))
            })), Ui
          },
          end: () => {
            if ((0, jG.e)(this, Vv)[Vv] !== ei) return;
            (0, jG.e)(this, Vv)[Vv] = null, (0, jG.e)(this, Hv)[Hv] = null, (0, jG.e)(this, xv)[xv]((ii => {
              ii.Tui()
            }));
            const ii = (0, jG.e)(this, Ev)[Ev];
            (0, jG.e)(this, Ev)[Ev] = null, "unload" === ii ? (0, jG.e)(this, yv)[yv]() : "drop" === ii && (0, jG.e)(this, Kv)[Kv]()
          }
        };
        return (0, jG.e)(this, Vv)[Vv] = ei, ei
      }
      askSave() {
        (0, jG.e)(this, Nv)[Nv] = (0, jG.e)(this, fv)[fv]
      }
      setSpeed(ii) {
        (0, jG.e)(this, Fv)[Fv]((ui => {
          ui.hui(ii)
        }))
      }
      setCameraMode(ii) {
        (0, jG.e)(this, Fv)[Fv]((ui => {
          ui.rui(ii)
        }))
      }
      close() {
        (0, jG.e)(this, Fv)[Fv]((ii => {
          ii.close()
        }))
      }
      stop() {
        (0, jG.e)(this, jv)[jv]++, (0, jG.e)(this, ov)[ov] && ((0, jG.e)(this, xv)[xv]((ii => {
          ii.close()
        })), (0, jG.e)(this, gv)[gv]) ? (0, jG.e)(this, Ev)[Ev] = "unload" : (0, jG.e)(this, yv)[yv]()
      }
    }

    function bv() {
      (0, jG.e)(this, Kv)[Kv](), (0, jG.e)(this, kv)[kv] || ((0, jG.e)(this, hv)[hv] = null, this.deps.unload())
    }

    function Jv() {
      (0, jG.e)(this, xv)[xv]((ii => {
        ii.free()
      })), (0, jG.e)(this, gv)[gv] = null, (0, jG.e)(this, rv)[rv] = null
    }
    async function wv(ii, ui) {
      return await this.deps.staleOr(ii, (() => {}), {
        beforeReload: ui
      }) ? "reloading" : Qi.Ad.ModuleLoad
    }

    function Bv() {
      return null !== (0, jG.e)(this, Vv)[Vv] && (0, jG.e)(this, Hv)[Hv] !== (0, jG.e)(this, Vv)[Vv]
    }

    function pv(ii) {
      return null === (0, jG.e)(this, Ev)[Ev] && (0, jG.e)(this, xv)[xv](ii)
    }

    function Lv(ii) {
      const ui = (0, jG.e)(this, gv)[gv],
        Ui = (0, jG.e)(this, rv)[rv];
      return !(!ui || !Ui) && (0, jG.e)(this, av)[av]((() => {
        ii(ui, Ui)
      }))
    }

    function Cv(ii) {
      if ((0, jG.e)(this, kv)[kv]) return !1;
      try {
        return ii(), !0
      } catch (ui) {
        return (0, jG.e)(this, Av)[Av](ui), !1
      }
    }

    function iS(ii) {
      if (!(ii instanceof WebAssembly.RuntimeError)) throw ii;
      (0, jG.e)(this, kv)[kv] = !0, (0, jG.e)(this, gv)[gv] = null, (0, jG.e)(this, rv)[rv] = null, (0, jG.e)(this, hv)[hv] = null, this.deps.crash(this.deps.markTrapped(ii)), this.deps.core.r_(Qi.Ad.ModuleTrap)
    }
    var uS = Ui(9804),
      US = Ui(44303);
    const eS = "[bloxd-wasm-client]";
    const RS = String(WG);

    function WS(ii) {
      return null === ii || ii === RS ? void 0 : ii
    }

    function mS(ii) {
      var ui, Ui, ei, Ri, Wi, mi, li;
      switch (ii.what) {
        case Qi.Gd.FlyingText: {
          let ui;
          try {
            ui = JSON.parse(ii.contentJson)
          } catch (Ii) {
            return void console.warn(`${eS} a replay's flying text isn't JSON`, Ii)
          }
          Gi.h.dS("forceFlyingMiddleMessage", {
            content: ui,
            ER: ii.ER,
            angle: ii.angle,
            fR: ii.fR
          });
          break
        }
        case Qi.Gd.PlayerKilled:
          (0, US.h)({
            kind: "killed",
            body: {
              deadEId: null !== (ui = WS(ii.dead)) && void 0 !== ui ? ui : "",
              killerEId: WS(ii.killer),
              withItem: null !== (Ui = ii.withItem) && void 0 !== Ui ? Ui : "",
              killstreak: ii.killstreak
            }
          });
          break;
        case Qi.Gd.Killfeed:
          (0, US.h)({
            kind: "custom",
            body: {
              killer: {
                eId: WS(ii.killerId),
                name: null !== (ei = ii.killerName) && void 0 !== ei ? ei : void 0,
                colour: null !== (Ri = ii.killerColour) && void 0 !== Ri ? Ri : void 0
              },
              victim: {
                eId: WS(ii.victimId),
                name: null !== (Wi = ii.victimName) && void 0 !== Wi ? Wi : void 0,
                colour: null !== (mi = ii.victimColour) && void 0 !== mi ? mi : void 0
              },
              withItem: null !== (li = ii.withItem) && void 0 !== li ? li : ""
            }
          })
      }
    }
    const lS = "[bloxd-wasm-client]";

    function GS(ii) {
      if (void 0 === ii || null === ii || "" === ii) return null;
      const ui = Number(ii);
      return Number.isInteger(ui) && ui > WG && ui <= 2147483647 ? ui : null
    }

    function IS(ii) {
      return {
        id: GS(ii.eId),
        name: "string" === typeof ii.name ? ii.name : null,
        colour: "string" === typeof ii.colour ? ii.colour : null
      }
    }

    function vS(ii) {
      const ui = (0, XG.l)(mm.Dc.PlayerKilled, (ui => {
          var Ui, ei;
          const Ri = (0, ZG.l)(ui);
          if (!(0, ZG.e)(Ri)) return;
          const {
            deadEId: Wi,
            killerEId: mi,
            withItem: li,
            killstreak: Gi
          } = Ri;
          ii.recordPlayerKilled(null !== (Ui = GS(Wi)) && void 0 !== Ui ? Ui : WG, null !== (ei = GS(mi)) && void 0 !== ei ? ei : WG, "number" === typeof Gi ? Gi : 0, "string" === typeof li ? li : "")
        })),
        Ui = (0, XG.l)(mm.Dc.CustomKillfeed, (ui => {
          const Ui = (0, ZG.l)(ui);
          if (!(0, ZG.e)(Ui) || !(0, ZG.e)(Ui.killer) || !(0, ZG.e)(Ui.victim)) return;
          const {
            killer: ei,
            victim: Ri,
            withItem: Wi
          } = Ui;
          ii.recordKillfeed(IS(ei), IS(Ri), "string" === typeof Wi ? Wi : null)
        }));
      return () => {
        ui(), Ui()
      }
    }

    function SS(ii) {
      let ui = null;
      const Ui = () => {
        const {
          enableClipping: Ui,
          clipDurationSeconds: ei
        } = ae.c.get("clientEscMenuOptions"), Ri = `${Ui}:${ei}`;
        Ri !== ui && (ui = Ri, ii.recorder.setPrefs(Ui, ei))
      };
      return Ui(), (0, Gi.k)("appManagerUpdated|clientEscMenuOptions", Ui)
    }

    function PS(ii) {
      return !0 === ii.get("canRecordReplays")
    }

    function DS(ii) {
      return !1 === ii.get("canRecordReplays")
    }
    const ZS = "replayModule",
      XS = "recorderModule",
      QS = 64 << 20;

    function zS(ii, ui, Ui) {
      return function() {
        return ii.isStopped ? Ui : ui(...arguments)
      }
    }
    const YS = {
      open: () => Promise.reject(new Error(Jl.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function dS() {
      return Ui.e(91).then((() => Ui(65278)))
    }

    function sS(ii) {
      (0, Jl.h)({
        text: ii,
        type: "Error"
      })
    }
    class OS {
      constructor(ii) {
        this.deps = ii, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: ui,
          api: ei,
          core: Ri
        } = ii, Wi = () => ii.memory().buffer, li = () => ui.isStopped ? null : ui.rings.cmd, Gi = zS(ui, ((ii, ui) => Ri.S_(ii, ui)), 0), Ii = () => Ri.N_();
        let vi = null;
        this.replay = new Mv({
          core: {
            j_: zS(ui, (ii => Ri.j_(ii)), -1),
            S_: Gi,
            N_: Ii,
            r_: zS(ui, (ii => {
              Ri.r_(ii)
            }), void 0)
          },
          coreBuffer: Wi,
          load: async () => (vi = await Ui.e(92).then((() => Ui(65293))), vi.loadReplayModule()),
          unload: () => {
            var ii;
            null === (ii = vi) || void 0 === ii || ii.unloadReplayModule()
          },
          markTrapped: ii => vi ? vi.markReplayTrapped(ii) : new Error(String(ii)),
          staleOr: (ui, Ui, ei) => ii.staleOr(ZS, ui, Ui, ei),
          crash: ui => {
            ii.reportFault(ZS, ui)
          }
        });
        let Si = null;
        const Pi = () => {
          var ii, ui;
          return null !== (ii = null === (ui = Si) || void 0 === ui ? void 0 : ui.recorderMemoryBytes()) && void 0 !== ii ? ii : 0
        };
        this.recorder = new AI({
          core: {
            P_: zS(ui, (ii => Ri.P_(ii)), 0),
            Q_: zS(ui, (ii => Ri.Q_(ii)), 0),
            S_: Gi,
            N_: Ii
          },
          coreCommand: (ii, ui) => {
            var Ui, ei;
            return null !== (Ui = null === (ei = li()) || void 0 === ei ? void 0 : ei.writeCmd(ii, 0, ui)) && void 0 !== Ui && Ui
          },
          coreBuffer: Wi,
          load: async () => (Si = await dS(), Si.loadRecorderModule()),
          prefetch: () => {
            dS().then((ii => ii.prefetchRecorderModule())).catch((ii => {
              console.warn(`${lS} the recorder module didn't prefetch, so a save loads it:`, ii)
            }))
          },
          unload: () => {
            var ii;
            null === (ii = Si) || void 0 === ii || ii.unloadRecorderModule()
          },
          markTrapped: ii => Si ? Si.markRecorderTrapped(ii) : new Error(String(ii)),
          memoryBytes: Pi,
          staleOr: (ui, Ui) => ii.staleOr(XS, ui, Ui),
          crash: ui => {
            ii.reportFault(XS, ui)
          },
          allowed: () => PS(ii.options),
          loadsAhead: () => !DS(ii.options) && (0, pl.e)(),
          loaded: (ii, ui, Ui) => {
            (0, Al.M)({
              cause: ii,
              phase: ui,
              ms: Ui
            })
          },
          failed: ii => {
            this.runtime.recorder.stopped(), sS(ii)
          },
          events: (ii, ui) => {
            this.runtime.recorderEvents(ii, ui)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: sS,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            Xi()
          }
        });
        const Di = new RG({
          core: {
            J3: zS(ui, (ii => Ri.J3(ii)), 0),
            q_: zS(ui, (() => {
              Ri.q_()
            }), void 0),
            VD: zS(ui, (() => Ri.VD()), 0),
            E_: zS(ui, (() => Ri.E_()), 0)
          },
          buffer: Wi,
          apiView: () => ei.apiView,
          cmd: li,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new qv({
          api: ei,
          cmd: li,
          loadHook: Tv,
          onError: ii => {
            console.warn(`${lS} the recorded game's replay hooks:`, ii)
          }
        });
        let Zi = null;
        const Xi = () => {
            var ii;
            const ui = (0, Ll.c)(Qi.recorder.current, this.recorder.busy, Pi()),
              Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.recState) && void 0 !== ii ? ii : null;
            Ui !== Zi && (Zi = Ui, (0, Bl.S)())
          },
          Qi = new DG({
            client: Di,
            buffer: Wi,
            setHoldDraws: ii => {
              ui.setHoldDraws(ii)
            },
            notify: Jl.h,
            onRecorderState: () => {
              var ii;
              null === (ii = (0, Ll.j)()) || void 0 === ii || ii.recorderChanged(), Xi()
            },
            onViewerChange: () => {
              var ii;
              null === (ii = (0, Ll.j)()) || void 0 === ii || ii.viewerChanged()
            },
            onReplayOption: ui => {
              ! function(ii, ui) {
                var Ui, ei;
                const Ri = mm.Mb[ui.key];
                if (void 0 === Ri) return;
                let Wi = null !== (Ui = ui.value) && void 0 !== Ui ? Ui : JSON.parse(JSON.stringify(null !== (ei = uS.b[Ri]) && void 0 !== ei ? ei : null));
                if (null !== ui.value && ui.key < mm.mc.Environment && "string" === typeof Wi) try {
                  Wi = JSON.parse(Wi)
                } catch (mi) {
                  return void console.warn(`${eS} a replay's ${Ri} isn't JSON`, mi)
                }
                ii.applyNewClientOptions({
                  [Ri]: Wi
                })
              }(ii.options, ui)
            },
            onReplayUiEvent: mS,
            onReplayOpened: ui => {
              this.entityHooks.opened((0, mi.Lb)(ui)), ii.replayShaderPack(ui)
            },
            meshPending: () => {
              var ii, Ui;
              return null !== (ii = null === (Ui = ui.lastHeader) || void 0 === Ui ? void 0 : Ui.renderPending) && void 0 !== ii ? ii : 0
            },
            viewerOpen: wl.e,
            download: ii => {
              (0, Ml.k)(ii)
            },
            canDownload: Ml.g
          });
        this.runtime = Qi, ei.replay = Qi.sink, (0, Ll.w)(Qi, {
          memoryBytes: Pi,
          busy: () => this.recorder.busy
        });
        const zi = new YG({
          live: () => {
            var ii;
            return !ui.isStopped && !0 === (null === (ii = Qi.currentViewer) || void 0 === ii ? void 0 : ii.inPlayback)
          },
          cmd: li,
          dragScale: rG
        });
        var Yi, di, si;
        this.freecam = zi, (0, Ll.s)(zi), this.recordedOptions = function(ii, ui) {
          const Ui = mm.Mb,
            ei = Ui.map(((Ui, ei) => ui.subscribe(Ui, (ui => {
              ii.setOption(ei, ui)
            }))));
          return {
            sendAll() {
              ii.setAllOptions(Ui.map((ii => ui.get(ii))))
            },
            stop() {
              for (const ii of ei) ii()
            }
          }
        }(Qi.recorder, ii.options), this.stops = [(0, Ym.r)((ii => {
          zi.flush();
          try {
            this.replay.beforeFrame(ii)
          } catch (ui) {
            this.deps.reportFault("replayFrame", ui)
          }
        })), (0, Ym.C)(((ii, ui) => {
          try {
            this.recorder.afterFrame(), ui && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Ui) {
            this.deps.reportFault("recorderFrame", Ui)
          }
          try {
            Qi.afterFrame(ii)
          } catch (Ui) {
            this.deps.reportFault("replayRuntime", Ui)
          }
        })), SS(Qi), (Yi = ii.options, di = () => {
          this.recorder.gateOpened()
        }, si = () => {
          this.recorder.gateClosed()
        }, Yi.subscribe("canRecordReplays", (() => {
          PS(Yi) ? di() : DS(Yi) && si()
        }))), () => {
          this.recordedOptions.stop()
        }, vS(Qi.recorder), (0, QG.f)((ii => {
          let {
            action: ui,
            down: Ui
          } = ii;
          var ei;
          Ui && (null === (ei = (0, Ll.j)()) || void 0 === ei || ei.keyDown(ui))
        }))];
        const Oi = () => {
          const ii = Qi.currentViewer;
          return !0 === (null === ii || void 0 === ii ? void 0 : ii.isOpen) ? ii : null
        };
        (0, bl.h)({
          open: (ii, ui) => this.open(ii, ui),
          replayKey: () => {
            var ii, ui;
            return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.id) && void 0 !== ii ? ii : null
          },
          maxBytes: QS,
          saveRefusal: () => {
            var ii, ui;
            return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.saveRefusal) && void 0 !== ii ? ii : null
          },
          encode: () => {
            var ii, ui;
            return null !== (ii = null === (ui = Oi()) || void 0 === ui ? void 0 : ui.save()) && void 0 !== ii ? ii : Promise.resolve(null)
          },
          fileHandle: () => {
            var ii, ui;
            return null !== (ii = null === (ui = Qi.currentViewer) || void 0 === ui ? void 0 : ui.fileHandle) && void 0 !== ii ? ii : null
          },
          markSaved: (ii, ui) => {
            var Ui;
            null === (Ui = Qi.currentViewer) || void 0 === Ui || Ui.markSaved(ii, ui)
          }
        })
      }
      netEvent(ii) {
        if ("connection" === ii.type)
          if (ii.phase === Qi.W.Activated) {
            this.activeConn = ii.conn;
            const ui = this.deps.sessionInfo(ii.conn);
            null !== ui && (this.runtime.activated({
              lobbyType: (0, Hi.q)(ui.lobbyName),
              gameNameWithVariation: ui.gameNameWithVariation,
              lobbyName: ui.lobbyName
            }), this.recordedOptions.sendAll())
          } else ii.phase !== Qi.W.Left && ii.phase !== Qi.W.Closed || ii.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ii of this.stops) ii();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Ll.p)() === this.runtime && (0, Ll.w)(null), (0, Ll.l)() === this.freecam && (0, Ll.s)(null), (0, bl.h)(YS), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ii, ui) {
        const {
          running: Ui
        } = this.deps;
        if (Ui.isStopped) throw new Error(Jl.c.coreStopped.text);
        if (ii.byteLength > QS) throw new Error(Jl.c.cantOpen.text);
        const ei = performance.now();
        let Ri;
        try {
          Ri = await async function(ii) {
            const ui = await ii.loadViewer();
            return ui.inPlayback || (0, Ym.N)().leaveGame(null), ui
          }(this.runtime)
        } catch (Wi) {
          throw console.warn(`${lS} the replay viewer didn't load`, Wi), new Error(Jl.c.viewerLoadFailed.text)
        }
        if (Ui.isStopped) throw new Error(Jl.c.coreStopped.text);
        await Ri.open(ii, ui), (0, Al.O)(performance.now() - ei)
      }
    }
    var tS = Ui(41629),
      TS = Ui(41715),
      qS = Ui(44184),
      hS = Ui(44262),
      gS = Ui(3395),
      rS = Ui(44208);
    class kS extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class jS extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${qS.e} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function nS(ii) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const ui = URL.createObjectURL(new Blob([ii], {
        type: "text/javascript"
      }));
      let Ui;
      try {
        Ui = new Worker(ui)
      } catch (ei) {
        throw URL.revokeObjectURL(ui), ei
      }
      return {
        worker: Ui,
        stop: () => {
          Ui.terminate(), URL.revokeObjectURL(ui)
        }
      }
    }
    const VS = new class {
        constructor() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nS;
          this.start = ii, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(ii, ui) {
          return new Promise(((Ui, ei) => {
            let Ri;
            try {
              var Wi;
              Ri = null !== (Wi = this.running) && void 0 !== Wi ? Wi : this.started()
            } catch (Gi) {
              return void ei(Gi)
            }
            const mi = this.nextJob++;
            this.jobs.set(mi, {
              resolve: Ui,
              reject: ei
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const li = ii.slice();
            Ri.worker.postMessage({
              job: mi,
              png: li.buffer,
              maxSide: ui
            }, [li.buffer])
          }))
        }
        started() {
          const ii = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return ii.worker.onmessage = ii => {
            this.answered(ii.data)
          }, ii.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, ii.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = ii, ii
        }
        answered(ii) {
          const ui = null !== ii && void 0 !== ii ? ii : {},
            Ui = "number" === typeof ui.job ? this.jobs.get(ui.job) : void 0;
          if (void 0 === Ui) return;
          this.jobs.delete(ui.job);
          const {
            width: ei,
            height: Ri,
            texels: Wi
          } = ui;
          "number" === typeof ei && "number" === typeof Ri && Wi instanceof Uint8Array && Wi.length === ei * Ri && ei > 0 ? Ui.resolve({
            texels: Wi,
            width: ei,
            height: Ri
          }) : Ui.reject(new Error("string" === typeof ui.error ? ui.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(ii) {
          const ui = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Ui = [...this.jobs.values()];
          this.jobs.clear();
          for (const ei of Ui) ei.reject(null !== ii && void 0 !== ii ? ii : new Error("the R8 texels worker stopped"));
          null === ui || void 0 === ui || ui.stop()
        }
      },
      HS = {
        takes: qS.I,
        decode: (ii, ui) => VS.decode(ii, ui),
        register: ii => {
          let {
            texels: ui,
            width: Ui,
            height: ei
          } = ii;
          return (0, qS.z)(ui, Ui, ei)
        }
      },
      ES = new Set;

    function fS(ii, ui) {
      const Ui = ui instanceof Error ? ui.message : String(ui);
      !ES.has(Ui) && ES.size < 4 && (ES.add(Ui), console.warn(`skyTexels: ${ii} didn't decode to R8 texels; the stars load as bitmaps`, ui))
    }
    const NS = [1e3, 3e3, 9e3];
    class yS {
      constructor(ii) {
        this.host = ii, this.sets = new Map, this.table = [], this.generation = 0, this.JD = !1
      }
      onEvent(ii) {
        const ui = function(ii) {
          if (ii.byteLength !== Qi.Td) return null;
          const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
          return {
            want: ui.getUint16(0, !0),
            release: ui.getUint16(2, !0)
          }
        }(ii);
        ui && !this.JD && (ui.release !== Qi.Vd && this.release(ui.release), ui.want !== Qi.Vd && this.want(ui.want))
      }
      reset(ii) {
        if (!this.JD) {
          for (const [ii, ui] of this.sets) "ready" === ui.state && this.releaseAll(ui.distinct), this.sets.delete(ii);
          this.table = ii, this.generation++
        }
      }
      dispose() {
        if (this.JD) return;
        this.JD = !0, this.generation++, this.table = [];
        const ii = [...this.sets.values()];
        this.sets.clear();
        let ui = null;
        for (const ei of ii)
          for (const ii of "ready" === ei.state ? ei.distinct : []) try {
            this.host.bJ(ii)
          } catch (Ui) {
            ui ??= {
              error: Ui
            }
          }
        if (ui) throw ui.error
      }
      isReady(ii) {
        var ui;
        return "ready" === (null === (ui = this.sets.get(ii)) || void 0 === ui ? void 0 : ui.state)
      }
      want(ii) {
        const ui = this.sets.get(ii);
        if ("loading" === (null === ui || void 0 === ui ? void 0 : ui.state)) return ui.wanted = !0, void this.capAnswer(ii, ui);
        if ("ready" === (null === ui || void 0 === ui ? void 0 : ui.state)) return void this.host.sendReady(cS(ii, ui.images, ui.size));
        const Ui = this.table[ii];
        if (!Ui || 1 !== Ui.urls.length && Ui.urls.length !== mm.yc.CubeFaces) return this.host.sendReady(oS(ii)), void this.host.onLoadFailed(ii, "", new Error(`no image set ${ii}`));
        const ei = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ii, ei), this.load(ii, Ui, ei, this.generation, 0), this.capAnswer(ii, ei)
      }
      capAnswer(ii, ui) {
        this.host.wait(4e3, (() => {
          this.sets.get(ii) === ui && ui.wanted && this.host.sendReady(oS(ii))
        }))
      }
      load(ii, ui, Ui, ei, Ri) {
        const Wi = [...new Set(ui.urls)];
        Promise.allSettled(Wi.map((ii => this.host.loadImage(ii, ui)))).then((mi => {
          const li = mi.flatMap((ii => "fulfilled" === ii.status ? [ii.value] : [])),
            Gi = ei === this.generation && this.sets.get(ii) === Ui,
            Ii = mi.findIndex((ii => "rejected" === ii.status));
          if (!Gi || !Ui.wanted) return this.JD ? void this.releaseAfterDispose(li.map(KS)) : (this.releaseAll(li.map(KS)), void(Gi && this.sets.delete(ii)));
          Ii < 0 ? this.loaded(ii, ui, Wi, li) : (this.releaseAll(li.map(KS)), this.host.sendReady(oS(ii)), Ri < NS.length ? this.host.wait(NS[Ri], (() => {
            ei === this.generation && this.sets.get(ii) === Ui && (Ui.wanted ? this.load(ii, ui, Ui, ei, Ri + 1) : this.sets.delete(ii))
          })) : (this.sets.delete(ii), this.host.onLoadFailed(ii, Wi[Ii], mi[Ii].reason)))
        }))
      }
      loaded(ii, ui, Ui, ei) {
        const [Ri] = ei, Wi = [Ri.width, Ri.height], mi = ei.every((ii => ii.width === Wi[0] && ii.height === Wi[1])), li = ui.urls.length === mm.yc.CubeFaces;
        if (!mi || Wi[0] <= 0 || Wi[1] <= 0 || Wi[0] > 65535 || Wi[1] > 65535 || li && Wi[0] !== Wi[1]) {
          this.releaseAll(ei.map(KS)), this.sets.delete(ii), this.host.sendReady(oS(ii));
          const Ui = ei.map((ii => `${ii.width}x${ii.height}`));
          return void this.host.onLoadFailed(ii, ui.urls[0], new Error(`set ${ii}'s images can't make its texture: ${Ui.join(", ")}`))
        }
        const Gi = ui.urls.map((ii => ei[Ui.indexOf(ii)].id)),
          Ii = ei.map(KS);
        this.sets.set(ii, {
          state: "ready",
          images: Gi,
          distinct: Ii,
          size: Wi
        }), this.host.sendReady(cS(ii, Gi, Wi))
      }
      release(ii) {
        const ui = this.sets.get(ii);
        "loading" === (null === ui || void 0 === ui ? void 0 : ui.state) ? ui.wanted = !1: "ready" === (null === ui || void 0 === ui ? void 0 : ui.state) && (this.releaseAll(ui.distinct), this.sets.delete(ii))
      }
      releaseAll(ii) {
        for (const ui of ii) this.host.bJ(ui)
      }
      releaseAfterDispose(ii) {
        for (const ui of ii) try {
          this.host.bJ(ui)
        } catch {}
      }
    }

    function KS(ii) {
      return ii.id
    }

    function cS(ii, ui, Ui) {
      const ei = new Uint8Array(mm.yc.SkyImagesReadyBytes),
        Ri = new DataView(ei.buffer);
      return Ri.setUint16(0, ii, !0), Ri.setUint16(2, ui.length, !0), Ri.setUint16(4, Ui[0], !0), Ri.setUint16(6, Ui[1], !0), ui.slice(0, mm.yc.CubeFaces).forEach(((ii, ui) => {
        Ri.setUint32(8 + 4 * ui, ii, !0)
      })), ei
    }

    function oS(ii) {
      const ui = new Uint8Array(mm.yc.SkyImagesReadyBytes),
        Ui = new DataView(ui.buffer);
      return Ui.setUint16(0, ii, !0), Ui.setUint16(2, mm.yc.Failed, !0), ui
    }
    const FS = new class {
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
      request(ii, ui) {
        let {
          downloads: Ui = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((ei, Ri) => {
          const Wi = {
              resolve: ei,
              reject: Ri
            },
            mi = this.byKey.get(ii);
          if (void 0 !== mi) {
            var li;
            const ui = mi.request,
              ei = Ui && (null !== (li = this.olderByKey.get(ii)) && void 0 !== li ? li : 0) >= 1;
            if ("waiting" === mi.state || "running" === mi.state || ei) return mi.request = Wi, void(null === ui || void 0 === ui || ui.reject(new kS));
            mi.request = null, mi.older = !0, this.countOlder(ii, 1), null === ui || void 0 === ui || ui.reject(new kS)
          }
          const Gi = {
            key: ii,
            state: "waiting",
            make: ui,
            request: Wi,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(ii, Gi), this.waiting.push(Gi), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(ii) {
        let ui;
        ii.state = "running", this.inSlots.add(ii), ii.slotTimer = setTimeout((() => {
          ii.slotTimer = null, ii.state = "overdue", this.freeOverdueSlots()
        }), rS.c), ii.abandonTimer = setTimeout((() => {
          ii.abandonTimer = null, this.leave(ii), ii.state = "abandoned";
          const ui = ii.request;
          ii.request = null, null === ui || void 0 === ui || ui.reject(new jS), this.freeOverdueSlots()
        }), qS.e);
        try {
          ui = ii.make()
        } catch (Ui) {
          ui = Promise.reject(Ui)
        }
        ui.then((ui => {
          this.settle(ii, ui, null)
        }), (ui => {
          this.settle(ii, null, ui)
        }))
      }
      leave(ii) {
        this.inSlots.delete(ii), "hung" === ii.state && this.hung--
      }
      countOlder(ii, ui) {
        var Ui;
        const ei = (null !== (Ui = this.olderByKey.get(ii)) && void 0 !== Ui ? Ui : 0) + ui;
        ei > 0 ? this.olderByKey.set(ii, ei) : this.olderByKey.delete(ii)
      }
      freeOverdueSlots() {
        for (const ii of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === ii.state && (this.inSlots.delete(ii), ii.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(ii, ui, Ui) {
        for (const Wi of [ii.slotTimer, ii.abandonTimer]) null !== Wi && clearTimeout(Wi);
        ii.slotTimer = null, ii.abandonTimer = null, this.leave(ii), ii.older && this.countOlder(ii.key, -1);
        const ei = this.byKey.get(ii.key);
        ei === ii && this.byKey.delete(ii.key);
        const Ri = ii.request;
        if (ii.request = null, null === ui) null === Ri || void 0 === Ri || Ri.reject(Ui);
        else if (null !== Ri) Ri.resolve(ui);
        else if (void 0 !== ei && ei !== ii && null !== ei.request) {
          const Ui = ei.request;
          ei.request = null, "waiting" === ei.state && (this.waiting.splice(this.waiting.indexOf(ei), 1), this.byKey.delete(ii.key)), Ui.resolve(ui)
        } else ui.close();
        this.freeOverdueSlots()
      }
    };
    async function xS(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HS;
      const {
        orientation: ei
      } = ui;
      let Ri, Wi;
      try {
        Ri = await (0, gS.I)(ii)
      } catch (li) {
        throw new qS.g("fetch", ii, {
          cause: li
        })
      }
      if (!0 === ui.r8 && "none" === ei && Ui.takes()) {
        const ui = await async function(ii, ui, Ui, ei) {
          let Ri;
          try {
            Ri = await ei.decode(ii, Ui)
          } catch (mi) {
            return fS(ui, mi), null
          }
          const Wi = ei.register(Ri);
          return null === Wi ? (fS(ui, new Error("the renderer no longer takes R8 texels")), null) : {
            id: Wi,
            width: Ri.width,
            height: Ri.height
          }
        }(Ri, ii, 1024, Ui);
        if (null !== ui) return ui
      }
      try {
        Wi = await FS.request({}, (() => AS(Ri, ei)))
      } catch (li) {
        throw new qS.g("decode", ii, {
          cause: li
        })
      }
      const mi = Ri.byteLength <= Wi.width * Wi.height * 4 ? Ri : null;
      return {
        id: (0, qS.x)(Wi, null !== mi && void 0 !== mi ? mi : new Uint8Array(0), aS(mi, ii, ei), ii),
        width: Wi.width,
        height: Wi.height
      }
    }

    function aS(ii, ui, Ui) {
      const ei = {};
      return () => FS.request(ei, (async () => AS(null !== ii && void 0 !== ii ? ii : await (0, gS.I)(ui), Ui)), {
        downloads: null === ii
      })
    }
    async function AS(ii, ui) {
      const Ui = new Blob([ii.slice()]);
      let ei = await createImageBitmap(Ui, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: ui
      });
      const Ri = 1024 / Math.max(ei.width, ei.height);
      if (Ri < 1) {
        const ii = ei;
        try {
          ei = await createImageBitmap(ii, {
            resizeWidth: Math.max(1, Math.round(ii.width * Ri)),
            resizeHeight: Math.max(1, Math.round(ii.height * Ri)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          ii.close()
        }
      }
      return ei
    }
    var MS = Ui(3057),
      bS = Ui(38881),
      JS = (Ui(983), Ui(6343));
    const wS = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function BS(ii) {
      return ii.map((ii => ii.replace(wS, "/textures/skyBoxes/$1/1024/$2")))
    }
    const pS = MS.d.length,
      LS = new Set([...MS.d, "earth"]);

    function CS(ii) {
      const ui = [],
        Ui = [],
        ei = (ii, ei) => {
          if ("custom" === ei.type) {
            Ui.push({
              id: ii,
              kind: mm.yc.KindCustom,
              set: ui.length,
              earth: null
            });
            const Ri = [ei.px, ei.py, ei.pz, ei.nx, ei.ny, ei.nz];
            ui.push({
              urls: BS(Ri),
              orientation: "none"
            })
          } else Ui.push({
            id: ii,
            kind: mm.yc.KindEarth,
            set: 0,
            earth: ei
          })
        };
      MS.d.forEach(((ui, Ui) => {
        var Ri;
        ei(Ui, null !== (Ri = iP(ii[ui])) && void 0 !== Ri ? Ri : bS.i[ui])
      }));
      const Ri = iP(ii.earth);
      "earth" === (null === Ri || void 0 === Ri ? void 0 : Ri.type) && ei(pS, Ri);
      const Wi = new TextEncoder,
        mi = [],
        li = [];
      for (const [Di, Zi] of Object.entries(ii)) {
        const ii = LS.has(Di) ? null : iP(Zi);
        if (null === ii) continue;
        const ui = Wi.encode(Di);
        ui.length > 255 ? li.push(`Ignoring texture pack skybox ${Di}, whose name is over 255 bytes`) : mi.length === mm.yc.MaxAdded ? li.push(`Ignoring texture pack skybox ${Di}, past the ${mm.yc.MaxAdded} skies a pack can add`) : (mi.push(ui), ei(mm.yc.AddedId, ii))
      }
      const Gi = ui.length;
      ui.push({
        urls: bS.c.map((ii => bS.d + ii)),
        orientation: "none",
        r8: !0
      }), ui.push({
        urls: [bS.e],
        orientation: "flipY"
      }), ui.push({
        urls: [bS.b],
        orientation: "flipY"
      });
      const Ii = mm.yc.SkyTableHeaderBytes + Ui.length * mm.yc.SkyTableEntryBytes,
        vi = new Uint8Array(Ii + mi.reduce(((ii, ui) => ii + 1 + ui.length), 0)),
        Si = new DataView(vi.buffer);
      Si.setUint16(0, Gi, !0), Si.setUint16(2, Gi + 1, !0), Si.setUint16(4, Gi + 2, !0), Si.setUint16(6, Ui.length, !0), Ui.forEach(((ii, ui) => {
        const Ui = mm.yc.SkyTableHeaderBytes + ui * mm.yc.SkyTableEntryBytes;
        Si.setUint16(Ui, ii.id, !0), Si.setUint8(Ui + 2, ii.kind);
        const ei = Ui + 4;
        ii.earth ? function(ii, ui, Ui) {
          const ei = ii;
          let Ri = 0,
            Wi = 0;
          for (const [mi, li] of uP) {
            const ii = ei[mi];
            "number" === typeof ii && Number.isFinite(ii) && (ui.setFloat32(Ui + 4 * li, ii, !0), Ri |= 1 << li)
          }
          for (const [mi, li, Gi] of UP) {
            const ii = ei[mi];
            Array.isArray(ii) && 3 === ii.length && ii.every((ii => "number" === typeof ii && Number.isFinite(ii))) && (ii.forEach(((ii, ei) => {
              ui.setFloat32(Ui + Gi + 4 * ei, ii, !0)
            })), Ri |= li)
          }
          eP.forEach(((ii, Wi) => {
            let [mi, li] = ii;
            const Gi = ei[mi];
            "number" === typeof Gi && Number.isFinite(Gi) && (ui.setFloat32(Ui + mm.G.CameraOffsetAt + 4 * Wi, Gi, !0), Ri |= li)
          }));
          for (const [mi, li] of RP) {
            const ii = ei[mi];
            null !== ii && void 0 !== ii && (Ri |= li, ii && (Wi |= li >>> 14))
          }
          ui.setUint32(Ui + mm.G.PresentAt, Ri, !0), ui.setUint8(Ui + mm.G.FlagsAt, Wi)
        }(ii.earth, Si, ei) : Si.setUint16(ei, ii.set, !0)
      }));
      let Pi = Ii;
      for (const Di of mi) vi[Pi] = Di.length, vi.set(Di, Pi + 1), Pi += 1 + Di.length;
      return {
        payload: vi,
        sets: ui,
        leftOut: li
      }
    }

    function iP(ii) {
      if ("object" !== typeof ii || null === ii) return null;
      const ui = ii;
      if ("earth" === ui.type) return ii;
      return "custom" === ui.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ii => {
        const Ui = ui[ii];
        return "string" === typeof Ui && Ui.length > 0
      })) ? ii : null
    }
    const uP = [
        ["inclination", mm.G.Inclination],
        ["turbidity", mm.G.Turbidity],
        ["luminance", mm.G.Luminance],
        ["rayleigh", mm.G.Rayleigh],
        ["mieCoefficient", mm.G.MieCoefficient],
        ["mieDirectionalG", mm.G.MieDirectionalG],
        ["distance", mm.G.Distance],
        ["azimuth", mm.G.Azimuth]
      ],
      UP = [
        ["sunPosition", mm.G.SunPosition, mm.G.SunPositionAt],
        ["up", mm.G.Up, mm.G.UpAt],
        ["vertexTint", mm.G.VertexTint, mm.G.VertexTintAt]
      ],
      eP = [
        ["xCameraOffset", mm.G.CameraOffsetX],
        ["yCameraOffset", mm.G.CameraOffsetY],
        ["zCameraOffset", mm.G.CameraOffsetZ]
      ],
      RP = [
        ["useSunPosition", mm.G.UseSunPosition],
        ["dithering", mm.G.Dithering],
        ["infiniteDistance", mm.G.InfiniteDistance]
      ];

    function WP(ii, ui, Ui) {
      const ei = new lP({
        writeCmd: ii,
        warn: ui,
        followPack: mP(Ui, ui)
      });
      return ei.start(), ei
    }

    function mP(ii, ui) {
      return Ui => {
        let ei = () => {};
        const Ri = ii((ii => {
          ei(), ei = () => {}, null !== ii ? ei = ii.subscribe((ii => {
            Ui(function(ii, ui, Ui) {
              if ("object" !== typeof ii || null === ii) return null;
              const ei = ii.skyBoxes;
              if ("object" !== typeof ei || null === ei) return null;
              if ("player" === ui) return ei;
              return Object.fromEntries(Object.entries(ei).filter((ii => {
                let [ui, ei] = ii;
                return !! function(ii) {
                  if ("object" !== typeof ii || null === ii) return !1;
                  return "earth" === ii.type || Object.entries(ii).every((ii => {
                    let [ui, Ui] = ii;
                    return "type" === ui || ("" === (ei = Ui) || null !== function(ii) {
                      var ui, Ui, ei;
                      return "string" !== typeof ii ? null : null !== (ui = null === (Ui = GP.exec(ii)) || void 0 === Ui || null === (ei = Ui.groups) || void 0 === ei ? void 0 : ei.base64) && void 0 !== ui ? ui : null
                    }(ei));
                    var ei
                  }))
                }(ei) || (Ui(`Ignoring texture pack skybox ${ui}, whose faces are not all data URLs`, null), !1)
              })))
            }(ii.pack, null === ii.gameSource ? "player" : "customGame", ui))
          })) : Ui(null)
        }));
        return () => {
          Ri(), ei()
        }
      }
    }
    class lP {
      constructor(ii) {
        var ui, Ui, ei;
        this.host = ii, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.JD = !1, this.wait = null !== (ui = ii.wait) && void 0 !== ui ? ui : (ii, ui) => {
          setTimeout(ui, ii)
        }, this.loader = new yS({
          loadImage: null !== (Ui = ii.loadImage) && void 0 !== Ui ? Ui : xS,
          bJ: null !== (ei = ii.bJ) && void 0 !== ei ? ei : qS.G,
          sendReady: ii => {
            this.queue.push({
              kind: mm.yc.SkyImagesReady,
              payload: ii
            })
          },
          onLoadFailed: (ui, Ui, ei) => {
            ii.warn(`sky image set ${ui} (${Ui}) didn't load: the last sky stays`, ei)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(hS.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ii => {
          this.write(null !== ii && void 0 !== ii ? ii : {})
        }))
      }
      onEvent(ii) {
        this.loader.onEvent(ii)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ii = 0;
        for (; ii < this.queue.length && this.host.writeCmd(this.queue[ii].kind, 0, this.queue[ii].payload);) ii++;
        ii > 0 && this.queue.splice(0, ii)
      }
      dispose() {
        this.JD = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ii) {
        if (this.JD) return;
        const ui = CS(ii);
        if (!(this.written && (Ui = this.written, ei = ui, Ui.payload.length === ei.payload.length && Ui.payload.every(((ii, ui) => ii === ei.payload[ui])) && Ui.sets.length === ei.sets.length && Ui.sets.every(((ii, ui) => {
            const Ui = ei.sets[ui];
            return ii.orientation === Ui.orientation && ii.urls.length === Ui.urls.length && ii.urls.every(((ii, ui) => ii === Ui.urls[ui]))
          }))))) {
          var Ui, ei;
          for (const ii of ui.leftOut) this.host.warn(ii, null);
          this.written = ui, this.loader.reset(ui.sets), this.queue = this.queue.filter((ii => ii.kind !== mm.yc.SkyImagesReady)), this.queue.push({
            kind: mm.yc.SkyTable,
            payload: ui.payload
          })
        }
      }
    }
    const GP = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var IP = Ui(3952);

    function vP(ii, ui) {
      return 1e3 / ii >= .85 * ui
    }

    function SP(ii) {
      return null !== ii && ii >= 48
    }

    function PP(ii) {
      return 1e3 / (SP(ii) ? ii : 60)
    }
    const DP = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function ZP(ii, ui) {
      let {
        busyMs: Ui,
        frameMs: ei
      } = ii;
      if (Ui / ui < .9) return null;
      const Ri = ei - Ui;
      return Ui / ei >= .85 || Ri < 3 ? "main_saturated" : Ri < ui + 2 ? "main_partial" : null
    }

    function XP(ii, ui) {
      let {
        busyMs: Ui,
        frameMs: ei
      } = ii;
      return Ui / ui <= .6 || ei - Ui >= ui + 6 ? "downstream" : "unclear"
    }

    function QP(ii) {
      let {
        frameMs: ui,
        refreshHz: Ui,
        windowRefreshHz: ei,
        slowFrames: Ri
      } = ii;
      if (null === ui) return "unknown";
      const Wi = SP(Ui);
      if (Wi && vP(ui, Ui)) return "cap";
      if (!Wi && vP(ui, 48)) return "unknown";
      const mi = PP(Ui);
      var li;
      if (Wi && Ui > 60 && vP(ui, 60)) return null === Ri ? DP.unclear : DP[null !== (li = ZP(Ri, mi)) && void 0 !== li ? li : XP(Ri, mi)];
      if (null === Ri) return "unknown";
      const Gi = ZP(Ri, mi);
      if (null !== Gi) return Gi;
      const Ii = Wi ? null : null !== Ui && void 0 !== Ui ? Ui : ei;
      return null !== Ii && !SP(ei) && vP(ui, Ii) ? "throttled" : XP(Ri, mi)
    }
    var zP = Ui(1612),
      YP = Ui(1673);
    const dP = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class sP {
      constructor() {
        var ii, ui;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (ii = null === (ui = PerformanceObserver.supportedEntryTypes) || void 0 === ui ? void 0 : ui.includes("long-animation-frame")) && void 0 !== ii && ii, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(ii) {
        this.supported && (this.worst = zP.thisPageLoadSampled ? new YP.h(ii, (ii => {
          let {
            values: ui,
            context: Ui
          } = ii;
          (0, zP.logClientMeasurement)(YP.d, ui, Ui)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((ii => {
          this.onEntries(ii.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const ii = performance.now();
          var ui;
          document.hidden ? (this.closeVisibleSpan(ii), this.closeWorstFrameWindow(), null === (ui = this.worst) || void 0 === ui || ui.flush()) : this.visibleSinceMs = ii
        }), {
          capture: !0
        }))
      }
      markFrame(ii) {
        this.blockingFromMs = ii, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const ii = performance.now();
        this.closeVisibleSpan(ii), this.closeWorstFrameWindow();
        const ui = this.supported ? function(ii) {
          const {
            count: ui,
            durationMs: Ui,
            scriptMs: ei,
            foregroundMs: Ri
          } = ii;
          return Ri < 5e3 ? dP : {
            perMin: 6e4 * ui / Ri,
            timeShare: Math.min(1, Ui / Ri),
            scriptShare: Math.min(1, ei / Ri)
          }
        }(this.totals) : dP;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : ii, ui
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const ii = "inGame" === ae.c.get("gameState");
        this.worst.closeWindow(ii && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = ii
      }
      onEntries(ii) {
        if (!document.hidden)
          for (const Ui of ii) {
            var ui;
            this.totals.count++, this.totals.durationMs += Ui.duration, this.totals.scriptMs += (0, YP.r)(Ui), null === (ui = this.worst) || void 0 === ui || ui.onEntry(Ui), Ui.startTime + Ui.duration > this.blockingFromMs && (this.blockingMs += Ui.blockingDuration)
          }
      }
      closeVisibleSpan(ii) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += ii - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var OP = Ui(2438);
    const tP = 5e3;
    class TP {
      constructor(ii) {
        this.onProbe = ii, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(ii) {
        if (this.probedVisit = null !== ii && function(ii) {
            return OP.d.indexOf(ii[ii.length - 1]) % 4 === 0
          }(ii) && !(0, hG.j)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var ui;
          null === (ui = this.stopWorker) || void 0 === ui || ui.call(this)
        }
      }
      startWorker() {
        let ii;
        const ui = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          ii = new Worker(ui)
        } catch (Ri) {
          return URL.revokeObjectURL(ui), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", Ri)
        }
        const Ui = () => {
            ii.postMessage(!document.hidden)
          },
          ei = () => {
            document.removeEventListener("visibilitychange", Ui), ii.terminate(), URL.revokeObjectURL(ui), this.stopWorker === ei && (this.stopWorker = null)
          };
        this.stopWorker = ei, ii.onerror = ii => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", ii.message), ei()
        }, ii.onmessage = Ui => {
          if ("number" === typeof Ui.data) return URL.revokeObjectURL(ui), void(this.workerClockOffsetMs = Ui.data - performance.timeOrigin);
          const [ei, Ri] = Ui.data;
          ii.postMessage(ei);
          for (let ii = 0; ii < Ri.length; ii += 2) {
            const ui = Ri[ii + 1];
            this.onProbe(Ri[ii] + this.workerClockOffsetMs, ui - this.baselineRoundTripMs(ui))
          }
        }, document.addEventListener("visibilitychange", Ui), Ui()
      }
      baselineRoundTripMs(ii) {
        const ui = performance.now();
        if (ui >= this.bucketEndsAtMs) {
          const ii = 6,
            Ui = Math.min(ii, Math.floor((ui - this.bucketEndsAtMs) / tP) + 1);
          for (let ui = 0; ui < Ui; ui++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - ii), this.bucketEndsAtMs = ui + tP
        }
        const Ui = this.recentFastestMs.length - 1;
        return this.recentFastestMs[Ui] = Math.min(this.recentFastestMs[Ui], ii), Math.min(...this.recentFastestMs)
      }
    }
    const qP = 4096;
    class hP {
      constructor() {
        this.spanEndMs = new Float64Array(qP), this.spanCounted = new Uint8Array(qP), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(ii, ui) {
        this.spanCount === qP && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const Ui = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[Ui] = ii, this.spanCounted[Ui] = ui ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < ii - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const ei = this.pending;
        this.pending = this.spare, this.spare = ei;
        for (let Ri = 0; Ri < ei.length; Ri += 2) this.onProbe(ei[Ri], ei[Ri + 1]);
        ei.length = 0
      }
      onProbe(ii, ui) {
        const Ui = this.spanCount;
        if (0 === Ui || ii > this.spanEnd(Ui - 1)) return this.pending.push(ii, ui), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let ei = Ui - 1;
        for (; ei > 0 && this.spanEnd(ei - 1) >= ii;) ei--;
        0 !== ei && 0 !== this.spanCounted[this.spanHead + ei & 4095] && (this.probes.push([this.spanEnd(ei) - this.spanEnd(ei - 1), ui > 1]), this.delaySumMs += ui)
      }
      spanEnd(ii) {
        return this.spanEndMs[this.spanHead + ii & 4095]
      }
      snapshotAndReset(ii, ui) {
        const {
          probes: Ui
        } = this, ei = ii && Ui.length >= 50, Ri = {
          busyShare: ei ? gP(Ui) : null,
          meanDelayMs: ei ? this.delaySumMs / Ui.length : null,
          slowFrames: ei ? rP(Ui, ui) : null
        };
        return Ui.length = 0, this.delaySumMs = 0, Ri
      }
    }

    function gP(ii) {
      return ii.filter((ii => {
        let [, ui] = ii;
        return ui
      })).length / ii.length
    }

    function rP(ii, ui) {
      const Ui = ii.filter((ii => {
          let [Ui] = ii;
          return Ui >= 1.5 * ui
        })),
        ei = Ui.length >= 20 ? Ui : ii;
      let Ri = 0;
      for (const [mi] of ei) Ri += 1 / mi;
      const Wi = ei.length / Ri;
      return {
        busyMs: gP(ei) * Wi,
        frameMs: Wi
      }
    }
    class kP {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(ii) {
        var ui;
        ii !== (null !== this.channel) && (null === (ui = this.channel) || void 0 === ui || ui.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, ii && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(ii) {
        this.onRendered = ii
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(ii) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = ii), this.channel.port2.postMessage(null))
      }
      onTask(ii) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(ii), this.busySinceMs < 0 && (this.busySinceMs = ii, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(ii) {
        this.taskUnended = !1, this.inTask && this.closeSpan(ii)
      }
      rendered(ii) {
        var ui;
        this.closeSpan(ii), null === (ui = this.onRendered) || void 0 === ui || ui.call(this, ii)
      }
      onUndrawnFrame(ii, ui) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ii), this.addBusy(ii, ui)
      }
      onFrameStart(ii, ui) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ii), this.lastVerdict = this.verdictOf(ii), this.prevStartMs = ii, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = ii, !ui || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(ii, ui) {
        const {
          missed: Ui,
          missedMainIdle: ei,
          periodMs: Ri
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === ii) return null;
        const Wi = ii < 48 || null !== ui && ui > 1.26 * ii;
        return this.periodMs = Wi ? 0 : 1e3 / ii, null === this.channel || 0 === Ri || 0 === this.periodMs ? null : Math.max(Ri / this.periodMs, this.periodMs / Ri) <= 1.26 ? {
          missed: Ui,
          missedMainIdle: ei
        } : null
      }
      closeSpan(ii) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, ii), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(ii, ui) {
        const Ui = Math.max(ii, this.busyUntilMs);
        ui > Ui && (this.busyMs += ui - Ui, this.busyUntilMs = ui)
      }
      verdictOf(ii) {
        const {
          periodMs: ui,
          prevStartMs: Ui
        } = this;
        if (null === this.channel || 0 === ui || Ui < 0 || !this.animated) return "frame_unknown";
        const ei = ii - Ui;
        return ei < 1.5 * ui ? "frame_on_time" : ei - this.busyMs >= ui ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var jP = Ui(1198);
    const nP = {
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
    class VP {
      constructor(ii) {
        this.minFrameIntervals = ii, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new kP, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new sP, this.busyShare = new hP, this.busyProbe = new TP(((ii, ui) => {
          this.busyShare.onProbe(ii, ui)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(ii, ui) {
        this.gpuSource = ii, this.longAnimationFrameTracker.start(ui), this.followVisit((0, jP.peekVisitSessionId)()), this.stopFollowingVisits = (0, jP.onVisitStarted)((ii => {
          this.followVisit(ii)
        }))
      }
      followVisit(ii) {
        this.busyProbe.followVisit(ii), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(ii) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(ii), this.missedFrames.measure(!0)
      }
      stop() {
        var ii;
        null === (ii = this.stopFollowingVisits) || void 0 === ii || ii.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      EY(ii) {
        this.tickMsSum += ii
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(ii, ui, Ui) {
        const ei = null !== ui && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(ii, ei), this.missedFrames.onFrameStart(ii, ei), ei && (this.frameTimeSumMs += ui, this.frameTimeCount++, ui > 50 && (this.framesOver50ms++, ui > 100 && this.framesOver100ms++)), Ui && this.foregroundFrames++
      }
      reset() {
        var ii;
        null === (ii = this.gpuSource) || void 0 === ii || ii.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(ii, ui) {
        var Ui, ei, Ri;
        const Wi = this.frameTimeCount >= this.minFrameIntervals,
          mi = Wi ? this.frameTimeSumMs / this.frameTimeCount : null,
          li = ii => Wi && this.frameTimeSumMs >= 5e3 ? 6e4 * ii / this.frameTimeSumMs : null,
          Gi = this.longAnimationFrameTracker.snapshotAndReset(),
          Ii = this.busyShare.snapshotAndReset(this.busyProbe.running, PP(ii)),
          vi = null === (Ui = this.gpuSource) || void 0 === Ui ? void 0 : Ui.snapshotAndReset(),
          Si = this.missedFrames.snapshotAndReset(ui, ii),
          Pi = {
            frameMs: mi,
            tickMs: Wi ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? QP({
              frameMs: mi,
              refreshHz: ii,
              windowRefreshHz: ui,
              slowFrames: Ii.slowFrames
            }) : null,
            mainBusyShare: Ii.busyShare,
            mainProbeDelayMs: Ii.meanDelayMs,
            longAnimationFramesPerMin: Gi.perMin,
            longAnimationFrameTimeShare: Gi.timeShare,
            longAnimationFrameScriptShare: Gi.scriptShare,
            framesOver50msPerMin: li(this.framesOver50ms),
            framesOver100msPerMin: li(this.framesOver100ms),
            missedFramesPerMin: null === Si ? null : li(Si.missed),
            missedFramesMainIdlePerMin: null === Si ? null : li(Si.missedMainIdle),
            gpuPassMs: null !== (ei = null === vi || void 0 === vi ? void 0 : vi.passMs) && void 0 !== ei ? ei : null,
            gpuSubmitToDoneMs: null !== (Ri = null === vi || void 0 === vi ? void 0 : vi.submitToDoneMs) && void 0 !== Ri ? Ri : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, Pi
      }
    }
    class HP {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EP;
        this.onChange = ii, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(ii, ui) {
        -1 === this.firstFrameMs && (this.firstFrameMs = ii - ui), this.framesMs += ui
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(ii, ui, Ui, ei) {
        const {
          firstFrameMs: Ri,
          framesMs: Wi
        } = this, mi = null === Ui ? null : Ui + .5 * (null !== ei && void 0 !== ei ? ei : 0);
        this.discardWindow(), null === ii || Wi < 5e3 || !this.countsTowardChange(ii, ui, mi) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = Ri), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(ii, ui, Ui) {
        return this.dropped ? ii >= 48 : 30 === ii && null !== ui && ui >= 48 && null !== Ui && Ui < 12.5
      }
    }

    function EP(ii) {
      Gi.h.dS("refreshRateChange", ii)
    }
    class fP {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new VP(30), this.refreshDrops = new HP
      }
      get started() {
        return null !== this.paused
      }
      start(ii, ui, Ui) {
        this.paused = ii, this.limiterTelemetry.start(ui, Ui)
      }
      onAnimationFrame(ii) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(ii), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const ui = ii - this.prevAnimationFrameMs;
            if (ui < 1.5 || ui > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(ui, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(ii, ui), this.prevAnimationFrameIntervalMs = ui
          }
          this.prevAnimationFrameMs = ii
        } else this.discardRefreshWindow()
      }
      onFrameStart(ii) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(ii, null, !1), void this.resetRenderTickChain();
        const ui = ii - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(ii, -1 !== this.prevRenderTickBeginMs && ui <= 400 ? ui : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const ui = ii - this.prevRenderTickBeginMs;
          ui >= 1.5 && ui <= 400 && (this.frameIntervalSumMs += ui, this.frameIntervalSumSqMs += ui * ui, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = ii, this.renderTickStartMs = ii
      }
      onFrameEnd(ii) {
        this.onFrameCpu(ii - this.renderTickStartMs)
      }
      onFrameCpu(ii) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, ii >= 0 && ii < 100 ? (this.cpuFrameMsSum += ii, this.cpuFrameMsCount++) : ii >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      EY(ii) {
        this.isSampling() && this.limiterTelemetry.EY(ii)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var ii;
        const ui = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let Ui = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Ui = function(ii) {
          const ui = Math.max(3, Math.floor(.1 * (ii.length - 1))),
            Ui = NP(1e3 / ii[ui]),
            ei = function(ii) {
              const ui = 3,
                Ui = 1.1 * ii[ui];
              let ei = ui + 1;
              for (; ei < ii.length && ii[ei] <= Ui;) ei++;
              return ii[ui + Math.floor((ei - 1 - ui) / 2)]
            }(ii),
            Ri = NP(1e3 / ei);
          if (Ri <= Ui) return Ui;
          const Wi = ii.every((ii => Number.isInteger(ii)));
          return function(ii, ui) {
            const Ui = Math.max(.1 * ui, 1);
            let ei = 0;
            for (const Ri of ii) {
              const ii = Math.max(1, Math.round(Ri / ui));
              Math.abs(Ri - ii * ui) <= Ui && ei++
            }
            return ei / ii.length
          }(ii, Wi ? 1e3 / Ri : ei) >= .9 ? Ri : Ui
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let ei = null,
          Ri = null;
        if (this.frameIntervalCount >= 30 && (ei = this.frameIntervalSumMs / this.frameIntervalCount, ei > 0)) {
          const ii = ei * ei,
            ui = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - ii);
          Ri = Math.sqrt(ui) / ei
        }
        var Wi;
        null !== Ui && this.refreshRateVoteCounts.set(Ui, (null !== (Wi = this.refreshRateVoteCounts.get(Ui)) && void 0 !== Wi ? Wi : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const mi = null === Ui ? null : this.latchedRefreshHz;
        let li = null;
        if (null !== mi && null !== ei && null !== ui) {
          1e3 / ei < .85 * mi && (li = Math.min(1, Math.max(0, ui / ei)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Gi = this.limiterTelemetry.snapshotAndReset(null !== (ii = this.latchedRefreshHz) && void 0 !== ii ? ii : this.provisionalRefreshHz(), Ui);
        return this.refreshDrops.onWindow(Ui, this.latchedRefreshHz, ui, Gi.tickMs), {
          cpuFrameMs: ui,
          refreshHz: mi,
          cpuBottleneck: li,
          frameIntervalCv: Ri,
          ...Gi
        }
      }
      provisionalRefreshHz() {
        let ii = null,
          ui = 2;
        for (const [Ui, ei] of this.refreshRateVoteCounts) ei > ui && (ii = Ui, ui = ei);
        return ii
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
        let ii = 0;
        for (const Ui of this.refreshRateVoteCounts.values()) ii += Ui;
        if (ii < 20) return this.latchedRefreshHz;
        let ui = this.latchedRefreshHz;
        for (const [Ui, ei] of this.refreshRateVoteCounts) {
          ei >= 5 && ei >= .05 * ii && (null === ui || Ui > ui) && (ui = Ui)
        }
        return ui
      }
    }

    function NP(ii) {
      let ui = IP.d[0],
        Ui = Math.abs(ii - ui);
      for (const ei of IP.d) {
        const Ri = Math.abs(ii - ei);
        Ri < Ui && (ui = ei, Ui = Ri)
      }
      return ui
    }
    var yP = Ui(6099),
      KP = Ui(6116);
    class cP {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, XG.l)(Nm.I, (ii => {
          this.onReply((0, ZG.h)(Nm.I, ii), performance.now())
        }))
      }
      onFrame(ii, ui) {
        null === this.id ? this.id = ii : ii !== this.id && (this.id = ii, this.sentMs = document.hidden ? null : ui)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ii, ui) {
        ii === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ui - this.sentMs), (0, Im.l)(this.roundTripMs, ui), this.sentMs = null)
      }
      take() {
        const ii = this.roundTripMs;
        return this.roundTripMs = null, ii
      }
      stop() {
        this.stopReplies()
      }
    }
    var oP = Ui(39210);
    class FP {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ii, ui, Ui, ei) {
        const Ri = ii - this.sampled >>> 0,
          Wi = ui - this.timed >>> 0,
          mi = Ui - this.frameUs >>> 0,
          li = this.primed;
        return this.sampled = ii, this.timed = ui, this.frameUs = Ui, this.primed = !0, !(!li || Ri > oP.i || Wi > oP.i) && (ei && mi <= Wi * oP.h && (this.windowTimed += Wi, this.windowUs += mi), ei && Ri > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ii = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ii,
          submitToDoneMs: null
        }
      }
    }
    const xP = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class aP {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ii, ui) {
        const Ui = Math.min(4096, this.count + ui);
        this.samples.fill(ii, this.count, Ui), this.count = Ui
      }
      clear() {
        this.count = 0
      }
      take() {
        const ii = this.count;
        if (this.count = 0, ii < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const ui = this.samples.subarray(0, ii).sort(),
          Ui = Ui => ui[Math.min(ii - 1, Math.floor(Ui * ii))];
        return {
          lagP50Ms: Ui(.5),
          lagP90Ms: Ui(.9)
        }
      }
    }
    class AP {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(ii) {
        "held" === ii ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const ii = this.held + this.drawn,
          ui = ii >= 60 ? this.held / ii : null;
        return this.clear(), ui
      }
    }
    class MP {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new aP, this.frames = new AP
      }
      onFrame(ii, ui, Ui) {
        const ei = ii.headerWord(mm._.Pacing),
          Ri = ii.headerWord(mm._.PacingLagUs),
          Wi = (ei >>> mm.tb.LagsShift) - (this.word >>> mm.tb.LagsShift) & mm.tb.CountMask,
          mi = Wi > 0 ? (Ri - this.lagUs >>> 0) / Wi / 1e3 : 0,
          li = this.primed && Wi <= 64 && mi <= 6e4;
        this.word = ei, this.lagUs = Ri, this.primed = !0, ui && this.atDefault() && (li && Wi > 0 && this.lags.add(mi, Wi), "paced" === Ui ? this.frames.add("held") : "drawn" === Ui && this.frames.add("drawn"))
      }
      onPeekHeld(ii) {
        ii && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & mm.tb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ii) {
        return ii ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), xP)
      }
    }
    var bP = Ui(54322);
    const JP = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class wP {
      constructor(ii) {
        this.source = ii, this.now = {
          results: 0,
          workerMs: 0,
          OS: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          OS: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(ii, ui) {
        if (!this.source(this.now)) return this.beforeMs = -1, JP;
        const {
          now: Ui,
          before: ei
        } = this, Ri = ii - this.beforeMs, Wi = this.beforeMs < 0;
        if (this.before = Ui, this.now = ei, this.beforeMs = ii, this.generated ||= Ui.results > 0, Wi || Ri <= 0 || !ui || !this.generated) return JP;
        const mi = ii => 6e4 * ii / Ri,
          li = (0, bP.d)(Ui.OS, ei.OS),
          Gi = (0, bP.d)(Ui.replaced, ei.replaced),
          Ii = li + Gi > 0;
        return {
          busyness: Math.min(1, (0, bP.d)(Ui.workerMs, ei.workerMs) / Ri),
          tasksPerMin: mi((0, bP.d)(Ui.results, ei.results)),
          keptPerMin: Ii ? mi(li) : null,
          replacedPerMin: Ii ? mi(Gi) : null
        }
      }
    }
    var BP = Ui(44120);
    class pP {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = ii, this.stalled = ui, this.lastBlockingLinkRead = Ui, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new BP.d
      }
      animationFrame() {
        this.gap.animationFrame()
      }
      paced() {
        this.gap.paced()
      }
      reset() {
        this.lastDrawnMs = -1, this.gap.pause()
      }
      newGame() {
        this.reset(), this.firstDrawnMs = -1
      }
      drawn(ii) {
        this.endGap(ii, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(ii) {
        this.lastDrawnMs >= 0 && this.endGap(ii, !0, !1), this.reset()
      }
      endGap(ii, ui) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const Ui = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          ei = this.lastDrawnMs < 0 ? 0 : ii - this.lastDrawnMs;
        this.lastDrawnMs = ii, ui && this.firstDrawnMs < 0 && (this.firstDrawnMs = ii);
        const Ri = !this.stallPending && ei > 5e3,
          Wi = this.firstDrawnMs >= 0 && ii - this.firstDrawnMs <= 3e4,
          mi = Ri ? this.gap.words(ui, ii, this.lastBlockingLinkRead(ii), Wi) : "",
          li = Ri ? this.gap.seenTimers(ii) : null;
        this.gap.restart(ii), this.stallPending || (null !== li ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(ei, Ui.blockingSinceMark(), mi, li)
        }), 0)) : Ui.markFrame(ii))
      }
      stop() {
        this.gap.stop()
      }
    }
    var LP = Ui(54330);
    class CP {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = ii => {
          this.cancel = null;
          const ui = !0 === ii.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let Ui = !1;
          for (; this.steps.length > 0 && (ii.timeRemaining() >= 4 || !Ui && ui) && (this.runStep(), Ui = !0, (0, eR.c)()););
          Ui && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(ii) {
        this.drain(), this.steps = ii, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (ii) {
          queueMicrotask((() => {
            throw ii
          }))
        }
      }
      runStep() {
        const ii = this.steps,
          ui = ii.shift();
        if (void 0 !== ui) try {
          ui() || this.steps !== ii || ii.unshift(ui)
        } catch (Ui) {
          throw this.steps = [], Ui
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let ii = !1;
          const ui = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            Ui = (0, eR.f)((ui => {
              ii = !0, this.onIdle(ui)
            }), {
              timeoutMs: ui
            });
          ii || (this.cancel = Ui)
        }
      }
      unschedule() {
        var ii;
        null === (ii = this.cancel) || void 0 === ii || ii.call(this), this.cancel = null
      }
    }
    var iD = Ui(66),
      uD = Ui(1347),
      UD = Ui(2280),
      eD = Ui(42307),
      RD = Ui(44098);
    const WD = Math.random() < .02,
      mD = 5e3,
      lD = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((ii => iD.j[ii]))),
      GD = new Map;
    class ID {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GD;
        this.deps = ii, this.page = ui, this.press = null, this.open = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = ii => {
          if ((0, UD.n)(ii)) return;
          if (this.deps.taskBegan(), ii.target instanceof Element && null !== ii.target.closest(".JoystickZone")) return;
          const ui = ii.target instanceof HTMLCanvasElement;
          "pointerdown" !== ii.type && ui || (this.press = {
            atMs: ii.timeStamp,
            forLockOnly: ui
          })
        }, this.onKeyDown = ii => {
          this.deps.taskBegan(), ii.repeat || (this.press = {
            atMs: ii.timeStamp,
            forLockOnly: lD.has(ii.code)
          })
        }, this.onKeyUp = ii => {
          this.deps.taskBegan(), "Escape" === ii.key && (this.press = {
            atMs: ii.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const ii = new AbortController,
          {
            signal: ui
          } = ii,
          Ui = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [mi, li] of Ui) window.addEventListener(mi, li, {
          capture: !0,
          passive: !0,
          signal: ui
        });
        const ei = ["pointerlockchange", "fullscreenchange"];
        for (const mi of ei) window.addEventListener(mi, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: ui
        });
        for (const mi of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...ei]) window.addEventListener(mi, this.deps.taskEnded, {
          passive: !0,
          signal: ui
        });
        const Ri = this.followLock(),
          Wi = (0, eD.g)((() => {
            (0, eD.b)() && this.opened("open_chat", performance.now())
          }));
        this.unlisten = () => {
          ii.abort(), Ri(), Wi()
        }
      }
      stop() {
        var ii;
        null === (ii = this.unlisten) || void 0 === ii || ii.call(this), this.unlisten = null, this.hidden()
      }
      drawn(ii, ui) {
        const Ui = ii - this.lastDrawnMs;
        this.lastDrawnMs = ii, this.drewLast = !0;
        const {
          open: ei
        } = this;
        if (null !== ei) {
          if (ei.firstFrameMs < 0) {
            if (ei.firstFrameMs = ii, Ui > mD) return
          } else if (Ui > mD || !this.deps.inGame()) return void(this.open = null);
          Ui > ei.worstMs && (ei.worstMs = Ui, ei.worstVerdict = ui), ii - ei.firstFrameMs > 500 && (this.deps.report({
            milestone: "open_worst_frame",
            ms: ei.worstMs,
            value: `${ei.value}:${ei.worstVerdict}`
          }), this.open = null)
        }
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(ii) {
        this.drewLast = !1;
        const {
          open: ui
        } = this;
        if (null === ui || ui.shown || ui.firstFrameMs < 0) return;
        ui.shown = !0;
        const Ui = ii - ui.pressMs;
        Ui > mD ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: Ui,
          value: ui.value
        })
      }
      hidden() {
        this.open = null, this.press = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(ii, ui) {
        var Ui;
        if (!this.deps.inGame()) return;
        const ei = null !== (Ui = this.page.get(ii)) && void 0 !== Ui ? Ui : {
          seen: 0,
          timed: 0
        };
        this.page.set(ii, ei);
        const Ri = 0 === ei.seen++ ? "turn_first" : "turn_later";
        this.open = null;
        const {
          press: Wi
        } = this;
        if (null === Wi || ui - Wi.atMs > 1e3 || Wi.forLockOnly && "open_lock" !== ii) return;
        if (ei.timed >= 3) return;
        ei.timed++, this.press = null;
        const mi = this.drewLast && this.deps.inFrame();
        this.open = {
          value: `${ii}:${Ri}`,
          pressMs: Wi.atMs,
          firstFrameMs: mi ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }
      }
      followLock() {
        let ii = (0, RD.D)(),
          ui = null;
        const Ui = (0, RD.L)(((Ui, ei) => {
          ii = Ui, ii ? this.opened("open_lock", performance.now()) : ((0, RD.i)() && document.hasFocus() && (this.press = {
            atMs: ei,
            forLockOnly: !1
          }), null !== ui && (this.opened(ui, performance.now()), ui = null))
        }));
        let ei = ae.c.get("menuStack");
        const Ri = Gi.h.subscribe("appManagerUpdated|menuStack", (Ui => {
          const Ri = function(ii, ui) {
            const Ui = (0, uD.M)(ui);
            return null === Ui || ii.includes(Ui) ? null : "dialog" === Ui.kind ? "open_dialog" : "page" === Ui.kind && Ui.page === jU.r.SHOP ? "open_shop" : "open_menu"
          }(ei, Ui);
          ei = Ui, null !== Ri && (!ii || (0, RD.D)() ? this.opened(Ri, performance.now()) : ui = Ri)
        }));
        return () => {
          Ui(), Gi.h.unsubscribe(Ri)
        }
      }
    }
    var vD = Ui(2190),
      SD = Ui(1017),
      PD = Ui(8113),
      DD = Ui(44294);
    const ZD = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class XD {
      constructor(ii) {
        this.deps = ii, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = ii.startedHiddenAtMs, this.hiddenFromStart = ii.startedHiddenAtMs >= 0
      }
      visibilityChanged(ii, ui) {
        if (ii) return this.end(ui, !0), this.hiddenAtMs = ui, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Ui = ui - this.hiddenAtMs,
          ei = this.hiddenFromStart,
          Ri = ei ? DD.e : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(ui);
        const Wi = this.deps.menuOpen(),
          mi = Wi && !this.menuSeen;
        this.menuSeen ||= Wi, !this.deps.sampled || Ui < 1e3 || this.sent >= 5 || (this.show = {
          showMs: ui,
          hiddenMs: Ui,
          showIndex: this.shows,
          hideCause: Ri,
          startedHidden: ei,
          menuOpen: Wi,
          firstMenuShow: mi,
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
      animationFrame(ii) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const ui = this.show;
        if (null !== ui) {
          if (ui.firstRafMs < 0) ui.firstRafMs = ii;
          else {
            const Ui = ii - ui.lastRafMs;
            ui.firstGapMs < 0 && (ui.firstGapMs = Ui), ui.longestGapMs = Math.max(ui.longestGapMs, Ui)
          }
          ui.lastRafMs = ii, ii - ui.showMs >= 2e3 && this.end(ii, !1)
        }
      }
      frameRan(ii, ui) {
        const Ui = this.show;
        null !== Ui && ("skipped" === ui ? Ui.frameSkipped = !0 : (0, PD.d)(ui) && Ui.coreRenderUs < 0 && (Ui.coreRenderUs = ii.headerWord(mm._.RenderUs)))
      }
      stop() {
        var ii, ui;
        null === (ii = this.show) || void 0 === ii || null === (ui = ii.longFrames) || void 0 === ui || ui.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(ii, ui) {
        const Ui = this.show;
        if (null === Ui) return;
        this.show = null, this.sent++;
        const ei = {
          hidden_ms: Math.round(Ui.hiddenMs),
          window_ms: Math.round(ii - Ui.showMs),
          show_index: Ui.showIndex
        };
        Number.isNaN(Ui.hideCause.blurToHideMs) || (ei.blur_to_hide_ms = Math.round(Ui.hideCause.blurToHideMs)), Number.isNaN(Ui.hideCause.lockLossToHideMs) || (ei.lock_loss_to_hide_ms = Math.round(Ui.hideCause.lockLossToHideMs)), Ui.firstRafMs >= 0 && (ei.show_to_first_raf_ms = Math.round(Math.max(0, Ui.firstRafMs - Ui.showMs))), Ui.firstGapMs >= 0 && (ei.first_gap_ms = Math.round(Ui.firstGapMs), ei.longest_gap_2s_ms = Math.round(Ui.longestGapMs)), null !== Ui.longFrames && (ei.loaf_blocking_2s_ms = Math.round(Ui.longFrames.blockingBetween(Ui.showMs, Math.min(ii, Ui.showMs + 2e3))), Ui.longFrames.stop()), Ui.coreRenderUs >= 0 && (ei.core_render_us = Ui.coreRenderUs), this.deps.send({
          values: ei,
          context: {
            client: "wasm",
            renderer: ZD[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Ui.lossesAtShow),
            frame_skipped: String(Ui.frameSkipped),
            menu_open_at_show: String(Ui.menuOpen),
            first_menu_show_this_page: String(Ui.firstMenuShow),
            in_game: String(Ui.inGame),
            rehid: String(ui),
            started_hidden: String(Ui.startedHidden),
            hide_reason: Ui.hideCause.reason
          }
        })
      }
    }

    function QD() {
      var ii, ui;
      if ("undefined" === typeof PerformanceObserver || null === (ii = null === (ui = PerformanceObserver.supportedEntryTypes) || void 0 === ui ? void 0 : ui.includes("long-animation-frame")) || void 0 === ii || !ii) return null;
      const Ui = [],
        ei = ii => {
          Ui.push(...ii)
        },
        Ri = new PerformanceObserver((ii => {
          ei(ii.getEntries())
        }));
      return Ri.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(ii, ui) {
          ei(Ri.takeRecords());
          let Wi = 0;
          for (const ei of Ui) ei.startTime + ei.duration > ii && ei.startTime < ui && (Wi += ei.blockingDuration);
          return Wi
        },
        stop() {
          Ri.disconnect()
        }
      }
    }
    var zD = Ui(39216),
      YD = Ui(44107);
    var dD = Ui(6351),
      sD = Ui(3948),
      OD = Ui(817),
      tD = Ui(903),
      TD = Ui(962),
      qD = Ui(966),
      hD = Ui(7141),
      gD = Ui(7122),
      rD = Ui(785),
      kD = Ui(6179),
      jD = Ui(7562),
      nD = Ui(42198),
      VD = Ui(6107),
      HD = Ui(42009),
      ED = Ui(41956),
      fD = Ui(39203);
    const ND = {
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
    class yD {
      constructor(ii) {
        this.update = ii, this.data = {}, this.fields = (KD ??= (0, sD.d)(), KD), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, hD.e)({
          refreshHz: ii.frame.refreshHz,
          msaa: ii.shell.msaa(),
          autoMsaaOff: (0, fD.e)()
        })
      }
      step(ii) {
        const ui = Math.min(this.fields.length, this.next + ii);
        for (; this.next < ui; this.next++) {
          const ii = this.fields[this.next].name;
          this.data[ii] = cD(ii, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let KD = null;

    function cD(ii, ui, Ui) {
      var ei, Ri, Wi, mi, li;
      const {
        shell: Gi,
        frame: Ii,
        pacing: vi,
        fps: Si,
        initialFps: Pi,
        lightFailures: Di,
        colyseusPing: Zi,
        page: Xi,
        spotDrawn: Qi,
        worn: zi,
        worldgen: Yi
      } = ui, {
        canvas: di
      } = Gi;
      let si;
      if ((0, OD.Tb)(ii)) si = (0, yP.c)(ii);
      else if ((0, yP.h)(ii)) si = Xi[ii];
      else if ((0, hD.f)(ii)) si = Ui[ii];
      else switch (ii) {
        case "fps":
          si = Si;
          break;
        case "Pm":
          si = Pi;
          break;
        case "zm":
          si = (0, JS.v)((0, YD.f)().n);
          break;
        case "Ym":
          si = Math.max(di.width, di.height);
          break;
        case "dm":
          si = Math.min(di.width, di.height);
          break;
        case "sm":
          si = navigator.hardwareConcurrency || null;
          break;
        case "Om":
          si = (0, OG.getWebGpuSupported)();
          break;
        case "tm":
          si = null === Gi.fallbackReason ? null : ND[Gi.fallbackReason];
          break;
        case "Tm":
          si = Ii.cpuFrameMs;
          break;
        case "qm":
          si = Ii.refreshHz;
          break;
        case "hm":
          si = Ii.cpuBottleneck;
          break;
        case "gm":
          si = Ii.frameIntervalCv;
          break;
        case "rm":
          si = Ii.frameMs;
          break;
        case "km":
          si = Ii.tickMs;
          break;
        case "ym":
          si = Ii.mainBusyShare;
          break;
        case "Km":
          si = Ii.mainProbeDelayMs;
          break;
        case "jm":
          si = Ii.longAnimationFramesPerMin;
          break;
        case "nm":
          si = Ii.longAnimationFrameTimeShare;
          break;
        case "Vm":
          si = Ii.longAnimationFrameScriptShare;
          break;
        case "Hm":
          si = Ii.framesOver50msPerMin;
          break;
        case "Em":
          si = Ii.framesOver100msPerMin;
          break;
        case "fm":
          si = Ii.missedFramesPerMin;
          break;
        case "Nm":
          si = Ii.missedFramesMainIdlePerMin;
          break;
        case "om":
          si = Ii.gpuPassMs;
          break;
        case "Fm":
          si = Ii.gpuSubmitToDoneMs;
          break;
        case "xm":
          si = vi.lagP50Ms;
          break;
        case "am":
          si = vi.lagP90Ms;
          break;
        case "Am":
          si = vi.heldShare;
          break;
        case "el":
          si = (0, IP.i)(Di);
          break;
        case "Qm":
          si = Zi;
          break;
        case "Mm":
        case "bm":
        case "Jm":
        case "wm":
        case "Bm":
        case "pm":
        case "Lm":
        case "Cm":
        case "il":
        case "ul":
        case "Ul":
        case "Il":
        case "vl":
          si = null;
          break;
        case "Rl":
          si = Yi.busyness;
          break;
        case "Wl":
          si = Yi.tasksPerMin;
          break;
        case "ml":
          si = Yi.keptPerMin;
          break;
        case "Gl":
          si = Yi.replacedPerMin;
          break;
        case "Sl":
          si = zi.wearers;
          break;
        case "jl":
          si = (0, OG.getPlatformType)();
          break;
        case "nl":
          si = (0, OG.getGpuVendor)();
          break;
        case "Vl":
          si = HD.b[Gi.backend];
          break;
        case "Hl":
          si = (0, rD.d)();
          break;
        case "El":
          si = (0, OG.getOperatingSystem)();
          break;
        case "fl":
          si = (0, OG.getTrafficSource)();
          break;
        case "Nl":
          si = null !== (ei = ae.c.get("gameEntrySource")) && void 0 !== ei ? ei : tD.j;
          break;
        case "yl":
          si = null !== (Ri = Ii.frameLimiter) && void 0 !== Ri ? Ri : tD.j;
          break;
        case "Kl":
          si = (0, TD.h)();
          break;
        case "cl":
          si = null !== (Wi = (0, qD.e)()) && void 0 !== Wi ? Wi : tD.j;
          break;
        case "ol":
          si = (0, TD.d)(di.width, di.height);
          break;
        case "Fl":
          si = (0, sD.g)(-(new Date).getTimezoneOffset());
          break;
        case "Bl":
          si = null !== (mi = Gi.fallbackReason) && void 0 !== mi ? mi : tD.j;
          break;
        case "Cl":
          si = "ready";
          break;
        case "iG":
          si = (0, OG.getSoftwareRenderer)();
          break;
        case "al":
          si = (0, kD.d)();
          break;
        case "Al":
          si = (0, jD.h)().replayState;
          break;
        case "Ml":
          si = (0, jD.h)().replaySelection;
          break;
        case "bl":
          si = null !== Gi.shaderPackReach() ? "true" : "false";
          break;
        case "Jl":
          si = nD.shaderPackPage.presetLabel(null !== Gi.shaderPackReach());
          break;
        case "wl": {
          const ii = Gi.shaderPackImpl();
          si = null === ii ? "none" : (0, ED.h)(ii, Qi);
          break
        }
        case "uG":
          si = null !== (li = Gi.shaderPackReach()) && void 0 !== li && li.sceneDepth ? "true" : "false";
          break;
        case "UG":
          si = (0, ED.k)(Gi.shaderPackReach());
          break;
        case "eG":
          si = (0, VD.b)();
          break;
        case "WG":
          si = SD.D;
          break;
        case "PG":
          si = (0, yP.i)();
          break;
        case "DG":
          si = gD.e;
          break;
        case "ZG":
          si = zi.shownBand;
          break;
        case "XG":
          si = zi.nearBand;
          break;
        case "xl": {
          const ii = Gi.iJ();
          si = null === ii ? tD.j : String(ii);
          break
        }
        case "pl":
        case "Ll":
          si = tD.j;
          break;
        default:
          throw new Error(`Unhandled field name: ${ii}`)
      }
      if (void 0 === si) throw new Error(`Metric ${ii} has no value`);
      return si
    }

    function oD(ii) {
      return new FD(ii)
    }
    class FD {
      constructor(ii) {
        var ui, ei, Ri;
        this.shell = ii, this.tracker = new fP, this.gpu = new FP, this.pacing = new MP, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new CP, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new cP, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new pP(this.tracker, ((ii, ui, Ui, ei) => {
          this.shell.mainStalled(ii, ui, Ui, ei)
        }), (ii => this.shell.RJ(ii))), this.showFrames = void 0, this.opens = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = ii => {
          var ui;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, ii.timeStamp), document.hidden) && (null === (ui = this.opens) || void 0 === ui || ui.hidden(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.onPageHide = () => {
          this.sending.drain()
        }, this.showFrames = function(ii) {
          const ui = zP.thisPageLoadSampled;
          let Ui = 0;
          ui && "webgpu" !== ii.backend && ii.canvas.addEventListener("webglcontextlost", (() => {
            Ui++
          }));
          const ei = new DD.d,
            Ri = new XD({
              sampled: ui,
              backend: ii.backend,
              menuOpen: vD.q,
              inGame: () => ii.inGame(),
              renderLosses: () => Ui + SD.G.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: QD,
              hideCauses: ei,
              send: ii => {
                let {
                  values: ui,
                  context: Ui
                } = ii;
                (0, zP.logClientMeasurement)("tab_show_frames", ui, Ui)
              }
            });
          return ui && ei.listen(), Ri
        }(ii), this.opens = function(ii, ui) {
          if (!WD) return null;
          const Ui = new ID({
            inGame: () => ii.inGame(),
            inFrame: () => ii.inFrame(),
            taskBegan: () => {
              ui.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              ui.missedFrames.onTaskEnd(performance.now())
            },
            report: Al.Q
          });
          return Ui.listen(), ui.judgeFrames((ii => {
            Ui.rendered(ii)
          })), Ui
        }(ii, this.tracker.limiterTelemetry), this.worldgen = new wP(ii.readWorldgenCounts), (0, zD.g)(ii.backend, ii.canvas, ii.adapterVendor), this.tracker.start((() => !ii.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), ui = "wasm", ei = () => {
          const {
            n: ui,
            sampleCount: Ui
          } = (0, YD.f)();
          return `${ii.backend}, quality steps aim at up to ${dD.e.target.maxFps} fps, pixel n ${ui}, msaa ${Ui}`
        }, Ri = ui => {
          ui.setLoadCounts(ii.readLoadCounts), this.frameDebug = ui
        }, (0, dR.q)("frame") && Ui.e(44).then((() => Ui(65313))).then((ii => {
          let {
            startFrameDebug: Ui
          } = ii;
          Ri(Ui(ui, ei()))
        }), (ii => {
          console.error("[debug:frame] the frame topic didn't load", ii)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(ii) {
        var ui;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(ii), this.tracker.onAnimationFrame(ii), null === (ui = this.frameDebug) || void 0 === ui || ui.animationFrame()
      }
      sendsWent(ii, ui, Ui) {
        this.ping.onFrame(ii.headerWord(mm._.PingSent), ui), this.sendsStartMs = ui, this.sendsEndMs = Ui
      }
      frameRan(ii, ui, Ui, ei) {
        var Ri, Wi;
        this.ping.onFrame(ii.headerWord(mm._.PingSent), Ui);
        const mi = this.tracker;
        this.pacing.onFrame(ii, mi.isSampling(), ei);
        const li = ii.headerWord(mm._.TickUs) / 1e3 + (0, Ym.R)();
        var Gi;
        (mi.EY(li), this.showFrames.frameRan(ii, ei), null === (Ri = this.frameDebug) || void 0 === Ri || Ri.wasmFrame(ii, ui, Ui, ei, mi.isSampling(), li), null !== this.game) && (null === (Gi = this.frameDebug) || void 0 === Gi || Gi.inGame());
        const Ii = this.sendsStartMs >= ui ? this.sendsEndMs - this.sendsStartMs : 0,
          vi = Math.max(0, Ui - ui - li - Ii);
        var Si;
        if ("drawn" !== ei) return mi.limiterTelemetry.missedFrames.onUndrawnFrame(ui, Ui), null === (Si = this.opens) || void 0 === Si || Si.undrawn(), void("paced" === ei ? (this.pacedCpuMs += vi, this.mainStall.paced()) : "skipped" === ei && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(ui), mi.onFrameStart(ui), null === (Wi = this.opens) || void 0 === Wi || Wi.drawn(ui, mi.limiterTelemetry.missedFrames.verdict);
        this.gpu.onFrame(ii.headerWord(mm._.GpuSampled), ii.headerWord(mm._.GpuTimed), ii.headerWord(mm._.GpuFrameUs), mi.isSampling()) && mi.onGpuSampleStarted(), mi.onFrameCpu(vi + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ui)
      }
      framePaced() {
        var ii;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ii = this.frameDebug) || void 0 === ii || ii.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var ii;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (ii = this.opens) || void 0 === ii || ii.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ii = this.shell.joinedGame();
        if (ii !== this.game) {
          const Ui = null === this.game;
          var ui;
          if (this.game = ii, null !== ii) null === (ui = this.frameDebug) || void 0 === ui || ui.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Ui ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== ii
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(ii) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ii
        }
        this.fpsFrames++;
        const ui = ii - this.fpsSpanStartMs;
        if (!(ui < KP.b)) {
          if (!document.hidden) {
            const Ui = 1e3 * this.fpsFrames / ui;
            this.firstSpanFps ??= Ui, this.initialFps = this.firstSpanFps, this.fpsOverTime = Ui, (0, Im.h)({
              fps: Ui,
              startMs: this.fpsSpanStartMs,
              endMs: ii
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ii
        }
      }
      flush() {
        this.sending.drain();
        const ii = this.followGame(),
          {
            cpuFrameMs: ui,
            refreshHz: Ui,
            cpuBottleneck: ei,
            frameIntervalCv: Ri,
            ...Wi
          } = this.tracker.snapshotAndReset(),
          mi = this.shell.inGame(),
          li = mi && this.inGameAtLastFlush,
          Gi = li ? Wi : function(ii) {
            let {
              frameLimiter: ui
            } = ii;
            return {
              ...nP,
              frameLimiter: null === ui ? null : "unknown"
            }
          }(Wi),
          Ii = this.pacing.snapshotAndReset(li),
          vi = (0, LP.l)();
        this.inGameAtLastFlush = mi;
        const Si = this.shell.canSend(),
          Pi = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && Si);
        this.ranSinceFlush = !document.hidden && Si, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const Di = this.shell.shaderPackSpotFrames(),
          Zi = this.spotFramesAtLastFlush,
          Xi = null !== Di && null !== Zi && Di !== Zi && Di > 0;
        if (this.spotFramesAtLastFlush = Di, !ii || !Si) return;
        const Qi = performance.now(),
          zi = (0, yP.q)((0, yP.o)(Qi), this.unsentPage),
          di = new yD({
            shell: this.shell,
            frame: {
              cpuFrameMs: ui,
              refreshHz: Ui,
              cpuBottleneck: ei,
              frameIntervalCv: Ri,
              ...Gi
            },
            pacing: Ii,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: zi,
            spotDrawn: Xi,
            worn: vi,
            worldgen: Pi
          }),
          si = this.game;
        let Oi = null,
          ti = !1;
        this.sending.start([() => di.step(40), () => (Oi = function(ii) {
          const ui = (0, rU.d)((0, mW.j)(ii)),
            Ui = new Uint8Array(Yi.Od.BYTES + ui.length);
          return new DataView(Ui.buffer).setUint16(0, mW.e.AnalyticsUpdate, !0), Ui.set(ui, Yi.Od.BYTES), Ui
        }(di.data), !0), () => (ti = null !== Oi && this.send(si, zi, Oi), !0), () => (ti && (0, yP.k)(di.data, "wasm", Qi), !0)]), document.hidden && this.sending.drain()
      }
      send(ii, ui, Ui) {
        return this.shell.joinedGame() === ii && this.shell.canSend() ? function(ii, ui, Ui) {
          return (0, RW.d)(), ii(Yi.m.Send, ui, Ui)
        }(this.shell.writeCmd, Qi.Qd, Ui) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, IP.e), !0) : (this.unsentPage = ui, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = ui, !1)
      }
    }
    var xD = Ui(1859),
      aD = Ui(1891),
      AD = Ui(1208),
      MD = Ui(829),
      bD = Ui(42334),
      JD = Ui(7912);
    const wD = new Set(["forward", "backward", "left", "right"].flatMap((ii => iD.j[ii]))),
      BD = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class pD {
      constructor(ii) {
        this.deps = ii, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(ii, ui, Ui) {
        const ei = LD(ii, ui);
        !this.reported && null !== ei && this.deps.inTouchLayout() && (this.held.add(ei), this.keys.add(`${ii||"none"}/${ui}`), this.since ??= Ui)
      }
      keyUp(ii, ui) {
        const Ui = LD(ii, ui);
        null !== Ui && this.held.delete(Ui), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(ii) {
        if (this.reported || null === this.since) return;
        const ui = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === ui) return void this.releaseAll();
        if (ii - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, ui)), this.padInHold ||= this.deps.padActive(), ii - this.since < 1500) return;
        const Ui = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Ui || this.stillHolds++, (Ui || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: Ui,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Ui ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function LD(ii, ui) {
      if ("" !== ii) return wD.has(ii) ? ii : null;
      const Ui = ui.toLowerCase();
      return BD.has(Ui) ? Ui : null
    }

    function CD() {
      const ii = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((ii => ii ? [ii.id.slice(0, 60)] : []));
      return ii.length > 0 ? ii.join(" | ") : "none"
    }

    function iZ(ii) {
      const ui = ii.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, zP.logClientLineFromEveryPage)(ui, {
        ...(0, AD.e)(),
        client: "wasm",
        keys: ii.keys.slice(0, 120),
        holds: String(ii.holds),
        max_speed: ii.maxSpeed.toFixed(2),
        active_device: ae.c.get("activeInputDevice"),
        pads: CD().slice(0, 160),
        pad_holds: String(ii.padHolds),
        focused: String(document.hasFocus()),
        site: MD.siteUsed,
        mobile: String((0, OG.isMobile)()),
        Hl: (0, rD.d)(),
        android: String((0, aD.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, aD.f)(navigator.userAgent))
      })
    }

    function uZ(ii) {
      const ui = new pD({
        speed: () => function(ii) {
          if (null === ii || void 0 === ii || !ii.isCoreRunning || !ii.localPlayerAlive()) return null;
          const ui = ii.api.apiView;
          return Math.hypot(Yi.v.localVel(ui, 0, 0), Yi.v.localVel(ui, 0, 2))
        }(ii()),
        inTouchLayout: () => ae.c.get("isTouchScreen") && "inGame" === ae.c.get("gameState") && !(0, vD.q)(),
        joystickPushed: bD.e,
        padActive: xD.l,
        report: iZ
      });
      let Ui = 0;
      const ei = () => {
          window.clearInterval(Ui), Ui = 0
        },
        Ri = ii => {
          ii.repeat || (0, JD.c)(ii.target) || (ui.keyDown(ii.code, ii.key, performance.now()), ui.timing && 0 === Ui && (Ui = window.setInterval((() => {
            ui.sample(performance.now()), ui.done ? li() : ui.timing || ei()
          }), 100)))
        },
        Wi = ii => {
          ui.keyUp(ii.code, ii.key)
        },
        mi = () => {
          ui.releaseAll()
        };
      window.addEventListener("keydown", Ri, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Wi, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", mi);
      const li = () => {
        ei(), window.removeEventListener("keydown", Ri, {
          capture: !0
        }), window.removeEventListener("keyup", Wi, {
          capture: !0
        }), window.removeEventListener("blur", mi)
      };
      return li
    }
    var UZ = Ui(10036);
    const eZ = (0, Re.q)("Noticeboard"),
      RZ = (0, Re.q)("Standing Noticeboard|meta|rot4|lrud");

    function WZ(ii) {
      return eZ <= ii && ii <= RZ
    }
    const mZ = new Uint8Array(RZ - eZ + 1);
    for (let yZ = eZ; yZ <= RZ; yZ++) mZ[yZ - eZ] = (0, UZ.l)(Re.n[yZ].meta.metaStr);
    const lZ = 64,
      GZ = lZ * lZ,
      [IZ, vZ, SZ, PZ] = [0, 1, 2, 3];

    function DZ(ii) {
      var ui, Ui;
      return "string" === typeof(null === ii || void 0 === ii || null === (ui = ii.persisted) || void 0 === ui || null === (Ui = ui.shared) || void 0 === Ui ? void 0 : Ui.text)
    }

    function ZZ(ii, ui) {
      let [Ui, , ei] = ui;
      const [Ri, , Wi] = UZ.r[ii][vZ];
      return Ui * Ri + ei * Wi
    }

    function XZ(ii, ui, Ui) {
      return Ui[1] - ui[1] || ZZ(ii, ui) - ZZ(ii, Ui)
    }

    function QZ(ii, ui, Ui, ei, Ri) {
      var Wi;
      let mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ii(ui[0], ui[1], ui[2]);
      if (!(mZ[mi - eZ] & 1 << Ui)) return null;
      const [li, Gi, Ii] = UZ.r[Ri][Ui], vi = [ui[0] + li, ui[1] + Gi, ui[2] + Ii], Si = ii(vi[0], vi[1], vi[2]), Pi = null === (Wi = Re.n[Si]) || void 0 === Wi ? void 0 : Wi.meta;
      return (null === Pi || void 0 === Pi ? void 0 : Pi.rootId) === ei && Pi.rot === Ri && mZ[Si - eZ] & 1 << (1 ^ Ui) ? vi : null
    }

    function zZ(ii, ui, Ui, ei) {
      const Ri = ii(ui, Ui, ei);
      if (!WZ(Ri)) return null;
      const {
        rootId: Wi,
        rot: mi
      } = Re.n[Ri].meta, li = (ui, Ui) => {
        let ei = ui,
          Ri = 1;
        for (let li = QZ(ii, ei, Ui, Wi, mi); li && Ri < lZ; li = QZ(ii, ei, Ui, Wi, mi)) ei = li, Ri++;
        return {
          end: ei,
          cells: Ri
        }
      }, Gi = li(li([ui, Ui, ei], IZ).end, SZ).end, Ii = li(Gi, vZ).cells, [vi, , Si] = UZ.r[mi][vZ];
      let Pi = 1;
      ii: for (; Pi < lZ; Pi++)
        for (let ui = 0; ui < Ii; ui++)
          if (!QZ(ii, [Gi[0] + vi * ui, Gi[1] - Pi + 1, Gi[2] + Si * ui], PZ, Wi, mi)) break ii;
      return {
        anchor: Gi,
        rootId: Wi,
        rot: mi,
        width: Ii,
        height: Pi
      }
    }

    function YZ(ii, ui) {
      for (const Ui of function(ii) {
          let {
            anchor: ui,
            rot: Ui,
            width: ei,
            height: Ri
          } = ii;
          const [Wi, , mi] = UZ.r[Ui][vZ], li = [];
          for (let Gi = 0; Gi < Ri; Gi++)
            for (let ii = 0; ii < ei; ii++) li.push([ui[0] + Wi * ii, ui[1] - Gi, ui[2] + mi * ii]);
          return li
        }(ii))
        if (DZ(ui(Ui[0], Ui[1], Ui[2]))) return Ui;
      return null
    }

    function dZ(ii, ui, Ui, ei, Ri) {
      const Wi = ii(Ui, ei, Ri);
      if (!WZ(Wi)) return null;
      const {
        rootId: mi,
        rot: li
      } = Re.n[Wi].meta, Gi = [
        [Ui, ei, Ri]
      ], Ii = new Set([Gi[0].join()]);
      let vi = Gi[0],
        Si = null;
      for (let Pi = 0; Pi < Gi.length; Pi++) {
        const Ui = Gi[Pi];
        if (XZ(li, Ui, vi) < 0 && (vi = Ui), DZ(ui(Ui[0], Ui[1], Ui[2]))) {
          const ui = zZ(ii, Ui[0], Ui[1], Ui[2]);
          (!Si || XZ(li, ui.anchor, Si.anchor) < 0) && (Si = ui)
        }
        for (let ui = 0; ui < 4 && Gi.length < GZ; ui++) {
          const ei = QZ(ii, Ui, ui, mi, li);
          ei && !Ii.has(ei.join()) && (Ii.add(ei.join()), Gi.push(ei))
        }
      }
      return Si ??= zZ(ii, vi[0], vi[1], vi[2]), {
        cells: Gi,
        topLeft: vi,
        rect: Si,
        textCell: YZ(Si, ui)
      }
    }

    function sZ(ii, ui, Ui) {
      const ei = new Map;
      return function(ii, ui, Ui) {
        var ei, Ri, Wi, mi, li, Gi, Ii;
        const vi = dZ(ii, ui, Ui[0], Ui[1], Ui[2]),
          Si = vi ? null !== (ei = vi.textCell) && void 0 !== ei ? ei : vi.rect.anchor : Ui,
          Pi = ui(Si[0], Si[1], Si[2]);
        return {
          pos: [Ui[0], Ui[1], Ui[2]],
          noticeboardSpan: vi && {
            width: vi.rect.width,
            height: vi.rect.height
          },
          text: null !== (Ri = null === Pi || void 0 === Pi || null === (Wi = Pi.persisted) || void 0 === Wi || null === (mi = Wi.shared) || void 0 === mi ? void 0 : mi.text) && void 0 !== Ri ? Ri : "",
          textSize: null !== (li = null === Pi || void 0 === Pi || null === (Gi = Pi.persisted) || void 0 === Gi || null === (Ii = Gi.shared) || void 0 === Ii ? void 0 : Ii.textSize) && void 0 !== li ? li : null
        }
      }(((ii, Ui, ei) => ui.ov(ii, Ui, ei)), ((ui, Ui, Ri) => {
        const Wi = `${ui},${Ui},${Ri}`;
        return ei.has(Wi) || ei.set(Wi, (0, wR.e)(ii, ui, Ui, Ri)), ei.get(Wi)
      }), Ui)
    }

    function OZ(ii) {
      if (ii === kl.e) return 0;
      const ui = (0, Hl.c)(ii);
      if (void 0 !== ui && ui <= zm.MAX_BLOCK_ID) return ui;
      const Ui = (0, Hl.c)(ii.split("|")[0]);
      if (void 0 !== Ui && Ui <= zm.MAX_BLOCK_ID && (0, zm.rootMetaDescOf)(Ui) === ii) return Ui;
      throw new Error(`Invalid block name. You sent ${ii}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function tZ(ii) {
      const ui = null !== ii && 0 !== (Yi.v.playerFlags(ii.api.apiView, 0) & Yi.yd.CursorAim);
      ui !== (0, RD.w)() && (0, RD.R)(ui, null !== ii)
    }

    function TZ(ii) {
      return (0, fm.e)(Nm.D, ii)
    }
    var qZ = Ui(44311);
    const hZ = new class {
      constructor(ii) {
        this.importGame = ii, this.loads = new Map, this.loaded = new Map
      }
      load(ii) {
        const ui = (0, mi.Lb)(ii);
        if (!li.has(ui)) return Promise.resolve(void 0);
        let Ui = this.loads.get(ui);
        return Ui || (Ui = this.importGame(ui).then((ii => {
          const Ui = ii.default;
          if ("function" !== typeof Ui) throw new Error(`${ui}'s client code has no default-exported factory`);
          return this.loaded.set(ui, Ui), Ui
        })).catch((ii => {
          throw this.loads.delete(ui), ii
        })), this.loads.set(ui, Ui)), Ui
      }
      loadedFactory(ii) {
        const ui = (0, mi.Lb)(ii);
        if (!li.has(ui)) return;
        const Ui = this.loaded.get(ui);
        if (!Ui) throw new Error(`${ui}'s client code started before it loaded`);
        return Ui
      }
    }((ii => Ui(54337)(`./${ii}/${ii}Client`)));
    let gZ = null,
      rZ = null;
    async function kZ(ii) {
      gZ ??= Promise.all([Ui.e(132), Ui.e(36)]).then((() => Ui(65243))).then((ii => {
        rZ = ii.createDefaultClientPlugins
      }), (ii => {
        throw gZ = null, ii
      })), await Promise.all([hZ.load(ii), gZ])
    }

    function jZ(ii) {
      ii.load(new MR(Ql, new dl, void 0, Pl.g))
    }
    let nZ = !1;
    const VZ = new WeakMap;

    function HZ(ii) {
      try {
        ii()
      } catch (ui) {
        console.error("[bloxd-wasm-client] a session-end step failed", ui)
      }
    }

    function EZ(ii, ui) {
      ! function() {
        var ii, ui;
        UR.Howler.volume();
        const Ui = UR.Howler;
        null === (ii = Ui._autoResume) || void 0 === ii || ii.call(Ui), null === (ui = Ui._autoSuspend) || void 0 === ui || ui.call(Ui)
      }();
      const Ui = new qi(ui.core, ui.memory, ui.audio);
      let mi;
      try {
        mi = new Fl(Ui, ui.options)
      } catch (Di) {
        return ii.crash(al.B, Di), null
      }(0, vi.g)(xl(Ui, mi));
      const li = new OS({
        running: ii,
        api: Ui,
        core: ui.core,
        memory: ui.memory,
        staleOr: ui.staleOr,
        reportFault: ui.reportReplayFault,
        options: ui.options,
        sessionInfo: ui.sessionInfo,
        replayShaderPack: ui.replayShaderPack
      });
      (0, Ym.F)();
      const Pi = new Ul({
        api: Ui,
        tables: mi,
        sessionInfo: ui.sessionInfo,
        gameFactory: ii => hZ.loadedFactory(ii),
        defaultPlugins: (ii, ui, Ui, ei) => {
          if (null === rZ) throw new Error("The default plugins started before they loaded");
          return rZ(ii, ui, Ui, ei)
        },
        serverOptions: ui.options,
        onNetEvent: ii => {
          li.netEvent(ii), ui.onNetEvent(ii)
        },
        playSound: (ii, Ui, ei, Ri, Wi, mi, li) => ui.audio.playGame(ii, Ui, ei, Ri, Wi, mi, li),
        preloadSounds: ii => {
          ui.audio.preload(yR(ii))
        },
        onSessionEnd: () => {
          HZ(Wi.m), HZ(gl), HZ((() => {
            Ri.h.closeDialog()
          })), HZ((() => {
            ui.audio.endSession()
          }))
        },
        beforeWrite: ui.beforeWrite,
        beforeOp: ui.beforeOp,
        cameraScreen: hl,
        showCameraFacing: rl,
        reportCameraFault: ui.reportCameraFault,
        onEventOverflow: ui.onEventOverflow,
        screenBandY: Ii.l,
        replayEntities: li.entityHooks,
        hasPackModel: ui.hasPackModel,
        connectionSuspended: ui.connectionSuspended,
        batchUpdates: ii => {
          (0, ei.unstable_batchedUpdates)(ii)
        }
      });
      return Pi.attach(ii), VZ.set(Pi, li), ml(Pi.items, ui.audio), ui.audio.preload(yR(Sl)),
        function(ii) {
          ii.setClientFreeCameraGrant("isDev", !1);
          const ui = ui => {
            ii.setClientFreeCameraGrant("hasDeveloperRank", ui.playerHasRank("developer"))
          };
          NZ.set(ii, (0, Gi.k)("userContextUpdated", ui))
        }(Pi), nZ || (nZ = !0, (0, Gi.k)("appManagerUpdated|menuStack", (ii => {
          0 === ii.length && (0, Si.u)().includes(Si.f) && (0, Si.y)(Si.f)
        }))), Pi
    }

    function fZ(ii) {
      try {
        ii.closeGame()
      } finally {
        var ui, Ui;
        null === (ui = VZ.get(ii)) || void 0 === ui || ui.stop(), VZ.delete(ii), null === (Ui = NZ.get(ii)) || void 0 === Ui || Ui(), NZ.delete(ii)
      }
    }
    const NZ = new WeakMap
  },
  39216: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      d: () => Ii,
      g: () => Wi
    });
    var ei = Ui(121),
      Ri = Ui(806);

    function Wi(ii, ui, Ui) {
      if ("webgpu" === ii) return Ui ? ((0, ei.seedGpuVendor)(Ui), {
        vendor: Ui,
        renderer: ""
      }) : null;
      try {
        const Ui = vi(ii, ui);
        "webgl" === ii && Ui && (0, Ri.A)(Ui);
        const Wi = null === Ui || void 0 === Ui ? void 0 : Ui.getExtension("WEBGL_debug_renderer_info");
        if (Ui && Wi) {
          const ii = String(Ui.getParameter(Wi.UNMASKED_VENDOR_WEBGL)),
            ui = String(Ui.getParameter(Wi.UNMASKED_RENDERER_WEBGL));
          return (0, ei.seedGpuVendor)(ii), (0, Ri.E)(ii, ui), {
            vendor: ii,
            renderer: ui
          }
        }
        Ui && (0, Ri.E)(String(Ui.getParameter(Ui.VENDOR)), String(Ui.getParameter(Ui.RENDERER)))
      } catch {}
      return null
    }
    const mi = !0;
    let li = !1;

    function Gi(ii) {
      const ui = [];
      try {
        const Ui = vi("webgl", ii);
        if (Ui) {
          const ii = Ui.getExtension("WEBGL_debug_renderer_info"),
            ei = [Ui.VENDOR, Ui.RENDERER, ...ii ? [ii.UNMASKED_VENDOR_WEBGL, ii.UNMASKED_RENDERER_WEBGL] : []];
          ui.push(...ei.map((ii => String(Ui.getParameter(ii)))))
        }
      } catch {}
      const Ui = ui.join(" ");
      li = mi && /PowerVR|Imagination/.test(Ui) && Ui.includes("ANGLE"), li && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Ii() {
      return li
    }

    function vi(ii, ui) {
      return "transferControlToOffscreen" in ui ? "webgl" === ii ? ui.getContext("webgl2") : ui.getContext("webgl") : ui.getContext("webgl2")
    }
  },
  54297: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi,
      e: () => li
    });
    var ei = Ui(10024),
      Ri = Ui(10003),
      Wi = Ui(171),
      mi = Ui(6528);
    const li = {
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
      ...Gi("White"),
      ...Gi("Orange"),
      ...Gi("Magenta"),
      ...Gi("Light Blue"),
      ...Gi("Yellow"),
      ...Gi("Lime"),
      ...Gi("Pink"),
      ...Gi("Gray"),
      ...Gi("Light Gray"),
      ...Gi("Cyan"),
      ...Gi("Purple"),
      ...Gi("Blue"),
      ...Gi("Brown"),
      ...Gi("Green"),
      ...Gi("Red"),
      ...Gi("Black"),
      ...Gi("Draugr"),
      ...Gi("Skull"),
      ...Gi("Rainbow"),
      ...Ii("Sheep"),
      ...Ii("Cow"),
      ...Ii("Pig"),
      ...Ii("Horse"),
      ...Ii("Camel"),
      ...Ii("Wolf"),
      ...Ii("Deer"),
      ...Ii("Wildcat"),
      ...vi("Radar"),
      ...vi("Inactive Radar"),
      ...vi("Active Radar"),
      ...Si("Magenta"),
      ...Si("Light Gray"),
      ...Si("Red"),
      ...Si("White"),
      ...Si("Orange"),
      ...Si("Light Blue"),
      ...Si("Yellow"),
      ...Si("Lime"),
      ...Si("Pink"),
      ...Si("Gray"),
      ...Si("Cyan"),
      ...Si("Purple"),
      ...Si("Blue"),
      ...Si("Brown"),
      ...Si("Green"),
      ...Si("Black"),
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
        const ii = "Lunite Auto Miner";
        return {
          [ii]: {
            positions: [{
              block: ii,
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
          [`${ii}|meta|rot2`]: {
            positions: [{
              block: `${ii}|meta|rot2`,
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
          [`${ii}|meta|rot3`]: {
            positions: [{
              block: `${ii}|meta|rot3`,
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
          [`${ii}|meta|rot4`]: {
            positions: [{
              block: `${ii}|meta|rot4`,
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
        const ii = {
            1: ii => ({
              x: 0,
              z: ii
            }),
            2: ii => ({
              x: ii,
              z: 0
            }),
            3: ii => ({
              x: 0,
              z: -ii
            }),
            4: ii => ({
              x: -ii,
              z: 0
            })
          },
          ui = {};
        for (let Ui = 1; Ui <= 4; Ui++) {
          const Ri = 1 === Ui ? "" : `|meta|rot${Ui}`;
          ui[`${ei.d[0].block}${Ri}`] = {
            positions: ei.d.map((ui => {
              let {
                block: ei,
                y: Wi,
                z: mi
              } = ui;
              return {
                block: `${ei}${Ri}`,
                y: Wi,
                ...ii[Ui](mi)
              }
            }))
          }
        }
        return ui
      }(),
      ... function() {
        const ii = {};
        for (let ui = 1; ui <= ei.l; ui++) {
          const Ui = (0, ei.qc)(ui),
            Ri = ei.p[ui - 1],
            Wi = [{
              block: Ui,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const ii of ei.f)
            for (let ui = 1; ui <= Ri; ui++) {
              if ("southwest" === ii && 1 === ui) continue;
              const {
                x: Ui,
                z: Ri
              } = ei.i[ii];
              Wi.push({
                block: (0, ei.pc)(ii, ui),
                x: Ui,
                y: ui - 1,
                z: Ri
              })
            }
          ii[Ui] = {
            positions: Wi
          }
        }
        return ii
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
        const ii = {};
        for (const ui in Ri.n) {
          const {
            model: Ui,
            meta: ei
          } = Ri.n[ui];
          if ("door" === Ui && !ui.includes("|") && !ui.startsWith("_") && ui === ei.rootName)
            for (let Ri = 1; Ri <= 4; Ri++)
              for (const Ui of [!1, !0]) {
                const ei = (0, mi.j)(ui, Ri, Ui);
                ii[ei] = {
                  positions: [{
                    block: ei,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, mi.j)(`_${ui} Top`, Ri, Ui),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return ii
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

    function Gi(ii) {
      return {
        [`${ii} Banner`]: {
          positions: [{
            block: `${ii} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${ii} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${ii} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${ii} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${ii} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${ii} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${ii} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${ii} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${ii} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${ii} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${ii} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${ii} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${ii} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ii} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function Ii(ii) {
      const ui = (0, Wi.Sb)(ii);
      return {
        [ui]: {
          positions: [{
            block: ui,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ui} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ui} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${ui} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${ui}|meta|rot2`]: {
          positions: [{
            block: `${ui}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ui} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ui} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${ui} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${ui}|meta|rot3`]: {
          positions: [{
            block: `${ui}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ui} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ui} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${ui} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${ui}|meta|rot4`]: {
          positions: [{
            block: `${ui}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${ui} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${ui} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${ui} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function vi(ii) {
      const ui = `_${ii} Back`,
        Ui = `_${ii} Dish`;
      return {
        [ii]: {
          positions: [{
            block: ii,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: ui,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Ui,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${ii}|meta|rot2`]: {
          positions: [{
            block: `${ii}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ui}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Ui}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${ii}|meta|rot3`]: {
          positions: [{
            block: `${ii}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ui}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Ui}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${ii}|meta|rot4`]: {
          positions: [{
            block: `${ii}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${ui}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Ui}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function Si(ii) {
      const ui = `Small ${ii} Pod`;
      return {
        [ui]: {
          positions: [{
            block: ui,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${ii} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${ii} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const Di in li) {
      for (const ii of li[Di].positions)
        if (ii.id = Ri.n[ii.block].id, Di === ii.block && (0 !== ii.x || 0 !== ii.y || 0 !== ii.z)) throw new Error(`Multiblock "${Di}" has main block "${ii.block}" at non-origin position (${ii.x}, ${ii.y}, ${ii.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      li[Ri.n[Di].id] = li[Di]
    }
    const Pi = {};
    for (const Di in li)
      for (const {
          block: ii,
          x: ui,
          y: Ui,
          z: ei
        }
        of li[Di].positions) {
        const Wi = {
          mainMultiblock: Di,
          compX: ui,
          compY: Ui,
          compZ: ei
        };
        Pi[ii] = Wi, Pi[Ri.n[ii].id] = Wi
      }
  },
  44001: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei,
      f: () => Ri
    });
    const ei = ["creative", "useCreativeInventory"];

    function Ri(ii) {
      return Boolean(ii("creative")) || Boolean(ii("useCreativeInventory"))
    }
  },
  38881: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      c: () => li,
      d: () => mi,
      e: () => Ri,
      i: () => ei
    });
    const ei = {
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
      Ri = "/textures/dayNight/sun.png",
      Wi = "/textures/dayNight/moon.png",
      mi = "/textures/dayNight/stars",
      li = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45332: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi,
      e: () => Wi,
      i: () => li,
      j: () => mi,
      l: () => Ii
    });
    const ei = 64,
      Ri = 8e3,
      Wi = 20,
      mi = 10,
      li = 5e3,
      Gi = li + 3e3;

    function Ii(ii, ui) {
      const Ui = JSON.stringify(ui);
      return 0 === ii.length || ii.length > ei || Ui.length > Ri ? (console.error(`Not sending game message ${JSON.stringify(ii.slice(0,ei))}: its type must be 1-${ei} characters and its data's JSON at most ${Ri} (${Ui.length})`), null) : {
        mI: ii,
        lI: Ui
      }
    }
  },
  43987: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      f: () => li
    });
    var ei = Ui(171),
      Ri = Ui(10086);
    const Wi = new Set(Ri.f),
      mi = new Map;

    function li(ii, ui) {
      let Ui = mi.get(ui);
      void 0 === Ui && (Ui = new Map, mi.set(ui, Ui));
      let Ri = Ui.get(ii);
      return void 0 === Ri && (Ri = `${ii}${(0,ei.p)(ui)}`, Ui.set(ii, Ri)), Ri
    }
  },
  54304: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = {
      uv: 1,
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
for (const ii in modules) Object.freeze(modules[ii]);
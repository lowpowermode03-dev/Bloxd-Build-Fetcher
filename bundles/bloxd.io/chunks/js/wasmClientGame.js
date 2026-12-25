export const id = 81;
export const ids = [81];
export const modules = {
  54180: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      i: () => Yt,
      k: () => it,
      o: () => ft,
      s: () => Mt
    });
    var kt = Bt(921),
      St = Bt(3828),
      Nt = Bt(3240),
      gt = Bt(455);
    const Lt = Object.freeze({
      wearers: null,
      shownBand: kt.h,
      nearBand: kt.h
    });

    function Yt() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function Dt(tt) {
      for (const rt of St.o) tt[rt] = 0
    }
    const dt = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let xt = 0,
      nt = 0;

    function Ut(tt, rt) {
      var Bt, kt;
      const St = tt[rt];
      return void 0 !== St && "default" !== (null !== (Bt = null === (kt = (0, Nt.j)(rt, St)) || void 0 === kt ? void 0 : kt.cosmeticPack) && void 0 !== Bt ? Bt : "default")
    }

    function Mt(tt, rt, Bt, kt) {
      tt.players++, tt.aura += Bt ? 1 : 0, tt.pet += kt ? 1 : 0, tt.cape += void 0 !== rt.cape && rt.cape !== gt.e ? 1 : 0, tt.other += Ut(rt, "walk") || Ut(rt, "hands") ? 1 : 0
    }

    function it(tt, rt) {
      for (const Bt of St.o) dt[Bt] += tt[Bt];
      xt += rt, nt++
    }

    function Wt(tt, rt, Bt) {
      const kt = Math.round(tt),
        St = rt.findIndex((tt => kt < tt));
      return Bt[St < 0 ? rt.length : St]
    }

    function ft() {
      if (0 === nt) return Lt;
      const tt = {
        wearers: St.o.map((tt => dt[tt] / nt)),
        shownBand: Wt(xt / nt, [1, 4, 12], kt.M),
        nearBand: Wt(dt.players / nt, [2, 6, 16], kt.A)
      };
      return Dt(dt), xt = 0, nt = 0, tt
    }
  },
  45338: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => gt
    });
    var kt = Bt(147),
      St = Bt(39409);

    function Nt(tt, rt) {
      return "pet" === tt || "aura" === tt ? (0, St.e)(rt, tt) : null
    }

    function gt(tt, rt) {
      var Bt, Nt, gt;
      return null !== (Bt = null !== (Nt = (0, kt.c)(tt, rt)) && void 0 !== Nt ? Nt : null === (gt = (0, St.g)(rt)) || void 0 === gt ? void 0 : gt.ownInFirstPerson) && void 0 !== Bt && Bt
    }
  },
  10447: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      e: () => Nt
    });
    var kt = Bt(10429);
    let St = {
      open: async () => {
        throw new Error(kt.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Nt(tt) {
      St = tt
    }

    function gt() {
      return St
    }
  },
  54169: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      g: () => St
    });
    const kt = new Map;

    function St(tt, rt) {
      kt.set(tt, rt)
    }

    function Nt(tt) {
      return tt ? kt.get(tt) : void 0
    }
  },
  10429: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Dt,
      h: () => dt,
      i: () => Yt
    });
    var kt = Bt(19);
    const St = 1500,
      Nt = 1e3,
      gt = {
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
      Lt = new Set(Object.values(gt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Yt(tt) {
      return tt instanceof Error && Lt.has(tt.message) ? tt.message : void 0
    }

    function Dt(tt) {
      kt.g.Fx("hideBottomMessage", tt.text)
    }

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.timeoutMs) && void 0 !== rt ? rt : "Error" === tt.type ? St : Nt;
      kt.g.Fx("showBottomMessage", {
        message: tt.text,
        timeoutLength: Bt,
        type: tt.type
      })
    }
  },
  42171: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => dt,
      f: () => Lt,
      i: () => Dt,
      j: () => Yt,
      k: () => Zt
    });
    var kt = Bt(469),
      St = Bt(2329),
      Nt = Bt(8095);
    class gt {
      constructor(tt, rt) {
        this.width = tt, this.capacity = rt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * rt)
      }
      push(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Bt = this.data,
          kt = this.next * this.width;
        for (let St = 0; St < this.width; St++) Bt[kt + St] = tt[rt + St];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Bt = [],
          kt = (this.next - this.size + this.capacity) % this.capacity;
        for (let St = 0; St < this.size; St++) {
          const Nt = (kt + St) % this.capacity * this.width;
          this.data[Nt + tt] >= rt && Bt.push(Array.from(this.data.subarray(Nt, Nt + this.width)))
        }
        return Bt
      }
      lines() {
        return this.rows().map((tt => tt.join(",")))
      }
    }
    const Lt = 16,
      Yt = {
        idle: 0,
        Vx: 1,
        ott: 2,
        ett: 3,
        kM: 4
      },
      Dt = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      dt = {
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
      xt = 12e3,
      nt = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ut = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Mt = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      it = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Wt = ["nowMs", "change", "count"];

    function ft(tt) {
      return "js" === tt ? dt.jsClient : dt.wasmClient
    }
    class Kt {
      constructor() {
        this.steps = new gt(Lt, xt), this.events = new gt(Ut.length, xt), this.frames = new gt(Mt.length, xt), this.cameraSets = new gt(Nt.s, 256), this.changes = new gt(Wt.length, 256)
      }
    }
    const Zt = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ut.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(tt, rt) {
        this.startedClient = tt, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ft(tt)) : rt && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(dt.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Kt, null !== this.startedClient && this.changeAt(this.startedAtMs, ft(this.startedClient), 1))
      }
      step(tt, rt) {
        var Bt;
        tt[rt + 6] !== Yt.kM && (null === (Bt = this.rings) || void 0 === Bt || Bt.steps.push(tt, rt))
      }
      cameraSet(tt, rt) {
        var Bt;
        null === (Bt = this.rings) || void 0 === Bt || Bt.cameraSets.push(tt, rt)
      }
      mouseMove(tt, rt) {
        const Bt = this.rings;
        if (null === Bt) return;
        const kt = this.sample;
        kt[0] = tt.timeStamp, kt[1] = performance.now(), kt[2] = tt.movementX, kt[3] = tt.movementY, kt[4] = rt ? 1 : 0, Bt.events.push(kt)
      }
      frame(tt, rt, Bt, kt) {
        const St = this.rings;
        if (null === St || kt === Dt.none) return;
        const Nt = this.sample;
        Nt[0] = performance.now(), Nt[1] = tt, Nt[2] = rt, Nt[3] = Bt, Nt[4] = kt, St.frames.push(Nt)
      }
      change(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), tt, rt)
      }
      changeAt(tt, rt, Bt) {
        const kt = this.rings;
        if (null === kt) return;
        const St = this.sample;
        St[0] = tt, St[1] = rt, St[2] = Bt, kt.changes.push(St)
      }
      dumpText() {
        var tt, rt;
        const Bt = this.rings;
        return [`look records (${this.startedClient}): ${nt.join(",")}`, ...null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ut.join(",")}`, ...null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.events.lines()) && void 0 !== rt ? rt : []].join("\n")
      }
      toJson(tt, rt) {
        var Bt;
        const St = tt - 6e4,
          Nt = this.rings,
          gt = function(tt, rt) {
            var Bt;
            let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Nt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.rows(kt, St)) && void 0 !== Bt ? Bt : [];
            return {
              columns: rt,
              fromMs: 0 === Nt.length ? null : Nt[0][kt],
              rows: Nt
            }
          };
        return {
          version: kt.d,
          client: null !== (Bt = this.startedClient) && void 0 !== Bt ? Bt : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: tt,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          IU: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...rt,
          outcomes: Yt,
          frameKinds: Dt,
          changes: dt,
          lookSteps: gt(null === Nt || void 0 === Nt ? void 0 : Nt.steps, nt),
          mouseMoves: gt(null === Nt || void 0 === Nt ? void 0 : Nt.events, Ut, 1),
          frames: gt(null === Nt || void 0 === Nt ? void 0 : Nt.frames, Mt),
          cameraSets: gt(null === Nt || void 0 === Nt ? void 0 : Nt.cameraSets, it),
          pageChanges: gt(null === Nt || void 0 === Nt ? void 0 : Nt.changes, Wt)
        }
      }
      save(tt) {
        const rt = JSON.stringify(this.toJson(performance.now(), tt));
        (0, St.d)(new Blob([rt], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45329: (tt, rt, Bt) => {
    function kt(tt) {
      switch (tt.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Bt.d(rt, {
      e: () => Nt,
      g: () => gt,
      i: () => St,
      l: () => kt
    });
    const St = 8,
      Nt = 4,
      gt = 3
  },
  54172: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return rt < 0 || tt < rt ? tt : tt - rt
    }
    Bt.d(rt, {
      b: () => kt
    })
  },
  13389: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt
    });
    var kt = Bt(13),
      St = Bt(1115),
      Nt = Bt(112);

    function gt() {
      const tt = kt.e.get("clientEscMenuOptions");
      return kt.e.get("isTouchScreen") || (0, Nt.isMobile)() ? (0, St.t)(tt) : tt.mouseSensitivity
    }
  },
  54161: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      e: () => St
    });
    const kt = ["recording", "freecam", "keyframe"];

    function St() {
      const tt = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(tt[1]) << 32n | BigInt(tt[0])
    }
  },
  43997: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      g: () => Yt,
      k: () => Lt
    });
    var kt = Bt(1525),
      St = Bt(43977);
    const Nt = new TextDecoder,
      gt = new TextEncoder;

    function Lt(tt, rt) {
      const Bt = tt.queries.entityName(rt);
      if (Bt === St.Jc) return;
      const gt = tt.memoryData(tt.scratch(), 4 + Bt, 4, "entity_name's answer");
      if (!gt) return;
      const Lt = gt.getUint32(0, !0),
        Yt = Nt.decode(new Uint8Array(gt.buffer, gt.byteOffset + 4, Bt));
      return (0, kt.c)(Yt, !1, Lt === St.Yd ? null : Lt)
    }

    function Yt(tt, rt, Bt) {
      const kt = gt.encode(Bt);
      if (kt.length > St.Eb) return !1;
      const Nt = tt.memoryView(Uint8Array, tt.scratch(), kt.length, "has_effect's name");
      return !!Nt && (Nt.set(kt), 1 === tt.queries.hasEffect(rt, kt.length))
    }

    function Dt(tt, rt, Bt, kt) {
      const gt = tt.queries.blockData(rt, Bt, kt);
      if (gt === St.Jc) return;
      const Lt = tt.memoryView(Uint8Array, tt.scratch(), gt, "block_data's answer");
      return Lt ? JSON.parse(Nt.decode(Lt)) : void 0
    }
  },
  39288: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => Yt
    });
    var kt = Bt(13);
    const St = 24,
      Nt = "farNametags",
      gt = 1e5;

    function Lt() {
      var tt;
      return null === (tt = kt.e.get("showDistantNametags")) || void 0 === tt || tt
    }

    function Yt() {
      var tt;
      return null !== (tt = function() {
        const tt = new URLSearchParams(window.location.search).get(Nt),
          rt = null === tt || "" === tt ? NaN : Number(tt);
        return Number.isFinite(rt) && rt >= 0 ? Math.min(rt, gt) : null
      }()) && void 0 !== tt ? tt : Lt() ? 0 : St
    }
  },
  45324: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      blockIdOf: () => jM,
      clearWasmCameraScreen: () => jL,
      creativeItemIds: () => Wg.creativeItemIds,
      decodeMapSettings: () => cM,
      drainTextRerasters: () => Ox.e,
      enchantmentPerksOf: () => Wg.enchantmentPerksOf,
      endGameHost: () => uM,
      followCursorAim: () => PM,
      followMenuPrefs: () => cY,
      loadAudio: () => aM,
      loadClientGame: () => pM,
      loadTextIcons: () => Ox.i,
      rasterText: () => hx.b,
      readBoardToEdit: () => OM,
      readDrawCensus: () => bM.d,
      reloadTextImages: () => Ox.m,
      setTextHost: () => Ox.q,
      setTextLocalPlayer: () => Ox.s,
      showInCreativeInvenOf: () => Wg.showInCreativeInvenOf,
      startGameHost: () => TM,
      startShellAnalytics: () => lU,
      startSkyFeed: () => gn,
      textChanged: () => Ox.z,
      warmText: () => hx.j,
      wasmCameraScreen: () => OL,
      watchTouchWalkKeys: () => NM
    });
    var kt = Bt(91),
      St = (Bt(42329), Bt(1316)),
      Nt = Bt(42551),
      gt = Bt(155);
    const Lt = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Yt = Bt(19),
      Dt = Bt(6545),
      dt = Bt(42548),
      xt = Bt(1582),
      nt = Bt(461),
      Ut = Bt(160),
      Mt = Bt(463);
    const it = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Mt.k.map((tt => `${tt} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...Ut.h, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var Wt = Bt(8087),
      ft = Bt(41927),
      Kt = Bt(43977);
    const Zt = Kt.Kb / 4,
      Xt = Kt.r.PlaySound,
      Qt = Kt.r.SoundReset,
      wt = Wt._.ReplayFailed,
      ht = Wt._.RecorderEvent;
    class Ot {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = tt, this.memory = rt, this.audio = Bt, this.serverIds = new Int32Array(256).fill(Kt.ad), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Kt.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Kt.V(tt, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.o_(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(tt, rt) {
        const Bt = this.eventView();
        return new Uint8Array(Bt.buffer, Bt.byteOffset + tt, rt)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Kt.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return Kt.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const tt = this.apiView,
          rt = Kt.u.entRenderPtr(tt, 0),
          Bt = Kt.u.entVisPtr(tt, 0),
          kt = Kt.u.entCapacity(tt, 0);
        if (rt !== this.renderPtr || Bt !== this.visPtr || kt !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = rt, this.visPtr = Bt, this.capacity = kt, this.renderBuffer = this.buffer;
          const tt = this.memoryView(Float32Array, rt, kt * Zt, "the render array"),
            St = this.memoryView(Uint8Array, Bt, kt, "the visibility array");
          this.renderCapacity = tt && St ? kt : 0, this.render = tt && St ? tt : new Float32Array(0), this.vis = tt && St ? St : new Uint8Array(0)
        }
      }
      memoryView(tt, rt, Bt, kt) {
        try {
          return (0, ft.m)(tt, this.memory().buffer, rt, Bt, kt)
        } catch (St) {
          return this.keepCorruption(St), null
        }
      }
      memoryData(tt, rt, Bt, kt) {
        try {
          return (0, ft.d)(this.memory().buffer, tt, rt, Bt, kt)
        } catch (St) {
          return this.keepCorruption(St), null
        }
      }
      scratchData(tt, rt) {
        const Bt = this.scratch(),
          kt = this.scratchView;
        return (null === kt || void 0 === kt ? void 0 : kt.buffer) === this.memory().buffer && kt.byteOffset === Bt && kt.byteLength >= tt ? kt : (this.scratchView = this.memoryData(Bt, tt, 8, rt), this.scratchView)
      }
      reportCorruption(tt) {
        this.keepCorruption(new ft.b(tt))
      }
      keepCorruption(tt) {
        if (!(tt instanceof ft.b)) throw tt;
        this.corruption ??= tt
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(tt, rt, Bt) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: kt,
          len: St
        } = tt;
        this.eventsPtr = kt, this.eventsLen = St, this.eventsBuffer = null;
        const Nt = this.eventView();
        for (let Dt = 0; Dt < St;) {
          const tt = Nt.getUint32(Dt, !0),
            Bt = 65535 & tt,
            kt = tt >>> 16,
            St = Dt + Wt.Z;
          if (Bt === Kt.r.EntitySpawned) {
            var gt;
            if (kt !== Kt.Ob.BYTES) throw mt(Bt, Dt, kt);
            const tt = Kt.Ob.serverId(Nt, St);
            this.spawned(tt, Kt.Ob.index(Nt, St), Kt.Ob.kind(Nt, St)), null === (gt = rt.entityAdded) || void 0 === gt || gt.call(rt, tt)
          } else if ((Bt === Kt.r.ChunkSlot || Bt === Kt.r.EntityInfoChanged) && !(0, Kt.se)(Bt, Nt, St, kt, rt)) throw mt(Bt, Dt, kt);
          Dt = St + (0, Wt.Le)(kt)
        }
        try {
          var Lt;
          null === (Lt = rt.afterPrescan) || void 0 === Lt || Lt.call(rt), this.throwCorruption(), !Bt() && this.dispatch(tt, rt, Bt) && (this.throwCorruption(), this.applyListener(), void 0 !== tt.afterWalkMs && (tt.afterWalkMs = performance.now()), rt.afterWalk(tt.kind)), this.throwCorruption()
        } catch (Yt) {
          throw Yt instanceof ft.b && (this.corruption ??= Yt), Yt
        } finally {
          Bt() || null !== this.corruption || this.applyDespawns(St, rt)
        }
      }
      applyDespawns(tt, rt) {
        const Bt = this.eventView();
        for (let St = 0; St < tt;) {
          const tt = Bt.getUint32(St, !0),
            Nt = St + Wt.Z;
          if ((65535 & tt) === Kt.r.EntityDespawned && tt >>> 16 === Kt.Ob.BYTES) {
            const tt = Kt.Ob.serverId(Bt, Nt);
            var kt;
            if (this.despawned(tt, Kt.Ob.index(Bt, Nt))) null === (kt = rt.entityRemoved) || void 0 === kt || kt.call(rt, tt)
          }
          St = Nt + (0, Wt.Le)(tt >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(tt, rt, Bt) {
        const {
          len: kt,
          net: St,
          netOffsets: Nt
        } = tt;
        let gt = this.eventView(),
          Lt = 0;
        const Yt = rt.netBatch;
        for (let Ot = 0; Ot < kt;) {
          const tt = gt.getUint32(Ot, !0),
            jt = 65535 & tt,
            Pt = tt >>> 16,
            ct = Ot + Wt.Z,
            yt = Lt < St.length && Nt[Lt] === Ot;
          if (yt && null !== Yt && void 0 !== Yt && Yt.joins(St[Lt])) {
            const tt = Lt;
            let Dt = ct + (0, Wt.Le)(Pt);
            for (Lt++; Dt < kt && Lt < St.length && Nt[Lt] === Dt && Yt.joins(St[Lt]);) Dt += Wt.Z + (0, Wt.Le)(gt.getUint32(Dt, !0) >>> 16), Lt++;
            const dt = Lt;
            if (Yt.run((() => {
                for (let kt = tt; kt < dt && !Bt(); kt++) rt.netEvent(St[kt])
              })), Bt()) return !1;
            gt = this.eventView(), Ot = Dt;
            continue
          }
          let Ft = !1;
          if (yt) rt.netEvent(St[Lt]), Lt++, Ft = !0;
          else if (jt === Wt._.LocalPlayerBound) {
            var Dt;
            if (Pt !== Wt.Ib) throw mt(jt, Ot, Pt);
            null === (Dt = rt.localPlayerBound) || void 0 === Dt || Dt.call(rt, gt.getInt32(ct, !0)), Ft = !0
          } else if (jt === Wt._.LocalHurt) {
            var dt;
            if (Pt !== Wt.Hb) throw mt(jt, Ot, Pt);
            null === (dt = rt.localHurt) || void 0 === dt || dt.call(rt, gt.getInt32(ct, !0), gt.getFloat32(ct + 4, !0), gt.getUint32(ct + 8, !0)), Ft = !0
          } else if (jt === Wt._.AttackHit) {
            var xt;
            if (Pt !== Wt.l) throw mt(jt, Ot, Pt);
            const tt = gt.getFloat32(ct, !0),
              Bt = gt.getFloat32(ct + 4, !0),
              kt = gt.getFloat32(ct + 8, !0),
              St = gt.getUint32(ct + 12, !0);
            null === (xt = rt.attackHit) || void 0 === xt || xt.call(rt, tt, Bt, kt, 0 !== (St & Wt.w.Crit), 0 !== (St & Wt.w.HitSelf))
          } else if (jt === Wt._.PhysicsType) {
            var nt;
            if (Pt !== Wt.jc) throw mt(jt, Ot, Pt);
            null === (nt = rt.physicsType) || void 0 === nt || nt.call(rt, gt.getUint32(ct, !0), gt.getInt32(ct + 4, !0)), Ft = !0
          } else if (jt === Wt._.VehicleEffect) {
            var Ut;
            const tt = bt(gt, ct, Pt);
            if (null === tt) throw mt(jt, Ot, Pt);
            null === (Ut = rt.vehicleEffect) || void 0 === Ut || Ut.call(rt, tt.op, tt.name, tt.icon, tt.level, tt.durationMs), Ft = !0
          } else if (jt === Wt._.ZoomChanged) {
            var Mt;
            if (Pt !== Wt.ke) throw mt(jt, Ot, Pt);
            null === (Mt = rt.zoomChanged) || void 0 === Mt || Mt.call(rt, gt.getFloat32(ct, !0), gt.getUint8(ct + 4)), Ft = !0
          } else if (jt === Wt._.ZoomDisabled) {
            var it;
            if (0 !== Pt) throw mt(jt, Ot, Pt);
            null === (it = rt.zoomDisabled) || void 0 === it || it.call(rt), Ft = !0
          } else if (jt === Wt._.BhopDisabled) {
            var ft;
            if (0 !== Pt) throw mt(jt, Ot, Pt);
            null === (ft = rt.bhopDisabled) || void 0 === ft || ft.call(rt), Ft = !0
          } else if (jt === Wt._.GameCamera) {
            var Zt;
            null === (Zt = rt.gameCamera) || void 0 === Zt || Zt.call(rt, new Uint8Array(gt.buffer, gt.byteOffset + ct, Pt).slice()), Ft = !0
          } else if (jt === Kt.r.ChunkSlot || jt === Kt.r.EntityInfoChanged);
          else if (jt >= Xt && jt <= Qt) {
            if (this.audio && !this.audio.onAudioEvent(jt, gt, ct, Pt)) throw mt(jt, Ot, Pt)
          } else if (jt >= wt && jt <= ht) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(jt, gt, ct, Pt)) throw mt(jt, Ot, Pt);
              Ft = !0
            }
          } else if (jt >= Kt.md && jt <= Kt.nd && jt !== Wt._.EnvLighting) {
            if (!(0, Kt.se)(jt, gt, ct, Pt, rt)) throw mt(jt, Ot, Pt);
            Ft = !0
          }
          if (Ft) {
            if (Bt()) return !1;
            gt = this.eventView()
          }
          Ot = ct + (0, Wt.Le)(Pt)
        }
        return !Bt()
      }
      applyListener() {
        var tt;
        if (!this.audio) return;
        const rt = Kt.u.audioViewPtr(this.apiView, 0),
          Bt = this.memory().buffer;
        let kt = this.audioView;
        (null === (tt = kt) || void 0 === tt ? void 0 : tt.buffer) === Bt && kt.byteOffset === rt || (kt = (0, ft.d)(Bt, rt, Kt.w.BYTES, 8, "the audio view"), this.audioView = kt), kt && this.audio.applyListener(kt)
      }
      indexOf(tt) {
        return this.indexById.get("number" === typeof tt ? tt : +tt)
      }
      isLocal(tt) {
        return tt !== Kt.ad && tt === Kt.u.localId(this.apiView, 0)
      }
      wZ(tt) {
        const rt = [0, 0, 0];
        return this.readPosition("number" === typeof tt ? tt : +tt, rt) ? rt : null
      }
      readPosition(tt, rt) {
        const Bt = this.apiView;
        if (void 0 !== this.indexById.get(tt) && this.isLocal(tt)) {
          for (let tt = 0; tt < 3; tt++) rt[tt] = Kt.u.localPos(Bt, 0, tt);
          return !0
        }
        return this.readDrawnPosition(tt, rt)
      }
      readDrawnPosition(tt, rt) {
        const Bt = this.apiView,
          kt = this.indexById.get(tt);
        if (void 0 === kt || kt >= this.renderCapacity) return rt[0] = rt[1] = rt[2] = NaN, !1;
        const St = kt * Zt;
        for (let Nt = 0; Nt < 3; Nt++) rt[Nt] = this.render[St + Nt] + Kt.u.origin(Bt, 0, Nt);
        return !0
      }
      checkValid(tt) {
        return void 0 !== this.indexOf(tt)
      }
      isAlive(tt) {
        const rt = this.indexOf(tt);
        if (void 0 === rt) return null;
        if (this.ensureViews(), rt >= this.renderCapacity) return null;
        const Bt = this.vis[rt];
        return 0 === Bt ? null : 0 !== (Bt & Kt.qe.Alive)
      }
      getEntityType(tt) {
        const rt = this.indexOf(tt);
        return void 0 === rt ? this.isLocal("number" === typeof tt ? tt : +tt) ? "Player" : null : Pt(this.kinds[rt])
      }
      spawned(tt, rt, Bt) {
        if (rt >= 1048576) throw new ft.b(`entity ${tt} spawned at index ${rt}`);
        this.ensureIndex(rt), this.serverIds[rt] === tt && null !== this.idStr[rt] || (this.idStr[rt] = String(tt)), this.serverIds[rt] = tt, this.kinds[rt] = Bt, this.indexById.set(tt, rt)
      }
      despawned(tt, rt) {
        let Bt = !1;
        return this.indexById.get(tt) === rt && (this.indexById.delete(tt), Bt = !0), rt < this.serverIds.length && this.serverIds[rt] === tt && (this.serverIds[rt] = Kt.ad, this.kinds[rt] = 0, this.idStr[rt] = null), Bt
      }
      ensureIndex(tt) {
        const rt = this.serverIds.length;
        if (tt < rt) return;
        let Bt = 2 * rt;
        for (; Bt <= tt;) Bt *= 2;
        const kt = new Int32Array(Bt).fill(Kt.ad);
        kt.set(this.serverIds), this.serverIds = kt;
        const St = new Uint16Array(Bt);
        St.set(this.kinds), this.kinds = St;
        for (let Nt = rt; Nt < Bt; Nt++) this.idStr.push(null)
      }
      eventView() {
        const tt = this.memory().buffer;
        return tt !== this.eventsBuffer && (this.eventsBuffer = tt, this.events = new DataView(tt, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const tt = this.memory().buffer;
        this.buffer = tt, this.viewPtr < 0 && (this.viewPtr = this.core.vG()), this.view = new DataView(tt, this.viewPtr, Kt.u.BYTES), this.rereadDirectory()
      }
    }

    function jt(tt) {
      return tt >>> Kt.d === Kt.s.Item
    }

    function Pt(tt) {
      var rt, Bt;
      const kt = tt & Kt.e;
      switch (tt >>> Kt.d) {
        case Kt.s.Lifeform:
          return null !== (rt = nt.g[kt]) && void 0 !== rt ? rt : null;
        case Kt.s.Throwable:
          return null !== (Bt = it[kt]) && void 0 !== Bt ? Bt : null;
        case Kt.s.Mesh:
          return "Mesh";
        case Kt.s.Audio:
          return "AudioEntity";
        case Kt.s.Item:
          return "Item";
        default:
          return null
      }
    }
    const ct = new TextDecoder;

    function bt(tt, rt, Bt) {
      if (Bt < Wt.Kd.HEAD_BYTES) return null;
      const kt = tt.getUint32(rt, !0),
        St = tt.getUint32(rt + 20, !0),
        Nt = tt.getUint32(rt + 24, !0),
        gt = Wt.Kd.HEAD_BYTES + (0, Wt.Le)(St);
      if (kt !== Wt.Kd.UPDATE && kt !== Wt.Kd.REMOVE || St > Bt || gt + Nt > Bt) return null;
      const Lt = (Bt, kt) => ct.decode(new Uint8Array(tt.buffer, tt.byteOffset + rt + Bt, kt)),
        Yt = tt.getFloat64(rt + 12, !0);
      return {
        op: kt,
        level: tt.getFloat64(rt + 4, !0),
        durationMs: Number.isNaN(Yt) ? null : Yt,
        name: Lt(Wt.Kd.HEAD_BYTES, St),
        icon: Lt(gt, Nt)
      }
    }

    function mt(tt, rt, Bt) {
      return new ft.b(`event ${tt} at ${rt} of ${Bt} bytes`)
    }
    var yt = Bt(42701),
      Ft = Bt(778),
      pt = Bt(44066);
    var st = Bt(39084),
      Ct = Bt(42579),
      Vt = Bt(2589),
      Tt = Bt(13083),
      ut = Bt(44352),
      Jt = Bt(2525),
      At = Bt(42481);
    const qt = ["linear", "easeIn", "easeOut", "easeInOut"],
      zt = ["feet", "eye"],
      lt = ["movement", "camera", "cursor"],
      ot = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function et(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (tt === rt || Number.isNaN(tt) && Number.isNaN(rt)) return !0;
      if ("object" !== typeof tt || "object" !== typeof rt || null === tt || null === rt || Array.isArray(tt) !== Array.isArray(rt)) return !1;
      const kt = tt,
        St = rt;
      for (const Nt of new Set([...Object.keys(kt), ...Object.keys(St)]))
        if (!Bt.includes(Nt) && !et(kt[Nt], St[Nt])) return !1;
      return !0
    }
    const Ht = 1e4,
      vt = 10,
      It = 120,
      Gt = 128,
      Rt = 5e3,
      Et = 1e4,
      tr = 5e3,
      rr = 200,
      Br = 333,
      kr = 180,
      Sr = 64,
      Nr = 6e5,
      gr = 64,
      Lr = 128,
      Yr = 360,
      Dr = 90,
      dr = 1e6,
      xr = 1e-6,
      nr = -1,
      Ur = 2,
      Mr = "#000000";
    var ir = Bt(42745);

    function Wr(tt, rt, Bt, kt) {
      if (!(kt > 0)) return rt;
      const St = rt > tt ? Math.min(rt, tt + Bt / kt) : Math.max(rt, tt - Bt / kt);
      return Math.abs(rt - St) < 1e-9 ? rt : St
    }
    class fr {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.GK = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: Mr,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(tt) {
        !this.isGoingOut() && this.sinceTurnMs < Br ? this.waiting = {
          turn: "out",
          transition: tt
        } : (this.waiting = null, this.startOut(tt))
      }
      fadeIn(tt) {
        this.isGoingOut() ? this.sinceTurnMs < Br ? this.waiting = {
          turn: "in",
          minMs: tt
        } : (this.waiting = null, this.startIn(tt)) : this.waiting = null
      }
      advance(tt) {
        const rt = this.waiting;
        if (null === rt) return this.step(tt);
        const Bt = Br - this.sinceTurnMs;
        if (Bt > tt) return this.step(tt);
        const kt = this.step(Bt);
        return this.waiting = null, "out" === rt.turn ? this.startOut(rt.transition) : this.startIn(rt.minMs), this.step(tt - Bt) || kt
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(tt) {
        ("in" === this.phase || null === this.phase && this.clearMs < Br) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = tt.colour), this.outMs = tt.outMs, this.holdMs = tt.holdMs, this.inMs = tt.inMs
      }
      startIn(tt) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(tt, this.inMs)
      }
      step(tt) {
        const rt = this.screen;
        this.sinceTurnMs += tt, null === this.phase && (this.clearMs += tt);
        let Bt = !1,
          kt = tt;
        if ("out" === this.phase) {
          const St = (1 - rt.alpha) * this.outMs;
          if (rt.alpha = Wr(rt.alpha, 1, tt, this.outMs), rt.alpha < 1) return !1;
          this.phase = "hold", this.GK = 0, kt = Math.max(0, tt - St), Bt = !0
        }
        let St = tt;
        if ("hold" === this.phase) {
          this.GK += kt;
          const tt = Math.min(this.GK - this.holdMs, this.sinceTurnMs - Br);
          if (tt < 0 || Bt) return Bt;
          this.phase = "in", this.sinceTurnMs = tt, St = tt
        }
        return "in" === this.phase && (rt.alpha = Wr(rt.alpha, 0, St, this.inMs), rt.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Bt
      }
    }
    const Kr = {
      pC: 0,
      uC: 0
    };

    function Zr(tt, rt) {
      return rt[0] = tt[0], rt[1] = tt[1], rt[2] = tt[2], rt
    }

    function Xr(tt, rt) {
      return Zr(tt.position, rt.position), rt.heading = tt.heading, rt.pitch = tt.pitch, rt.fov = tt.fov, rt
    }

    function Qr(tt, rt) {
      return Array.isArray(tt) && tt.length === rt && tt.every(Number.isFinite)
    }

    function wr(tt) {
      return Qr(tt.position, 3) && Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) && Number.isFinite(tt.fov)
    }
    const hr = qt,
      Or = lt,
      jr = zt;

    function Pr(tt, rt, Bt, kt) {
      return Number.isFinite(tt) ? Math.min(Bt, Math.max(rt, tt)) : kt
    }

    function cr(tt, rt, Bt) {
      return void 0 !== tt && Number.isFinite(tt) ? Math.min(Bt, Math.max(rt, tt)) : void 0
    }

    function br(tt) {
      const rt = dr;
      return [Math.min(rt, Math.max(-rt, tt[0])), Math.min(rt, Math.max(-rt, tt[1])), Math.min(rt, Math.max(-rt, tt[2]))]
    }

    function mr(tt) {
      return "string" === typeof tt ? tt : Qr(tt, 3) ? br(tt) : void 0
    }
    const yr = new RegExp("^-[1-9][0-9]*$");

    function Fr(tt) {
      return "string" === typeof tt && yr.test(tt)
    }

    function pr(tt) {
      const rt = [];
      if (!Array.isArray(tt)) return rt;
      for (const Bt of tt.slice(0, gr)) {
        const tt = mr(Bt);
        void 0 === tt || "string" === typeof tt && !Fr(tt) || rt.push(tt)
      }
      return rt
    }

    function ar(tt) {
      if (!Qr(tt, 3)) return;
      const rt = Math.max(Math.abs(tt[0]), Math.abs(tt[1]), Math.abs(tt[2])),
        Bt = Math.hypot(tt[0] / rt, tt[1] / rt, tt[2] / rt);
      return 0 === rt || rt * Bt < xr ? void 0 : [tt[0] / rt / Bt, tt[1] / rt / Bt, tt[2] / rt / Bt]
    }

    function sr(tt) {
      if (void 0 !== tt) return "string" === typeof tt ? hr.includes(tt) ? tt : void 0 : Qr(tt, 4) ? [Pr(tt[0], 0, 1, 0), Pr(tt[1], nr, Ur, 0), Pr(tt[2], 0, 1, 1), Pr(tt[3], nr, Ur, 1)] : "linear"
    }

    function Cr(tt) {
      if (tt) return {
        maxYaw: Pr(tt.maxYaw, 0, kr, 0),
        maxPitch: Pr(tt.maxPitch, 0, kr, 0),
        returnMs: cr(tt.returnMs, 0, Et)
      }
    }
    const Vr = new RegExp("^#[0-9a-fA-F]{6}$");

    function Tr(tt) {
      var rt;
      if ("object" !== typeof tt || null === tt) return;
      const Bt = tr,
        kt = rr;
      return {
        colour: "string" === typeof tt.colour && Vr.test(tt.colour) ? tt.colour : Mr,
        outMs: Pr(tt.outMs, kt, Bt, kt),
        holdMs: Pr(null !== (rt = tt.holdMs) && void 0 !== rt ? rt : 0, 0, Bt, 0),
        inMs: Pr(tt.inMs, kt, Bt, kt)
      }
    }

    function ur(tt) {
      return !0 === tt || void 0
    }

    function Jr(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const rt = tt.lookAt;
      return Number.isFinite(tt.timeMs) && Qr(tt.position, 3) && (void 0 === rt || "string" === typeof rt || Qr(rt, 3))
    }

    function Ar(tt) {
      return {
        ...tt,
        timeMs: Pr(tt.timeMs, 0, Nr, 0),
        position: br(tt.position),
        lookAt: mr(tt.lookAt),
        lookDirection: ar(tt.lookDirection),
        fov: cr(tt.fov, vt, It),
        easing: sr(tt.easing)
      }
    }

    function qr(tt) {
      const rt = [];
      if (!Array.isArray(tt)) return rt;
      for (const Bt of tt.slice(0, Sr)) {
        if (!Jr(Bt)) continue;
        const tt = Ar(Bt);
        (0 === rt.length || tt.timeMs > rt[rt.length - 1].timeMs) && rt.push(tt)
      }
      return rt
    }
    var zr = Bt(42751),
      lr = Bt(42408);

    function or(tt, rt) {
      for (let Bt = 0; Bt < rt.length; Bt++) rt[Bt] = tt[Bt]
    }

    function er(tt, rt) {
      var Bt;
      return null !== (Bt = tt.fov) && void 0 !== Bt ? Bt : rt.getDefaultFov()
    }

    function Hr(tt, rt, Bt, kt, St) {
      const Nt = 2 / kt,
        gt = Math.exp(-Nt * St);
      for (let Lt = 0; Lt < tt.length; Lt++) {
        const kt = tt[Lt] - Bt[Lt],
          Yt = (rt[Lt] + Nt * kt) * St;
        tt[Lt] = Bt[Lt] + (kt + Yt) * gt, rt[Lt] = (rt[Lt] - Nt * Yt) * gt
      }
    }
    class vr {
      constructor(tt, rt, Bt, kt) {
        var St, Nt, gt, Lt, Yt;
        this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.mF = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, At.B)((0, Jt.h)(null !== (St = tt.viewHeading) && void 0 !== St ? St : 0)),
          pitch: (0, At.n)((0, Jt.h)(null !== (Nt = tt.viewElevation) && void 0 !== Nt ? Nt : 45))
        }, this.closestDistance = null !== (gt = tt.closestDistance) && void 0 !== gt ? gt : Math.min(6, null !== (Lt = tt.furthestDistance) && void 0 !== Lt ? Lt : 1 / 0), this.furthestDistance = null !== (Yt = tt.furthestDistance) && void 0 !== Yt ? Yt : Math.max(64, this.closestDistance);
        const Dt = (0, At.k)(this.base.heading, this.base.pitch, this.forward),
          dt = kt.position,
          xt = this.closestDistance;
        this.goal = [dt[0] + Dt[0] * xt, dt[1] + Dt[1] * xt, dt[2] + Dt[2] * xt, xt, this.base.heading, this.base.pitch]
      }
      update(tt, rt, Bt) {
        var kt, St;
        this.placeGoal(null !== (kt = this.settings.fov) && void 0 !== kt ? kt : this.Nn.getBaseFov()), this.goal[4] = (0, At.G)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Nt = null !== (St = this.settings.smoothMs) && void 0 !== St ? St : 400;
        !this.started || Nt < 1 ? (or(this.goal, this.smoothed), this.mF.fill(0), this.started = !0) : Hr(this.smoothed, this.mF, this.goal, Nt, tt), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, At.n)(this.smoothed[5]), rt.apply(this.angles, Bt);
        const gt = (0, At.k)(Bt.heading, Bt.pitch, this.forward);
        for (let Lt = 0; Lt < 3; Lt++) Bt.position[Lt] = this.smoothed[Lt] - gt[Lt] * this.smoothed[3];
        Bt.fov = er(this.settings, this.Nn)
      }
      continueFrom(tt) {
        tt instanceof vr && (or(tt.goal, this.goal), or(tt.smoothed, this.smoothed), or(tt.mF, this.mF), this.framedTargets = tt.framedTargets, this.started = tt.started)
      }
      reset() {
        this.mF.fill(0), this.started = !1
      }
      placeGoal(tt) {
        var rt;
        let Bt = 0;
        for (const Dt of this.settings.targets) {
          const tt = this.targets.currentAimPoint(Dt);
          tt && Zr(tt, this.pointAt(Bt++))
        }
        if (Bt > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const tt = this.targets.aimPoint(this.Nn.localPlayerId);
          tt && Zr(tt, this.pointAt(Bt++))
        }
        const kt = this.goal;
        if (0 === Bt) return void(kt[3] = this.withinDistances(kt[3]));
        for (let Dt = 0; Dt < 3; Dt++) {
          let tt = 1 / 0,
            rt = -1 / 0;
          for (let kt = 0; kt < Bt; kt++) tt = Math.min(tt, this.points[kt][Dt]), rt = Math.max(rt, this.points[kt][Dt]);
          kt[Dt] = (tt + rt) / 2
        }
        let St = 0;
        for (let Dt = 0; Dt < Bt; Dt++) {
          const tt = this.points[Dt];
          St = Math.max(St, Math.hypot(tt[0] - kt[0], tt[1] - kt[1], tt[2] - kt[2]))
        }
        const Nt = Math.tan((0, Jt.h)(tt) / 2),
          gt = Math.atan(Nt * (!0 === this.settings.letterbox ? lr.g : 1)),
          Lt = Math.atan(Nt * this.Nn.getAspectRatio()),
          Yt = (St + (null !== (rt = this.settings.padding) && void 0 !== rt ? rt : 2)) / Math.sin(Math.min(gt, Lt));
        kt[3] = this.withinDistances(Yt)
      }
      withinDistances(tt) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, tt))
      }
      pointAt(tt) {
        return tt === this.points.length && this.points.push([0, 0, 0]), this.points[tt]
      }
    }
    class Ir {
      constructor(tt) {
        this.limits = tt, this.yawOffset = 0, this.pitchOffset = 0, this.oV = 0, this.pointedAt = null
      }
      continueFrom(tt) {
        this.limits && (this.yawOffset = tt.yawOffset, this.pitchOffset = tt.pitchOffset, this.oV = tt.oV)
      }
      update(tt, rt) {
        const Bt = this.limits;
        if (!Bt) return;
        const kt = Number.isFinite(rt.pC) ? rt.pC : 0,
          St = Number.isFinite(rt.uC) ? rt.uC : 0;
        if (rt.pointedAt) this.oV = 0, this.pointedAt = {
          heading: rt.pointedAt.heading,
          pitch: rt.pointedAt.pitch
        };
        else if (0 !== kt || 0 !== St) this.oV = 0, this.yawOffset += kt, this.pitchOffset += St;
        else {
          const rt = Math.max(0, this.oV + tt - 200) - Math.max(0, this.oV - 200);
          if (this.oV += tt, void 0 !== Bt.returnMs && rt > 0) {
            const tt = Bt.returnMs > 0 ? Math.exp(-3 * rt / Bt.returnMs) : 0;
            this.yawOffset *= tt, this.pitchOffset *= tt
          }
        }
        this.clampOffsets(Bt)
      }
      clampOffsets(tt) {
        if (tt.maxYaw >= 180) this.yawOffset = (0, At.F)(0, this.yawOffset);
        else {
          const rt = (0, Jt.h)(tt.maxYaw);
          this.yawOffset = Math.max(-rt, Math.min(rt, this.yawOffset))
        }
        const rt = (0, Jt.h)(tt.maxPitch);
        this.pitchOffset = Math.max(-rt, Math.min(rt, this.pitchOffset))
      }
      apply(tt, rt) {
        this.pointedAt && this.limits && (this.yawOffset = (0, At.F)(tt.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - tt.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Bt = (0, At.n)(tt.pitch + this.pitchOffset);
        this.pitchOffset = Bt - tt.pitch, rt.heading = (0, At.B)(tt.heading + this.yawOffset), rt.pitch = Bt
      }
      unapply(tt, rt) {
        rt.heading = (0, At.B)(tt.heading - this.yawOffset), rt.pitch = (0, At.n)(tt.pitch - this.pitchOffset)
      }
    }
    const Gr = 1e-6;

    function Rr(tt) {
      return Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1] + tt[2] * tt[2])
    }

    function Er(tt, rt, Bt, kt, St) {
      const Nt = St * St,
        gt = Nt * St;
      return (2 * gt - 3 * Nt + 1) * tt + (gt - 2 * Nt + St) * rt + (-2 * gt + 3 * Nt) * Bt + (gt - Nt) * kt
    }

    function tB(tt, rt, Bt, kt, St) {
      const Nt = St * St;
      return (6 * Nt - 6 * St) * tt + (3 * Nt - 4 * St + 1) * rt + (-6 * Nt + 6 * St) * Bt + (3 * Nt - 2 * St) * kt
    }

    function rB(tt, rt) {
      const Bt = rt[0] - tt[0],
        kt = rt[1] - tt[1],
        St = rt[2] - tt[2];
      return Math.sqrt(Bt * Bt + kt * kt + St * St)
    }

    function BB(tt, rt, Bt, kt, St, Nt) {
      for (let gt = 0; gt < 3; gt++) Nt[gt] = St ? tt[gt] * kt : Bt[gt] - rt[gt];
      return St && function(tt, rt) {
        const Bt = Rr(tt);
        if (Bt > rt) {
          const kt = rt / Bt;
          tt[0] *= kt, tt[1] *= kt, tt[2] *= kt
        }
      }(Nt, 3 * rB(rt, Bt)), Nt
    }

    function kB(tt, rt, Bt, kt) {
      for (let St = 0; St < 3; St++) kt[St] = 6 * (rt[St] - tt[St]) - 2 * Bt[St];
      if (Rr(kt) < Gr)
        for (let St = 0; St < 3; St++) kt[St] = rt[St] - tt[St];
      return kt
    }

    function SB(tt, rt) {
      return [2 * rt[0] - tt[0], 2 * rt[1] - tt[1], 2 * rt[2] - tt[2]]
    }

    function NB(tt, rt, Bt, kt, St, Nt, gt) {
      if (!Nt && !gt) return 0;
      const Lt = Nt ? tt : 2 * rt - Bt,
        Yt = gt ? Bt : 2 * rt - tt,
        Dt = Nt ? kt : St,
        dt = gt ? St : kt,
        xt = (rt - Lt) / Dt,
        nt = (Yt - rt) / dt;
      if (xt * nt <= 0) return 0;
      const Ut = (Yt - Lt) / (Dt + dt),
        Mt = 3 * Math.min(Math.abs(xt), Math.abs(nt));
      return Math.max(-Mt, Math.min(Mt, Ut))
    }

    function gB(tt, rt, Bt, kt, St, Nt, gt) {
      const {
        u: Lt,
        segmentMs: Yt
      } = tt;
      if (!tt.curved) return Bt + (kt - Bt) * Lt;
      return Er(Bt, NB(rt, Bt, kt, tt.beforeMs, Yt, Nt, !0) * Yt, kt, NB(Bt, kt, St, Yt, tt.afterMs, !0, gt) * Yt, Lt)
    }

    function LB(tt) {
      return Math.abs(tt.pitch) >= At.e
    }
    class YB {
      constructor(tt, rt, Bt, kt, St) {
        this.nodes = tt, this.prevNodes = Bt, this.nextNodes = kt, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = tt.map(((tt, Bt) => this.nodeTangent(rt, St, Bt)))
      }
      sample(tt, rt, Bt) {
        const {
          index: kt,
          toIndex: St,
          segmentMs: Nt,
          curved: gt
        } = tt, Lt = this.fromAngles, Yt = this.toAngles, Dt = this.nodeAngles(kt, Bt.position, rt, Lt), dt = this.nodeAngles(St, Bt.position, rt, Yt);
        if (Nt > 0 && "aim" !== Dt && "aim" !== dt && this.liveTangent(tt, Lt)) return Bt.heading = (0, At.B)(Lt.heading), void(Bt.pitch = Lt.pitch);
        if ("none" === Dt && "none" === dt) return;
        !gt && Nt > 0 && ("tangent" === Dt && this.liveTangent(tt, Lt), "tangent" === dt && this.liveTangent(tt, Yt)), "none" === Dt ? (0, At.r)(Yt, Lt) : "none" === dt && (0, At.r)(Lt, Yt);
        const xt = gt && tt.beforeIndex >= 0 && "none" !== this.nodeAngles(tt.beforeIndex, Bt.position, rt, this.beforeAngles),
          nt = gt && tt.afterIndex >= 0 && "none" !== this.nodeAngles(tt.afterIndex, Bt.position, rt, this.afterAngles),
          Ut = (0, At.G)(Lt.heading, Yt.heading),
          Mt = gB(tt, xt ? (0, At.G)(Lt.heading, this.beforeAngles.heading) : 0, Lt.heading, Ut, nt ? (0, At.G)(Ut, this.afterAngles.heading) : 0, xt, nt);
        Bt.heading = (0, At.B)(Mt), Bt.pitch = (0, At.n)(gB(tt, this.beforeAngles.pitch, Lt.pitch, Yt.pitch, this.afterAngles.pitch, xt, nt))
      }
      nodeAngles(tt, rt, Bt, kt) {
        const St = this.rawNodeAngles(tt, rt, Bt, kt);
        return "none" !== St && LB(kt) && !this.borrowHeading(this.prevNodes[tt], rt, Bt, kt) && this.borrowHeading(this.nextNodes[tt], rt, Bt, kt), St
      }
      borrowHeading(tt, rt, Bt, kt) {
        const St = this.borrowedAngles;
        return !(tt < 0 || "none" === this.rawNodeAngles(tt, rt, Bt, St) || LB(St)) && (kt.heading = St.heading, !0)
      }
      rawNodeAngles(tt, rt, Bt, kt) {
        const St = this.nodes[tt].keyframe;
        if (St.lookDirection) return (0, At.t)(St.lookDirection, kt), "aim";
        if (void 0 !== St.lookAt) {
          const tt = Bt(St.lookAt);
          if (tt) return (0, At.x)(rt, tt, kt), "aim"
        }
        const Nt = this.tangents[tt];
        return Nt ? ((0, At.r)(Nt, kt), "tangent") : "none"
      }
      liveTangent(tt, rt) {
        const Bt = this.nodes[tt.index].position,
          kt = this.nodes[tt.toIndex].position,
          St = this.derivative;
        for (let Nt = 0; Nt < 3; Nt++) St[Nt] = tB(Bt[Nt], tt.fromTangent[Nt], kt[Nt], tt.toTangent[Nt], tt.u);
        return Rr(St) > 1e-9 ? ((0, At.t)(St, rt), !0) : !(rB(Bt, kt) < Gr) && ((0, At.t)(kB(Bt, kt, tt.u < .5 ? tt.toTangent : tt.fromTangent, St), rt), !0)
      }
      nodeTangent(tt, rt, Bt) {
        var kt;
        const St = tt[Bt];
        if (Rr(St) > 1e-9) return (0, At.t)(St, {
          heading: 0,
          pitch: 0
        });
        const Nt = null !== (kt = this.restDirectionTo(Bt, Bt + 1, tt, rt)) && void 0 !== kt ? kt : this.restDirectionTo(Bt, Bt - 1, tt, rt);
        return Nt ? (0, At.t)(Nt, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(tt, rt, Bt, kt) {
        const St = this.nodes[tt],
          Nt = this.nodes[rt];
        if (!Nt || rB(St.position, Nt.position) < Gr) return null;
        const [gt, Lt] = rt > tt ? [St, Nt] : [Nt, St], Yt = BB(Bt[rt], gt.position, Lt.position, Lt.timeMs - gt.timeMs, kt, [0, 0, 0]);
        return kB(gt.position, Lt.position, Yt, [0, 0, 0])
      }
    }

    function DB(tt, rt) {
      const Bt = tt.lookDirection || rt.lookDirection ? function(tt, rt) {
        if (!tt || !rt) return tt === rt;
        const Bt = Rr(tt),
          kt = Rr(rt);
        return Math.hypot(tt[0] / Bt - rt[0] / kt, tt[1] / Bt - rt[1] / kt, tt[2] / Bt - rt[2] / kt) < Gr
      }(tt.lookDirection, rt.lookDirection) : (kt = tt.lookAt, St = rt.lookAt, "object" !== typeof kt || "object" !== typeof St ? kt === St : rB(kt, St) < Gr);
      var kt, St;
      return rB(tt.position, rt.position) < Gr && tt.fov === rt.fov && Bt
    }
    class dB {
      constructor(tt, rt, Bt) {
        if (this.smooth = rt, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === tt.length) throw new Error("A camera path needs at least one keyframe");
        for (let gt = 1; gt < tt.length; gt++)
          if (!(tt[gt].timeMs > tt[gt - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = tt.map((tt => {
          var rt;
          return {
            timeMs: tt.timeMs,
            position: [...tt.position],
            keyframe: tt,
            easing: (0, ir.m)(null !== (rt = tt.easing) && void 0 !== rt ? rt : "linear")
          }
        }));
        const kt = this.nodes[0],
          St = this.nodes[this.nodes.length - 1],
          Nt = Bt && this.nodes.length > 1;
        Nt && !DB(kt.keyframe, St.keyframe) && this.nodes.push({
          ...kt,
          timeMs: St.timeMs + (St.timeMs - kt.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Nt ? this.nodes[this.nodes.length - 1].timeMs - kt.timeMs : 0, this.prevNodes = this.nodes.map(((tt, rt) => this.neighbour(rt, -1))), this.nextNodes = this.nodes.map(((tt, rt) => this.neighbour(rt, 1))), this.prevGaps = this.prevNodes.map(((tt, rt) => tt >= 0 ? this.gapMs(rt, -1) : 0)), this.nextGaps = this.nextNodes.map(((tt, rt) => tt >= 0 ? this.gapMs(rt, 1) : 0)), this.velocities = this.nodes.map(((tt, rt) => {
          const Bt = this.prevNodes[rt],
            kt = this.nextNodes[rt];
          return function(tt, rt, Bt, kt, St, Nt) {
            if (Nt[0] = 0, Nt[1] = 0, Nt[2] = 0, !tt && !Bt) return Nt;
            const gt = null !== tt && void 0 !== tt ? tt : SB(null !== Bt && void 0 !== Bt ? Bt : rt, rt),
              Lt = null !== Bt && void 0 !== Bt ? Bt : SB(null !== tt && void 0 !== tt ? tt : rt, rt),
              Yt = tt ? kt : St,
              Dt = Bt ? St : kt,
              dt = rB(gt, rt),
              xt = rB(rt, Lt);
            if (dt < Gr || xt < Gr) return Nt;
            const nt = Math.sqrt(dt),
              Ut = Math.sqrt(xt),
              Mt = (nt + Ut) / (Yt + Dt);
            for (let it = 0; it < 3; it++) {
              const tt = (rt[it] - gt[it]) / nt - (Lt[it] - gt[it]) / (nt + Ut) + (Lt[it] - rt[it]) / Ut;
              Nt[it] = tt * Mt
            }
            return Nt
          }(Bt >= 0 ? this.nodes[Bt].position : null, tt.position, kt >= 0 ? this.nodes[kt].position : null, this.prevGaps[rt], this.nextGaps[rt], [0, 0, 0])
        })), this.aim = new YB(this.nodes, this.velocities, this.prevNodes, this.nextNodes, rt)
      }
      sample(tt, rt, Bt, kt) {
        const St = this.findSegment(this.pathTime(tt));
        this.samplePosition(St, kt.position), this.aim.sample(St, rt, kt);
        const {
          beforeIndex: Nt,
          afterIndex: gt
        } = St;
        kt.fov = gB(St, Nt >= 0 ? this.fovAt(Nt, Bt) : 0, this.fovAt(St.index, Bt), this.fovAt(St.toIndex, Bt), gt >= 0 ? this.fovAt(gt, Bt) : 0, Nt >= 0, gt >= 0)
      }
      pathTime(tt) {
        const rt = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || tt <= rt) return tt;
        const Bt = tt - rt;
        return rt + Bt - this.loopMs * Math.floor(Bt / this.loopMs)
      }
      findSegment(tt) {
        const rt = this.nodes,
          Bt = this.segment;
        let kt = Bt.index;
        for (tt < rt[kt].timeMs && (kt = 0); kt < rt.length - 2 && rt[kt + 1].timeMs <= tt;) kt++;
        const St = Math.min(kt + 1, rt.length - 1),
          Nt = rt[St].timeMs - rt[kt].timeMs;
        return Bt.index = kt, Bt.toIndex = St, Bt.segmentMs = Nt, Bt.u = Nt > 0 ? (0, ir.l)((tt - rt[kt].timeMs) / Nt, rt[kt].easing) : 1, Bt.curved = this.smooth && Nt > 0, Bt.beforeIndex = this.prevNodes[kt], Bt.afterIndex = this.nextNodes[St], Bt.beforeMs = this.prevGaps[kt], Bt.afterMs = this.nextGaps[St], Bt
      }
      samplePosition(tt, rt) {
        const {
          fromTangent: Bt,
          toTangent: kt,
          curved: St
        } = tt, Nt = this.nodes[tt.index].position, gt = this.nodes[tt.toIndex].position;
        BB(this.velocities[tt.index], Nt, gt, tt.segmentMs, St, Bt), BB(this.velocities[tt.toIndex], Nt, gt, tt.segmentMs, St, kt);
        const Lt = tt.u;
        for (let Yt = 0; Yt < 3; Yt++) rt[Yt] = St ? Er(Nt[Yt], Bt[Yt], gt[Yt], kt[Yt], Lt) : Nt[Yt] + (gt[Yt] - Nt[Yt]) * Lt
      }
      fovAt(tt, rt) {
        var Bt;
        return null !== (Bt = this.nodes[tt].keyframe.fov) && void 0 !== Bt ? Bt : rt
      }
      neighbour(tt, rt) {
        const Bt = this.nodes.length - 1,
          kt = tt + rt;
        return kt >= 0 && kt <= Bt ? kt : this.loopMs <= 0 || Bt < 2 ? -1 : kt < 0 ? Bt - 1 : 1
      }
      gapMs(tt, rt) {
        const Bt = this.nodes.length - 1;
        if (1 === rt) {
          const rt = tt === Bt ? 0 : tt;
          return this.nodes[rt + 1].timeMs - this.nodes[rt].timeMs
        }
        const kt = 0 === tt ? Bt : tt;
        return this.nodes[kt].timeMs - this.nodes[kt - 1].timeMs
      }
    }

    function xB(tt, rt, Bt) {
      return null !== Bt && Number.isFinite(Bt) ? (tt.set(rt, Bt), Bt) : tt.get(rt)
    }
    class nB {
      constructor(tt) {
        this.Nn = tt, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = rt => tt.getEntityPosition(rt), this.readAimPoint = rt => tt.getEntityAimPoint(rt)
      }
      aimPoint(tt) {
        return "string" !== typeof tt ? Qr(tt, 3) ? tt : null : this.resolve(tt, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(tt) {
        const rt = "string" === typeof tt ? this.Nn.getEntityAimPoint(tt) : tt;
        return rt && Qr(rt, 3) ? rt : null
      }
      feetPosition(tt) {
        return this.resolve(tt, this.readFeet, this.lastFeet)
      }
      heading(tt) {
        const rt = xB(this.lastHeadings, tt, this.Nn.getEntityHeading(tt));
        return void 0 !== rt ? rt : tt === this.Nn.localPlayerId ? 0 : this.heading(this.Nn.localPlayerId)
      }
      pitch(tt) {
        var rt;
        return null !== (rt = xB(this.lastPitches, tt, this.Nn.getEntityPitch(tt))) && void 0 !== rt ? rt : 0
      }
      lookHeading(tt) {
        var rt;
        return null !== (rt = xB(this.lastLookHeadings, tt, this.Nn.getEntityLookHeading(tt))) && void 0 !== rt ? rt : this.heading(tt)
      }
      resolve(tt, rt, Bt) {
        const kt = rt(tt);
        let St = Bt.get(tt);
        return kt && Qr(kt, 3) ? (St || (St = [0, 0, 0], Bt.set(tt, St)), St[0] = kt[0], St[1] = kt[1], St[2] = kt[2], St) : St || (tt === this.Nn.localPlayerId ? null : this.resolve(this.Nn.localPlayerId, rt, Bt))
      }
    }
    const UB = 20 * Math.PI / 180,
      MB = Math.cos(UB);
    class iB {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(tt, rt, Bt, kt) {
        this.advance(kt);
        const St = this.slice;
        tt < rt && (tt < this.nearest[St] || !this.holdsAlong(St, Bt)) && (this.nearest[St] = tt, this.nearestDir.set(Bt, 3 * St));
        let Nt = Math.min(tt, rt);
        for (let Yt = 0; Yt < 8; Yt++) this.nearest[Yt] < Nt && this.holdsAlong(Yt, Bt) && (Nt = this.nearest[Yt]);
        const gt = this.distance,
          Lt = gt < 0 || Nt <= gt ? Nt : Nt + (gt - Nt) * Math.exp(-kt / 150);
        return rt - Lt < .001 ? (this.reset(), rt) : (this.distance = Lt, Lt)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Htt(tt) {
        this.distance = tt.distance, this.nearest.set(tt.nearest), this.nearestDir.set(tt.nearestDir), this.slice = tt.slice, this.sliceLeftMs = tt.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(tt, rt) {
        const Bt = 3 * tt;
        return rt[0] * this.nearestDir[Bt] + rt[1] * this.nearestDir[Bt + 1] + rt[2] * this.nearestDir[Bt + 2] >= MB
      }
      advance(tt) {
        if (tt >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= tt; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function WB(tt) {
      return {
        heading: tt.heading,
        pitch: tt.pitch
      }
    }

    function fB(tt, rt) {
      Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) || (0, At.r)(rt, tt)
    }

    function KB(tt, rt, Bt, kt, St) {
      if (rt) return void(0, At.t)(rt, St);
      const Nt = kt.aimPoint(Bt);
      Nt && (0, At.x)(tt, Nt, St)
    }
    class ZB {
      constructor(tt, rt, Bt, kt) {
        this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.base = WB(kt)
      }
      update(tt, rt, Bt) {
        var kt;
        const St = this.settings;
        Zr(St.position, Bt.position), KB(St.position, St.lookDirection, null !== (kt = St.lookAt) && void 0 !== kt ? kt : this.Nn.localPlayerId, this.targets, this.base), rt.apply(this.base, Bt), Bt.fov = er(St, this.Nn)
      }
      continueFrom(tt) {
        tt instanceof ZB && (0, At.r)(tt.base, this.base)
      }
      reset(tt) {
        fB(this.base, tt)
      }
    }
    class XB {
      constructor(tt, rt, Bt, kt) {
        this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.mF = [0, 0, 0], this.started = !1, this.pull = new iB, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new zr.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = WB(kt), this.goal = [...kt.position]
      }
      update(tt, rt, Bt, kt) {
        var St, Nt;
        const gt = this.settings,
          Lt = null !== (St = gt.target) && void 0 !== St ? St : this.Nn.localPlayerId,
          Yt = this.targets.feetPosition(Lt),
          Dt = "eye" === gt.anchor,
          dt = Dt && !gt.lookDirection && void 0 === gt.lookAt;
        this.drag.update(kt);
        let xt = !1;
        var nt, Ut;
        Yt && (xt = this.foundFeet && rB(this.lastFeet, Yt) > 32 + .1 * tt, Zr(Yt, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (nt = Dt ? this.targets.aimPoint(Lt) : null) && void 0 !== nt ? nt : Yt, Lt), dt || this.drag.orbit(this.goal, null !== (Ut = this.targets.aimPoint(Lt)) && void 0 !== Ut ? Ut : Yt));
        const Mt = null !== (Nt = gt.smoothMs) && void 0 !== Nt ? Nt : 0;
        !this.started || Mt < 1 || xt ? (Zr(this.goal, this.smoothed), this.mF.fill(0), this.started = !0) : Hr(this.smoothed, this.mF, this.goal, Mt, tt), xt && this.pull.reset(), Zr(this.smoothed, Bt.position);
        const it = !0 === gt.avoidTerrain ? this.pullIn(Lt, tt, Bt) : 1;
        let Wt = this.goal;
        if ("target" === gt.offsetSpace) Wt = Bt.position;
        else if (it < 1) {
          Wt = this.aimOrigin;
          for (let tt = 0; tt < 3; tt++) Wt[tt] = Bt.position[tt] + (this.goal[tt] - this.smoothed[tt]) * it
        }
        if (dt) {
          const rt = this.targets.lookHeading(Lt),
            Bt = this.targets.pitch(Lt),
            kt = 1 - Math.exp(-tt / 50),
            St = (0, At.B)(this.eyeHeading + (0, At.F)(this.eyeHeading, rt) * kt),
            Nt = this.eyePitch + (Bt - this.eyePitch) * kt,
            gt = Lt !== this.Nn.localPlayerId && Number.isFinite(St) && Number.isFinite(Nt) && !xt;
          this.eyeHeading = gt ? St : (0, At.B)(rt), this.eyePitch = gt ? Nt : Bt, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var ft;
          this.eyeHeading = NaN, this.eyePitch = NaN, KB(Wt, gt.lookDirection, null !== (ft = gt.lookAt) && void 0 !== ft ? ft : Lt, this.targets, this.base)
        }
        rt.apply(dt && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Bt), Bt.fov = er(gt, this.Nn)
      }
      continueFrom(tt) {
        tt instanceof XB && et(tt.settings.target, this.settings.target) && ((0, At.r)(tt.base, this.base), Zr(tt.goal, this.goal), Zr(tt.lastFeet, this.lastFeet), this.foundFeet = tt.foundFeet, Zr(tt.smoothed, this.smoothed), Zr(tt.mF, this.mF), this.started = tt.started, this.eyeHeading = tt.eyeHeading, this.eyePitch = tt.eyePitch, tt.settings.anchor === this.settings.anchor && this.drag.Htt(tt.drag), !0 === tt.settings.avoidTerrain && this.pull.Htt(tt.pull))
      }
      reset(tt) {
        fB(this.base, tt), this.mF.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(tt, rt, Bt) {
        const kt = this.targets.aimPoint(tt),
          St = Bt.position,
          Nt = kt ? rB(kt, St) : NaN;
        if (!kt || !(Nt > 0)) return this.pull.reset(), 1;
        const gt = this.toCamera;
        for (let Yt = 0; Yt < 3; Yt++) gt[Yt] = (St[Yt] - kt[Yt]) / Nt;
        const Lt = this.pull.update(function(tt, rt, Bt, kt) {
          const St = tt.raycastTerrain(rt, Bt, kt);
          return null !== St && Number.isFinite(St) ? Math.min(kt, Math.max(0, St - .2)) : kt
        }(this.Nn, kt, gt, Nt), Nt, gt, rt);
        if (Lt >= Nt) return 1;
        for (let Yt = 0; Yt < 3; Yt++) St[Yt] = kt[Yt] + gt[Yt] * Lt;
        return Lt / Nt
      }
      placeGoal(tt, rt) {
        const Bt = this.settings.offset;
        let kt = Bt[0],
          St = Bt[2];
        if ("target" === this.settings.offsetSpace) {
          const tt = this.targets.heading(rt),
            Nt = Math.cos(tt),
            gt = Math.sin(tt);
          kt = Bt[0] * Nt + Bt[2] * gt, St = -Bt[0] * gt + Bt[2] * Nt
        }
        this.goal[0] = tt[0] + kt, this.goal[1] = tt[1] + Bt[1], this.goal[2] = tt[2] + St
      }
    }
    class QB {
      constructor(tt, rt, Bt, kt) {
        var St, Nt;
        this.settings = tt, this.Nn = rt, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = tt.keyframes.length > 0 ? new dB(tt.keyframes, null === (St = tt.smooth) || void 0 === St || St, null !== (Nt = tt.loop) && void 0 !== Nt && Nt) : null, this.base = Xr(kt, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = tt => Bt.aimPoint(tt)
      }
      update(tt, rt, Bt) {
        this.elapsedMs += tt;
        const kt = er(this.settings, this.Nn);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, kt, this.base) : this.base.fov = kt, Zr(this.base.position, Bt.position), Bt.fov = this.base.fov, rt.apply(this.base, Bt)
      }
      continueFrom(tt) {
        tt instanceof QB && et(tt.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = tt.elapsedMs, Xr(tt.base, this.base))
      }
      reset(tt) {
        fB(this.base, tt), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function wB(tt, rt) {
      return function(tt, rt) {
        return et(tt, rt, ot)
      }(tt, rt)
    }
    class hB {
      constructor(tt, rt, Bt) {
        var kt;
        this.settings = tt, this.Nn = rt, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const St = null !== Bt && Bt.settings.mode === tt.mode,
          Nt = St ? Bt.pose : rt.getDefaultPose();
        this.pose = Xr(Nt, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = Xr(St ? Bt.lastGoodPose : Nt, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Ir(tt.playerLook), this.targets = null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.targets) && void 0 !== kt ? kt : new nB(rt);
        const gt = Xr(Nt, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        St && Bt.look.unapply(gt, gt), this.mode = function(tt, rt, Bt, kt) {
          switch (tt.mode) {
            case "fixed":
              return new ZB(tt, rt, Bt, kt);
            case "follow":
              return new XB(tt, rt, Bt, kt);
            case "path":
              return new QB(tt, rt, Bt, kt);
            case "frame":
              return new vr(tt, rt, Bt, kt)
          }
        }(tt, rt, this.targets, gt), St && (this.look.continueFrom(Bt.look), this.mode.continueFrom(Bt.mode))
      }
      update(tt, rt) {
        return this.look.update(tt, rt), this.mode.update(tt, this.look, this.pose, rt), wr(this.pose) ? Xr(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), Xr(this.lastGoodPose, this.pose), this.mode.reset(wr(this.lastGoodPose) ? this.lastGoodPose : this.Nn.getDefaultPose())), this.pose
      }
    }

    function OB(tt) {
      return [0, 0, tt[2], tt[3]]
    }
    class jB {
      constructor(tt) {
        this.Nn = tt, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new fr, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(tt) {
        const rt = function(tt) {
          if ("object" !== typeof tt || null === tt) return {
            mode: "default"
          };
          const rt = {
              blendInMs: cr(tt.blendInMs, 0, Ht),
              blendEasing: sr(tt.blendEasing),
              transition: Tr(tt.transition),
              letterbox: ur(tt.letterbox),
              hideHud: ur(tt.hideHud)
            },
            Bt = {
              mode: "default",
              ...rt
            };
          if ("default" === tt.mode || "fixed" === tt.mode && !Qr(tt.position, 3)) return Bt;
          const kt = {
            ...rt,
            fov: cr(tt.fov, vt, It),
            playerFacing: (St = tt.playerFacing, Or.includes(St) ? St : void 0),
            playerLook: Cr(tt.playerLook)
          };
          var St, Nt, gt;
          switch (tt.mode) {
            case "fixed":
              return {
                ...tt, ...kt, position: br(tt.position), lookAt: mr(tt.lookAt), lookDirection: ar(tt.lookDirection)
              };
            case "follow":
              return {
                ...tt, ...kt, target: "string" === typeof tt.target ? tt.target : void 0, anchor: (gt = tt.anchor, jr.includes(gt) ? gt : void 0), lookAt: mr(tt.lookAt), offset: (Nt = tt.offset, Array.isArray(Nt) ? [Pr(Nt[0], -Gt, Gt, 0), Pr(Nt[1], -Gt, Gt, 0), Pr(Nt[2], -Gt, Gt, 0)] : [0, 0, 0]), lookDirection: ar(tt.lookDirection), smoothMs: cr(tt.smoothMs, 0, Rt)
              };
            case "path":
              return {
                ...tt, ...kt, keyframes: qr(tt.keyframes)
              };
            case "frame":
              return {
                ...tt, ...kt, targets: pr(tt.targets), viewHeading: cr(tt.viewHeading, -Yr, Yr), viewElevation: cr(tt.viewElevation, 0, Dr), padding: cr(tt.padding, 0, Lr), closestDistance: cr(tt.closestDistance, 0, Lr), furthestDistance: cr(tt.furthestDistance, 0, Lr), smoothMs: cr(tt.smoothMs, 0, Rt)
              };
            default:
              return Bt
          }
        }(tt);
        if (et(rt, this.pending ? this.pending.settings : this.settings)) return;
        const Bt = wB(this.settings, rt);
        if (void 0 !== rt.transition && !Bt) return this.pending = {
          settings: rt,
          shot: "default" === rt.mode ? null : new hB(rt, this.Nn, null)
        }, void this.fade.fadeOut(rt.transition);
        const kt = null !== this.pending;
        this.pending = null, !kt && Bt || this.fade.fadeIn(rr), this.show(rt, !1)
      }
      show(tt, rt) {
        var Bt, kt;
        if (et(tt, this.settings)) return;
        const St = !rt && wB(this.settings, tt);
        this.settings = tt;
        const Nt = null !== this.blend && this.blend.elapsedMs > 0,
          gt = Xr(this.hasOutput ? this.output : this.Nn.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === tt.mode ? null : new hB(tt, this.Nn, rt ? null : this.shot), St) return;
        const Lt = rt || !this.shot && !this.hasOutput ? 0 : null !== (Bt = tt.blendInMs) && void 0 !== Bt ? Bt : 0;
        if (Lt <= 0) return void(this.blend = null);
        const Yt = (0, ir.m)(null !== (kt = tt.blendEasing) && void 0 !== kt ? kt : "easeInOut");
        this.blend = {
          from: gt,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Lt,
          easing: Nt ? OB(Yt) : Yt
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
      update(tt, rt) {
        const Bt = Number.isFinite(tt) && tt > 0 ? tt : 0;
        if (this.fade.advance(Bt) && null !== this.pending) {
          const {
            settings: tt
          } = this.pending;
          this.pending = null, this.show(tt, !0)
        }
        this.loadingPositions.length = 0;
        const kt = this.pending;
        if (null !== kt && void 0 !== kt && kt.shot) {
          const tt = "path" === kt.settings.mode ? 0 : Bt;
          this.noteLoadingPosition(kt.shot.update(tt, Kr).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const St = this.shot ? this.shot.update(Bt, rt) : this.Nn.getDefaultPose();
        this.shot && this.noteLoadingPosition(St.position);
        const Nt = this.blend;
        if (!Nt) return this.writeOutput(St);
        Nt.elapsedMs += Bt;
        const gt = Math.min(1, Nt.elapsedMs / Nt.durationMs);
        if (Nt.headingDelta = Number.isFinite(Nt.headingDelta) ? (0, At.G)(Nt.headingDelta, St.heading - Nt.from.heading) : (0, At.F)(Nt.from.heading, St.heading), function(tt, rt, Bt, kt, St) {
            for (let Nt = 0; Nt < 3; Nt++) St.position[Nt] = tt.position[Nt] + (rt.position[Nt] - tt.position[Nt]) * kt;
            St.heading = (0, At.B)(tt.heading + Bt * kt), St.pitch = tt.pitch + (rt.pitch - tt.pitch) * kt, St.fov = tt.fov + (rt.fov - tt.fov) * kt
          }(Nt.from, St, Nt.headingDelta, (0, ir.l)(gt, Nt.easing), this.mixed), gt >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Nt.fromScripted && this.noteLoadingPosition(Nt.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(tt) {
        if (tt.every(Number.isFinite)) {
          const rt = this.loadingPositions;
          rt.push(Zr(tt, this.loadingSlots[rt.length]))
        }
      }
      writeOutput(tt) {
        const rt = this.output;
        wr(tt) ? Xr(tt, rt) : this.hasOutput || Xr(this.Nn.getDefaultPose(), rt), rt.pitch = (0, At.n)(rt.pitch);
        const Bt = this.Nn.getDefaultFov(),
          kt = Number.isFinite(Bt) && Bt > 0 && Bt < 180,
          St = kt ? Math.min(vt, Bt) : vt,
          Nt = kt ? Math.max(It, Bt) : It;
        return rt.fov = Number.isFinite(rt.fov) ? Math.min(Nt, Math.max(St, rt.fov)) : Nt, this.hasOutput = !0, rt
      }
    }
    var PB = Bt(44007),
      cB = Bt(4383),
      bB = Bt(471);

    function mB(tt, rt) {
      switch (tt) {
        case bB.n.next:
          return 1;
        case bB.n.previous:
          return -1;
        case bB.n.view:
          return rt.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class yB {
      constructor(tt, rt) {
        this.now = tt, this.core = rt, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var tt, rt;
        return null !== (tt = null === (rt = this.predicted) || void 0 === rt ? void 0 : rt.settings) && void 0 !== tt ? tt : null
      }
      serverCamera(tt) {
        const rt = this.afterReset || null === tt || void 0 === tt ? void 0 : tt.switchSeq;
        this.afterReset = !1;
        const Bt = "number" === typeof rt && Number.isInteger(rt) && rt >= 0 ? rt : void 0,
          kt = this.serverSeq;
        if (this.serverSeq = Bt, void 0 === Bt || void 0 !== kt && Bt < kt) return this.sent = null !== Bt && void 0 !== Bt ? Bt : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, Bt);
        const St = this.predicted;
        return null === St || ("follow" !== (null === tt || void 0 === tt ? void 0 : tt.mode) ? (this.drop(), !0) : !(Bt < St.seq) && (this.predicted = null, !0))
      }
      click(tt, rt, Bt, kt) {
        var St, Nt;
        if (!rt || null === mB(tt, rt) || void 0 === this.serverSeq) return null;
        const gt = this.now();
        gt - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = gt;
        const Lt = ++this.sent,
          Yt = function(tt, rt, Bt, kt) {
            const St = mB(tt, rt),
              {
                order: Nt
              } = rt;
            if (null === St || 0 === St || "follow" !== Bt.mode || void 0 === Bt.target) return null;
            const gt = (0, bB.Nc)(Nt, Bt.target, St);
            if (null === gt || gt === Bt.target) return null;
            const Lt = kt(gt);
            if (null === Lt) return null;
            const [Yt, Dt, dt] = Lt, xt = Nt.includes(Bt.target) ? kt(Bt.target) : null, nt = null !== xt && Math.hypot(xt[0] - Yt, xt[1] - Dt, xt[2] - dt) <= bB.r;
            return {
              ...Bt,
              target: gt,
              blendInMs: nt ? bB.s : 0
            }
          }(tt, rt, null !== (St = null === (Nt = this.predicted) || void 0 === Nt ? void 0 : Nt.settings) && void 0 !== St ? St : Bt, kt);
        if ("follow" !== (null === Yt || void 0 === Yt ? void 0 : Yt.mode) || void 0 === Yt.target) return null;
        this.predicted = {
          seq: Lt,
          settings: Yt
        };
        const Dt = Number(Yt.target);
        var dt;
        Number.isInteger(Dt) && (null === (dt = this.core) || void 0 === dt || dt.predict(Dt, Lt));
        return Yt
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var tt;
        null !== this.predicted && (this.predicted = null, null === (tt = this.core) || void 0 === tt || tt.clear())
      }
    }

    function FB(tt) {
      if (!Fr(tt)) return null;
      const rt = Number(tt);
      return (0 | rt) === rt ? rt : null
    }
    class pB {
      constructor(tt) {
        this.api = tt, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Fk = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Kt.ad, this.localName = String(Kt.ad)
      }
      readView() {
        this.defaultPoseRead = !1, this.Fk = null;
        const tt = this.api.queries.directorView() >= Kt.zb.BYTES ? this.api.scratchData(Kt.zb.BYTES, "the director's view") : null;
        null !== tt && (this.defaultFov = (0, Jt.v)(Kt.zb.fov(tt, 0)), this.baseFov = (0, Jt.v)(Kt.zb.baseFov(tt, 0)), this.aspect = Kt.zb.aspect(tt, 0), this.bodyHeading = Kt.zb.bodyHeading(tt, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(tt) {
        this.viewHeading = tt
      }
      get localPlayerId() {
        const tt = Kt.u.localId(this.api.apiView, 0);
        return tt !== this.localId && (this.localId = tt, this.localName = String(tt)), this.localName
      }
      getEntityPosition(tt) {
        return this.readEntity(tt) ? this.entityFeet : null
      }
      getEntityAimPoint(tt) {
        return this.readEntity(tt) ? this.entityAim : null
      }
      getEntityHeading(tt) {
        const rt = FB(tt);
        if (null === rt) return null;
        const Bt = Kt.u.localId(this.api.apiView, 0);
        return rt === Bt && Bt !== Kt.ad ? this.viewHeading : this.readEntity(tt) ? this.entityHeading : null
      }
      getEntityPitch(tt) {
        return this.readEntity(tt) ? this.entityPitch : null
      }
      getEntityLookHeading(tt) {
        return this.readEntity(tt) ? this.entityLookHeading : null
      }
      raycastTerrain(tt, rt, Bt) {
        const kt = this.api.queries.cameraSweep(tt[0], tt[1], tt[2], rt[0], rt[1], rt[2], Bt);
        return kt < Bt - 1e-6 ? kt : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const tt = this.defaultPose;
        tt.fov = this.defaultFov;
        const rt = this.api.queries.directorDefaultPose() >= Kt.rb.BYTES ? this.api.scratchData(Kt.rb.BYTES, "the director's default pose") : null;
        if (null === rt) return tt;
        for (let Bt = 0; Bt < 3; Bt++) tt.position[Bt] = Kt.rb.eye(rt, 0, Bt);
        return tt.heading = Kt.rb.heading(rt, 0), tt.pitch = Kt.rb.pitch(rt, 0), tt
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
      readEntity(tt) {
        const rt = FB(tt);
        if (null === rt) return !1;
        if (rt === this.Fk) return this.entityLive;
        this.Fk = rt;
        const Bt = this.api.queries.directorEntity(rt) >= Kt.sb.BYTES ? this.api.scratchData(Kt.sb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Bt, null === Bt) return !1;
        for (let Nt = 0; Nt < 3; Nt++) this.entityFeet[Nt] = Kt.sb.feet(Bt, 0, Nt), this.entityAim[Nt] = this.entityFeet[Nt];
        this.entityAim[1] += Kt.sb.eyeHeight(Bt, 0), this.entityHeading = Kt.sb.heading(Bt, 0);
        const kt = Kt.sb.pitch(Bt, 0);
        this.entityPitch = Number.isNaN(kt) ? null : kt;
        const St = Kt.sb.lookHeading(Bt, 0);
        return this.entityLookHeading = Number.isNaN(St) ? null : St, !0
      }
    }
    const aB = {
        mode: "default"
      },
      sB = {
        show: () => {},
        clear: () => {}
      };

    function CB() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class VB {
      constructor(tt) {
        this.options = tt, this.Nn = void 0, this.director = void 0, this.latest = aB, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          pC: 0,
          uC: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Kt.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Qp = new Int32Array(3 * Kt.Ud), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Kt.Ud), this.switchPrediction = void 0, this.Nn = new pB(tt.api), this.director = new jB(this.Nn), this.switchPrediction = new yB((() => this.now()), tt.watched)
      }
      settingsChanged(tt) {
        let rt = aB;
        if (tt.length > 0) try {
          rt = (0, PB.c)(tt)
        } catch {}
        this.latest = rt, this.switchPrediction.serverCamera(rt) && (this.pending = rt)
      }
      predictSpectatorSwitch(tt, rt) {
        const Bt = this.switchPrediction.click(tt, rt, this.latest, (tt => this.Nn.getEntityPosition(tt)));
        null !== Bt && (this.pending = Bt)
      }
      call(tt, rt, Bt, kt, St, Nt) {
        var gt, Lt;
        this.holding = !1;
        const Yt = this.answeredPose && 0 === (kt & Kt.vb.Held);
        let Dt;
        try {
          Dt = this.answer(tt, rt, Bt, kt, St, Nt), this.threw = !1
        } catch (dt) {
          this.options.reportError(dt);
          Dt = !this.threw && this.answeredPose && !Yt ? this.sendLastPose() : Kt.nb.None, this.threw = !0
        }
        return this.answeredPose = Dt !== Kt.nb.None, this.holding = this.answeredPose && !Yt, null === (gt = (Lt = this.options).showFacing) || void 0 === gt || gt.call(Lt, this.holding ? this.facing : null), Dt
      }
      holdsView() {
        return this.holding
      }
      answer(tt, rt, Bt, kt, St, Nt) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Nn: gt
        } = this;
        gt.readView();
        if (0 !== (kt & Kt.vb.Held) || gt.setViewHeading((0, At.B)(gt.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const tt = this.pending;
          this.pending = void 0, this.director.setSettings(tt), this.syncShownSettings()
        }
        this.readLook((0, cB.d)(rt), (0, cB.d)(Bt), kt, (0, cB.d)(St), (0, cB.d)(Nt));
        const Lt = this.director.update(tt / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Lt) return Kt.nb.None;
        const Yt = this.lastPose;
        return Zr(Lt.position, Yt.position), Yt.heading = (0, At.B)(Lt.heading), Yt.pitch = (0, At.n)(Lt.pitch), Yt.fovRadians = (0, Jt.h)(Lt.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Kt.nb.Pose;
        switch (this.facing) {
          case "camera":
            return Kt.nb.FaceCamera;
          case "cursor":
            return Kt.nb.FaceCursor;
          default:
            return Kt.nb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: tt,
          heading: rt,
          pitch: Bt,
          fovRadians: kt
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(tt[0], tt[1], tt[2], rt, Bt, kt) ? Kt.nb.None : this.lastAnswer
      }
      afterFrame(tt) {
        tt ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = aB, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const tt = this.holding;
        this.idle(), this.holding = tt
      }
      idle() {
        var tt, rt, Bt;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new jB(this.Nn), this.pending = null !== (tt = this.switchPrediction.shown()) && void 0 !== tt ? tt : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (rt = (Bt = this.options).showFacing) || void 0 === rt || rt.call(Bt, null), this.setCentres(0)
      }
      syncShownSettings() {
        const tt = this.director.getSettings();
        if (tt === this.shownSettings) return;
        this.shownSettings = tt;
        const rt = function(tt) {
          var rt;
          const Bt = "default" === tt.mode ? "movement" : null !== (rt = tt.playerFacing) && void 0 !== rt ? rt : "movement";
          return "cursor" === Bt ? {
            facing: Bt,
            mouseTurns: null
          } : {
            facing: Bt,
            mouseTurns: "default" !== tt.mode && void 0 !== tt.playerLook ? "look" : "view"
          }
        }(tt);
        this.facing = rt.facing, this.mouseTurns = rt.mouseTurns
      }
      readLook(tt, rt, Bt, kt, St) {
        const Nt = this.look;
        (0, zr.l)(Nt);
        const gt = 0 !== (Bt & Kt.vb.LookPointed);
        if (null === this.mouseTurns && !gt) return Nt.pC = 0, Nt.uC = 0, void(Nt.pointedAt = void 0);
        let Lt;
        gt && (this.pointedAt.heading = kt, this.pointedAt.pitch = St, Lt = this.pointedAt);
        const {
          Nn: Yt
        } = this;
        Yt.setViewHeading(function(tt, rt, Bt, kt, St, Nt) {
          return Nt.pC = 0, Nt.uC = 0, Nt.pointedAt = void 0, void 0 !== kt ? St ? (Nt.pointedAt = kt, tt) : (0, At.B)(kt.heading) : St ? (Nt.pC = rt, Nt.uC = Bt, tt) : (0, At.B)(tt + rt)
        }(Yt.getViewHeading(), tt, rt, Lt, "look" === this.mouseTurns, Nt))
      }
      writeCentres(tt) {
        const rt = this.next,
          Bt = Math.min(tt.length, Kt.Ud);
        for (let kt = 0; kt < Bt; kt++)
          for (let Bt = 0; Bt < 3; Bt++) rt[3 * kt + Bt] = Math.floor(tt[kt][Bt] / Kt.C);
        this.setCentres(Bt)
      }
      setCentres(tt) {
        const {
          Qp: rt,
          next: Bt
        } = this;
        let kt = tt === this.centresLen;
        for (let St = 0; kt && St < 3 * tt; St++) kt = rt[St] === Bt[St];
        kt || (rt.fill(0), rt.set(Bt.subarray(0, 3 * tt)), this.centresLen = tt, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const tt = this.options.cmd();
        null !== tt && (0, Kt.Kf)(tt, 0, this.Qp, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var tt, rt, Bt;
        return null !== (tt = null === (rt = (Bt = this.options).screen) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : sB
      }
      hidden() {
        var tt;
        return (null !== (tt = this.options.isPageHidden) && void 0 !== tt ? tt : CB)()
      }
      now() {
        var tt, rt, Bt;
        return null !== (tt = null === (rt = (Bt = this.options).now) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : performance.now()
      }
    }
    var TB = Bt(931);
    var uB = Bt(41944);
    const JB = Kt.C * Kt.C * Kt.C,
      AB = Math.log2(Kt.C),
      qB = Kt.C - 1,
      zB = 65535,
      lB = Kt.P.BYTES / 4,
      oB = new Uint16Array(JB);

    function eB(tt, rt, Bt) {
      return tt * Kt.C * Kt.C + rt * Kt.C + Bt
    }
    class HB {
      constructor(tt) {
        this.chunk = tt
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(tt, rt, Bt) {
        return eB(tt, rt, Bt)
      }
    }
    class vB {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class IB {
      constructor(tt, rt, Bt, kt) {
        this.table = tt, this.slot = rt, this.generation = Bt, this.epoch = kt, this.cU = new HB(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = oB, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Gtt() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get vtt() {
        const tt = this.gameVoxels(),
          rt = this.layers ??= new Uint16Array(Kt.C);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Bt = 0; 0 !== this.staleLayers; Bt++) {
          const kt = 1 << Bt;
          0 !== (this.staleLayers & kt) && (this.staleLayers &= ~kt, rt[Bt] = GB(tt, Bt))
        }
        return rt
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const tt = this.voxelData(),
          rt = this.writes;
        if (null === rt || 0 === rt.ids.size) return tt;
        if (rt.from !== tt) {
          const Bt = rt.patched ??= new Uint16Array(JB);
          Bt.set(tt);
          for (const [tt, kt] of rt.ids) Bt[tt] = kt;
          rt.from = tt
        }
        return rt.patched
      }
      written(tt) {
        var rt;
        return null === (rt = this.writes) || void 0 === rt ? void 0 : rt.ids.get(tt)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(tt, rt, Bt) {
        const kt = this.writes ??= new vB;
        kt.ids.set(tt, rt), Bt && kt.cleared.add(tt), null !== kt.from && (kt.patched[tt] = rt);
        const St = 1 << (tt >> AB & qB);
        kt.layers |= St, this.staleLayers |= St, this.writeCount++
      }
      clearWrites() {
        const tt = this.writes;
        null !== tt && (this.staleLayers |= tt.layers, tt.ids.clear(), tt.cleared.clear(), tt.layers = 0, tt.from = null)
      }
      dataCleared(tt) {
        var rt;
        return !0 === (null === (rt = this.writes) || void 0 === rt ? void 0 : rt.cleared.has(tt))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const tt = this.table.slotWords(),
          rt = this.slot * lB;
        if (this.epoch !== this.table.epoch || rt + lB > tt.length || 0 === tt[rt + 3] || tt[rt + 2] !== this.generation) return this.data = oB, this.dataPtr = 0, oB;
        this.version = tt[rt + 1];
        const Bt = tt[rt + 0],
          kt = tt.buffer;
        return Bt === this.dataPtr && kt === this.dataBuffer || (this.dataPtr = Bt, this.dataBuffer = kt, this.data = this.table.voxelsAt(kt, Bt)), this.data
      }
    }

    function GB(tt, rt) {
      const Bt = tt[rt * Kt.C];
      for (let kt = 0; kt < Kt.C; kt++) {
        const St = eB(kt, rt, 0);
        for (let rt = 0; rt < Kt.C; rt++)
          if (tt[St + rt] !== Bt) return zB
      }
      return Bt
    }
    const RB = new Uint32Array(0);

    function EB(tt, rt, Bt) {
      return eB(tt & qB, rt & qB, Bt & qB)
    }
    class tk {
      constructor(tt, rt) {
        this.memory = tt, this.apiView = rt, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = RB, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = RB, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(tt, rt, Bt, kt, St, Nt) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Nt === Kt.R.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (Nt !== Kt.R.Stored && Nt !== Kt.R.Unloaded) throw new ft.b(`ChunkSlot flags ${Nt}`);
        const gt = (0, uB.b)(tt, rt, Bt);
        if (gt < 0) return null;
        if (Nt === Kt.R.Unloaded) return this.chunks.delete(gt), null;
        const Lt = this.chunks.get(gt);
        return (null === Lt || void 0 === Lt ? void 0 : Lt.slot) === kt && Lt.generation === St || this.chunks.set(gt, new IB(this, kt, St, this.epoch)), void 0 === Lt ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const tt = this.apiView(),
          rt = Kt.u.chunkSlotsPtr(tt, 0),
          Bt = Kt.u.chunkSlotsLen(tt, 0);
        rt === this.slotsPtr && Bt === this.slotsLen || (this.slotsPtr = rt, this.slotsLen = Bt, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const tt = this.apiView(),
          rt = Kt.u.walkThroughPtr(tt, 0),
          Bt = Kt.u.walkThroughLen(tt, 0);
        rt === this.walkPtr && Bt === this.walkLen || (this.walkPtr = rt, this.walkLen = Bt, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const tt of this.written) tt.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const tt = this.memory().buffer;
        var rt;
        tt !== this.slotsBuffer && (this.slotsBuffer = tt, this.slots = null !== (rt = (0, ft.m)(Uint32Array, tt, this.slotsPtr, this.slotsLen * lB, "the chunk directory")) && void 0 !== rt ? rt : RB);
        return this.slots
      }
      voxelsAt(tt, rt) {
        try {
          var Bt;
          return null !== (Bt = (0, ft.m)(Uint16Array, tt, rt, JB, "a chunk's voxels")) && void 0 !== Bt ? Bt : oB
        } catch (kt) {
          if (!(kt instanceof ft.b)) throw kt;
          return this.corruption ??= kt, oB
        }
      }
      chunk(tt, rt, Bt) {
        var kt;
        return null !== (kt = this.chunks.get((0, uB.b)(tt, rt, Bt))) && void 0 !== kt ? kt : null
      }
      isLoaded(tt, rt, Bt) {
        return void 0 !== this.chunkAt(Math.floor(tt), Math.floor(rt), Math.floor(Bt))
      }
      Id(tt, rt, Bt) {
        var kt;
        const St = Math.floor(tt),
          Nt = Math.floor(rt),
          gt = Math.floor(Bt),
          Lt = this.chunkAt(St, Nt, gt);
        if (!Lt) return 0;
        const Yt = EB(St, Nt, gt);
        return null !== (kt = Lt.written(Yt)) && void 0 !== kt ? kt : Lt.voxelData()[Yt]
      }
      setOverlay(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Nt = this.chunkAt(tt, rt, Bt);
        return !!Nt && (Nt.hasWrites() || this.written.push(Nt), Nt.write(EB(tt, rt, Bt), kt, St), !0)
      }
      version(tt, rt, Bt) {
        var kt, St;
        return null !== (kt = null === (St = this.chunks.get((0, uB.b)(tt, rt, Bt))) || void 0 === St ? void 0 : St.Gtt) && void 0 !== kt ? kt : null
      }
      scan(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        const Yt = Kt.C;
        let Dt = 0;
        for (let dt = Math.floor(rt / Yt); dt * Yt < St; dt++) {
          const xt = dt * Yt,
            nt = Math.min(St - xt, Yt);
          for (let St = Math.floor(tt / Yt); St * Yt < kt; St++) {
            const Ut = St * Yt,
              Mt = Math.min(kt - Ut, Yt);
            for (let kt = Math.floor(Bt / Yt); kt * Yt < Nt; kt++) {
              const it = this.chunks.get((0, uB.b)(St, dt, kt));
              if (!it) continue;
              const Wt = kt * Yt,
                ft = Math.max(Bt - Wt, 0),
                Kt = Math.min(Nt - Wt, Yt),
                Zt = it.vtt,
                Xt = it.gameVoxels();
              for (let Bt = Math.max(rt - xt, 0); Bt < nt; Bt++) {
                const rt = Zt[Bt];
                if (rt === zB || 0 !== gt[rt]) {
                  Dt++;
                  for (let rt = Math.max(tt - Ut, 0); rt < Mt; rt++) {
                    const tt = eB(rt, Bt, 0);
                    for (let kt = ft; kt < Kt; kt++) {
                      const St = Xt[tt + kt];
                      0 !== gt[St] && Lt.push(Ut + rt, xt + Bt, Wt + kt, St)
                    }
                  }
                }
              }
            }
          }
        }
        return Dt
      }
      columnTops(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        ! function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt) {
          const xt = TB.h.vx,
            nt = St - Bt;
          let Ut = nt * (Nt - kt);
          Dt.fill(0, 0, Ut);
          for (let Mt = Math.floor((Lt - 1) / xt);
            (Mt + 1) * xt > gt; Mt--) {
            const it = Mt * xt;
            for (let Wt = Math.floor(Bt / xt); Wt * xt < St; Wt++) {
              const ft = Wt * xt,
                Kt = Math.max(Bt - ft, 0),
                Zt = Math.min(St - ft, xt);
              for (let St = Math.floor(kt / xt); St * xt < Nt; St++) {
                const Xt = tt(Wt, Mt, St);
                if (!Xt) continue;
                const Qt = St * xt,
                  wt = Math.max(kt - Qt, 0),
                  ht = Math.min(Nt - Qt, xt),
                  Ot = Xt.vtt,
                  jt = Xt.cU,
                  Pt = jt.data;
                for (let tt = Math.min(Lt - 1 - it, xt - 1); tt >= Math.max(gt - it, 0); tt--) {
                  const St = Ot[tt],
                    Nt = St === rt;
                  if (Nt || 0 !== Yt[St]) {
                    for (let rt = Kt; rt < Zt; rt++)
                      for (let gt = wt; gt < ht; gt++) {
                        const Lt = (Qt + gt - kt) * nt + ft + rt - Bt;
                        if (0 !== Dt[Lt]) continue;
                        const xt = Nt ? Pt[jt.index(rt, tt, gt)] : St;
                        0 !== Yt[xt] && (Dt[Lt] = xt, dt[Lt] = it + tt, Ut--)
                      }
                    if (0 === Ut) return
                  }
                }
              }
            }
          }
        }(((tt, rt, Bt) => {
          var kt;
          return null !== (kt = this.chunks.get((0, uB.b)(tt, rt, Bt))) && void 0 !== kt ? kt : null
        }), zB, tt, rt, Bt, kt, St, Nt, gt, Lt, Yt)
      }
      dataCleared(tt, rt, Bt) {
        var kt;
        const St = Math.floor(tt),
          Nt = Math.floor(rt),
          gt = Math.floor(Bt);
        return !0 === (null === (kt = this.chunkAt(St, Nt, gt)) || void 0 === kt ? void 0 : kt.dataCleared(EB(St, Nt, gt)))
      }
      isWalkThrough(tt) {
        if (!Number.isInteger(tt) || tt < 0 || tt > 65535) return !1;
        const rt = this.walkWords(),
          Bt = tt >>> 5;
        return Bt < rt.length && 1 === (rt[Bt] >>> (31 & tt) & 1)
      }
      walkWords() {
        const tt = this.memory().buffer;
        var rt;
        tt !== this.walkBuffer && (this.walkBuffer = tt, this.walk = null !== (rt = (0, ft.m)(Uint32Array, tt, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== rt ? rt : RB);
        return this.walk
      }
      chunkAt(tt, rt, Bt) {
        if ((0 | tt) !== tt || (0 | rt) !== rt || (0 | Bt) !== Bt) return;
        const kt = (0, uB.b)(tt >> AB, rt >> AB, Bt >> AB);
        return kt !== this.lastKey && (this.lastKey = kt, this.lastChunk = this.chunks.get(kt)), this.lastChunk
      }
    }
    var rk = Bt(45329),
      Bk = Bt(54154),
      kk = Bt(9997),
      Sk = Bt(54158);
    const Nk = {
        gd: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(gt.cc.map((tt => [tt, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(gt.cc.map((tt => [tt, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      gk = {
        [yt.f.WOOD]: {},
        [yt.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [yt.f.SPEED]: {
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
      Lk = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Yk = {
        gd: 2.5,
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
        steering: Lk
      },
      Dk = {
        ...Lk,
        gripStrength: 5,
        turnRate: 2.2
      },
      dk = {
        gd: 3,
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
        steering: Dk,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function xk(tt, rt) {
      return {
        ...dk,
        speedMultiplier: rt,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: tt
        },
        horizontalBounciness: 0,
        steering: {
          ...Dk,
          turnRate: 1.65
        }
      }
    }
    const nk = {
      [yt.i.KART]: {},
      [yt.i.OFF_ROADER]: dk,
      [yt.i.CAR]: {
        gd: 2.75,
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
          ...Lk,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((tt => [tt, .6])))
      },
      [yt.i.GOLD_MINING_DRILL]: xk("Gold Mining Drill", 5),
      [yt.i.IRON_MINING_DRILL]: xk("Iron Mining Drill", 4),
      [yt.i.DIAMOND_MINING_DRILL]: xk("Diamond Mining Drill", 6),
      [yt.i.MOONSTONE_MINING_DRILL]: xk("Moonstone Mining Drill", 7),
      [yt.i.ARMORED_CAR]: {
        gd: 4.5,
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
          ...Lk,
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

    function Uk(tt) {
      return {
        model: "cameraDirection",
        maxSpeed: tt,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Mk = {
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
          activeMovementType: yt.k.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Uk(13)
      },
      ik = {
        [yt.j.WOOD]: {},
        [yt.j.IRON]: {
          airborneMovement: Uk(17)
        },
        [yt.j.GOLD]: {
          airborneMovement: Uk(21)
        },
        [yt.j.DIAMOND]: {
          airborneMovement: Uk(25)
        }
      },
      Wk = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Kk("Red"),
        airborneMode: {
          activeMovementType: yt.k.FLOATING,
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
      fk = {
        [yt.d.YELLOW]: Kk("Yellow"),
        [yt.d.WHITE]: Kk("White"),
        [yt.d.RED]: Kk("Red"),
        [yt.d.PURPLE]: Kk("Purple"),
        [yt.d.PINK]: Kk("Pink"),
        [yt.d.ORANGE]: Kk("Orange"),
        [yt.d.MAGENTA]: Kk("Magenta"),
        [yt.d.LIME]: Kk("Lime"),
        [yt.d.LIGHT_GRAY]: Kk("Light Gray"),
        [yt.d.LIGHT_BLUE]: Kk("Light Blue"),
        [yt.d.GREEN]: Kk("Green"),
        [yt.d.GRAY]: Kk("Gray"),
        [yt.d.CYAN]: Kk("Cyan"),
        [yt.d.BROWN]: Kk("Brown"),
        [yt.d.BLUE]: Kk("Blue"),
        [yt.d.BLACK]: Kk("Black")
      };

    function Kk(tt) {
      return {
        effect: {
          name: "Floating",
          icon: `${tt} Balloon`,
          duration: 16e3
        }
      }
    }
    const Zk = {
      [yt.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [yt.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [yt.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [yt.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var Xk = function(tt) {
      return tt[tt.Unset = 0] = "Unset", tt[tt.Off = 1] = "Off", tt[tt.On = 2] = "On", tt
    }(Xk || {});
    class Qk {
      constructor(tt, rt) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Sk.d,
          ...tt
        };
        const Bt = {};
        for (const Yt in rt) {
          const tt = Number(Yt);
          Bt[tt] = {
            ...this.baseSettings,
            ...rt[tt]
          }
        }
        this.tierSettings = {
          ...Bt
        };
        const kt = {},
          St = {};
        for (const Yt in this.baseSettings) {
          const tt = this.baseSettings[Yt];
          if ("number" !== typeof tt) continue;
          let rt = tt,
            Bt = tt;
          for (const kt in this.tierSettings) {
            const tt = this.tierSettings[kt][Yt];
            "number" === typeof tt && (tt > Bt && (Bt = tt), tt < rt && (rt = tt))
          }
          kt[Yt] = rt, St[Yt] = Bt
        }
        this.minSettings = {
          ...kt
        }, this.maxSettings = {
          ...St
        };
        const Nt = this.buildTierLookups((tt => tt.speedMultiplierByBlock), wk),
          gt = this.buildTierLookups((tt => tt.canAutoStepByBlock), hk);
        this.baseBlockLookups = {
          speedMultiplier: Nt.base,
          canAutoStep: gt.base
        };
        const Lt = {};
        for (const Yt in this.tierSettings) {
          const tt = Number(Yt);
          Lt[tt] = {
            speedMultiplier: Nt.tiers[tt],
            canAutoStep: gt.tiers[tt]
          }
        }
        this.tierBlockLookups = Lt
      }
      getAllSettingsForTier(tt) {
        return null === tt ? this.baseSettings : this.tierSettings[tt]
      }
      getBlockLookupsForTier(tt) {
        return null === tt ? this.baseBlockLookups : this.tierBlockLookups[tt]
      }
      getMinSetting(tt) {
        return this.minSettings[tt]
      }
      getMaxSetting(tt) {
        return this.maxSettings[tt]
      }
      buildTierLookups(tt, rt) {
        const Bt = tt(this.baseSettings),
          kt = rt(Bt),
          St = {};
        for (const Nt in this.tierSettings) {
          const gt = Number(Nt),
            Lt = tt(this.tierSettings[gt]);
          St[gt] = Lt === Bt ? kt : rt(Lt)
        }
        return {
          base: kt,
          tiers: St
        }
      }
    }

    function wk(tt) {
      return (0, gt.jc)(tt) ? null : (0, gt.M)(kk.q, (rt => {
        var Bt;
        return null !== (Bt = tt[(0, kk.h)(rt)]) && void 0 !== Bt ? Bt : 1
      }), Float64Array)
    }

    function hk(tt) {
      return (0, gt.jc)(tt) ? null : (0, gt.M)(kk.q, (rt => {
        const Bt = tt[(0, kk.h)(rt)];
        return void 0 === Bt ? Xk.Unset : Bt ? Xk.On : Xk.Off
      }), Uint8Array)
    }
    const Ok = {
      [yt.n.DEFAULT]: new Qk(Sk.d, {}),
      [yt.n.BOAT]: new Qk(Nk, gk),
      [yt.n.GLIDER]: new Qk(Mk, ik),
      [yt.n.BALLOON]: new Qk(Wk, fk),
      [yt.n.SLEEPING]: new Qk({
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
      }, Zk),
      [yt.n.RIDING_MOB]: new Qk({
        gd: 1,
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
      [yt.n.CAR]: new Qk(Yk, nk),
      [yt.n.HOVERCRAFT]: new Qk({
        gd: .5,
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
    const jk = (0, kk.o)("Water"),
      Pk = (0, kk.o)("Lava"),
      ck = ((0, kk.o)("Air"), (0, kk.o)("River Water"), {
        physicsState: {
          type: yt.n.CAR,
          tier: yt.i.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      bk = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function mk(tt, rt, Bt) {
      return {
        meshItemName: `INTERNAL_MESH_${tt}`,
        physicsState: {
          type: yt.n.CAR,
          tier: rt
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
            icon: tt
          },
          ...Bt
        }
      }
    }
    const yk = (Fk = yt.n.CAR, pk = yt.i.OFF_ROADER, Ok[Fk].getAllSettingsForTier(pk));
    var Fk, pk;
    const ak = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: yt.n.BOAT,
          tier: yt.f.WOOD
        },
        validBlockIds: [jk, Pk],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: yt.n.BOAT,
          tier: yt.f.OBSIDIAN
        },
        validBlockIds: [jk, Pk],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: yt.n.BOAT,
          tier: yt.f.SPEED
        },
        validBlockIds: [jk],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: yt.n.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...ck,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: yt.n.CAR,
          tier: yt.i.OFF_ROADER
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
        ...bk,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: yt.n.CAR,
          tier: yt.i.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...bk,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: yt.n.CAR,
          tier: yt.i.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...bk,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: yt.n.CAR,
          tier: yt.i.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...bk,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: yt.n.CAR,
          tier: yt.i.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: yt.n.CAR,
          tier: yt.i.ARMORED_CAR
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
          type: yt.n.CAR,
          tier: yt.i.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": mk("City Mini", yt.i.CAR),
      "Muscle Car": mk("Muscle Car", yt.i.CAR),
      "Police Car": mk("Police Car", yt.i.CAR),
      "F1 Racer": mk("F1 Racer", yt.i.KART),
      Truck: mk("Truck", yt.i.ARMORED_CAR),
      "Monster Truck": mk("Monster Truck", yt.i.OFF_ROADER),
      "Amphibious Buggy": {
        ...mk("Amphibious Buggy", yt.i.OFF_ROADER, {
          gd: .5,
          jumpMultiplier: .5 * yk.jumpMultiplier / yk.gd,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...yk.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: mk("Motorcycle", yt.i.KART)
    };
    Object.values(ak).map((tt => tt.meshItemName));
    const sk = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Ck = {
        "Yellow Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.YELLOW
          }
        },
        "White Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.WHITE
          }
        },
        "Red Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.RED
          }
        },
        "Purple Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.PINK
          }
        },
        "Orange Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.GREEN
          }
        },
        "Gray Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.CYAN
          }
        },
        "Brown Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.BROWN
          }
        },
        "Blue Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.BLUE
          }
        },
        "Black Balloon": {
          ...sk,
          physicsState: {
            type: yt.n.BALLOON,
            tier: yt.d.BLACK
          }
        }
      };
    const Vk = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      Tk = {
        "Wood Hang Glider": {
          ...Vk,
          physicsState: {
            type: yt.n.GLIDER,
            tier: yt.j.WOOD
          }
        },
        "Iron Hang Glider": {
          ...Vk,
          physicsState: {
            type: yt.n.GLIDER,
            tier: yt.j.IRON
          }
        },
        "Gold Hang Glider": {
          ...Vk,
          physicsState: {
            type: yt.n.GLIDER,
            tier: yt.j.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...Vk,
          physicsState: {
            type: yt.n.GLIDER,
            tier: yt.j.DIAMOND
          }
        }
      };
    const uk = new Set(Object.values(Ck).map((tt => tt.physicsState.type))),
      Jk = new Set(Object.values(Tk).map((tt => tt.physicsState.type)));

    function Ak(tt) {
      return tt === yt.n.DEFAULT || function(tt) {
        return uk.has(tt) || Jk.has(tt)
      }(tt)
    }
    var qk = Bt(13),
      zk = Bt(45338),
      lk = Bt(42466),
      ek = Bt(39300),
      Hk = Bt(45343);
    const vk = {
        now: () => performance.now(),
        after: (tt, rt) => {
          const Bt = setTimeout(rt, tt);
          return () => {
            clearTimeout(Bt)
          }
        }
      },
      Ik = Hk.f / Hk.l * 1e3 + 200;
    class Gk {
      constructor(tt, rt, Bt) {
        this.send = tt, this.isSuspended = rt, this.clock = Bt, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(tt, rt) {
        const Bt = (0, Hk.m)(tt, rt);
        null !== Bt && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(tt)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Bt,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Bt))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < Hk.f || this.clock.now() - this.sentAt[0] >= Ik
      }
      sendNow(tt) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > Hk.f && this.sentAt.shift(), this.send(tt)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= Hk.i) return;
        const tt = this.held.map((tt => {
          let {
            message: rt
          } = tt;
          return rt.YD
        }));
        this.held.length = 0, console.warn(`Dropping ${tt.length} game messages, the oldest held over ${Hk.i} ms: ${JSON.stringify(tt)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const tt = this.isSuspended() ? 250 : this.sentAt[0] + Ik - this.clock.now();
        this.cancelFlush = this.clock.after(tt, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const tt = this.held[0];
            this.held.shift(), this.sendNow(tt.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var Rk = Bt(4497),
      Ek = Bt.n(Rk);
    const tS = [1, 1, 1];

    function rS(tt) {
      if (!tt) return [...tS];
      try {
        const [rt, Bt, kt] = Ek()(tt).rgb().array();
        return [rt / 255, Bt / 255, kt / 255]
      } catch (rt) {
        return console.warn(`Invalid groundArrowPath colour "${tt}":`, rt), [...tS]
      }
    }
    var BS = Bt(8159),
      kS = Bt(956);
    const SS = {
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
      NS = new Map,
      gS = new WeakMap;

    function LS(tt, rt) {
      let {
        howl: Bt,
        id: kt,
        restore: St,
        input: Nt,
        masterGain: gt
      } = rt;
      Bt.off("stop", St, kt), Bt.off("end", St, kt), gS.delete(tt), tt.disconnect(Nt), tt.connect(gt)
    }

    function YS(tt, rt, Bt) {
      const kt = NS.get(Bt);
      if ((null === kt || void 0 === kt ? void 0 : kt.context) === tt) return kt;
      const {
        hz: St,
        dry: Nt,
        wet: gt
      } = SS[Bt], Lt = tt.createBiquadFilter();
      Lt.type = "lowpass", Lt.frequency.value = St;
      const Yt = tt.createGain();
      if (Yt.gain.value = Nt, Lt.connect(Yt).connect(rt), gt > 0) {
        const Bt = tt.createConvolver();
        Bt.buffer = function(tt) {
          const rt = Math.round(2.2 * tt.sampleRate),
            Bt = tt.createBuffer(2, rt, tt.sampleRate);
          for (let kt = 0; kt < 2; kt++) {
            const tt = Bt.getChannelData(kt);
            for (let Bt = 0; Bt < rt; Bt++) tt[Bt] = (2 * Math.random() - 1) * (1 - Bt / rt) ** 3
          }
          return Bt
        }(tt);
        const kt = tt.createGain();
        kt.gain.value = gt, Lt.connect(Bt).connect(kt).connect(rt)
      }
      return NS.set(Bt, Lt), Lt
    }
    var DS = Bt(39103);
    const dS = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      xS = [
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
      nS = xS.map((tt => {
        let [rt] = tt;
        return rt
      })),
      US = Uint8Array.from(xS, (tt => {
        let [, rt] = tt;
        return rt
      })),
      MS = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      iS = 8,
      WS = [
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
    var fS = Bt(13665),
      KS = Bt(39069),
      ZS = Bt(1652),
      XS = Bt(42490);
    const QS = "waterEnter",
      wS = "waterDive",
      hS = "waterSwim",
      OS = "waterUnder",
      jS = "waterMove",
      PS = "waterBubble",
      cS = [OS, jS],
      bS = [QS, wS, hS, PS, ...cS];

    function mS(tt, rt) {
      const Bt = tt.getDurationMs();
      return Bt > 0 ? tt.loudness * Math.max(0, 1 - (rt - tt.startMs) / Bt) : 0
    }
    class yS {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = tt, this.maxPerGroup = rt, this.voices = []
      }
      admit(tt) {
        if (this.voices = this.voices.filter((tt => tt.isAlive())), null !== tt.group) {
          const rt = this.voices.filter((rt => rt.group === tt.group));
          if (rt.length >= this.maxPerGroup && !this.dropLeastWorth(rt, tt)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, tt)) && (this.voices.push(tt), !0)
      }
      dropLeastWorth(tt, rt) {
        let Bt = null,
          kt = 1 / 0;
        for (const St of tt) {
          if (!St.canStop()) continue;
          const tt = mS(St, rt.startMs);
          tt < kt && (Bt = St, kt = tt)
        }
        return !(!Bt || rt.loudness < kt) && (this.voices.splice(this.voices.indexOf(Bt), 1), Bt.stop(), !0)
      }
    }
    class FS {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kS.c;
        this.sound = tt, this.onError = rt, this.idle = Bt, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = tt => {
          this.cancelIdle = null;
          try {
            if (tt.timeRemaining() >= 1) {
              let tt = this.queue.shift();
              for (; void 0 !== tt && !this.load(tt);) tt = this.queue.shift()
            }
          } catch (rt) {
            this.onError(rt)
          } finally {
            this.schedule()
          }
        }
      }
      preload(tt) {
        const rt = [...tt].sort(((tt, rt) => tt - rt));
        for (const Bt of rt) this.asked.has(Bt) || (this.asked.add(Bt), this.queue.push(Bt));
        this.schedule()
      }
      cancel() {
        var tt;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(tt) {
        const rt = this.sound(tt, !1),
          Bt = this.sound(tt, !0),
          [kt, St] = "unloaded" === rt.state() && "unloaded" !== Bt.state() ? [Bt, rt] : [rt, Bt],
          Nt = this.gen,
          gt = () => {
            try {
              Nt === this.gen && "unloaded" === St.state() && St.load()
            } catch (tt) {
              this.onError(tt)
            }
          },
          Lt = kt.state();
        return "unloaded" === Lt ? (kt.once("load", gt), kt.load(), !0) : "unloaded" === St.state() && ("loading" === Lt ? (kt.once("load", gt), !1) : (St.load(), !0))
      }
    }
    var pS = Bt(44188);

    function aS(tt) {
      var rt;
      const Bt = function(tt) {
        let rt = 0,
          Bt = nS.length;
        for (; rt < Bt;) {
          const kt = rt + Bt >>> 1;
          nS[kt] < tt ? rt = kt + 1 : Bt = kt
        }
        return rt
      }(tt);
      if ("" === tt || null === (rt = nS[Bt]) || void 0 === rt || !rt.startsWith(tt)) return null;
      if (nS[Bt] === tt) return [Bt, 1];
      let kt = Bt + 1;
      for (; kt < nS.length && nS[kt].startsWith(tt);) kt++;
      return [Bt, kt - Bt]
    }

    function sS(tt) {
      let [rt, Bt] = tt, kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Bt ? rt : rt + Math.floor(kt() * Bt)
    }

    function CS(tt) {
      for (const rt of WS)
        if (rt[0] <= tt && tt < rt[0] + rt[1]) return rt;
      return null
    }

    function VS(tt) {
      const rt = [];
      for (const Bt of tt) {
        const tt = aS(Bt);
        if (null !== tt)
          for (let Bt = tt[0]; Bt < tt[0] + tt[1]; Bt++) rt.push(Bt)
      }
      return rt
    }

    function TS(tt) {
      const rt = [];
      for (let Bt = 0; Bt < US.length; Bt++) US[Bt] === tt && rt.push(Bt);
      return rt
    }
    const uS = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      JS = TB.h.gM * TB.h.playerEyeToHeightRatio,
      AS = [0, 0, -1, 0, 1, 0],
      qS = dS.indexOf("note");

    function zS(tt) {
      return tt >= 0 ? Math.min(1, tt) : 0
    }
    class lS {
      constructor(tt, rt, Bt, kt, St) {
        this.group = tt, this.loudness = rt, this.startMs = Bt, this.howl = kt, this.host = St, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const tt = this.host.alive(this.id);
        return tt ? 1e3 * this.howl.duration(this.id) / tt.rate : 0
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
    class oS {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kt = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = tt, this.listener = rt, this.now = Bt, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new yS, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: tt => this.aliveVoice(tt),
          started: tt => this.started.has(tt),
          drop: tt => {
            var rt;
            null === (rt = this.live.get(tt)) || void 0 === rt || rt.howl.stop(tt), this.forget(tt)
          }
        }, this.handlers = {
          playSound: (tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) => {
            if (kt >= nS.length) return;
            const Dt = 0 !== (St & Kt.ie.Loop);
            (0, ZS.p)("audio") && nS[kt].startsWith("water") && (0, ZS.l)("audio", `water: play ${nS[kt]} volume ${gt.toFixed(2)}${Dt?" loop":""}${St&Kt.ie.TwoD?"":" spatial (not the local player's)"}`), St & Kt.ie.TwoD ? this.start(kt, !1, gt, Nt, Lt, Dt, CS(kt)) : this.startSpatial(kt, gt, Nt, Lt, Dt, tt, rt, Bt, Yt, this.earDistSq(tt, rt, Bt), CS(kt))
          },
          soundPos: (tt, rt, Bt, kt) => {
            const St = this.core.get(kt);
            var Nt;
            void 0 !== St && (null === (Nt = this.live.get(St)) || void 0 === Nt || Nt.howl.pos(Bt, rt, tt, St))
          },
          soundSet: (tt, rt, Bt, kt) => {
            const St = this.core.get(tt),
              Nt = void 0 === St ? void 0 : this.live.get(St);
            void 0 !== St && Nt && (this.setRel(St, rt), Nt.rate = Bt, Nt.howl.rate(Bt, St), Nt.spatial && Nt.howl.pannerAttr({
              refDistance: kt
            }, St))
          },
          soundFade: (tt, rt, Bt, kt) => {
            const St = this.core.get(tt);
            void 0 !== St && this.fade(St, rt, Bt, 0 !== (kt & Kt.he.StopAfter))
          },
          soundStop: tt => {
            const rt = this.core.get(tt);
            var Bt;
            void 0 !== rt && (null === (Bt = this.live.get(rt)) || void 0 === Bt || Bt.howl.stop(rt), this.forget(rt))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new FS(((tt, rt) => this.howl(tt, rt)), (tt => {
          this.errors++, console.error("Audio preload failed", tt)
        }), kt)
      }
      preload(tt) {
        this.loader.preload(tt)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let tt = 0; tt < nS.length; tt++) {
          if (KS.b.has(dS[US[tt]])) continue;
          const rt = [];
          for (const Bt of [!1, !0]) {
            const kt = eS(tt, Bt),
              St = this.howls.get(kt);
            void 0 !== St && "loading" !== St.state() && rt.push({
              key: kt,
              howl: St
            })
          }
          if (rt.some((tt => {
              let {
                howl: rt
              } = tt;
              return "loaded" === rt.state()
            })))
            for (const {
                key: tt,
                howl: Bt
              }
              of rt) this.howls.delete(tt), "loaded" === Bt.state() ? (0, fS.i)(Bt) : Bt.unload()
        }
      }
      onAudioEvent(tt, rt, Bt, kt) {
        if (tt < Kt.r.PlaySound || tt > Kt.r.SoundReset) return !1;
        try {
          return (0, Kt.se)(tt, rt, Bt, kt, this.handlers)
        } catch (St) {
          return this.errors++, console.error("Audio event failed", St), !0
        }
      }
      applyListener(tt) {
        const rt = 0 !== Kt.w.underwater(tt, 0);
        rt !== this.underwater && (this.underwater = rt, this.listener.muffle(rt));
        const Bt = 0 !== Kt.w.waterNear(tt, 0);
        if (Bt !== this.waterNear && (this.waterNear = Bt, Bt)) try {
          for (const tt of VS(cS)) {
            const rt = this.howl(tt, !1);
            "unloaded" === rt.state() && rt.load()
          }
        } catch (Nt) {
          this.errors++, console.error("Audio preload failed", Nt)
        }
        const kt = this.nextPose;
        for (let gt = 0; gt < 3; gt++) kt[2 - gt] = Kt.w.listener(tt, 0, gt), kt[5 - gt] = Kt.w.forward(tt, 0, gt), kt[8 - gt] = Kt.w.up(tt, 0, gt);
        0 === kt[3] && 0 === kt[4] && 0 === kt[5] && kt.set(this.posed ? this.pose.subarray(3) : AS, 3);
        for (let gt = 0; gt < 9; gt++)
          if (!Number.isFinite(kt[gt])) return;
        const St = this.pose;
        if (this.posed) {
          let tt = !0;
          for (let rt = 0; rt < 9 && tt; rt++) tt = kt[rt] === St[rt];
          if (tt) return
        }
        this.listener.apply(kt) && (St.set(kt), this.posed = !0)
      }
      playGame(tt, rt, Bt, kt, St, Nt, gt) {
        const Lt = aS(tt);
        if (null === Lt) return pS.d;
        const Yt = sS(Lt),
          Dt = Lt[1] > 1 ? Lt : null;
        if (!Bt) {
          const {
            howl: tt,
            id: Bt
          } = this.start(Yt, !1, rt, 0, 1, gt, Dt);
          return this.gameSound(tt, Bt, !1)
        }
        const dt = Bt[0],
          xt = Bt[1] + JS,
          nt = Bt[2];
        if (!Number.isFinite(dt) || !Number.isFinite(xt) || !Number.isFinite(nt)) return pS.d;
        let Ut;
        if (kt) {
          const tt = dt - kt[0],
            rt = xt - kt[1],
            Bt = nt - kt[2];
          if (Ut = tt * tt + rt * rt + Bt * Bt, Ut > St * St) return pS.d
        } else Ut = this.earDistSq(dt, xt, nt);
        const Mt = this.startSpatial(Yt, rt, 0, 1, gt, dt, xt, nt, Nt, Ut, Dt);
        return Mt ? this.gameSound(Mt.howl, Mt.id, !0) : pS.d
      }
      setMaster(tt, rt) {
        this.level = zS(tt);
        const Bt = rt ? this.level : 0;
        if (Bt !== this.master) {
          this.master = Bt;
          for (const [tt, rt] of this.live) rt.fadeMs = 0, rt.gain = rt.rel * this.master, (0, fS.f)(rt.howl, rt.gain, tt)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const rt of [...this.core.values()]) {
          var tt;
          null === (tt = this.live.get(rt)) || void 0 === tt || tt.howl.stop(rt)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [tt, rt] of [...this.live]) rt.howl.stop(tt), this.forget(tt);
        this.core.clear()
      }
      gameSound(tt, rt, Bt) {
        const kt = {
          stop: () => (this.live.has(rt) && tt.stop(rt), kt),
          fade: (tt, Bt, St) => {
            var Nt, gt;
            const Lt = this.level > 0 ? Bt / this.level : Bt > 0 && null !== (Nt = null === (gt = this.live.get(rt)) || void 0 === gt ? void 0 : gt.rel) && void 0 !== Nt ? Nt : 0;
            return this.fade(rt, Lt, St, !1), kt
          },
          rate: Bt => {
            const St = this.live.get(rt);
            return St && (St.rate = function(tt) {
              return tt > 0 && tt < 1 / 0 ? tt : 1
            }(Bt), tt.rate(St.rate, rt)), kt
          },
          getVolume: () => {
            var tt, Bt;
            return (null !== (tt = null === (Bt = this.live.get(rt)) || void 0 === Bt ? void 0 : Bt.rel) && void 0 !== tt ? tt : 0) * this.level
          },
          getRelativeVolume: () => {
            var tt, Bt;
            return null !== (tt = null === (Bt = this.live.get(rt)) || void 0 === Bt ? void 0 : Bt.rel) && void 0 !== tt ? tt : 0
          },
          setRelativeVolume: tt => (this.setRel(rt, tt), kt),
          setPannerAttr: St => {
            if (Bt && this.live.has(rt)) {
              const Bt = {
                ...uS,
                refDistance: 3
              };
              for (const [tt, rt] of Object.entries(St)) "number" !== typeof rt && "string" !== typeof rt || (Bt[tt] = rt);
              tt.pannerAttr({
                coneOuterAngle: Bt.coneOuterAngle
              }, rt), tt.pannerAttr(Bt, rt)
            }
            return kt
          },
          setPosition: St => (Bt && this.live.has(rt) && Number.isFinite(St[0] + St[1] + St[2]) && tt.pos(St[2], St[1], St[0], rt), kt),
          setMuffle: Bt => (this.live.has(rt) && this.listener.muffleSound(tt, rt, Bt), kt)
        };
        return kt
      }
      startSpatial(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt) {
        const xt = this.howl(tt, !0);
        let nt = null;
        if (!St) {
          if (this.failed.has(xt)) return null;
          const Bt = US[tt] === qS ? null : (Ut = nS[tt]).replace(/[_\-\s]*\d+$/, "") || Ut,
            kt = function(tt, rt, Bt) {
              return Bt <= 0 ? 0 : tt * Bt / Math.max(rt, Bt)
            }(zS(rt), Math.sqrt(Dt), Yt);
          if (nt = new lS(Bt, kt, this.now(), xt, this.voiceHost), !this.voices.admit(nt)) return null
        }
        var Ut;
        this.loadOnFirstPlay(xt, dt, !0);
        const Mt = function(tt, rt, Bt, kt, St) {
          if ("loaded" !== tt.state() || 0 !== tt._queue.length || !Number.isFinite(rt + Bt + kt)) return St();
          tt._pos = [kt, Bt, rt];
          try {
            return St()
          } finally {
            tt._pos = null
          }
        }(xt, Nt, gt, Lt, (() => this.start(tt, !0, rt, Bt, kt, St, dt)));
        return nt && (nt.id = Mt.id, nt.direct = "loaded" === xt.state() && !xt._playLock), xt.pannerAttr({
          coneOuterAngle: 360
        }, Mt.id), xt.pannerAttr({
          ...uS,
          refDistance: Yt
        }, Mt.id), xt.pos(Lt, gt, Nt, Mt.id), !St && this.posed && (0, XS.j)() && (0, XS.f)(dS[US[tt]], nS[tt], Nt - this.pose[2], Lt - this.pose[0]), Mt
      }
      aliveVoice(tt) {
        const rt = this.live.get(tt);
        if (!rt) return;
        const Bt = rt.howl._soundById(tt);
        if (Bt && !Bt._ended) return rt;
        this.forget(tt)
      }
      earDistSq(tt, rt, Bt) {
        if (!this.posed) return 0;
        const kt = tt - this.pose[2],
          St = rt - this.pose[1],
          Nt = Bt - this.pose[0];
        return kt * kt + St * St + Nt * Nt
      }
      start(tt, rt, Bt, kt, St, Nt, gt) {
        const Lt = zS(Bt),
          Yt = this.howl(tt, rt);
        this.loadOnFirstPlay(Yt, gt, rt);
        const Dt = Yt.play(fS.e),
          dt = Lt * this.master;
        return (0, fS.f)(Yt, dt, Dt), this.live.set(Dt, {
          howl: Yt,
          rel: Lt,
          gain: dt,
          fadeFrom: dt,
          fadeAt: 0,
          fadeMs: 0,
          rate: St,
          handle: kt,
          spatial: rt,
          stopTimer: void 0
        }), 0 !== kt && this.core.set(kt, Dt), 1 !== St && Yt.rate(St, Dt), Nt && Yt.loop(!0, Dt), {
          howl: Yt,
          id: Dt
        }
      }
      loadOnFirstPlay(tt, rt, Bt) {
        "unloaded" === tt.state() && (tt.load(), null !== rt && this.loadPick(rt, Bt))
      }
      loadPick(tt, rt) {
        let [Bt, kt] = tt;
        for (let Nt = Bt; Nt < Bt + kt; Nt++) {
          var St;
          const tt = this.howl(Nt, rt);
          "unloaded" === tt.state() && "loading" !== (null === (St = this.howls.get(eS(Nt, !rt))) || void 0 === St ? void 0 : St.state()) && tt.load()
        }
      }
      howl(tt, rt) {
        const Bt = eS(tt, rt);
        let kt = this.howls.get(Bt);
        if (!kt) {
          const St = this.createHowl(nS[tt], rt);
          St.on("end", (tt => {
            St.loop(tt) || this.forget(tt)
          })), St.on("stop", (tt => {
            this.forget(tt)
          })), St.on("play", (tt => {
            this.live.has(tt) && this.started.add(tt)
          })), St.on("loaderror", (tt => {
            if ("loaded" !== St.state()) {
              this.failed.add(St);
              for (const [tt, rt] of this.live) rt.howl === St && this.forget(tt)
            } else "number" === typeof tt && this.forget(tt)
          })), this.howls.set(Bt, St), kt = St
        }
        return kt
      }
      setRel(tt, rt) {
        const Bt = this.live.get(tt);
        Bt && (HS(Bt), Bt.fadeMs = 0, Bt.rel = zS(rt), Bt.gain = Bt.rel * this.master, (0, fS.f)(Bt.howl, Bt.gain, tt))
      }
      fade(tt, rt, Bt, kt) {
        const St = this.live.get(tt);
        if (!St) return;
        HS(St);
        const {
          howl: Nt
        } = St, gt = this.gainNow(St);
        St.rel = zS(rt), St.gain = St.rel * this.master;
        const Lt = Bt > 0 ? Math.min(Bt, 65535) : 0,
          Yt = "loaded" !== Nt.state() || Nt._playLock,
          Dt = 0 === Lt || gt === St.gain || Yt && Nt._queue.some((tt => "fade" === tt.event));
        St.fadeMs = Dt ? 0 : Lt, Dt ? (0, fS.f)(Nt, St.gain, tt) : (St.fadeFrom = gt, St.fadeAt = this.now(), Nt.fade(gt, St.gain, Lt, tt)), kt && (Dt ? Nt.stop(tt) : St.stopTimer = setTimeout((() => {
          St.stopTimer = void 0, Nt.stop(tt)
        }), Lt))
      }
      gainNow(tt) {
        if (tt.fadeMs > 0) {
          const rt = (this.now() - tt.fadeAt) / tt.fadeMs;
          if (rt < 1) return tt.fadeFrom + (tt.gain - tt.fadeFrom) * Math.max(0, rt);
          tt.fadeMs = 0
        }
        return tt.gain
      }
      forget(tt) {
        this.started.delete(tt);
        const rt = this.live.get(tt);
        rt && (HS(rt), this.live.delete(tt), 0 !== rt.handle && this.core.get(rt.handle) === tt && this.core.delete(rt.handle))
      }
    }

    function eS(tt, rt) {
      return 2 * tt + (rt ? 1 : 0)
    }

    function HS(tt) {
      void 0 !== tt.stopTimer && (clearTimeout(tt.stopTimer), tt.stopTimer = void 0)
    }
    var vS = Bt(43997);

    function IS(tt, rt) {
      return rt.set(tt), rt
    }
    class GS {
      constructor(tt, rt, Bt, kt) {
        this.key = tt, this.model = rt, this.host = kt, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.QV = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.nM = !1, this.capacity = Math.max(1, Math.ceil(Bt)), this.records = new Float32Array(this.capacity * rk.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Kt.uc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(kt.cmd())
      }
      setOrigin(tt, rt, Bt) {
        this.origin[0] = tt, this.origin[1] = rt, this.origin[2] = Bt
      }
      markDirty(tt) {
        !this.nM && tt >= 0 && tt < this.capacity && tt < Kt.uc.Max && this.gC(tt, tt + 1)
      }
      commit(tt) {
        if (this.nM) return;
        (tt = Math.min(Math.max(Math.floor(tt), 0), this.capacity, Kt.uc.Max)) > this.count && this.gC(this.count, tt), this.count = tt;
        const {
          origin: rt,
          sentOrigin: Bt,
          dirtyList: kt
        } = this, St = this.QV !== tt, Nt = Bt[0] !== rt[0] || Bt[1] !== rt[1] || Bt[2] !== rt[2];
        if (0 === kt.length && !St && !Nt) return;
        const gt = this.host.cmd();
        if (!gt || !this.make(gt)) return;
        const Lt = kt.length,
          {
            records: Yt,
            tailView: Dt
          } = this;
        for (let dt = 0; dt < Lt; dt++) {
          const tt = kt[dt],
            rt = tt * rk.e,
            Bt = dt * Kt.uc.Bytes,
            St = 0 !== Yt[rt + rk.g] ? Kt.uc.Hidden : 0;
          Dt.setUint32(Bt, (tt | St) >>> 0, !0), Dt.setFloat32(Bt + 4, Yt[rt], !0), Dt.setFloat32(Bt + 8, Yt[rt + 1], !0), Dt.setFloat32(Bt + 12, Yt[rt + 2], !0)
        }
        if ((0, Kt.Se)(gt, 0, this.key, tt, rt, Lt, this.tailOf(Lt))) {
          for (let tt = 0; tt < Lt; tt++) this.isDirty[kt[tt]] = 0;
          kt.length = 0, this.QV = tt, Bt[0] = rt[0], Bt[1] = rt[1], Bt[2] = rt[2]
        }
      }
      grow(tt) {
        (tt = Math.ceil(tt)) <= this.capacity || this.nM || (this.records = IS(this.records, new Float32Array(tt * rk.e)), this.isDirty = IS(this.isDirty, new Uint8Array(tt)), this.tail = new Uint8Array(tt * Kt.uc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = tt)
      }
      dispose() {
        this.nM || (this.nM = !0, this.host.nM(this, this.made ? this.key : null))
      }
      make(tt) {
        if (!this.made && tt) {
          const {
            item: rt,
            scale: Bt,
            yaw: kt
          } = this.model;
          this.made = (0, Kt.Xe)(tt, 0, this.key, rt, Bt, kt)
        }
        return this.made
      }
      tailOf(tt) {
        const rt = tt * Kt.uc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === rt || (this.tailCut = this.tail.subarray(0, rt)), this.tailCut
      }
      gC(tt, rt) {
        const {
          dirtyList: Bt,
          isDirty: kt
        } = this;
        for (let St = tt; St < rt; St++) 0 === kt[St] && (kt[St] = 1, Bt.push(St))
      }
    }
    var RS = Bt(45350);
    const ES = new TextEncoder,
      tN = new Uint8Array(0),
      rN = [0, 0, 0];
    class BN {
      constructor(tt, rt) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: tt,
          serverId: rt,
          owes: tt => {
            this.owing.add(tt)
          },
          settled: (tt, rt) => {
            this.owing.delete(tt), rt && this.live.delete(tt)
          }
        }
      }
      create(tt, rt) {
        return function(tt) {
          return Mt.g.includes(tt)
        }(tt) ? this.add({
          lifeform: nt.g.indexOf(tt)
        }, rt) : null
      }
      createCosmetic(tt, rt) {
        const Bt = RS.COSMETIC_MODEL_KEYS.get(tt);
        return void 0 === Bt ? null : this.add({
          attachment: Bt
        }, rt)
      }
      add(tt, rt) {
        const Bt = new kN(++this.keys, tt, rt, this.host);
        return this.live.add(Bt), Bt
      }
      disposeAll() {
        for (const tt of [...this.live]) tt.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const tt = this.host.cmd();
        for (const rt of this.owing)
          if (!rt.sync(tt)) return
      }
    }
    class kN {
      constructor(tt, rt, Bt, kt) {
        this.key = tt, this.source = rt, this.scale = Bt, this.host = kt, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = tN, this.perch = null, this.opacity = 1, this.owed = 1, this.nM = !1, this.sync()
      }
      setPose(tt, rt) {
        this.nM || (this.feet[0] = tt[0], this.feet[1] = tt[1], this.feet[2] = tt[2], this.yaw = rt, this.owed |= 2, this.sync())
      }
      setVisible(tt) {
        this.nM || tt === this.visible || (this.visible = tt, this.owed |= 4, this.sync())
      }
      setClip(tt) {
        this.nM || tt === this.clip || (this.clip = tt, this.clipBytes = null === tt ? tN : ES.encode(tt), this.owed |= 16, this.sync())
      }
      setPerch(tt) {
        this.nM || (this.perch = tt, this.owed |= 32, this.sync())
      }
      setOpacity(tt) {
        !this.nM && tt !== this.opacity && Number.isFinite(tt) && (this.opacity = tt, this.owed |= 64, this.sync())
      }
      dispose() {
        this.nM || (this.nM = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(tt) ? (this.host.settled(this, this.nM), !0) : (this.host.owes(this), !1)
      }
      write(tt) {
        if (!tt) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Kt.$e)(tt, 0, this.key, this.source.lifeform, this.scale) : (0, Kt.ye)(tt, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: rt,
          perch: Bt
        } = this, kt = (2 & rt ? Kt.Tc.Pose : 0) | (4 & rt ? Kt.Tc.Visible : 0) | (16 & rt ? Kt.Tc.Clip : 0) | (32 & rt ? Kt.Tc.Perch : 0) | (64 & rt ? Kt.Tc.Opacity : 0);
        if (0 !== kt) {
          var St, Nt;
          if (!(0, Kt.Ze)(tt, 0, this.key, kt, this.visible ? 1 : 0, Bt ? 1 : 0, this.feet, this.yaw, Bt ? this.host.serverId(Bt.Fk) : 0, null !== (St = null === Bt || void 0 === Bt ? void 0 : Bt.offset) && void 0 !== St ? St : rN, null !== (Nt = null === Bt || void 0 === Bt ? void 0 : Bt.yaw) && void 0 !== Nt ? Nt : 0, this.opacity, 16 & rt ? this.clipBytes : tN)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, Kt.Ye)(tt, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var SN = Bt(44345);

    function NN(tt, rt, Bt, kt) {
      return (0, SN.c)(), (0, Kt.Lf)(tt, rt, Bt, kt)
    }
    var gN = Bt(43985),
      LN = Bt(44349);
    const YN = [0, 0, 0],
      DN = [0, 0, 0],
      dN = [0, 0, 0],
      xN = [0, 0, 0],
      nN = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      UN = [0, 0, 0],
      MN = [0, 0],
      iN = [1, 1, 1],
      WN = 1 / 3;
    const fN = Bk.i;

    function KN(tt) {
      const rt = Bk.e[tt],
        Bt = rt && Bk.i[rt.mainMultiblock];
      return Bt && {
        main: Bt,
        x: rt.compX,
        y: rt.compY,
        z: rt.compZ
      }
    }

    function ZN(tt) {
      if (null === tt || void 0 === tt) return Kt.ad;
      const rt = +tt;
      return Number.isInteger(rt) && rt >= -2147483648 && rt <= 2147483647 && String(rt) === String(tt) ? rt : Kt.ad
    }

    function XN(tt, rt, Bt) {
      return (0, Kt.Qf)(tt, 0, rt, null !== Bt && void 0 !== Bt ? Bt : Number.NaN)
    }
    class QN {
      constructor(tt) {
        this.deps = tt, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new BN((() => this.deps.cmd()), ZN), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * rk.i), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Gk((tt => {
          const rt = this.deps.sendCmd();
          null !== rt && NN(rt, 0, gN.e.GameCodeMessage, (0, PB.d)((0, gN.w)(tt)))
        }), (() => this.deps.connectionSuspended()), vk), this.poolHost = {
          cmd: () => this.deps.cmd(),
          nM: (tt, rt) => {
            this.livePools.delete(tt), null !== rt && (this.owedFrees.push(rt), this.flushOwed())
          }
        }, this.api = tt.api, this.live = tt.live, this.chunks = tt.chunks, this.items = tt.items, this.tables = tt.tables
      }
      isLocal(tt) {
        return null !== tt && void 0 !== tt && +tt === this.api.localId
      }
      assertLocal(tt, rt) {
        if (!this.isLocal(tt)) throw new Error(`Attempted to ${rt} for a player that is not the local player`)
      }
      wZ(tt) {
        const rt = this.api.wZ(tt);
        if (!rt) throw new Error(`Entity ${tt} has no replicated position`);
        return rt
      }
      checkValid(tt) {
        return !!this.deps.isSessionLive() && (null === tt || void 0 === tt || this.api.checkValid(tt))
      }
      isAlive(tt) {
        return !1 !== this.api.isAlive(tt)
      }
      getItemStat(tt, rt, Bt) {
        return this.isLocal(tt) || null !== tt && "Player" === this.api.getEntityType(tt) ? this.tables.getItemStat(rt, Bt) : this.tables.getDefaultItemStat(rt, Bt)
      }
      getClientOption(tt, rt) {
        return this.assertLocal(tt, "get a client option"), this.tables.getClientOption(rt)
      }
      openShop(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(tt, "open shop"), Yt.g.Fx("showShopFromServer", {
          toggle: rt,
          CN: Bt
        }, !0)
      }
      sendMessage(tt, rt, Bt) {
        this.assertLocal(tt, "send a message");
        const kt = "string" === typeof rt ? [{
          str: rt,
          style: Bt
        }] : rt;
        Yt.g.Fx("chat", {
          content: kt
        }, !0)
      }
      getEntityType(tt) {
        return this.api.getEntityType(tt)
      }
      getEntityName(tt) {
        const rt = ZN(tt);
        return rt === Kt.ad ? void 0 : (0, vS.k)(this.api, rt)
      }
      hasEffect(tt, rt) {
        const Bt = ZN(tt);
        return Bt !== Kt.ad && (0, vS.g)(this.api, Bt, rt)
      }
      getMetaInfo(tt) {
        return this.tables.getMetaInfo(tt)
      }
      getPlayerDbId(tt) {
        return this.assertLocal(tt, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(tt, rt, Bt) {
        if (!this.chunks.dataCleared(tt, rt, Bt)) return (0, vS.d)(this.api, tt, rt, Bt)
      }
      wn(tt, rt, Bt, kt) {
        this.setBlockId(tt, rt, Bt, this.tables.getItemId(kt))
      }
      setOtherEntitySetting(tt, rt, Bt, kt) {
        if (!this.isLocal(tt)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Kt.kd, Bt)) throw new Error(`Unknown other-entity setting ${Bt}`);
        const St = Kt.kd[Bt],
          Nt = ZN(rt);
        if (Nt === Kt.ad || !this.deps.beforeWrite()) return;
        const gt = (0, PB.d)(kt);
        if (gt.length > 16384) throw new Error(`The other-entity setting ${Bt}'s value is over 16384 bytes`);
        const Lt = this.api.memoryView(Uint8Array, this.api.scratch(), gt.length, "set_other_entity_setting's value");
        Lt && (Lt.set(gt), this.api.queries.setOtherEntitySetting(Nt, St, gt.length))
      }
      getPositionView(tt) {
        return this.live.position(+tt)
      }
      readDrawnPosition(tt, rt) {
        return this.api.readDrawnPosition(ZN(tt), rt)
      }
      getDrawnHeading(tt) {
        const rt = this.drawnEntity(tt);
        if (!rt) return null;
        if (1 === Kt.sb.headingIsDrawn(rt, 0)) return Kt.sb.heading(rt, 0);
        const Bt = this.api.apiView;
        return this.isLocal(tt) && 0 === (Kt.u.playerFlags(Bt, 0) & Kt.Hd.FreeCam) ? Kt.u.heading(Bt, 0) : null
      }
      getDrawnEyeHeight(tt) {
        const rt = this.drawnEntity(tt),
          Bt = rt ? Kt.sb.eyeHeight(rt, 0) : 0;
        return Bt > 0 ? Bt : null
      }
      getServerOpacity(tt) {
        const rt = this.drawnEntity(tt);
        return rt ? Kt.sb.opacity(rt, 0) : 1
      }
      isArmourPartWorn(tt, rt) {
        const Bt = this.drawnEntity(tt);
        return null !== Bt && 0 !== (Kt.sb.armourWorn(Bt, 0) & 1 << nt.c.indexOf(rt))
      }
      drawnEntity(tt) {
        const rt = ZN(tt);
        return rt === Kt.ad || this.api.queries.directorEntity(rt) < Kt.sb.BYTES ? null : this.api.scratchData(Kt.sb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(tt) {
        const rt = ZN(tt);
        return rt !== Kt.ad && 1 === this.api.queries.entityDrawn(rt)
      }
      getPlayerIds() {
        return LN.g.ids()
      }
      getPlayerCosmetics(tt) {
        var rt;
        return null !== (rt = (0, LN.j)(tt)) && void 0 !== rt ? rt : null
      }
      getLocalPlayerMovement() {
        const tt = Kt.u.playerFlags(this.api.apiView, 0);
        return 0 === (tt & Kt.Hd.Replay) && this.api.readDrawnPosition(this.api.localId, dN) ? {
          onGround: 0 !== (tt & Kt.Hd.OnGround),
          jumpHeld: 0 !== (tt & Kt.Hd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !Ak(tt = this.deps.localPhysicsType()) && tt !== yt.n.SLEEPING;
        var tt
      }
      gJ(tt) {
        return this.isLocal(tt) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var tt, rt;
        return "Gun" === (null === (tt = this.aliveHeld()) || void 0 === tt || null === (rt = tt.typeObj) || void 0 === rt ? void 0 : rt.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var tt, rt;
        const Bt = (0, lk.b)(qk.e.get("crosshairGameView"), qk.e.get("crosshairShownOverride"));
        if (null !== Bt) return Bt;
        const kt = null === (tt = this.aliveHeld()) || void 0 === tt ? void 0 : tt.typeObj,
          St = "Gun" === (null === kt || void 0 === kt ? void 0 : kt.type),
          Nt = St || !0 === (null === kt || void 0 === kt ? void 0 : kt.showsAimingUi),
          gt = 0 === (Kt.u.playerFlags(this.api.apiView, 0) & Kt.Hd.ZoomFirstPerson),
          Lt = null !== (rt = this.tables.getClientOption("gunshotOrigin")) && void 0 !== rt ? rt : null;
        return (0, lk.f)({
          gun: St,
          aimable: Nt
        }, gt, (0, ek.d)(), Lt)
      }
      setCrosshairShown(tt) {
        qk.e.set({
          crosshairShownOverride: tt
        })
      }
      getInventoryFreeSlotCount(tt) {
        return this.isLocal(tt) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(tt) {
        return this.isLocal(tt) ? this.items.selectedSlot : null
      }
      getItemSlot(tt, rt) {
        return this.isLocal(tt) ? this.items.slot(rt) : null
      }
      swapInventorySlots(tt, rt) {
        return this.items.swap(tt, rt)
      }
      isPlayerCrouching(tt) {
        if (this.isLocal(tt)) return 0 !== (Kt.u.playerFlags(this.api.apiView, 0) & Kt.Hd.Crouching);
        const rt = ZN(tt);
        return rt !== Kt.ad && 1 === this.api.queries.entityCrouching(rt)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Kt.u.playerFlags(this.api.apiView, 0) & Kt.Hd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.iJ()
      }
      getActionRay() {
        const tt = this.api.apiView;
        for (let rt = 0; rt < 3; rt++) nN.origin[rt] = Kt.u.Rtt(tt, 0, rt), nN.direction[rt] = Kt.u.actionDir(tt, 0, rt);
        return nN
      }
      canModifyBlockAt(tt, rt, Bt) {
        return 1 === this.api.queries.canModify(tt, rt, Bt)
      }
      isSolidToPlayerBlockId(tt) {
        return this.tables.isSolidBlockId(tt) && !this.chunks.isWalkThrough(tt)
      }
      blockNameToBlockId(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(tt, rt)
      }
      blockIdToBlockName(tt) {
        return this.tables.nameOfId(tt)
      }
      Ett(tt, rt, Bt, kt, St) {
        return 1 === this.api.queries.terrainBlocked(kt, tt, rt, Bt, ZN(null !== St && void 0 !== St ? St : null))
      }
      getChunkVersion(tt, rt, Bt) {
        return this.chunks.version(tt, rt, Bt)
      }
      scanBlocks(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        return this.chunks.scan(tt, rt, Bt, kt, St, Nt, gt, Lt)
      }
      readColumnTops(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        this.chunks.columnTops(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(tt, rt, Bt) {
        return this.chunks.isLoaded(tt, rt, Bt)
      }
      getBlockId(tt, rt, Bt) {
        return this.chunks.Id(tt, rt, Bt)
      }
      playSound(tt, rt, Bt, kt, St) {
        let Nt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(tt)) return null;
        const gt = this.playSoundFrom(rt, Bt, St, Nt);
        return 1 === kt ? gt : gt.rate(kt)
      }
      preloadSounds(tt) {
        var rt, Bt;
        null === (rt = (Bt = this.deps).preloadSounds) || void 0 === rt || rt.call(Bt, tt)
      }
      prepareSoundMuffle(tt) {
        ! function(tt) {
          (0, BS.whenAudioOutput)((() => {
            (0, kS.c)((() => {
              const {
                ctx: rt,
                masterGain: Bt
              } = BS.howlerOutput;
              rt && Bt && YS(rt, Bt, tt)
            }))
          }))
        }(tt)
      }
      setLavaMuffle(tt) {
        (0, DS.f)(tt)
      }
      playSoundFrom(tt, rt, Bt, kt) {
        var St, Nt;
        const gt = this.deps.playSound;
        if (!gt) return pS.d;
        const Lt = null === Bt || void 0 === Bt ? void 0 : Bt.ut,
          Yt = null !== (St = null === Bt || void 0 === Bt ? void 0 : Bt.maxHearDist) && void 0 !== St ? St : 15,
          Dt = null !== (Nt = null === Bt || void 0 === Bt ? void 0 : Bt.refDistance) && void 0 !== Nt ? Nt : 3;
        let dt = null;
        if (Array.isArray(Lt)) YN[0] = Lt[0], YN[1] = Lt[1], YN[2] = Lt[2], dt = YN;
        else if (void 0 !== Lt && null !== Lt) {
          const tt = ZN(Lt);
          if (!this.api.isLocal(tt)) {
            if (!this.api.readPosition(tt, YN)) return pS.d;
            dt = YN
          }
        }
        return gt(tt, rt, dt, dt && this.ear(), Yt, Dt, kt)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, DN)) DN[1] += JS;
        else {
          const tt = this.api.apiView;
          if (0 === Kt.u.viewProj(tt, 0, 3) && 0 === Kt.u.viewProj(tt, 0, 7) && 0 === Kt.u.viewProj(tt, 0, 11)) return null;
          for (let rt = 0; rt < 3; rt++) DN[rt] = Kt.u.eye(tt, 0, rt)
        }
        return Number.isFinite(DN[0] + DN[1] + DN[2]) ? DN : null
      }
      setBlockId(tt, rt, Bt, kt) {
        if (!Number.isInteger(kt) || kt < 0 || kt > 65535) throw new Error(`Invalid block id ${kt}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(tt, rt, Bt)) return;
        const St = Math.floor(tt),
          Nt = Math.floor(rt),
          gt = Math.floor(Bt),
          Lt = this.predictedCells(St, Nt, gt, kt);
        if (1 === this.api.queries.wn(St, Nt, gt, kt)) {
          for (let tt = 0; tt < Lt.length; tt += 5) this.chunks.setOverlay(Lt[tt], Lt[tt + 1], Lt[tt + 2], Lt[tt + 3], 1 === Lt[tt + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(tt) {
        return (0, zk.d)(qk.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, tt)
      }
      createParticles(tt, rt) {
        return this.deps.particles.create(tt, rt)
      }
      playParticleEffect(tt) {
        this.deps.particles.playEffect(tt)
      }
      burstParticlePreset(tt, rt, Bt) {
        this.deps.particles.burstPreset(tt, rt, Bt)
      }
      createGameMesh(tt, rt, Bt) {
        const kt = ++this.meshKeys,
          St = this.deps.cmd();
        if (!St) return kt;
        const {
          look: Nt,
          colour: gt
        } = function(tt) {
          switch (tt.kind) {
            case void 0:
            case "flatEmissive":
              return tt.onTop ? {
                look: Kt.$b.FlatOnTop,
                colour: [...tt.rgb, tt.alpha]
              } : tt.opaque ? {
                look: Kt.$b.FlatOpaque,
                colour: [...tt.rgb, 1]
              } : {
                look: Kt.$b.Flat,
                colour: [...tt.rgb, tt.alpha]
              };
            case "chevronPath":
              return {
                look: Kt.$b.Chevrons, colour: [...rS(tt.colour), tt.alpha]
              };
            case "furnaceFire":
              return {
                look: Kt.$b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(rt), Lt = Math.floor(tt.positions.length / 3), Yt = function(tt, rt) {
          const Bt = Math.floor(tt.positions.length / 3),
            kt = tt.indices.length,
            St = Bt * (rt ? 5 : 3),
            Nt = new Uint8Array(4 * (St + kt)),
            gt = new DataView(Nt.buffer);
          for (let Dt = 0; Dt < 3 * Bt; Dt++) gt.setFloat32(4 * Dt, tt.positions[Dt], !0);
          if (rt) {
            var Lt;
            const rt = null !== (Lt = tt.uvs) && void 0 !== Lt ? Lt : [];
            for (let tt = 0; tt < 2 * Bt; tt++) {
              var Yt;
              gt.setFloat32(4 * (3 * Bt + tt), null !== (Yt = rt[tt]) && void 0 !== Yt ? Yt : 0, !0)
            }
          }
          for (let Dt = 0; Dt < kt; Dt++) gt.setUint32(4 * (St + Dt), tt.indices[Dt], !0);
          return Nt
        }(tt, (0, rk.l)(rt));
        return (0, Kt.Ke)(St, 0, kt, Nt, gt, Bt, Lt, tt.indices.length, Yt) && this.liveMeshes.add(kt), kt
      }
      setGameMesh(tt, rt) {
        var Bt;
        const kt = this.deps.cmd();
        if (!kt) return;
        let St = 0;
        rt.anchor && (St |= Kt.cc.Anchor, UN[0] = rt.anchor[0], UN[1] = rt.anchor[1], UN[2] = rt.anchor[2]), void 0 !== rt.visible && (St |= Kt.cc.Visible), rt.uvOffset && (St |= Kt.cc.UvOffset, MN[0] = rt.uvOffset[0], MN[1] = rt.uvOffset[1]);
        const Nt = null !== (Bt = rt.visibility) && void 0 !== Bt ? Bt : 1;
        void 0 !== rt.visibility && (St |= Kt.cc.Visibility), rt.scale && (St |= Kt.cc.Scale, iN[0] = rt.scale[0], iN[1] = rt.scale[1], iN[2] = rt.scale[2]), 0 !== St && (0, Kt.Ne)(kt, 0, tt, St, rt.visible ? 1 : 0, UN, MN, Nt, iN)
      }
      disposeGameMesh(tt) {
        const rt = this.deps.cmd();
        rt && !(0, Kt.Le)(rt, 0, tt) || this.liveMeshes.delete(tt)
      }
      hasPackModel(tt) {
        var rt, Bt, kt;
        return null !== (rt = null === (Bt = (kt = this.deps).hasPackModel) || void 0 === Bt ? void 0 : Bt.call(kt, tt)) && void 0 !== rt && rt
      }
      disposeGameOutput() {
        const tt = tt => {
          try {
            tt()
          } catch (rt) {
            console.error("Error freeing client game output", rt)
          }
        };
        for (const rt of [...this.liveMeshes]) tt((() => {
          this.disposeGameMesh(rt)
        }));
        for (const rt of [...this.livePools]) tt((() => {
          rt.dispose()
        }));
        tt((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), tt((() => {
          this.setGroundArrowStyle(null)
        })), tt((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), tt((() => {
          this.setCrosshairShown(null)
        })), tt((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), tt((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(tt, rt) {
        const Bt = this.tables.idOf(tt.item);
        if (void 0 === Bt) return null;
        const kt = new GS(++this.poolKeys, {
          item: Bt,
          scale: tt.scale,
          yaw: tt.yaw
        }, rt, this.poolHost);
        return this.livePools.add(kt), kt
      }
      createMobModel(tt, rt) {
        return this.mobModels.create(tt, rt)
      }
      createCosmeticModel(tt, rt) {
        return this.mobModels.createCosmetic(tt, rt)
      }
      setRouteChevrons(tt) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !tt || 0 === tt.cells.length) return;
        const rt = `${tt.colour} ${tt.alpha}`;
        rt !== this.routeLook && (this.routeLook = rt, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(tt) {
          const [rt, Bt, kt] = tt[0].pos, St = [], Nt = [], gt = [];
          return tt.forEach(((tt, Lt) => {
            let {
              pos: Yt,
              way: [Dt, dt]
            } = tt;
            const xt = Yt[0] - rt + .5,
              nt = Yt[1] - Bt + .04,
              Ut = Yt[2] - kt + .5,
              [Mt, it] = [.35 * -dt, .35 * Dt],
              [Wt, ft] = [Lt * WN, (Lt + 1) * WN],
              Kt = St.length / 3;
            St.push(xt - .5 * Dt + Mt, nt, Ut - .5 * dt + it), St.push(xt - .5 * Dt - Mt, nt, Ut - .5 * dt - it), St.push(xt + .5 * Dt + Mt, nt, Ut + .5 * dt + it), St.push(xt + .5 * Dt - Mt, nt, Ut + .5 * dt - it), Nt.push(0, Wt, 1, Wt, 0, ft, 1, ft), gt.push(Kt, Kt + 1, Kt + 2, Kt + 1, Kt + 3, Kt + 2)
          })), {
            positions: St,
            uvs: Nt,
            indices: gt
          }
        }(tt.cells), {
          kind: "chevronPath",
          colour: tt.colour,
          alpha: tt.alpha
        }, tt.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(tt) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(tt, 250) / 1e3 * 1.2 * WN) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(tt) {
        this.pendingStyle = tt, this.flushOwed()
      }
      setLavaLights(tt, rt) {
        const Bt = 4 * Math.max(0, Math.min(rt, rk.i));
        for (let kt = 0; kt < this.pendingLava.length; kt++) this.pendingLava[kt] = kt < Bt ? tt[kt] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const tt = this.owedFrees;
        if (0 === tt.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const rt = this.deps.cmd();
        if (!rt) return tt.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Bt = 0;
        for (; Bt < tt.length && (0, Kt.We)(rt, 0, tt[Bt]);) Bt++;
        tt.splice(0, Bt);
        const kt = this.pendingStyle;
        if (void 0 !== kt) {
          (kt ? (0, Kt.Rf)(rt, 0, kt.width, kt.alpha, 1, kt.endAtSolidFace ? 1 : 0) : (0, Kt.Rf)(rt, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const St = this.pendingFar;
        void 0 !== St && (0, Kt.Of)(rt, 0, null !== St && void 0 !== St ? St : 0, null === St ? 1 : 0) && (this.pendingFar = void 0);
        const Nt = this.pendingTurn;
        void 0 !== Nt && (0, Kt.ue)(rt, 0, Nt.direction, Nt.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Kt.Wf)(rt, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(tt, rt) {
        const Bt = this.deps.cmd(),
          kt = ZN(tt);
        Bt && kt !== Kt.ad && (0, Kt.bg)(Bt, 0, kt, rt)
      }
      setFacingTolerance(tt, rt) {
        const Bt = this.deps.cmd(),
          kt = ZN(tt);
        Bt && kt !== Kt.ad && XN(Bt, kt, rt)
      }
      forEachEntity(tt) {
        const {
          api: rt
        } = this;
        for (let Bt = 0; Bt < rt.idStr.length; Bt++) {
          const kt = rt.idStr[Bt];
          null === kt || jt(rt.kinds[Bt]) || tt(kt)
        }
      }
      getEntityInfo(tt) {
        return this.deps.entityInfo.get(tt)
      }
      isEntityInteractable(tt) {
        const rt = ZN(tt);
        return rt !== Kt.ad && 1 === this.api.queries.entityInteractable(rt)
      }
      isLocalPlayer(tt) {
        return this.isLocal(tt)
      }
      getLineOwner(tt) {
        var rt;
        const Bt = null === (rt = this.deps.entityInfo.get(tt)) || void 0 === rt ? void 0 : rt.meshOpts;
        if (!Bt) return null;
        try {
          const {
            lineToEId: tt
          } = JSON.parse(Bt);
          return null !== tt && void 0 !== tt ? tt : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const tt = this.api.apiView;
        return xN[0] = Kt.u.eye(tt, 0, 0), xN[1] = Kt.u.eye(tt, 0, 1), xN[2] = Kt.u.eye(tt, 0, 2), xN
      }
      getCameraFar() {
        return Kt.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(tt) {
        null !== tt && (this.farSet = !0), this.pendingFar = tt, this.flushOwed()
      }
      turnCamera(tt, rt) {
        this.writeTurn({
          direction: [tt[0], tt[1], tt[2]],
          ms: rt
        })
      }
      writeTurn(tt) {
        const rt = this.deps.cmd();
        this.pendingTurn = rt && !(0, Kt.ue)(rt, 0, tt.direction, tt.ms) ? tt : void 0
      }
      clearPickupDelay(tt) {
        const rt = this.deps.cmd(),
          Bt = ZN(tt);
        rt && Bt !== Kt.ad && (0, Kt.ve)(rt, 0, Bt)
      }
      sendChat(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Bt = this.deps.sendCmd();
        return null !== Bt && NN(Bt, 0, gN.e.Chat, (0, PB.d)((0, gN.m)({
          Lx: tt,
          Yx: rt
        })))
      }
      sendMessageToServer(tt, rt) {
        this.gameMessages.push(tt, rt)
      }
      predictedCells(tt, rt, Bt, kt) {
        const St = this.chunks,
          Nt = [],
          gt = (tt, rt, Bt, kt, St) => {
            Nt.push(tt, rt, Bt, kt, this.tables.blockRootId(St) === this.tables.blockRootId(kt) ? 0 : 1)
          },
          Lt = St.Id(tt, rt, Bt),
          Yt = KN(Lt);
        if (Yt) {
          const [kt, Nt, Dt] = [tt - Yt.x, rt - Yt.y, Bt - Yt.z], dt = fN[St.Id(kt, Nt, Dt)], xt = null === dt || void 0 === dt ? void 0 : dt.positions.some((tt => tt.id === Lt && tt.x === Yt.x && tt.y === Yt.y && tt.z === Yt.z));
          for (const tt of (xt && dt ? dt : Yt.main).positions) St.Id(kt + tt.x, Nt + tt.y, Dt + tt.z) === tt.id && gt(kt + tt.x, Nt + tt.y, Dt + tt.z, 0, tt.id)
        }
        const Dt = KN(kt);
        if (Dt)
          for (const xt of Dt.main.positions) {
            const [kt, Nt, Lt] = [tt + xt.x - Dt.x, rt + xt.y - Dt.y, Bt + xt.z - Dt.z];
            gt(kt, Nt, Lt, xt.id, St.Id(kt, Nt, Lt))
          } else gt(tt, rt, Bt, kt, Lt);
        const dt = this.tables;
        if ((0 !== dt.attachedTopOf(Lt) || 0 !== dt.attachedTopOf(kt)) && St.isLoaded(tt, rt + 1, Bt)) {
          let Yt = St.Id(tt, rt + 1, Bt);
          for (let kt = 0; kt < Nt.length; kt += 5) Nt[kt] === tt && Nt[kt + 1] === rt + 1 && Nt[kt + 2] === Bt && (Yt = Nt[kt + 3]);
          const Dt = this.attachedTopWrite(Lt, kt, Yt);
          void 0 !== Dt && gt(tt, rt + 1, Bt, Dt, Yt)
        }
        return Nt
      }
      attachedTopWrite(tt, rt, Bt) {
        const kt = this.tables,
          St = kt.attachedTopOf(tt),
          Nt = kt.attachedTopOf(rt),
          gt = 0 !== St && 0 !== Bt && kt.blockRootId(Bt) === kt.blockRootId(St);
        return 0 !== St && 0 !== Nt && kt.blockRootId(tt) === kt.blockRootId(rt) ? gt && Bt !== Nt ? Nt : void 0 : 0 === Nt || !gt && 0 !== Bt ? gt ? 0 : void 0 : Nt
      }
    }
    const wN = Kt.pc + Kt.rc * Kt.yc.BYTES,
      hN = 2147483647,
      ON = new TextDecoder,
      jN = new TextEncoder,
      PN = Object.freeze({
        yx: 0,
        mY: null,
        amountAddedToSlot: 0
      }),
      cN = new Proxy({}, {
        get: () => () => Kt.id
      });

    function bN(tt) {
      return Number.isInteger(tt) && tt >= 0 && tt <= 65535
    }

    function mN(tt) {
      return Number.isInteger(tt) && tt >= 0 && tt <= 4294967295
    }
    class yN {
      constructor(tt) {
        this.deps = tt, this.dk = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Kt.rc), this.ids = new Uint16Array(Kt.rc), this.amounts = new Uint16Array(Kt.rc), this.attrRead = new Float64Array(Kt.rc).fill(-1), this.stale = new Uint16Array(Kt.rc), this.staleVersion = new Uint32Array(Kt.rc), this.instances = new Uint32Array(Kt.rc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(tt) {
        var rt;
        return Number.isInteger(tt) && tt >= 0 && tt < this.len && 0 !== this.ids[tt] && null !== (rt = this.facades[tt]) && void 0 !== rt ? rt : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const tt = [];
        for (let rt = 0; rt < Math.min(Kt.qd, this.len); rt++) tt.push(this.slot(rt));
        return tt
      }
      freeSlots() {
        let tt = 0;
        for (let rt = 0; rt < Math.min(Kt.qd - Kt.i, this.len); rt++) 0 === this.ids[rt] && tt++;
        return tt
      }
      amountOf(tt) {
        let rt = 0;
        for (let kt = 0; kt < Math.min(Kt.qd, this.len); kt++) {
          const St = this.slot(kt);
          var Bt;
          if ((null === St || void 0 === St ? void 0 : St.name) === tt) rt += null !== (Bt = St.amount) && void 0 !== Bt ? Bt : 1
        }
        return rt
      }
      instance(tt) {
        var rt;
        return null !== (rt = this.instances[tt]) && void 0 !== rt ? rt : 0
      }
      watch(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      touch() {
        this.version++
      }
      flush(tt) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Bt of [...this.listeners]) try {
            Bt()
          } catch (rt) {
            tt(rt)
          }
        }
      }
      chestOpened(tt, rt, Bt) {
        this.dk[0] = tt, this.dk[1] = rt, this.dk[2] = Bt, this.version++
      }
      refresh() {
        const tt = this.deps.api.apiView,
          rt = Kt.u.inventoryViewPtr(tt, 0),
          Bt = Kt.u.inventoryVersion(tt, 0),
          kt = Kt.u.selectedSlot(tt, 0);
        kt !== this.selected && (this.selected = kt, this.version++);
        const St = Kt.u.slotIcon(tt, 0);
        if (St !== this.slotIconId && (this.slotIconId = St, this.iconChanged = !0), rt === this.viewPtr && Bt === this.viewVersion) return;
        this.viewPtr = rt, this.viewVersion = Bt;
        const Nt = this.deps.api.memoryData(rt, wN, 4, "the inventory view"),
          gt = Nt ? Math.min(Nt.getUint32(0, !0), Kt.rc) : 0;
        gt !== this.len && (this.len = gt, this.version++);
        let Lt = 0;
        for (let Yt = 0; Yt < Kt.rc; Yt++) {
          const tt = Kt.pc + Yt * Kt.yc.BYTES,
            rt = null !== Nt && Yt < gt ? Kt.yc.item(Nt, tt) : 0;
          if (0 === rt || null === Nt) {
            0 !== this.ids[Yt] && (this.ids[Yt] = 0, this.attrRead[Yt] = -1, this.instances[Yt]++, this.version++);
            continue
          }
          const Bt = Kt.yc.amount(Nt, tt),
            kt = Kt.yc.attrVersion(Nt, tt);
          rt === this.ids[Yt] && Bt === this.amounts[Yt] || this.fill(Yt, rt, Bt), kt !== this.attrRead[Yt] && (this.stale[Lt] = Yt, this.staleVersion[Lt] = kt, Lt++)
        }
        Lt > 0 && this.fetchAttributes(Lt)
      }
      fill(tt, rt, Bt) {
        const {
          tables: kt
        } = this.deps, St = rt !== this.ids[tt];
        let Nt = this.facades[tt];
        Nt || (Nt = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[tt] = Nt), St && (Nt.name = kt.nameOfId(rt), Nt.typeObj = kt.itemType(rt), Nt.attributes = {
          customAttributes: {}
        }, this.attrRead[tt] = -1, this.instances[tt]++), Nt.amount = 0 === Bt ? null : Bt, this.ids[tt] = rt, this.amounts[tt] = Bt, this.version++
      }
      fetchAttributes(tt) {
        const {
          api: rt,
          onError: Bt
        } = this.deps, kt = rt.memoryView(Uint16Array, rt.scratch(), tt, "item_attributes_batch's slots");
        if (!kt) return void this.markRead(tt);
        kt.set(this.stale.subarray(0, tt));
        const St = rt.queries.itemAttributesBatch(tt),
          Nt = 4294967295 === St ? null : rt.memoryData(rt.scratch(), St, 4, "item_attributes_batch's answer");
        if (!Nt) return void this.markRead(tt);
        const gt = new Uint8Array(Nt.buffer, Nt.byteOffset, St);
        for (let Yt = 0; Yt + 8 <= St;) {
          const tt = Nt.getUint16(Yt, !0),
            rt = Nt.getUint32(Yt + 4, !0),
            kt = gt.subarray(Yt + 8, Yt + 8 + rt);
          Yt += 8 + (0, Wt.Le)(rt);
          const St = this.facades[tt];
          if (St && 0 !== this.ids[tt] && 0 !== rt) {
            try {
              St.attributes = JSON.parse(ON.decode(kt))
            } catch (Lt) {
              Bt(Lt)
            }
            this.version++
          }
        }
        this.markRead(tt)
      }
      markRead(tt) {
        for (let rt = 0; rt < tt; rt++) this.attrRead[this.stale[rt]] = this.staleVersion[rt]
      }
      swap(tt, rt) {
        return bN(tt) && bN(rt) && this.settle(this.queries().invSwap(tt, rt))
      }
      move(tt, rt, Bt) {
        return bN(tt) && bN(rt) && mN(Bt) && this.settle(this.queries().invMove(tt, rt, Bt))
      }
      quickMove(tt, rt, Bt, kt) {
        var St, Nt;
        if (!bN(tt) || !bN(rt) || !bN(Bt) || null !== kt && !mN(kt)) return null;
        const gt = this.queries().invQuickMove(tt, rt, Bt, null === kt ? -1 : Math.min(kt, hN)),
          Lt = gt === Kt.id ? Kt.Lb : null !== (St = null === (Nt = this.extras()) || void 0 === Nt ? void 0 : Nt[1]) && void 0 !== St ? St : Kt.Lb;
        return this.settle(gt), Lt === Kt.Lb ? null : Lt
      }
      remove(tt, rt, Bt) {
        return bN(tt) && mN(rt) && this.settle(this.queries().invRemove(tt, rt, Bt ? 1 : 0))
      }
      selectSlot(tt) {
        return bN(tt) && this.settle(this.queries().selectSlot(tt))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(tt, rt, Bt) {
        if (!bN(tt) || !Number.isInteger(rt)) return !1;
        const [kt, St, Nt] = Bt;
        return this.settle(this.queries().invEnchant(tt, rt, Math.floor(kt), Math.floor(St), Math.floor(Nt)))
      }
      craft(tt, rt, Bt) {
        let kt;
        try {
          kt = this.deps.tables.getItemId(tt)
        } catch {
          return PN
        }
        if (!bN(rt) || null !== Bt && (Number.isNaN(Bt) || Bt < 0)) return PN;
        const St = null === Bt || Bt > hN ? -1 : Math.floor(Bt),
          Nt = this.queries().craft(kt, rt, St);
        let gt = PN;
        const Lt = Nt === Kt.id ? null : this.extras();
        if (Lt) {
          const [tt, rt, Bt] = Lt;
          gt = {
            yx: tt,
            mY: rt === Kt.Lb ? null : rt,
            amountAddedToSlot: Bt
          }
        }
        return this.settle(Nt), gt
      }
      salvage(tt, rt, Bt) {
        let kt;
        try {
          kt = this.deps.tables.getItemId(rt)
        } catch {
          return !1
        }
        return bN(tt) && Number.isInteger(Bt) && this.settle(this.queries().salvage(tt, kt, Math.max(Math.min(Bt, hN), -hN)))
      }
      craftingView(tt, rt, Bt) {
        var kt;
        if (this.stopped) return null;
        const {
          api: St,
          onError: Nt
        } = this.deps, gt = tt ? jN.encode(tt) : null;
        if (null !== gt) {
          if (gt.length > 1024) return Nt(new Error(`The crafting station ${tt}'s name is over 1024 bytes`)), null;
          const rt = St.memoryView(Uint8Array, St.scratch(), gt.length, "crafting_view's station");
          if (!rt) return null;
          rt.set(gt)
        }
        const Lt = bN(rt) && bN(Bt),
          Yt = St.queries.craftingView(null !== (kt = null === gt || void 0 === gt ? void 0 : gt.length) && void 0 !== kt ? kt : 0, Lt ? rt : 0, Lt ? Bt : 0);
        return Yt < Kt.kb.BYTES ? (St.reportCorruption(`crafting_view's answer of ${Yt} bytes`), null) : St.memoryData(St.scratch(), Yt, 1, "crafting_view's answer")
      }
      queries() {
        var tt, rt;
        return !1 === (null === (tt = (rt = this.deps).beforeOp) || void 0 === tt ? void 0 : tt.call(rt)) ? (this.stopped = !0, cN) : this.deps.api.queries
      }
      extras() {
        const {
          api: tt
        } = this.deps;
        return tt.memoryView(Uint32Array, tt.scratch(), 3, "a sync query's extra words")
      }
      settle(tt) {
        if (tt === Kt.hd)(0, SN.c)();
        else if (tt !== Kt.id) {
          const rt = this.deps.cmd();
          rt && function(tt, rt, Bt) {
            return (0, SN.c)(), (0, Kt.ng)(tt, rt, Bt)
          }(rt, 0, tt) || this.deps.onError(new Error(`Sync op ${tt}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), tt !== Kt.id
      }
    }
    const FN = 1 / .6,
      pN = [0, 1, 0],
      aN = [0, 0, 0],
      sN = new Uint8Array(0),
      CN = 1.2 * TB.h.NM,
      VN = new TextEncoder,
      TN = [0, 0, 0],
      uN = [0, 0, 0],
      JN = new Map;

    function AN(tt) {
      let rt = JN.get(tt);
      return rt || (JN.size >= 64 && JN.clear(), rt = VN.encode(`{"emitRate":${tt}}`), JN.set(tt, rt)), rt
    }

    function qN(tt) {
      return Number.isFinite(tt) && tt > 0 ? tt : 0
    }

    function zN(tt, rt) {
      for (let Bt = 0; Bt < 3; Bt++) {
        const kt = Math.abs(rt[Bt]);
        TN[Bt] = tt[Bt] - kt, uN[Bt] = 2 * kt
      }
      return Number.isFinite(TN[0] + TN[1] + TN[2] + uN[0] + uN[1] + uN[2])
    }

    function lN(tt, rt) {
      return "pos1" === tt || "pos2" === tt ? void 0 : rt
    }

    function oN(tt, rt, Bt) {
      return tt.length > Kt.Dd.MaxOpts ? (Bt(new Error(`${rt}'s particle opts are over ${Kt.Dd.MaxOpts} bytes of JSON`)), null) : tt
    }
    const eN = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class HN {
      constructor(tt) {
        this.deps = tt, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(tt, rt) {
        var Bt;
        const kt = this.sink(),
          St = null !== (Bt = rt.half) && void 0 !== Bt ? Bt : aN;
        if (!kt || this.live >= Kt.Dd.MaxLiveKeys || this.nextKey > Kt.Dd.MaxKey || !zN(rt.pos, St)) return eN;
        const Nt = this.nextKey,
          gt = oN(function(tt) {
            var rt, Bt, kt;
            const St = JSON.stringify({
              texture: "string" === typeof tt.texture ? tt.texture : "smokePuff",
              capacity: tt.capacity,
              minLifeTime: tt.minLifeTime,
              maxLifeTime: tt.maxLifeTime,
              minSize: tt.minSize,
              maxSize: tt.maxSize,
              minEmitPower: tt.minEmitPower,
              maxEmitPower: tt.maxEmitPower,
              emitRate: qN(tt.emitRate),
              gravity: null !== (rt = tt.gravity) && void 0 !== rt ? rt : aN,
              dir1: null !== (Bt = tt.dir1) && void 0 !== Bt ? Bt : pN,
              dir2: null !== (kt = tt.dir2) && void 0 !== kt ? kt : pN,
              colorGradients: tt.colorGradients,
              blendMode: tt.blendMode,
              shrinkFrom: tt.shrinkFrom
            });
            return VN.encode(St)
          }(tt), "createParticles", this.deps.onError),
          Lt = tt.isLocal ? Kt.Dd.Local : 0;
        return gt && (0, Kt.if)(kt, 0, Nt, 0, Kt.Dd.PresetNone, Lt, TN, uN, gt) ? (this.nextKey++, this.live++, this.started = !0, new vN(this, this.session, Nt, tt, St)) : eN
      }
      playEffect(tt) {
        const rt = this.sink(),
          {
            pos1: Bt,
            pos2: kt
          } = tt;
        if (!rt || !Bt || !kt) return;
        for (let Nt = 0; Nt < 3; Nt++) TN[Nt] = Math.min(Bt[Nt], kt[Nt]), uN[Nt] = Math.abs(kt[Nt] - Bt[Nt]);
        if (!Number.isFinite(TN[0] + TN[1] + TN[2] + uN[0] + uN[1] + uN[2])) return;
        const St = oN(VN.encode(JSON.stringify(tt, lN)), "playParticleEffect", this.deps.onError);
        St && (0, Kt.ff)(rt, 0, 0, Kt.Dd.PresetNone, Kt.Dd.HasBox, 0, TN, uN, St)
      }
      burstPreset(tt, rt, Bt) {
        const kt = this.sink(),
          St = Math.min(Math.floor(Bt), Kt.Dd.MaxBurst);
        if (!kt || !Object.hasOwn(Kt.fc, tt) || !(St > 0)) return;
        const Nt = CN;
        for (let gt = 0; gt < 3; gt++) TN[gt] = rt[gt] - Nt / 2, uN[gt] = Nt;
        Number.isFinite(TN[0] + TN[1] + TN[2]) && (0, Kt.ff)(kt, 0, 0, Kt.fc[tt], Kt.Dd.HasBox, St, TN, uN, sN)
      }
      sessionEnded() {
        this.session++;
        const tt = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !tt || (0, Kt.jf)(tt, 0)
      }
      isSession(tt) {
        return tt === this.session
      }
      sinkFor(tt) {
        return this.isSession(tt) ? this.deps.cmd() : null
      }
      stop(tt, rt) {
        const Bt = this.sinkFor(tt);
        Bt && (0, Kt.lf)(Bt, 0, rt) && this.live--
      }
    }
    class vN {
      constructor(tt, rt, Bt, kt, St) {
        this.owner = tt, this.session = rt, this.key = Bt, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(St[0]), Math.abs(St[1]), Math.abs(St[2])], this.rate = qN(kt.emitRate), this.emitted = this.rate > 0;
        const Nt = kt.maxLifeTime * FN * 1e3 + 250;
        this.stopDelayMs = Nt >= 0 ? Math.min(Nt, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(tt, rt) {
        const Bt = this.sink();
        if (Bt) {
          if (rt)
            for (let tt = 0; tt < 3; tt++) this.half[tt] = Math.abs(rt[tt]);
          zN(tt, this.half) && (0, Kt.mf)(Bt, 0, this.key, Kt.Dd.HasBox, TN, uN, sN)
        }
      }
      setEmitRate(tt) {
        const rt = this.sink(),
          Bt = qN(tt);
        rt && Bt !== this.rate && (0, Kt.mf)(rt, 0, this.key, 0, aN, aN, AN(Bt)) && (this.rate = Bt, this.emitted ||= Bt > 0)
      }
      emit(tt) {
        const rt = this.sink(),
          Bt = Math.min(Math.floor(tt), Kt.Dd.MaxBurst);
        rt && Bt > 0 && (0, Kt.ff)(rt, 0, this.key, Kt.Dd.PresetNone, 0, Bt, aN, aN, sN) && (this.emitted = !0)
      }
      emitPoints(tt, rt, Bt) {
        const kt = this.sink(),
          St = Math.min(Math.floor(Bt), Kt.Dd.MaxPoints, Math.floor(rt.length / 4));
        if (!kt || !(St > 0) || !Number.isFinite(tt[0] + tt[1] + tt[2])) return;
        const Nt = new Uint8Array(rt.buffer, rt.byteOffset, St * Kt.Dd.PointBytes);
        (0, Kt.hf)(kt, 0, this.key, St, tt, Nt) && (this.emitted = !0)
      }
      setDirections(tt, rt) {
        const Bt = this.sink();
        if (!Bt || !Number.isFinite(tt[0] + tt[1] + tt[2] + rt[0] + rt[1] + rt[2])) return;
        const kt = VN.encode(JSON.stringify({
          dir1: [tt[0], tt[1], tt[2]],
          dir2: [rt[0], rt[1], rt[2]]
        }));
        (0, Kt.mf)(Bt, 0, this.key, 0, aN, aN, kt)
      }
      stop() {
        const tt = this.sink();
        this.stopped = !0, tt && (this.emitted ? (this.rate > 0 && (0, Kt.mf)(tt, 0, this.key, 0, aN, aN, AN(0)), setTimeout((() => {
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
    const IN = Mt.h,
      GN = new TextDecoder;

    function RN(tt, rt) {
      const {
        serverIds: Bt,
        kinds: kt
      } = tt;
      let St = 0;
      for (let Nt = 0; Nt < Bt.length; Nt++) {
        const tt = Bt[Nt];
        if (tt !== Kt.ad && !jt(kt[Nt])) {
          if (St === rt.length) {
            const tt = new Int32Array(Math.max(64, 2 * St));
            tt.set(rt), rt = tt
          }
          rt[St++] = tt
        }
      }
      return {
        ids: rt,
        count: St
      }
    }

    function EN(tt, rt) {
      return tt.length >= rt ? tt : new Int32Array(Math.max(rt, 2 * tt.length))
    }

    function tg(tt, rt, Bt, kt) {
      for (let St = 0; St < Bt; St += 4096) {
        const Nt = Math.min(4096, Bt - St),
          gt = tt.memoryView(Int32Array, tt.scratch(), Nt, "entity_info_batch's ids");
        if (!gt) return !1;
        gt.set(rt.subarray(St, St + Nt));
        const Lt = tt.queries.entityInfoBatch(Nt),
          Yt = 4294967295 === Lt ? null : tt.memoryData(tt.scratch(), Lt, 4, "entity_info_batch's records");
        if (!Yt) return !1;
        for (let tt = 0; tt + Kt.Vb.BYTES <= Lt;) {
          const rt = Kt.Vb.len(Yt, tt);
          kt(Kt.Vb.serverId(Yt, tt), rg(Yt, tt, rt)), tt += Kt.Vb.BYTES + (0, Wt.Le)(rt)
        }
      }
      return !0
    }

    function rg(tt, rt, Bt) {
      var kt, St, Nt;
      const gt = Kt.Vb.kind(tt, rt),
        Lt = 0 === gt ? null : Pt(gt);
      if (null === Lt) return null;
      const Yt = Kt.Vb.variation(tt, rt),
        Dt = Kt.Vb.pose(tt, rt),
        dt = Kt.Vb.meta(tt, rt),
        xt = Kt.Vb.mesh(tt, rt),
        nt = 0 !== (Kt.Vb.flags(tt, rt) & Kt.Sb.HasOpts),
        Ut = IN[Lt];
      return Object.freeze({
        type: Lt,
        variation: Yt === Kt.gd ? void 0 : null !== (kt = null !== (St = null === Ut || void 0 === Ut ? void 0 : Ut[Yt]) && void 0 !== St ? St : null === Ut || void 0 === Ut ? void 0 : Ut[0]) && void 0 !== kt ? kt : "default",
        pose: Dt === Kt.mc ? void 0 : null !== (Nt = Kt.Hb[Dt]) && void 0 !== Nt ? Nt : Kt.Hb[0],
        metaInfo: dt === Kt.mc ? void 0 : Kt.Rc[dt],
        meshKind: xt === Kt.mc ? void 0 : Kt.Pc[xt],
        meshOpts: nt ? GN.decode(new Uint8Array(tt.buffer, tt.byteOffset + rt + Kt.Vb.BYTES, Bt)) : void 0
      })
    }
    const Bg = 1,
      kg = 2;
    class Sg {
      constructor(tt) {
        this.deps = tt, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(tt, rt) {
        this.wanted = rt ? this.wanted | tt : this.wanted & ~tt;
        const Bt = 0 !== this.wanted;
        if (Bt === this.held) return;
        const kt = this.deps.cmd();
        null !== kt ? (0, Kt.rg)(kt, 0, Bt ? 1 : 0) ? (this.held = Bt, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Ng {
      constructor(tt) {
        this.deps = tt, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(tt) {
        var rt;
        return this.complete || this.fill(), null !== (rt = this.entries.get("string" === typeof tt ? tt : String(tt))) && void 0 !== rt ? rt : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(tt) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const tt = new Int32Array(2 * this.pending.length);
            tt.set(this.pending), this.pending = tt
          }
          this.pending[this.pendingCount++] = tt
        }
      }
      removed(tt) {
        this.entries.size > 0 && this.entries.delete(String(tt))
      }
      refresh() {
        const tt = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (tt > 0 && this.complete) {
          const {
            api: rt
          } = this.deps;
          let Bt = 0;
          const kt = this.ids = EN(this.ids, tt);
          for (let St = 0; St < tt; St++) {
            const tt = this.pending[St],
              Nt = rt.indexById.get(tt);
            void 0 === Nt || jt(rt.kinds[Nt]) ? this.entries.delete(String(tt)) : kt[Bt++] = tt
          }
          Bt > 0 && !this.batch(kt, Bt) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Bg, !1)
      }
      fill() {
        const {
          api: tt
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: tt
          } = this.deps, rt = tt.on;
          tt.want(Bg, !0), !rt && tt.on && (this.refill = this.midFrame)
        }
        const {
          ids: rt,
          count: Bt
        } = RN(tt, this.ids);
        this.ids = rt, Bt > 0 && !this.batch(rt, Bt) && (this.refill = !0)
      }
      batch(tt, rt) {
        return tg(this.deps.api, tt, rt, ((tt, rt) => {
          null === rt ? this.entries.delete(String(tt)) : this.entries.set(String(tt), rt)
        }))
      }
    }
    var gg = Bt(8095);

    function Lg(tt) {
      if ("message" !== tt.type || tt.Lx !== gg.Pc.NewClientOptions || tt.payloadKind !== Wt.oc.Msgpack) return null;
      const rt = (0, PB.c)(tt.payload);
      if (null === rt || "object" !== typeof rt || Array.isArray(rt)) throw new Error("NewClientOptions whose body isn't an object of options");
      return rt
    }
    var Yg = Bt(799),
      Dg = Bt(1761),
      dg = Bt(42473);

    function xg(tt, rt, Bt, kt, Nt, gt, Lt) {
      var Dt, dt, xt;
      switch (tt) {
        case Kt.je.ToggleMenu: {
          const tt = Kt.I[rt];
          St.g.toggleDialog("inventory", null !== tt && void 0 !== tt ? tt : null);
          break
        }
        case Kt.je.EditBoard:
          Yt.g.Fx("EditBoard", {
            pos: 0 === rt ? null : Bt
          });
          break;
        case Kt.je.EditCodeBlock:
        case Kt.je.ViewCodeBlock:
          Yt.g.Fx("EditCodeBlock", {
            pos: Bt,
            canChangePos: tt === Kt.je.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Kt.je.EditCustomLobbyBlock:
          Yt.g.Fx("EditCustomLobbyBlock", {
            pos: Bt
          });
          break;
        case Kt.je.OpenIronChest:
          Yt.g.Fx("OpenIronChest", {
            pos: Bt
          });
          break;
        case Kt.je.EditNameTag:
          Yt.g.Fx("EditNameTag", null !== (Dt = null === (dt = Nt.held()) || void 0 === dt || null === (xt = dt.attributes.customAttributes) || void 0 === xt ? void 0 : xt.text) && void 0 !== Dt ? Dt : "");
          break;
        case Kt.je.EditBook: {
          var nt, Ut, Mt;
          const tt = null === (nt = Nt.held()) || void 0 === nt ? void 0 : nt.attributes;
          Yt.g.Fx("EditBook", {
            pages: (0, Yg.Y)(null === tt || void 0 === tt || null === (Ut = tt.customAttributes) || void 0 === Ut ? void 0 : Ut.pages),
            title: null !== (Mt = null === tt || void 0 === tt ? void 0 : tt.customDisplayName) && void 0 !== Mt ? Mt : "Title",
            isPublished: !(null === tt || void 0 === tt || !tt.customDescription)
          });
          break
        }
        case Kt.je.CantChangeBlock:
          0 === rt && (0, Dg.j)(),
            function(tt, rt) {
              const Bt = rt.getClientOption("cantChangeError"),
                kt = rt.getClientOption(tt ? "cantBuildError" : "cantBreakError"),
                St = tt ? Bt : kt;
              (rt.getClientOption("canChange") || St || "You cannot modify this block" !== Bt) && Yt.g.Fx("showBottomMessage", {
                message: kt || Bt,
                type: "Error"
              })
            }(1 === rt, gt);
          break;
        case Kt.je.MiddleBarStart:
          Yt.g.Fx("middleScreenBarInitiate", {
            duration: kt,
            wS: 1 === Bt[0],
            horizBarRemOffset: rt
          });
          break;
        case Kt.je.MiddleBarStop:
          Yt.g.Fx("middleScreenBarRemove");
          break;
        case Kt.je.Hitmarker:
          Yt.g.Fx("localGunHitmarker", {
            mS: 1 === rt
          });
          break;
        case Kt.je.ShotsLeft:
          Yt.g.Fx("localPlayerNewShotsLeft", kt);
          break;
        case Kt.je.AimingOverlay:
          Yt.g.Fx("aimingOverlay", 3 === (3 & rt) ? "sniper" : "none");
          break;
        case Kt.je.BottomMessage:
          Yt.g.Fx("showBottomMessage", JSON.parse(Lt()));
          break;
        case Kt.je.Crosshair:
          Nt.inaccuracy = (0, cB.d)(kt), (0, dg.b)().crosshairAccuracy(Nt.inaccuracy);
          break;
        case Kt.je.ChargeStage:
          break;
        case Kt.je.EmoteWheelClose:
          Yt.g.Fx("requestEmoteWheelClose");
          break;
        case Kt.je.BlockMined:
          Yt.g.Fx("localBlockMined");
          break;
        default:
          throw new ft.b(`UiEvent of no kind: what ${tt}`)
      }
    }

    function ng(tt, rt) {
      var Bt;
      rt || (rt = {});
      const kt = null !== (Bt = rt.customAttributes) && void 0 !== Bt ? Bt : {};
      var St, Nt, gt;
      "Gun" === (null === tt || void 0 === tt ? void 0 : tt.type) && (kt.shotsLeft = null !== (St = null !== (Nt = kt.shotsLeft) && void 0 !== Nt ? Nt : null === (gt = kt.gunStats) || void 0 === gt ? void 0 : gt.clipSize) && void 0 !== St ? St : tt.clipSize);
      if (kt.enchantmentTier && (kt.enchantmentTier = kt.enchantmentTier.toString()), kt.enchantments)
        for (const xt in kt.enchantments) {
          const tt = kt.enchantments[xt];
          if ("number" !== typeof tt) {
            const rt = parseInt(tt);
            isNaN(rt) || rt < 0 ? kt.enchantments[xt] = void 0 : kt.enchantments[xt] = rt > 1e9 ? 1e9 : rt
          }
        }
      if (kt.enchantmentData)
        for (const xt in kt.enchantmentData) {
          const tt = kt.enchantmentData[xt];
          if (!tt) continue;
          if ("object" !== typeof tt) {
            kt.enchantmentData[xt] = void 0;
            continue
          }
          const rt = tt.icon,
            Bt = tt.description;
          var Lt, Yt, Dt, dt;
          if ("string" !== typeof rt) kt.enchantmentData[xt].icon = null !== (Lt = null === rt || void 0 === rt || null === (Yt = rt.toString) || void 0 === Yt ? void 0 : Yt.call(rt)) && void 0 !== Lt ? Lt : void 0;
          if ("string" !== typeof Bt) kt.enchantmentData[xt].description = null !== (Dt = null === Bt || void 0 === Bt || null === (dt = Bt.toString) || void 0 === dt ? void 0 : dt.call(Bt)) && void 0 !== Dt ? Dt : void 0
        }
      return rt.customAttributes = kt, rt
    }
    var Ug = Bt(39348),
      Mg = Bt(2610),
      ig = Bt(42542),
      Wg = Bt(39372),
      fg = Bt(8079);
    const Kg = 10,
      Zg = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Xg = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Qg = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function wg(tt, rt) {
      let Bt, kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Nt = () => (Bt = (0, Mg.q)(Bt, rt()), Bt);
      return {
        current: Nt,
        watch(rt) {
          const Bt = () => {
              rt(Nt())
            },
            gt = [tt.watch(Bt)];
          return null !== kt && gt.push((0, Mg.t)((tt => {
            tt.some(kt) && Bt()
          }))), null !== St && gt.push(St(Bt)), () => {
            for (const tt of gt) tt()
          }
        }
      }
    }

    function hg(tt) {
      return tt && {
        name: tt.name,
        amount: tt.amount,
        attributes: tt.attributes
      }
    }
    const Og = new WeakMap;

    function jg(tt) {
      let rt = Og.get(tt);
      return void 0 === rt && (rt = (0, Wg.creativeItemIds)().map((rt => ({
        name: tt.nameOfId(rt),
        amount: tt.isStackableId(rt) ? 1 : null,
        attributes: ng("Gun" === (0, Wg.itemTypeOf)(rt) ? {
          type: "Gun",
          clipSize: (0, Wg.clipSizeOf)(rt)
        } : void 0)
      }))), Og.set(tt, rt)), rt
    }

    function Pg(tt, rt, Bt, kt) {
      const St = rt => (tt.flush(kt), rt),
        Nt = Bt => {
          var kt, St, Nt, gt, Lt, Yt, Dt;
          const dt = tt.slot(Bt);
          if (!dt) return null;
          const {
            rootName: xt,
            metaStr: nt
          } = rt.getMetaInfo(dt.name);
          return {
            name: dt.name,
            amount: dt.amount,
            attributes: dt.attributes,
            instance: tt.instance(Bt),
            displayName: null !== (kt = dt.attributes.customDisplayName) && void 0 !== kt ? kt : rt.getDisplayName(xt),
            requiresAmmo: "RequiresAmmo" === nt,
            clipSize: null !== (St = null !== (Nt = null === (gt = dt.attributes.customAttributes) || void 0 === gt || null === (Lt = gt.gunStats) || void 0 === Lt ? void 0 : Lt.clipSize) && void 0 !== Nt ? Nt : null === (Yt = rt.getGunStats(xt)) || void 0 === Yt ? void 0 : Yt.clipSize) && void 0 !== St ? St : null === (Dt = dt.typeObj) || void 0 === Dt ? void 0 : Dt.clipSize
          }
        },
        gt = function(tt, rt) {
          let Bt = null,
            kt = {
              focus: null,
              recipes: [],
              detail: null
            },
            St = -1,
            Nt = !1;
          const gt = new Set;
          return {
            read() {
              var gt, Lt, Yt;
              if (null === Bt) return null !== kt.focus && (kt = {
                ...kt,
                focus: null
              }), kt;
              const Dt = St === tt.changes;
              if (kt.focus === Bt && Dt) return kt;
              const dt = Dt && Nt && (null === (gt = kt.focus) || void 0 === gt ? void 0 : gt.station) === Bt.station ? kt.recipes : null;
              if (St = tt.changes, 0 === tt.length) return kt = {
                focus: Bt,
                recipes: [],
                detail: null
              }, kt;
              let xt = 0;
              if (null !== Bt.recipe) try {
                xt = rt.getItemId(Bt.recipe.name)
              } catch {}
              const nt = tt.craftingView(Bt.station, xt, null !== (Lt = null === (Yt = Bt.recipe) || void 0 === Yt ? void 0 : Yt.mx) && void 0 !== Lt ? Lt : 0);
              return Nt = null !== nt, kt = null === nt ? {
                focus: Bt,
                recipes: [],
                detail: null
              } : function(tt, rt, Bt, kt) {
                const St = null === kt ? function(tt, rt) {
                    let Bt = Kt.kb.BYTES;
                    const kt = [];
                    for (let St = Kt.kb.recipes(tt, 0); St > 0; St--) {
                      const St = Kt.eb.flags(tt, Bt),
                        Nt = {
                          name: rt.nameOfId(Kt.eb.item(tt, Bt)),
                          mx: Kt.eb.recipe(tt, Bt),
                          requires: [],
                          produces: Kt.eb.produces(tt, Bt),
                          haveIngredients: 0 !== (St & Kt.ab.HaveIngredients),
                          listed: 0 !== (St & Kt.ab.Listed)
                        };
                      Bt = Fg(tt, Bt, ((Bt, kt, St) => {
                        Nt.requires.push({
                          items: mg(tt, kt, Bt, rt),
                          amt: St
                        })
                      })), kt.push(Nt)
                    }
                    return {
                      recipes: kt,
                      at: Bt
                    }
                  }(tt, rt) : {
                    recipes: kt,
                    at: yg(tt)
                  },
                  {
                    recipes: Nt
                  } = St;
                let {
                  at: gt
                } = St;
                const Lt = Kt.kb.flags(tt, 0);
                if (null === Bt.recipe || 0 === (Lt & Kt.jb.Detail)) return {
                  focus: Bt,
                  recipes: Nt,
                  detail: null
                };
                const Yt = {},
                  Dt = {};
                for (let nt = Kt.kb.ingredients(tt, 0); nt > 0; nt--) {
                  const Bt = Kt.Y.item(tt, gt),
                    kt = Kt.Y.from(tt, gt),
                    St = Kt.Y.amount(tt, gt);
                  gt += Kt.Y.BYTES;
                  const Nt = kt === Kt.G ? null : mg(tt, gt, kt, rt);
                  if (null !== Nt && (gt += 2 * kt), 0 === Bt) continue;
                  const Lt = rt.nameOfId(Bt);
                  Yt[Lt] = St, null !== Nt && (Dt[Lt] = Nt)
                }
                const {
                  name: dt,
                  mx: xt
                } = Bt.recipe;
                return {
                  focus: Bt,
                  recipes: Nt,
                  detail: {
                    name: dt,
                    mx: xt,
                    craftAllTimes: Kt.kb.craftAllTimes(tt, 0),
                    roomForOne: 0 !== (Lt & Kt.jb.RoomForOne),
                    resultStackable: Boolean(rt.getItemStat(dt, "stackable")),
                    amounts: Yt,
                    ingredientsCraftedFrom: Dt
                  }
                }
              }(nt, rt, Bt, dt), kt
            },
            setFocus(tt) {
              Bt = tt;
              for (const rt of [...gt]) rt()
            },
            watchFocus: tt => (gt.add(tt), () => {
              gt.delete(tt)
            })
          }
        }(tt, rt);
      return {
        states: {
          inventory: wg(tt, (() => {
            const Bt = tt.length;
            if (0 === Bt) return Zg;
            const kt = [];
            for (let rt = 0; rt < Kt.qd; rt++) kt.push(hg(tt.slot(rt)));
            const St = tt.slotIcon,
              Nt = kt[tt.selectedSlot];
            0 !== St && Nt && (kt[tt.selectedSlot] = {
              ...Nt,
              icon: rt.nameOfId(St)
            });
            const gt = (0, pt.f)((tt => rt.getClientOption(tt)));
            let Lt = [],
              Yt = null;
            if (Bt > Kt.qd) {
              for (let rt = Kt.qd; rt < Bt; rt++) Lt.push(hg(tt.slot(rt)));
              Yt = {
                type: null,
                pos: [...tt.dk],
                numSlots: Bt - Kt.qd,
                ironChest: null
              }
            } else gt && (Lt = jg(rt));
            return {
              player: kt,
              chestOrCreative: Lt,
              chest: Yt,
              creative: gt,
              selectedSlot: tt.selectedSlot,
              freeSlots: tt.freeSlots()
            }
          }), (0, Mg.k)(...pt.b)),
          hotbar: wg(tt, (() => {
            if (0 === tt.length) return Xg;
            const rt = [];
            for (let tt = 0; tt < Kg; tt++) rt.push(Nt(tt));
            return {
              items: rt,
              ammo: tt.amountOf("Ammo"),
              selectedSlot: tt.selectedSlot
            }
          }), (0, Mg.h)("DisplayName", "GunStats")),
          crafting: wg(tt, gt.read, null, gt.watchFocus),
          heldItemAim: wg(tt, (() => {
            var kt;
            if (!Bt()) return Qg;
            const St = null === (kt = tt.held()) || void 0 === kt ? void 0 : kt.typeObj,
              Nt = "Gun" === (null === St || void 0 === St ? void 0 : St.type),
              gt = void 0 !== St && void 0 !== rt.getItemStat(St.name, "dashImpulse");
            return {
              gun: Nt,
              aimable: Nt || !0 === (null === St || void 0 === St ? void 0 : St.showsAimingUi),
              chargeName: "Chargeable" === (null === St || void 0 === St ? void 0 : St.type) ? St.name : null,
              dashName: gt ? St.name : null
            }
          }), null, (tt => function(tt, rt) {
            let Bt = tt();
            return (0, fg.u)((() => {
              const kt = tt();
              kt !== Bt && (Bt = kt, rt(kt))
            }))
          }(Bt, tt)))
        },
        events: {
          hotbarSlotRequested: (0, Mg.e)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Mg.e)("ScrollInventorySlot"),
          numberKeyPressed: (0, Mg.e)("numkeyPressed"),
          inventoryDropRequested: (0, Mg.e)("DropInvenItem"),
          chestToggled: (0, Mg.e)("chestToggleFromServer"),
          chestRefreshed: (0, Mg.e)("chestRefreshedFromServer", bg),
          inventorySynced: (0, Mg.e)("syncedInvenFromServer", bg),
          enchantingTableOpened: (0, Mg.e)("enchantingTable", (tt => {
            let {
              position: Bt,
              Id: kt
            } = tt;
            return {
              position: [...Bt],
              blockName: rt.getMetaInfo(kt).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(rt) {
            tt.selectSlot(rt), tt.flush(kt)
          },
          removeInventoryItem(rt) {
            let {
              slot: Bt,
              amount: kt,
              drop: Nt
            } = rt;
            return St(tt.remove(Bt, kt, Nt))
          },
          swapInventorySlots(rt) {
            let {
              a: Bt,
              b: kt
            } = rt;
            return St(tt.swap(Bt, kt))
          },
          moveInventoryItem(rt) {
            let {
              from: Bt,
              to: kt,
              amount: Nt
            } = rt;
            return St(tt.move(Bt, kt, Nt))
          },
          quickMoveInventoryItem(rt) {
            let {
              slot: Bt,
              start: kt,
              end: Nt,
              amount: gt
            } = rt;
            return St(tt.quickMove(Bt, kt, Nt, gt))
          },
          closeChest() {
            tt.closeChest(), tt.flush(kt), Yt.g.Fx("chestClosedByPlayer")
          },
          focusCrafting(tt) {
            gt.setFocus(tt)
          },
          craftRecipe(rt) {
            let {
              name: Bt,
              mx: kt,
              times: Nt
            } = rt;
            return St(tt.craft(Bt, kt, Nt))
          },
          salvageItem(rt) {
            let {
              slot: Bt,
              name: kt,
              amount: Nt
            } = rt;
            return St(tt.salvage(Bt, kt, Nt))
          },
          enchantItem(rt) {
            let {
              slot: Bt,
              level: kt,
              tablePos: St
            } = rt;
            tt.enchant(Bt, kt, St)
          }
        },
        queries: {
          enchantingOffer(Bt) {
            let {
              slot: kt,
              blockName: St
            } = Bt;
            return function(tt, rt, Bt, kt) {
              const St = tt.slot(Bt);
              if (!St || !rt.getClientOption("canCraft") || !(0, Ug.l)(kt) || (0, Ug.i)(St.attributes)) return cg;
              const Nt = (0, Wg.enchantmentPerksOf)(rt.getItemId(St.name));
              if (0 === Nt.length) return cg;
              const gt = [];
              for (let Lt = 0; Lt < ig.h; Lt++) {
                const {
                  commonProb: tt,
                  uncommonProb: rt,
                  rareProb: Bt,
                  epicProb: St,
                  legendaryProb: Nt,
                  level: Yt
                } = (0, Ug.e)(kt, Lt);
                gt.push({
                  level: Yt,
                  odds: [tt, rt, Bt, St, Nt].map((tt => 100 * tt))
                })
              }
              return {
                perks: [...Nt],
                options: gt
              }
            }(tt, rt, kt, St)
          }
        }
      }
    }
    const cg = Object.freeze({
      perks: [],
      options: []
    });

    function bg() {
      return null
    }

    function mg(tt, rt, Bt, kt) {
      const St = [];
      for (let Nt = 0; Nt < Bt; Nt++) {
        const Bt = tt.getUint16(rt + 2 * Nt, !0);
        0 !== Bt && St.push(kt.nameOfId(Bt))
      }
      return St
    }

    function yg(tt) {
      let rt = Kt.kb.BYTES;
      for (let Bt = Kt.kb.recipes(tt, 0); Bt > 0; Bt--) rt = Fg(tt, rt);
      return rt
    }

    function Fg(tt, rt, Bt) {
      let kt = Kt.eb.requires(tt, rt);
      for (rt += Kt.eb.BYTES; kt > 0; kt--) {
        const kt = Kt.hb.items(tt, rt);
        null === Bt || void 0 === Bt || Bt(kt, rt + Kt.hb.BYTES, Kt.hb.amount(tt, rt)), rt += Kt.hb.BYTES + 2 * kt
      }
      return rt
    }
    class pg {
      constructor(tt) {
        this.api = tt, this.positions = new Map, this.targeted = {
          bJ: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          vF: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(tt) {
        let rt = this.positions.get(tt);
        return rt || (this.api.checkValid(tt) || this.api.isLocal(tt) ? (rt = [NaN, NaN, NaN], this.api.readPosition(tt, rt), this.positions.set(tt, rt), rt) : null)
      }
      iJ() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [rt, Bt] of this.positions) this.api.readPosition(rt, Bt) || this.api.checkValid(rt) || this.api.isLocal(rt) || this.positions.delete(rt);
        const tt = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Kt.u.playerFlags(tt, 0) & Kt.Hd.Breaking) && Kt.u.breakingProgress(tt, 0) >= 0, this.isBreaking)
          for (let rt = 0; rt < 3; rt++) this.breaking[rt] = Kt.u.breakingPos(tt, 0, rt)
      }
      refreshTarget() {
        const tt = this.api.apiView,
          rt = Kt.u.targetBlockId(tt, 0);
        if (this.hasTarget = rt !== Kt.cd, this.hasTarget) {
          const Bt = this.targeted;
          Bt.bJ = rt;
          for (let rt = 0; rt < 3; rt++) Bt.position[rt] = Kt.u.targetBlock(tt, 0, rt), Bt.normal[rt] = Kt.u.targetNormal(tt, 0, rt), Bt.vF[rt] = Kt.u.targetAdjacent(tt, 0, rt)
        }
      }
      despawned(tt) {
        const rt = this.positions.get(tt);
        rt && !this.api.isLocal(tt) && (rt.fill(NaN), this.positions.delete(tt))
      }
    }
    var ag = Bt(44012),
      sg = Bt(44e3),
      Cg = Bt(42171),
      Vg = Bt(39109);
    const Tg = 1,
      ug = 2;
    class Jg {
      constructor() {
        this.game = new Vg.c, this.client = new Vg.c, this.held = 0, this.movesFly = null
      }
      setGame(tt) {
        if (null === tt || "object" !== typeof tt) return !1;
        const {
          key: rt,
          value: Bt
        } = tt;
        return "string" === typeof rt && (this.game.setBooleanType(rt, Boolean(Bt)), !0)
      }
      setClient(tt, rt) {
        this.client.setBooleanType(tt, rt)
      }
      clearGame() {
        this.game = new Vg.c, this.movesFly = null
      }
      setMovesFly(tt) {
        this.movesFly = tt
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Tg : 0) | (this.client._getTotalBooleanVal() ? ug : 0)
      }
      write(tt) {
        const rt = this.perms(),
          {
            movesFly: Bt
          } = this;
        if (rt === this.held && null === Bt) return !0;
        let kt = Kt.Wb.Keep;
        return null !== Bt && (kt = Bt ? Kt.Wb.On : Kt.Wb.Off), !(!tt || !(0, Kt.Fe)(tt, 0, kt, rt, Bt ? 1 : 0)) && (this.held = rt, this.movesFly = null, !0)
      }
    }
    var Ag = Bt(44220);
    class qg {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = tt, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Dt.c,
          get y() {
            return rt()
          }
        }
      }
      get hasView() {
        const tt = this.api.apiView,
          rt = Kt.u.viewProj;
        return 0 !== rt(tt, 0, 3) || 0 !== rt(tt, 0, 7) || 0 !== rt(tt, 0, 11) || 0 !== rt(tt, 0, 15)
      }
      get cameraPosition() {
        const tt = this.api.apiView,
          {
            eye: rt
          } = this;
        for (let Bt = 0; Bt < 3; Bt++) rt[Bt] = Kt.u.eye(tt, 0, Bt);
        return rt
      }
      get cameraDirection() {
        const tt = this.api.apiView,
          rt = Kt.u.viewProj,
          Bt = rt(tt, 0, 3),
          kt = rt(tt, 0, 7),
          St = rt(tt, 0, 11),
          Nt = Math.hypot(Bt, kt, St),
          {
            forward: gt
          } = this;
        return Nt > 0 && (gt[0] = Bt / Nt, gt[1] = kt / Nt, gt[2] = St / Nt), gt
      }
      get cameraHeading() {
        return Kt.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Kt.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Kt.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Kt.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(tt) {
        return this.screenPos(tt, !0)
      }
      screenPos(tt, rt) {
        this.clip(tt, rt);
        const {
          clipX: Bt,
          clipY: kt,
          clipW: St
        } = this;
        if (St > 0) {
          const tt = Bt / St * 50,
            rt = -kt / St * 50;
          return Math.abs(tt) <= this.screenBandPct.x && Math.abs(rt) <= this.screenBandPct.y ? {
            x: 50 + tt,
            y: 50 + rt
          } : this.clampToBand(tt, rt)
        }
        const Nt = this.cameraPosition,
          gt = Math.hypot(tt[0] - Nt[0], tt[1] - Nt[1], tt[2] - Nt[2]),
          Lt = this.api.apiView,
          Yt = Kt.u.viewProj,
          Dt = gt > 0 ? Bt / gt : 0,
          dt = gt > 0 ? -kt / gt : 0,
          xt = Math.hypot(Yt(Lt, 0, 1), Yt(Lt, 0, 5), Yt(Lt, 0, 9)),
          nt = Dt / Math.hypot(Yt(Lt, 0, 0), Yt(Lt, 0, 4), Yt(Lt, 0, 8)),
          Ut = dt / xt,
          Mt = !(Math.abs(nt) >= .001 || Math.abs(Ut) >= .001);
        return this.clampToBand(Dt, Mt ? -(xt || 1) : dt)
      }
      projectDirectionToScreenPos(tt) {
        if (!this.hasView) return;
        const rt = this.cameraPosition,
          Bt = this.along;
        for (let kt = 0; kt < 3; kt++) Bt[kt] = rt[kt] + 10 * tt[kt];
        return this.screenPos(Bt, !1)
      }
      projectWorldPosToViewport(tt) {
        this.clip(tt, !0);
        const {
          clipX: rt,
          clipY: Bt,
          clipW: kt
        } = this;
        return kt > 0 ? {
          x: 50 + rt / kt * 50,
          y: 50 - Bt / kt * 50
        } : null
      }
      clip(tt, rt) {
        rt && (0, Ag.e)();
        const Bt = this.api.apiView,
          kt = tt[0] - Kt.u.origin(Bt, 0, 0),
          St = tt[1] - Kt.u.origin(Bt, 0, 1),
          Nt = tt[2] - Kt.u.origin(Bt, 0, 2),
          gt = Kt.u.viewProj;
        this.clipX = gt(Bt, 0, 0) * kt + gt(Bt, 0, 4) * St + gt(Bt, 0, 8) * Nt + gt(Bt, 0, 12), this.clipY = gt(Bt, 0, 1) * kt + gt(Bt, 0, 5) * St + gt(Bt, 0, 9) * Nt + gt(Bt, 0, 13), this.clipW = gt(Bt, 0, 3) * kt + gt(Bt, 0, 7) * St + gt(Bt, 0, 11) * Nt + gt(Bt, 0, 15)
      }
      clampToBand(tt, rt) {
        return (0, Dt.d)(tt, rt, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var zg = Bt(8108);
    const lg = new TextEncoder,
      og = new Uint8Array(Kt.M * Kt.L);
    class eg {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(tt) {
        this.buttons = tt, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(tt) {
        if (this.held) return;
        const rt = new Uint8Array(Kt.M),
          Bt = new Uint8Array(Kt.M);
        let kt = 0,
          St = 0;
        for (const {
            id: Nt,
            keycode: gt
          }
          of this.buttons) {
          if (kt === Kt.M) break;
          const {
            read: tt,
            written: Lt
          } = lg.encodeInto(Nt, og.subarray(St, St + Kt.L));
          if (tt < Nt.length) continue;
          const Yt = zg.m[gt];
          rt[kt] = "number" === typeof Yt ? Yt : 0, Bt[kt] = Lt, kt++, St += Lt
        }
        this.held = (0, Kt.te)(tt, 0, kt, rt, Bt, og.subarray(0, St))
      }
    }

    function Hg(tt, rt, Bt) {
      const kt = lg.encode(rt);
      return kt.length <= Kt.L && function(tt, rt, Bt, kt) {
        return (0, SN.c)(), (0, Kt.rf)(tt, rt, Bt, kt)
      }(tt, 0, Bt ? 1 : 0, kt)
    }
    const vg = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Ig = new TextDecoder,
      Gg = new TextEncoder,
      Rg = new Uint8Array(0),
      Eg = [0, 0, 0],
      tL = {
        off: Kt.Ld.Off,
        key: Kt.Ld.Key,
        touch: Kt.Ld.Touch
      };
    class rL {
      constructor(tt) {
        var rt;
        this.options = tt, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new eg, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = yt.n.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Jg, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = tt => {
          if ((0, ft.e)(tt)) throw tt;
          this.onError(tt)
        }, this.api = tt.api, this.tables = tt.tables, this.onError = null !== (rt = tt.onError) && void 0 !== rt ? rt : tt => {
          console.error("Error in client game callback", tt)
        };
        const Bt = tt.batchUpdates;
        this.netBatch = Bt ? function(tt, rt) {
          return {
            joins: tt => "message" === tt.type && tt.Lx === gg.Pc.NewClientOptions,
            run: Bt => {
              const kt = {};
              try {
                tt((() => {
                  try {
                    Bt()
                  } catch (tt) {
                    kt.threw = !0, kt.error = tt
                  }
                }))
              } catch (St) {
                rt(St)
              }
              if (kt.threw) throw kt.error
            }
          }
        }(Bt, this.onError) : void 0, this.renderFrame = new qg(this.api, tt.screenBandY), this.live = new pg(this.api), this.chunks = new tk(this.api.memory, (() => this.api.apiView)), this.items = new yN({
          api: this.api,
          tables: tt.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: tt.beforeOp
        });
        const kt = () => this.stopped() ? null : this.cmd,
          St = () => this.sessionLive;
        this.entityInfoWatch = new Sg({
          cmd: kt,
          onError: this.onError
        }), this.entityInfo = new Ng({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: St
        }), this.particles = new HN({
          cmd: kt,
          isSessionLive: St,
          onError: this.onError
        }), this.clientApi = new QN({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: tt.tables,
          cmd: kt,
          sendCmd: () => this.sendCmd(),
          isSessionLive: St,
          beforeWrite: () => {
            var rt;
            if (this.stopped()) return !1;
            const Bt = this.generation;
            return !1 !== (null === (rt = tt.beforeWrite) || void 0 === rt ? void 0 : rt.call(tt)) && Bt === this.generation
          },
          playerDbId: () => {
            const tt = this.session;
            if (null === tt) throw new Error("No game session has started, so the local player has no DB id");
            return tt.playerDbId
          },
          playSound: tt.playSound,
          preloadSounds: tt.preloadSounds,
          hasPackModel: tt.hasPackModel,
          connectionSuspended: tt.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new VB({
          api: this.api,
          reportError: rt => {
            var Bt;
            this.report(rt), null === (Bt = tt.reportCameraFault) || void 0 === Bt || Bt.call(tt, rt)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: tt.cameraScreen,
          showFacing: tt.showCameraFacing,
          watched: {
            predict: (tt, rt) => {
              this.predictFollowTarget(tt, rt)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Pg(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(tt) {
        const rt = this.sessionLive ? this.sendCmd() : null;
        return null !== rt && (Bt = rt, kt = 0, St = tt[0], Nt = tt[1], gt = tt[2], (0, SN.c)(), (0, Kt.we)(Bt, kt, St, Nt, gt));
        var Bt, kt, St, Nt, gt
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(tt) {
        const rt = this.liveCmd();
        return null === rt ? (this.pendingZoom = tt, !1) : (this.pendingZoom = null, (0, Kt.kg)(rt, 0, tt, 1))
      }
      fC(tt) {
        const rt = this.stopped() ? null : this.cmd;
        return null !== rt && (0, Kt.dg)(rt, 0, tt ? 1 : 0)
      }
      respawn() {
        const tt = this.sessionLive ? this.sendCmd() : null;
        return null !== tt && (rt = tt, Bt = 0, (0, SN.c)(), (0, Kt.Gf)(rt, Bt));
        var rt, Bt
      }
      bindCustomButtonKeys(tt) {
        this.customButtons.set(tt)
      }
      pressCustomButton(tt, rt) {
        const Bt = this.sessionLive ? this.sendCmd() : null;
        return null !== Bt && Hg(Bt, tt, rt)
      }
      predictSpectatorSwitch(tt, rt) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(tt, rt)
      }
      padMove(tt, rt, Bt, kt, St, Nt) {
        const gt = this.liveCmd();
        return null !== gt && (0, Kt.cf)(gt, 0, tt, rt, Bt, kt, St, Nt)
      }
      thirdPersonFor(tt) {
        const rt = this.liveCmd();
        return null !== rt && (0, Kt.qg)(rt, 0, null !== tt && void 0 !== tt ? tt : 1 / 0)
      }
      predictFollowTarget(tt, rt) {
        const Bt = this.liveCmd();
        return null !== Bt && (0, Kt.qf)(Bt, 0, tt, rt, 0)
      }
      clearFollowPrediction() {
        const tt = this.liveCmd();
        return null !== tt && (0, Kt.qf)(tt, 0, 0, 0, 1)
      }
      send(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kt = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== kt && NN(kt, Bt ? Wt.yd : 0, tt, (0, PB.d)(rt))
      }
      socketAttached(tt) {
        this.openSocket = tt, this.socketLeftSinceAttach = !1
      }
      socketDetached(tt) {
        this.openSocket === tt && (this.openSocket = 0)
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
      attach(tt) {
        const rt = () => tt.isStopped;
        this.stopped = rt, this.cmd = tt.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Bt = this.api.apiView;
        this.overflowGen = Kt.u.eventOverflowGen(Bt, 0), this.resyncOwed = 0 !== Kt.u.eventOverflowMask(Bt, 0), tt.setGameHost(this), tt.setEventWalker((tt => {
          this.api.walk(tt, this, rt)
        }))
      }
      watchPromptPick(tt) {
        this.promptWatch = tt, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : BL(Kt.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Kt.wc.None : Kt.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Kt.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === tt || tt >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, tt, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(tt) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(tt)
      }
      netEvent(tt) {
        "connection" === tt.type ? tt.phase === Wt.O.Activated && tt.conn !== this.activeConn && tt.conn > this.closedThrough ? (this.endSession(), this.activeConn = tt.conn, this.endGameGrants(), this.dropGameCamera()) : tt.phase !== Wt.O.Left && tt.phase !== Wt.O.Closed || tt.conn !== this.activeConn ? tt.phase === Wt.O.Resumed && 0 !== this.activeConn && tt.conn > this.closedThrough && (this.activeConn = tt.conn) : this.closeGame() : tt.conn === this.activeConn && 0 !== tt.conn && (tt.Lx === sg.x ? this.gunHit(tt.payload) : tt.Lx === gg.Pc.EditItemCraftingRecipes || tt.Lx === sg._ ? this.items.touch() : (this.serverOptions(tt), this.gameMessage(tt)));
        const rt = this.options.onNetEvent;
        rt && this.guard((() => {
          rt(tt)
        }))
      }
      serverOptions(tt) {
        const rt = this.options.serverOptions,
          Bt = rt ? this.decoded(Lg, tt) : null;
        if (rt && Bt) {
          this.guard((() => {
            rt.applyNewClientOptions(Bt)
          }));
          const tt = Bt.holdThirdPerson;
          void 0 !== tt && (this.thirdPersonWanted = tt, this.writeOwedThirdPerson())
        }
      }
      gameMessage(tt) {
        let rt = null;
        try {
          rt = function(tt) {
            if ("message" !== tt.type || tt.Lx !== gg.Pc.GameCodeMessage || tt.payloadKind !== Wt.oc.Msgpack) return null;
            const rt = (0, PB.c)(tt.payload);
            if (null === rt || "object" !== typeof rt || "string" !== typeof rt.messageType) throw new Error("GameCodeMessage without a messageType");
            return rt
          }(tt)
        } catch (Bt) {
          this.sessionLive && this.onError(Bt)
        }
        if (rt) {
          const {
            messageType: tt,
            data: Bt
          } = rt;
          if ((0, Ct.e)(tt)) return void this.guard((() => {
            (0, Ct.b)(tt, Bt)
          }));
          "freeCamPerms" === tt && this.freeCam.setGame(Bt) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (rt => {
            rt.onReceivedMessageFromServer(tt, Bt)
          }))
        }
      }
      decoded(tt, rt) {
        try {
          return tt(rt)
        } catch (Bt) {
          return this.onError(Bt), null
        }
      }
      setClientFreeCameraGrant(tt, rt) {
        this.freeCam.setClient(tt, rt), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(tt) {
        this.freeCam.setMovesFly(tt), this.writeFreeCam()
      }
      setBlockHighlight(tt) {
        this.highlight = tt, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const tt = this.thirdPersonWanted;
        tt !== this.thirdPersonHeld && this.thirdPersonFor(tt ? void 0 : 0) && (this.thirdPersonHeld = tt)
      }
      writeOwedHighlight() {
        const tt = this.liveCmd();
        if (null === tt || !this.highlightOwed) return;
        const rt = this.highlight;
        this.highlightOwed = null === rt ? !(0, Kt.Qe)(tt, 0, Eg, Eg, 0) : !(0, Kt.Qe)(tt, 0, rt.pos, rt.normal, 1)
      }
      localPlayerBound(tt) {
        var rt, Bt;
        if (0 === this.activeConn || this.sessionLive && tt === this.boundId) return;
        const kt = this.sessionLive;
        let St, Nt, Lt, Yt;
        this.endSession(), kt && this.restartGameCamera();
        try {
          var Dt;
          this.session = null;
          const tt = this.options.sessionInfo(this.activeConn);
          if (this.session = tt, !tt) return;
          St = tt.gameNameWithVariation, Nt = null !== (Dt = (0, gt.ub)(St)) && void 0 !== Dt ? Dt : void 0, Lt = (0, Ft.o)(tt.lobbyName), Yt = (0, Ft.A)(tt.lobbyName)
        } catch (Zt) {
          return void this.onError(Zt)
        }
        const dt = {
          localPlayerId: String(tt)
        };
        let xt = {},
          nt = [];
        try {
          var Ut, Mt;
          xt = null !== (Ut = null === (Mt = this.options.gameFactory((0, gt.Ab)(St))) || void 0 === Mt ? void 0 : Mt(Yt, Lt, Nt, dt)) && void 0 !== Ut ? Ut : {}
        } catch (Zt) {
          this.report(Zt)
        }
        try {
          var it, Wt;
          nt = function(tt, rt) {
            return Object.values({
              ...tt,
              ...rt
            }).filter((tt => null !== tt))
          }(null === (it = (Wt = this.options).defaultPlugins) || void 0 === it ? void 0 : it.call(Wt, Yt, Lt, Nt, dt), xt.plugins)
        } catch (Zt) {
          this.report(Zt)
        }
        const ft = [xt, ...nt];
        this.owners = ft, this.tickers = ft.filter((tt => void 0 !== tt.kn)), this.renderers = ft.filter((tt => void 0 !== tt.onAfterRender)), this.receivers = ft.filter((tt => void 0 !== tt.onReceivedMessageFromServer)), this.writeAltVeto(ft), this.writeHooks(ft), this.writePublicLobby(Yt), this.writeLocalDbId(null !== (rt = null === (Bt = this.session) || void 0 === Bt ? void 0 : Bt.playerDbId) && void 0 !== rt ? rt : null), this.boundId = tt, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(ft, (tt => {
          var rt;
          null === (rt = tt.onCreate) || void 0 === rt || rt.call(tt, this.clientApi)
        }));
        const Kt = this.generation;
        setTimeout((() => {
          if (Kt !== this.generation) return;
          (0, pt.f)((tt => this.tables.getClientOption(tt))) && jg(this.tables)
        }), 0)
      }
      chunkSlot(tt, rt, Bt, kt, St, Nt) {
        const gt = this.chunks.apply(tt, rt, Bt, kt, St, Nt);
        "arrived" === gt ? (0, st.f)() : "reset" === gt && (0, st.b)()
      }
      entityAdded(tt) {
        var rt;
        this.entityInfo.stale(tt), null === (rt = this.options.replayEntities) || void 0 === rt || rt.entityAdded(tt)
      }
      entityInfoChanged(tt) {
        var rt;
        this.entityInfo.stale(tt), null === (rt = this.options.replayEntities) || void 0 === rt || rt.entityInfoChanged(tt)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const tt = performance.now();
          this.round(this.tickers, kL), (0, fg.d)(performance.now() - tt)
        }
      }
      afterWalk(tt) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const rt = this.options.replayEntities;
        rt && this.guard((() => {
          this.entityInfoWatch.want(kg, rt.wantsWatch), rt.flush(this.entityInfoWatch.on)
        }));
        const Bt = this.api.apiView,
          kt = Kt.u.frameMs(Bt, 0);
        Cg.k.frame(kt, Kt.u.heading(Bt, 0), Kt.u.pitch(Bt, 0), Cg.i[tt]);
        const St = (0, fg.h)(tt, kt);
        if (null !== St) {
          const tt = this.renderFrame;
          this.guard((() => {
            (0, dg.b)().turnDamageIndicators(tt.cameraHeading), (0, dg.b)().turnSoundCues(tt.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(St)
          })), this.round(this.renderers, (rt => {
            rt.onAfterRender(St, tt)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== St)
        } catch (gt) {
          this.report(gt)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const Nt = this.ticks;
        this.ticks = 0, (0, fg.g)(Nt, tt, St, this.report)
      }
      entityRemoved(tt) {
        this.live.despawned(tt), this.entityInfo.removed(tt)
      }
      ackEventOverflow() {
        const tt = this.api.apiView,
          rt = Kt.u.eventOverflowGen(tt, 0),
          Bt = rt - this.overflowGen >>> 0;
        if (0 === Bt && !this.resyncOwed) return;
        this.overflowGen = rt;
        const kt = Kt.u.eventOverflowMask(tt, 0),
          St = this.cmd;
        0 === kt || null === St || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Kt.Be)(St, 0, kt);
        const Nt = this.options.onEventOverflow;
        0 !== Bt && Nt && this.guard((() => {
          Nt(kt, Bt)
        }))
      }
      gameCall(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        if (tt === Kt.kc.Director) try {
          return this.scriptedCamera.call(rt, Bt, kt, St, Nt, gt)
        } catch (Dt) {
          return this.report(Dt), Kt.nb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return tt === Kt.kc.AltVeto ? Kt.m.Allow : 0;
        try {
          return this.callGames(tt, rt, Bt, kt, St, Nt, gt, Lt)
        } catch (Dt) {
          throw (0, ft.e)(Dt) && (this.fault = Dt), Dt
        }
      }
      takeFault() {
        const tt = this.fault;
        return this.fault = void 0, tt
      }
      callGames(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Yt
        } = this.options, Dt = String(this.boundId);
        switch (tt) {
          case Kt.kc.AltVeto:
          case Kt.kc.AltAction: {
            const Lt = 0 !== gt,
              [dt, xt, nt] = Lt ? [rt, Bt, kt] : [void 0, void 0, void 0],
              Ut = Lt ? Yt.nameOfId(St) : "Air",
              Mt = BL(Nt);
            if (tt === Kt.kc.AltAction) return this.first((tt => {
              var rt;
              return null === (rt = tt.onPlayerAltAction) || void 0 === rt ? void 0 : rt.call(tt, Dt, dt, xt, nt, Ut, Mt)
            })), 0;
            const it = this.first((tt => {
              var rt;
              return null === (rt = tt.onPlayerAttemptAltAction) || void 0 === rt ? void 0 : rt.call(tt, Dt, dt, xt, nt, Ut, Mt)
            }));
            return "preventAction" === it ? Kt.m.Prevent : "preventPlacement" === it ? Kt.m.PreventPlacement : Kt.m.Allow
          }
          case Kt.kc.Click: {
            const tt = Lt,
              dt = 0 !== (tt & Kt.T.Alt),
              xt = 0 !== (tt & Kt.T.HasPos),
              nt = xt ? Yt.nameOfId(St) : "Air",
              [Ut, Mt, it] = xt ? [rt, Bt, kt] : [null, null, null],
              Wt = BL(Nt),
              ft = 0 !== (tt & Kt.T.Up),
              Zt = BL(gt);
            if (0 === (tt & Kt.T.AttackOnly) && this.first((tt => {
                var rt, Bt;
                return ft ? null === (rt = tt.onPlayerClickUp) || void 0 === rt ? void 0 : rt.call(tt, Dt, dt, Ut, Mt, it, nt, Wt) : null === (Bt = tt.onPlayerClick) || void 0 === Bt ? void 0 : Bt.call(tt, Dt, dt, Ut, Mt, it, nt, Wt)
              })), !ft && !dt && null !== Zt) {
              const tt = this.clientApi.getPositionView(Zt),
                rt = tt ? [tt[0], tt[1], tt[2]] : [0, 0, 0];
              this.first((tt => {
                var Bt;
                return null === (Bt = tt.onPlayerAttackEntity) || void 0 === Bt ? void 0 : Bt.call(tt, Dt, Zt, rt)
              }))
            }
            return 0
          }
          case Kt.kc.ChangeBlock: {
            const tt = Yt.nameOfId(St),
              gt = Yt.nameOfId(Nt);
            return this.first((St => {
              var Nt;
              return null === (Nt = St.onPlayerChangeBlock) || void 0 === Nt ? void 0 : Nt.call(St, Dt, rt, Bt, kt, tt, gt)
            })), 0
          }
          case Kt.kc.DropItem: {
            const tt = Yt.nameOfId(rt);
            return this.first((rt => {
              var St;
              return null === (St = rt.onPlayerDropItem) || void 0 === St ? void 0 : St.call(rt, Dt, tt, Bt, kt)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${tt}`)), 0
        }
      }
      changeBlockFail(tt, rt, Bt, kt, St, Nt, gt) {
        const Lt = St === Kt.Vc ? null : Ig.decode(this.api.eventBytes(Nt, Math.min(St, gt)));
        this.failures.push({
          Rk: [tt, rt, Bt],
          Ek: kt,
          tS: Lt
        })
      }
      changeBlockFailEnd() {
        const tt = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (rt => {
          var Bt;
          null === (Bt = rt.onChangeBlockFail) || void 0 === Bt || Bt.call(rt, tt)
        })), this.Fx("blockChangeRefused", null), this.Fx("EditBoard", {
          pos: null
        }), this.Fx("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(tt, rt, Bt, kt, St, Nt) {
        tt === Kt.Bc.ChestOpened ? this.items.chestOpened(Bt, kt, St) : tt !== Kt.Bc.Synced && tt !== Kt.Bc.ChestClosed && tt !== Kt.Bc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(tt, rt, Bt, kt) {
            switch (tt) {
              case Kt.Bc.Synced:
                Yt.g.Fx("syncedInvenFromServer");
                break;
              case Kt.Bc.ChestOpened:
              case Kt.Bc.ChestClosed:
                Yt.g.Fx("chestToggleFromServer", tt === Kt.Bc.ChestOpened, !0);
                break;
              case Kt.Bc.ChestRefreshed:
                Yt.g.Fx("chestRefreshedFromServer");
                break;
              case Kt.Bc.EnchantingTable:
                Yt.g.Fx("enchantingTable", {
                  Id: kt,
                  position: Bt
                });
                break;
              case Kt.Bc.HotbarRequest:
                Yt.g.Fx("setSelectedInventorySlotI", rt, !0);
                break;
              case Kt.Bc.Scrolled:
                Yt.g.Fx("ScrollInventorySlot", rt);
                break;
              case Kt.Bc.NumberKey:
                Yt.g.Fx("numkeyPressed", rt + 1);
                break;
              case Kt.Bc.DropRequested:
                Yt.g.Fx("DropInvenItem", 0 !== rt);
                break;
              default:
                throw new ft.b(`InventoryEvent of no kind: what ${tt}`)
            }
          }(tt, rt, [Bt, kt, St], Nt)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(tt, rt, Bt, kt) {
        this.Fx("shotPlayer", {
          playerId: String(tt),
          damage: rt,
          wasCrit: 0 !== kt,
          distance: Bt
        })
      }
      localHurt(tt, rt, Bt) {
        if (0 === (Bt & Wt.Ob.Watched)) this.Fx("closeShopOnDamaged", null);
        else if (!(0, Tt.f)()) return;
        this.guard((() => {
          Yt.g.Fx("damagedByOtherPlayer", {
            dB: null,
            direction: Number.isNaN(rt) ? null : rt,
            rB: tt
          })
        }))
      }
      attackHit(tt, rt, Bt, kt, St) {
        this.guard((() => {
          Yt.g.Fx("yourAttackHit", {
            mS: kt,
            screenPos: this.renderFrame.projectDirectionToScreenPos([tt, rt, Bt]),
            hitSelf: St
          })
        }))
      }
      physicsType(tt) {
        this.localPhysicsType = tt, this.Fx("PlayerPhysicsTypeUpdate", tt)
      }
      vehicleEffect(tt, rt, Bt, kt, St) {
        this.guard((() => {
          tt === Wt.Kd.UPDATE ? (0, ut.j)(rt, {
            icon: Bt,
            level: kt,
            displayName: null,
            durationMs: St
          }) : Vt.c.remove(rt)
        }))
      }
      zoomChanged(tt) {
        this.zoom = tt, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Fx("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Fx("showBottomMessage", vg)
      }
      showZoom() {
        const tt = this.scriptedCamera.holdsView();
        !this.zoomUnshown || tt && this.zoomHeld || (this.zoomUnshown = !1, this.Fx("cameraZoomSet", this.zoom)), this.zoomHeld = tt
      }
      gunHit(tt) {
        this.guard((() => {
          const {
            dB: rt,
            xB: Bt
          } = (0, ag.d)(sg.x, tt);
          Yt.g.Fx("damagedByOtherPlayer", {
            dB: rt,
            direction: Bt
          })
        }))
      }
      uiEvent(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        this.guard((() => {
          xg(tt, rt, [Bt, kt, St], Nt, this.items, this.options.tables, (() => Ig.decode(this.api.eventBytes(gt, Lt))))
        }))
      }
      writeAltVeto(tt) {
        const rt = this.cmd;
        if (!rt) return;
        let Bt;
        try {
          Bt = function(tt, rt) {
            const Bt = new Set;
            let kt = !1;
            for (const St of tt)
              if (St.onPlayerAttemptAltAction) {
                if (kt = !0, !St.altVetoBlocks) return {
                  mode: Kt.ne.All,
                  roots: []
                };
                for (const tt of St.altVetoBlocks) Bt.add(rt.getMetaInfo(tt).rootId)
              } return kt ? Bt.size > Kt.Mc ? {
              mode: Kt.ne.All,
              roots: []
            } : {
              mode: Kt.ne.Filter,
              roots: [...Bt]
            } : {
              mode: Kt.ne.Off,
              roots: []
            }
          }(tt, this.options.tables)
        } catch (St) {
          this.onError(St), Bt = {
            mode: Kt.ne.All,
            roots: []
          }
        }
        if (Bt.mode === Kt.ne.Off && !this.vetoSet) return;
        const kt = new Uint8Array(new Uint32Array(Bt.roots).buffer);
        (0, Kt.Mf)(rt, 0, Bt.mode, Bt.roots.length, kt) ? this.vetoSet = Bt.mode !== Kt.ne.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(tt) {
        const rt = this.cmd;
        if (!rt) return;
        const Bt = function(tt) {
          let rt = 0;
          for (const Bt of tt) Bt.onPlayerAltAction && (rt |= 1 << Kt.kc.AltAction), (Bt.onPlayerClick || Bt.onPlayerClickUp || Bt.onPlayerAttackEntity) && (rt |= 1 << Kt.kc.Click), Bt.onPlayerChangeBlock && (rt |= 1 << Kt.kc.ChangeBlock), Bt.onPlayerDropItem && (rt |= 1 << Kt.kc.DropItem);
          return rt
        }(tt);
        (0 !== Bt || this.hooksSet) && ((0, Kt.Vf)(rt, 0, Bt) ? this.hooksSet = 0 !== Bt : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const tt = this.cmd;
        tt && !this.stopped() && this.customButtons.write(tt)
      }
      writePromptWatch() {
        const tt = this.cmd,
          rt = this.promptWatch;
        rt !== this.promptWatchSent && tt && !this.stopped() && (0, Kt.sg)(tt, 0, tL[rt]) && (this.promptWatchSent = rt)
      }
      writePublicLobby(tt) {
        const rt = this.cmd;
        rt && tt !== this.writtenPublicLobby && ((0, Kt.hg)(rt, 0, tt ? 1 : 0) ? this.writtenPublicLobby = tt : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(tt) {
        const rt = this.cmd;
        rt && ((0, Kt._f)(rt, 0, null === tt ? 0 : 1, null === tt ? Rg : Gg.encode(tt)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(tt) {
        const rt = this.generation;
        for (const kt of this.owners) {
          if (rt !== this.generation) break;
          try {
            const rt = tt(kt);
            if (void 0 !== rt) return rt
          } catch (Bt) {
            this.report(Bt)
          }
        }
      }
      Fx(tt, rt) {
        this.guard((() => {
          Yt.g.Fx(tt, rt)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (tt) {
          this.report(tt)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (tt) {
          this.report(tt)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = yt.n.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const tt = this.owners;
        let rt;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (kt) {
          rt = kt
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (kt) {
          rt ??= kt
        }
        this.round(tt, SL, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (kt) {
          rt ??= kt
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (kt) {
          rt ??= kt
        }
        const Bt = this.options.onSessionEnd;
        if (Bt) try {
          Bt()
        } catch (kt) {
          this.onError(kt)
        }
        void 0 !== rt && this.report(rt)
      }
      round(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kt = this.generation;
        for (const Nt of tt) {
          if (kt !== this.generation) break;
          try {
            rt(Nt)
          } catch (St) {
            Bt ? this.onError(St) : this.report(St)
          }
        }
      }
      guard(tt) {
        try {
          tt()
        } catch (rt) {
          this.report(rt)
        }
      }
    }

    function BL(tt) {
      return tt === Kt.Yc ? null : String(tt)
    }

    function kL(tt) {
      tt.kn(Wt.Ed)
    }

    function SL(tt) {
      var rt;
      null === (rt = tt.onClose) || void 0 === rt || rt.call(tt)
    }

    function NL(tt, rt) {
      tt.watch((() => {
        const Bt = function(tt) {
          const rt = [],
            Bt = Math.min(Kg, tt.length);
          for (let St = 0; St < Bt; St++) {
            var kt;
            const Bt = null === (kt = tt.slot(St)) || void 0 === kt ? void 0 : kt.typeObj,
              Nt = Bt ? (0, Wg.gunTypeOf)(Bt.id) : void 0;
            void 0 !== Nt && rt.push(MS[Nt])
          }
          return rt
        }(tt);
        Bt.length > 0 && (rt.preload(Bt.flatMap((tt => TS(tt)))), rt.preload(TS(iS)))
      }))
    }
    const gL = "lavaEnter",
      LL = "lavaExit",
      YL = "lavaPop",
      DL = [gL, LL, YL];
    const dL = [...DL, ...bS];
    var xL = Bt(39075),
      nL = Bt(39064),
      UL = Bt(13672),
      ML = Bt(39091);

    function iL(tt) {
      const rt = (0, nL.countDecodesAs)(new BS.Howl({
          src: [...(0, UL.v)(tt).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Bt = rt.load.bind(rt);
      return rt.load = () => (rt._preload = !0, (0, ML.c)(tt), Bt()), rt
    }

    function WL(tt, rt, Bt) {
      const kt = tt.listener;
      if (kt.positionX) fL(kt.positionX, rt, Bt, 0), fL(kt.positionY, rt, Bt, 1), fL(kt.positionZ, rt, Bt, 2), fL(kt.forwardX, rt, Bt, 3), fL(kt.forwardY, rt, Bt, 4), fL(kt.forwardZ, rt, Bt, 5), fL(kt.upX, rt, Bt, 6), fL(kt.upY, rt, Bt, 7), fL(kt.upZ, rt, Bt, 8);
      else {
        let tt = !1;
        for (let kt = 0; kt < 9; kt++) tt ||= rt[kt] !== Bt[kt];
        tt && (kt.setPosition(rt[0], rt[1], rt[2]), kt.setOrientation(rt[3], rt[4], rt[5], rt[6], rt[7], rt[8]), Bt.set(rt))
      }
    }

    function fL(tt, rt, Bt, kt) {
      rt[kt] !== Bt[kt] && (tt.value = rt[kt], Bt[kt] = rt[kt])
    }
    class KL {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(tt) {
        this.pose.set(tt);
        const rt = BS.Howler.ctx;
        return !!rt && (rt !== this.watchedCtx && (this.watchedCtx = rt, this.written.fill(Number.NaN), rt.addEventListener("statechange", (() => {
          "running" === rt.state && WL(rt, this.pose, this.written)
        }))), "running" === rt.state && WL(rt, tt, this.written), !0)
      }
      muffle(tt) {
        (0, DS.g)(tt)
      }
      muffleSound(tt, rt, Bt) {
        ! function(tt, rt, Bt) {
          var kt;
          const St = tt,
            Nt = St._webAudio ? null === (kt = St._soundById(rt)) || void 0 === kt ? void 0 : kt._node : void 0,
            {
              ctx: gt,
              masterGain: Lt
            } = BS.howlerOutput;
          if (!Nt || !gt || !Lt) return;
          const Yt = gS.get(Nt);
          if ((null === Yt || void 0 === Yt ? void 0 : Yt.id) === rt && Yt.muffle === Bt) return;
          if (Yt && LS(Nt, Yt), null === Bt) return;
          const Dt = YS(gt, Lt, Bt);
          Nt.disconnect(Lt), Nt.connect(Dt);
          const dt = () => {
            const tt = gS.get(Nt);
            (null === tt || void 0 === tt ? void 0 : tt.id) === rt && LS(Nt, tt)
          };
          gS.set(Nt, {
            howl: St,
            id: rt,
            muffle: Bt,
            restore: dt,
            input: Dt,
            masterGain: Lt
          }), St.once("stop", dt, rt), St.loop(rt) || St.once("end", dt, rt)
        }(tt, rt, Bt)
      }
    }
    var ZL = Bt(42400);
    class XL {
      constructor(tt) {
        this.screen = tt, this.hidesHud = !1
      }
      show(tt, rt) {
        this.screen.setFade(tt.colour, tt.alpha), this.screen.setLetterbox(!0 === rt.letterbox, tt.alpha < 1), this.setHudHidden(!0 === rt.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(tt) {
        this.hidesHud !== tt && (this.hidesHud = tt, qk.e.set({
          isUiHiddenByCamera: tt
        }))
      }
    }
    let QL = null,
      wL = null;

    function hL() {
      return null === QL && (QL = document.createElement("div"), QL.className = "WasmCameraLayer", QL.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(QL)), QL
    }

    function OL() {
      return wL ??= new XL(new ZL.h(hL)), wL
    }

    function jL() {
      var tt;
      null === (tt = wL) || void 0 === tt || tt.clear(), PL(null)
    }

    function PL(tt) {
      qk.e.get("scriptedCameraFacing") !== tt && qk.e.set({
        scriptedCameraFacing: tt
      })
    }
    var cL = Bt(10115),
      bL = Bt(10033),
      mL = Bt(44054),
      yL = Bt(44365),
      FL = Bt(6439);
    const pL = Object.entries(Kt.ic).reduce(((tt, rt) => {
      let [Bt, kt] = rt;
      return tt[kt] = Bt, tt
    }), []);

    function aL(tt, rt) {
      var Bt;
      return 0 !== ((null !== (Bt = tt.itemFlags[rt]) && void 0 !== Bt ? Bt : 0) & Kt.Dc.Stackable)
    }
    const sL = /^(0|[1-9][0-9]*)$/,
      CL = {
        displayName: (tt, rt) => (0, Wg.displayNameOf)(rt),
        description: (tt, rt) => (0, Wg.descriptionOf)(rt),
        type: (tt, rt) => (0, Wg.itemTypeOf)(rt),
        clipSize: (tt, rt) => (0, Wg.clipSizeOf)(rt),
        armourReduction: (tt, rt) => (0, Wg.armourReductionOf)(rt),
        dashImpulse: (tt, rt) => (0, Wg.dashImpulseOf)(rt),
        scopeType: (tt, rt) => (0, Wg.scopeTypeOf)(rt),
        stackable: aL,
        harvestType: (tt, rt) => pL[tt.blockHarvestTypes[rt]],
        harvestLevel: (tt, rt) => {
          const Bt = tt.blockHarvestLevels[rt];
          return Bt === Kt.Ic ? void 0 : Bt
        },
        harvests: (tt, rt) => {
          var Bt;
          const kt = null !== (Bt = tt.itemHarvests[rt]) && void 0 !== Bt ? Bt : 0;
          return 0 !== kt ? pL[kt] : void 0 === (0, Wg.harvestsNullLevelOf)(rt) ? void 0 : null
        },
        level: (tt, rt) => {
          var Bt, kt;
          const St = null !== (Bt = tt.itemLevels[rt]) && void 0 !== Bt ? Bt : Kt.Ic;
          return St !== Kt.Ic ? St : null !== (kt = (0, Wg.harvestsNullLevelOf)(rt)) && void 0 !== kt ? kt : void 0
        }
      };

    function VL(tt, rt, Bt) {
      return uL(new Uint8Array(Math.floor(tt.length / rt)), tt, rt, Bt)
    }

    function TL(tt, rt, Bt) {
      return uL(new Uint16Array(Math.floor(tt.length / rt)), tt, rt, Bt)
    }

    function uL(tt, rt, Bt, kt) {
      const St = new DataView(rt.buffer, rt.byteOffset, rt.byteLength);
      for (let Nt = 0; Nt < tt.length; Nt++) tt[Nt] = kt(St, Nt * Bt);
      return tt
    }
    class JL {
      constructor(tt, rt) {
        this.options = rt, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = tt => {
          const rt = this.idOf(tt);
          if (void 0 === rt) throw new Error(`No item is named ${tt}, an item's root`);
          return rt
        };
        const Bt = rt => {
            const Bt = rt();
            return new Uint8Array(tt.memory().buffer, tt.scratch(), Bt).slice()
          },
          kt = (new TextDecoder).decode(Bt((() => tt.queries.itemNames()))).split("\n"),
          St = Bt((() => tt.queries.blockProps())),
          Nt = Bt((() => tt.queries.itemProps()));
        this.props = {
          blockFlags: VL(St, Kt.B.BYTES, Kt.B.flags),
          blockHarvestTypes: VL(St, Kt.B.BYTES, Kt.B.harvestType),
          blockHarvestLevels: VL(St, Kt.B.BYTES, Kt.B.harvestLevel),
          blockAttachedTops: TL(St, Kt.B.BYTES, Kt.B.attachedTop),
          itemFlags: VL(Nt, Kt.Gc.BYTES, Kt.Gc.flags),
          itemHarvests: VL(Nt, Kt.Gc.BYTES, Kt.Gc.harvests),
          itemLevels: VL(Nt, Kt.Gc.BYTES, Kt.Gc.level)
        }, (0, FL.i)(Object.freeze(kt)), (0, yL.f)()
      }
      idOf(tt) {
        if ("number" === typeof tt) return void 0 === (0, FL.d)(tt) ? void 0 : tt;
        const rt = (0, FL.b)(tt);
        return void 0 === rt && sL.test(tt) ? void 0 === (0, FL.d)(+tt) ? void 0 : +tt : rt
      }
      getMetaInfo(tt) {
        if (!tt || tt === cL.c) return cL.e;
        const rt = this.idOf(tt);
        if (void 0 === rt) throw new Error(`Item ${tt} not found in registry`);
        return this.metaOf(rt)
      }
      blockRootId(tt) {
        return 0 !== tt && void 0 !== (0, FL.d)(tt) ? this.metaOf(tt).rootId : tt
      }
      metaOf(tt) {
        return this.metas[tt] ??= (0, bL.i)((0, FL.d)(tt), tt, this.rootIdOf, (0, Wg.rootMetaDescOf)(tt))
      }
      getItemId(tt) {
        if (!tt || tt === cL.c) return 0;
        const rt = this.idOf(tt);
        if (void 0 === rt) throw new Error(`Invalid block name. You sent ${tt}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return rt
      }
      getItemName(tt) {
        if (!tt || tt === cL.c) return cL.c;
        const rt = this.idOf(tt);
        if (void 0 === rt) throw new Error(`Item ${tt} not found in registry`);
        return (0, FL.d)(rt)
      }
      blockNameToBlockId(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (tt === cL.c) return 0;
        let Bt = this.idOf(tt);
        if (void 0 === Bt || !this.isBlockId(Bt)) {
          const rt = tt.indexOf("|"),
            kt = rt > 0 ? (0, FL.b)(tt.slice(0, rt)) : void 0;
          Bt = void 0 !== kt && this.isBlockId(kt) && (0, Wg.rootMetaDescOf)(kt) === tt ? kt : void 0
        }
        if (void 0 !== Bt) return Bt;
        if (!rt) throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(tt) {
        return tt > 0 && tt < this.props.blockFlags.length
      }
      nameOfId(tt) {
        return 0 !== tt && (0, FL.d)(tt) || cL.c
      }
      itemType(tt) {
        const rt = tt ? this.idOf(tt) : void 0;
        if (!rt) return null;
        let Bt = this.types.get(rt);
        return void 0 === Bt && (Bt = Object.freeze({
          id: rt,
          name: (0, FL.d)(rt),
          meta: this.getMetaInfo(rt),
          stackable: aL(this.props, rt),
          type: (0, Wg.itemTypeNameOf)(rt),
          clipSize: (0, Wg.clipSizeOf)(rt),
          scopeType: (0, Wg.scopeTypeOf)(rt),
          showsAimingUi: (0, Wg.showsAimingUi)(rt)
        }), this.types.set(rt, Bt)), Bt
      }
      getItemStat(tt, rt) {
        if (mL.b.has(rt)) {
          const Bt = "minChargeStateToUse" === rt ? this.getMetaInfo(tt).rootName : this.getItemName(tt),
            kt = this.options.get((0, mL.c)(Bt, rt));
          if (null !== kt && void 0 !== kt) return kt
        }
        return this.defaultStat(tt, rt, this.statOf(rt))
      }
      getDisplayName(tt) {
        return this.getItemStat(tt, "displayName")
      }
      getDefaultItemStat(tt, rt) {
        return this.defaultStat(tt, rt, this.statOf(rt))
      }
      statOf(tt) {
        const rt = CL[tt];
        return void 0 === rt && function(tt, rt) {
          throw new Error(`ClientApi.${tt} is not available yet in the wasm client (${rt})`)
        }(`getItemStat("${tt}")`, `a table of the stat: the wasm client answers ${Object.keys(CL).join(", ")}`), rt
      }
      defaultStat(tt, rt, Bt) {
        const kt = this.idOf(tt),
          St = void 0 === kt ? void 0 : Bt(this.props, kt);
        return null !== St && void 0 !== St || "displayName" !== rt ? St : this.getItemName(tt)
      }
      getClientOption(tt) {
        return this.options.get(tt)
      }
      getGunStats(tt) {
        return this.getClientOption(`${tt}GunStats`)
      }
      watchClientOption(tt, rt) {
        return this.options.subscribe(tt, rt)
      }
      isSolidBlockId(tt) {
        var rt;
        return 0 !== ((null !== (rt = this.props.blockFlags[tt]) && void 0 !== rt ? rt : 0) & Kt.y.Solid)
      }
      isStackableId(tt) {
        return aL(this.props, tt)
      }
      isFluidBlockId(tt) {
        var rt;
        return 0 !== ((null !== (rt = this.props.blockFlags[tt]) && void 0 !== rt ? rt : 0) & Kt.y.Fluid)
      }
      canPlaceOverBlockId(tt) {
        var rt;
        return 0 !== ((null !== (rt = this.props.blockFlags[tt]) && void 0 !== rt ? rt : 0) & Kt.y.PlaceOver)
      }
      attachedTopOf(tt) {
        var rt;
        return null !== (rt = this.props.blockAttachedTops[tt]) && void 0 !== rt ? rt : 0
      }
      isDroplessBlockId(tt) {
        return (0, Wg.dropsNothing)(tt)
      }
    }

    function AL(tt, rt) {
      const Bt = new Map;
      return (kt, St) => {
        const Nt = rt.idOf(kt),
          gt = void 0 === Nt ? null : (kt => {
            let St = Bt.get(kt);
            if (void 0 === St) {
              const Nt = tt.queries.salvageRecipe(kt),
                gt = new DataView(tt.memory().buffer, tt.scratch(), Nt),
                Lt = [];
              for (let tt = 0; tt + Kt.ae.BYTES <= Nt; tt += Kt.ae.BYTES) Lt.push(Object.freeze({
                item: rt.nameOfId(Kt.ae.item(gt, tt)),
                amt: Kt.ae.amount(gt, tt)
              }));
              St = 0 === Lt.length ? null : Object.freeze(Lt), Bt.set(kt, St)
            }
            return St
          })(Nt);
        if (null === gt || void 0 === St) return gt;
        const Lt = St <= 0 ? 1 : St;
        return gt.map((tt => {
          let {
            item: rt,
            amt: Bt
          } = tt;
          return {
            item: rt,
            amt: Bt * Lt
          }
        }))
      }
    }
    var qL = Bt(41924),
      zL = Bt(1590),
      lL = Bt(39328),
      oL = Bt(10447),
      eL = Bt(10429),
      HL = Bt(42306),
      vL = Bt(1178),
      IL = Bt(6173),
      GL = Bt(42907),
      RL = Bt(54161);
    const EL = -1,
      tY = new Uint8Array(0),
      rY = new TextEncoder;

    function BY(tt) {
      if (null === tt) return null;
      const rt = rY.encode(tt);
      return rt.byteLength < Wt.Kc ? rt : rt.subarray(0, Wt.Kc - 1)
    }
    class kY {
      constructor(tt) {
        this.deps = tt, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = EL, this.keyframesSettled = !1, this.reloadFrom = EL
      }
      reloadKeyframes() {
        var tt, rt;
        this.keyframesVersion = EL, this.reloadFrom = null !== (tt = null === (rt = this.view()) || void 0 === rt ? void 0 : rt.version) && void 0 !== tt ? tt : EL
      }
      setPlayback(tt) {
        const rt = 1 === this.deps.core.o4(tt);
        return rt && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = EL, this.reloadFrom = EL), rt
      }
      async open(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kt = await this.deps.replay.open(tt, rt, Bt);
        return "opening" === kt && (this.reloadKeyframes(), this.deps.recorder.prefetch()), kt
      }
      follow(tt) {
        this.deps.replay.follow(tt)
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(tt)), rt)
      }
      setSpeed(tt) {
        this.deps.replay.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.replay.setCameraMode(RL.d.indexOf(tt))
      }
      view() {
        var tt;
        const rt = Kt.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === rt) return this.lastView = null, null;
        const Bt = new DataView(this.deps.buffer(), rt, Kt.Td.BYTES),
          kt = Kt.Td.version(Bt, 0),
          St = this.lastView;
        if (null !== St && St.version === kt) return St;
        const Nt = Kt.Td.markIn(Bt, 0),
          gt = {
            version: kt,
            state: Kt.Td.state(Bt, 0),
            cameraMode: null !== (tt = RL.d[Kt.Td.cameraMode(Bt, 0)]) && void 0 !== tt ? tt : "recording",
            kn: Kt.Td.kn(Bt, 0),
            totalTicks: Kt.Td.totalTicks(Bt, 0),
            speed: Kt.Td.speed(Bt, 0),
            mark: Nt === Kt.Pd ? null : {
              inTick: Nt,
              outTick: Kt.Td.markOut(Bt, 0)
            },
            editVersion: Kt.Td.editVersion(Bt, 0)
          };
        return this.lastView = gt, gt
      }
      keyframes() {
        const tt = this.view();
        if (null === tt) return [];
        tt.version !== this.reloadFrom && (this.reloadFrom = EL);
        const rt = this.reloadFrom === EL && tt.state !== Wt.rd.Cropping && tt.state !== Wt.rd.None,
          Bt = rt ? tt.editVersion : tt.version;
        if (Bt === this.keyframesVersion && rt === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: kt
        } = this.deps, St = kt.m_(), Nt = kt.eU(), gt = [];
        if (0 !== Nt && St > 0) {
          const tt = new DataView(this.deps.buffer(), Nt, St * Wt.zc);
          for (let rt = 0; rt < St; rt++) {
            const Bt = rt * Wt.zc,
              kt = rt => tt.getFloat64(Bt + rt, !0);
            gt.push({
              kn: tt.getUint32(Bt + Wt.Hc, !0),
              position: [kt(Wt.Fc), kt(Wt.Fc + 8), kt(Wt.Fc + 16)],
              direction: [kt(Wt.Bc), kt(Wt.Bc + 8), kt(Wt.Bc + 16)],
              easing: [kt(Wt.Dc), kt(Wt.Dc + 8), kt(Wt.Dc + 16), kt(Wt.Dc + 24)]
            })
          }
        }
        return this.keyframesVersion = Bt, this.keyframesSettled = rt, this.lastKeyframes = gt, gt
      }
      addKeyframe() {
        const tt = this.deps.apiView(),
          rt = [Kt.u.eye(tt, 0, 0), Kt.u.eye(tt, 0, 1), Kt.u.eye(tt, 0, 2)];
        return this.deps.replay.addKeyframe(rt, function(tt, rt) {
          const Bt = Math.cos(rt);
          return [Bt * Math.sin(tt), -Math.sin(rt), Bt * Math.cos(tt)]
        }(Kt.u.heading(tt, 0), Kt.u.pitch(tt, 0)))
      }
      setKeyframe(tt) {
        return this.deps.replay.setKeyframe(tt.kn, Float64Array.from([...tt.position, ...tt.direction, ...tt.easing]))
      }
      moveKeyframe(tt, rt) {
        return this.deps.replay.moveKeyframe(tt, rt)
      }
      deleteKeyframes(tt, rt) {
        return this.deps.replay.deleteKeyframes(tt, rt)
      }
      setMark(tt) {
        var rt, Bt;
        return this.deps.replay.setMark(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.inTick) && void 0 !== rt ? rt : -1, null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.outTick) && void 0 !== Bt ? Bt : -1)
      }
      crop(tt, rt) {
        const Bt = this.deps.replay.crop(tt, rt);
        return Bt && this.reloadKeyframes(), Bt
      }
      save(tt) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(tt)
      }
      recorderControl(tt) {
        this.deps.recorder.control(tt)
      }
      recorderPrefs(tt, rt) {
        this.deps.recorder.prefs(tt, rt)
      }
      recorderOption(tt, rt) {
        const Bt = this.deps.cmd();
        return null !== Bt && (0, Kt.Af)(Bt, 0, tt, null === rt ? tY : rY.encode(rt))
      }
      recordFlyingText(tt, rt, Bt, kt) {
        const St = this.deps.cmd(),
          Nt = Math.max(0, Math.min(4294967295, Math.round(kt)));
        return null !== St && (0, Kt.sf)(St, 0, rt, Bt, Nt, rY.encode(tt))
      }
      recordPlayerKilled(tt, rt, Bt, kt) {
        const St = this.deps.cmd();
        return null !== St && (0, Kt.Ef)(St, 0, tt, rt, Math.max(0, Bt), rY.encode(kt))
      }
      recordKillfeed(tt, rt, Bt) {
        var kt, St;
        const Nt = this.deps.cmd(),
          gt = function(tt) {
            const rt = tt.reduce(((tt, rt) => {
                var Bt;
                return tt + gg.Tb + (null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.byteLength) && void 0 !== Bt ? Bt : 0)
              }), 0),
              Bt = new Uint8Array(rt),
              kt = new DataView(Bt.buffer);
            let St = 0;
            for (const gt of tt) {
              var Nt;
              kt.setUint16(St, null !== (Nt = null === gt || void 0 === gt ? void 0 : gt.byteLength) && void 0 !== Nt ? Nt : Wt.Kc, !0), St += gg.Tb, null !== gt && (Bt.set(gt, St), St += gt.byteLength)
            }
            return Bt
          }([BY(tt.name), BY(tt.colour), BY(rt.name), BY(rt.colour), BY(Bt)]);
        return null !== Nt && (0, Kt.wf)(Nt, 0, null !== (kt = tt.id) && void 0 !== kt ? kt : Kt.ad, null !== (St = rt.id) && void 0 !== St ? St : Kt.ad, gt)
      }
      recorderSession(tt, rt) {
        this.deps.recorder.session({
          session: rt,
          lobbyType: tt.lobbyType,
          game: tt.gameNameWithVariation,
          lobby: tt.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.h_()
      }
      filePartDone(tt, rt) {
        this.deps.recorder.filePartDone(tt, rt)
      }
      fileDone(tt) {
        this.deps.recorder.fileDone(tt)
      }
    }
    const SY = -2147483648;
    class NY {
      constructor(tt) {
        var rt;
        this.deps = tt, this.state = ig.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (rt = tt.now) && void 0 !== rt ? rt : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var tt, rt, Bt;
        return null === (tt = null === (rt = (Bt = this.deps).live) || void 0 === rt ? void 0 : rt.call(Bt)) || void 0 === tt || tt
      }
      activated(tt) {
        var rt, Bt;
        this.live && (this.viewerShown(!0 === (null === (rt = (Bt = this.deps).viewerOpen) || void 0 === rt ? void 0 : rt.call(Bt))), this.deps.client.recorderSession(tt, (0, RL.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var tt, rt;
        this.live && (this.state.recording || !0 !== (null === (tt = (rt = this.deps).viewerOpen) || void 0 === tt ? void 0 : tt.call(rt))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Wt._c.ToggleRecording)) : this.deps.notify(eL.c.appCantSave) : this.deps.notify(eL.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Wt._c.SaveClip) : this.deps.notify(eL.c.appCantSave) : this.deps.notify(eL.c.clippingNotOn)
      }
      viewerShown(tt) {
        this.live && this.deps.client.recorderControl(tt ? Wt._c.ViewerOpened : Wt._c.ViewerClosed)
      }
      setPrefs(tt, rt) {
        if (this.live) {
          const Bt = tt && this.deps.canDownload();
          Bt && this.releaseOptions(), this.deps.client.recorderPrefs(Bt, rt)
        }
      }
      setAllOptions(tt) {
        var rt;
        this.live && (null === (rt = this.heldOptions) || void 0 === rt || rt.clear(), tt.forEach(((tt, rt) => {
          this.sendOption(rt, tt)
        })))
      }
      setOption(tt, rt) {
        this.live && (this.heldOptions ? this.heldOptions.set(tt, rt) : this.sendOption(tt, rt))
      }
      releaseOptions() {
        const tt = this.heldOptions;
        if (tt) {
          this.heldOptions = null;
          for (const [rt, Bt] of tt) this.sendOption(rt, Bt)
        }
      }
      sendOption(tt, rt) {
        var Bt;
        this.deps.client.recorderOption(tt, void 0 === rt || null === rt ? null : null !== (Bt = JSON.stringify(rt)) && void 0 !== Bt ? Bt : null)
      }
      recordFlyingText(tt, rt, Bt, kt) {
        this.live && this.deps.client.recordFlyingText(tt, rt, Bt, kt)
      }
      recordPlayerKilled(tt, rt, Bt, kt) {
        this.live && this.deps.client.recordPlayerKilled(tt, rt, Bt, kt)
      }
      recordKillfeed(tt, rt, Bt) {
        this.live && this.deps.client.recordKillfeed(tt, rt, Bt)
      }
      kn() {
        let tt = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, tt = {
            ...tt,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const rt = Math.floor((this.now() - this.recordingSince) / 1e3);
          rt !== tt.seconds && (tt = {
            ...tt,
            seconds: rt
          })
        }
        this.set(tt)
      }
      onEvent(tt) {
        var rt, Bt;
        const {
          notify: kt
        } = this.deps, St = eL.c;
        switch (tt.what) {
          case Wt.Wc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), kt(St.recordingStarted);
            break;
          case Wt.Wc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && kt(St.recordingStopped), this.saveState(Wt.jd.Recording, "saving");
            break;
          case Wt.Wc.RecordingDiscarded:
            this.stopRecording(), kt(St.recordingDiscarded);
            break;
          case Wt.Wc.RecordingTurnedOff:
            this.stopRecording(), kt(St.recordingTurnedOff);
            break;
          case Wt.Wc.LimitReached:
            this.deps.canDownload() && kt(St.limitReached);
            break;
          case Wt.Wc.ClipSaved:
            this.saveState(Wt.jd.Clip, "saving");
            break;
          case Wt.Wc.ClipEmpty:
            kt(St.clipEmpty);
            break;
          case Wt.Wc.ClippingNotOn:
            kt(St.clippingNotOn);
            break;
          case Wt.Wc.Disallowed:
            kt(St.disallowed);
            break;
          case Wt.Wc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Wt.Wc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Wt.Wc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Wt.Wc.SaveBusy:
            null === (rt = (Bt = this.deps).onSaveState) || void 0 === rt || rt.call(Bt, tt.kind, "busy"), kt(St.saveBusy);
            break;
          case Wt.Wc.CloseViewerFirst:
            kt(St.closeViewerFirst)
        }
      }
      fileReady(tt, rt) {
        if (!this.deps.canDownload()) return this.saveState(tt, "failed"), void this.deps.notify(eL.c.appCantSave);
        this.deps.download(rt), this.saveState(tt, "done"), this.deps.notify(tt === Wt.jd.Clip ? eL.c.clipSaved : eL.c.recordingSaved)
      }
      failed(tt) {
        this.saveState(tt, "failed"), this.deps.notify(tt === Wt.jd.Clip ? eL.c.clipFailed : eL.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(ig.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(tt, rt) {
        var Bt, kt;
        null === (Bt = (kt = this.deps).onSaveState) || void 0 === Bt || Bt.call(kt, tt, rt)
      }
      set(tt) {
        tt !== this.state && (this.state = tt, this.deps.onState(tt))
      }
    }
    const gY = new TextDecoder;

    function LY(tt, rt, Bt, kt) {
      const St = [];
      for (let Nt = 0; Nt < kt; Nt++) {
        if (rt + gg.Tb > Bt) return null;
        const kt = tt.getUint16(rt, !0);
        if (rt += gg.Tb, kt !== Wt.Kc) {
          if (rt + kt > Bt) return null;
          St.push(gY.decode(new Uint8Array(tt.buffer, tt.byteOffset + rt, kt))), rt += kt
        } else St.push(null)
      }
      return rt === Bt ? St : null
    }

    function YY(tt, rt) {
      let Bt = new DataView(new ArrayBuffer(0)),
        kt = !0;
      const St = {
        replayFailed: (rt, Bt, kt) => {
          tt.replayFailed({
            reason: rt,
            code: Bt,
            version: kt
          })
        },
        replayOption: (rt, St, Nt, gt) => {
          const Lt = function(tt, rt, Bt, kt) {
            switch (rt) {
              case Wt.md.Cleared:
                return 0 === kt ? null : void 0;
              case Wt.md.Text:
                return gY.decode(new Uint8Array(tt.buffer, tt.byteOffset + Bt, kt));
              case Wt.md.Int:
                return kt === Int32Array.BYTES_PER_ELEMENT ? tt.getInt32(Bt, !0) : void 0;
              case Wt.md.Double:
                return kt === Float64Array.BYTES_PER_ELEMENT ? tt.getFloat64(Bt, !0) : void 0;
              default:
                return
            }
          }(Bt, St, Nt, gt);
          void 0 !== Lt ? tt.replayOption({
            key: rt,
            value: Lt
          }) : kt = !1
        },
        replayUiEvent: (rt, St, Nt, gt, Lt, Yt) => {
          const Dt = function(tt, rt, Bt, kt, St, Nt, gt) {
            const Lt = Nt + gt;
            switch (rt) {
              case Wt.nd.FlyingText: {
                const gt = LY(tt, Nt, Lt, 1);
                return null !== gt && null !== gt[0] ? {
                  what: rt,
                  CS: Bt,
                  sS: kt,
                  angle: St,
                  contentJson: gt[0]
                } : null
              }
              case Wt.nd.PlayerKilled: {
                const kt = LY(tt, Nt, Lt, 3);
                return kt ? {
                  what: rt,
                  killstreak: Bt,
                  dead: kt[0],
                  killer: kt[1],
                  withItem: kt[2]
                } : null
              }
              case Wt.nd.Killfeed: {
                const Bt = LY(tt, Nt, Lt, 7);
                return Bt ? {
                  what: rt,
                  killerId: Bt[0],
                  killerName: Bt[1],
                  killerColour: Bt[2],
                  victimId: Bt[3],
                  victimName: Bt[4],
                  victimColour: Bt[5],
                  withItem: Bt[6]
                } : null
              }
              default:
                return null
            }
          }(Bt, rt, St, Nt, gt, Lt, Yt);
          null !== Dt ? tt.replayUiEvent(Dt) : kt = !1
        },
        replayFilePart: (Bt, St, Nt, gt) => {
          const Lt = rt();
          Nt + gt > Lt.byteLength ? kt = !1 : tt.filePart(Bt, St, new Uint8Array(Lt, Nt, gt).slice())
        },
        replayFileReady: (rt, Bt, kt, St) => {
          tt.fileReady({
            save: rt,
            kind: Bt,
            parts: kt,
            bytes: St
          })
        },
        recorderEvent: (rt, Bt, kt) => {
          tt.recorderEvent({
            what: rt,
            kind: Bt,
            save: kt
          })
        },
        replayOpened: (rt, kt, St) => {
          tt.replayOpened(gY.decode(new Uint8Array(Bt.buffer, Bt.byteOffset + kt, St)))
        }
      };
      return (tt, rt, Nt, gt) => !(tt < Wt._.ReplayFailed || tt > Wt._.RecorderEvent) && (Bt = rt, kt = !0, (0, Kt.se)(tt, rt, Nt, gt, St) && kt)
    }

    function DY(tt) {
      let rt = null;
      const Bt = YY(tt, (() => {
        if (null === rt) throw new Error("a recorder event read outside recorderEventReader's call");
        return rt.buffer
      }));
      return (tt, kt) => {
        rt = kt;
        try {
          ! function(tt, rt) {
            const Bt = tt.slice(),
              kt = new DataView(Bt.buffer);
            for (let St = 0; St < Bt.byteLength;) {
              if (St + Wt.Z > Bt.byteLength) throw new Error(`the recorder module's events end mid-head at ${St}`);
              const tt = kt.getUint32(St, !0),
                Nt = 65535 & tt,
                gt = tt >>> 16,
                Lt = St + Wt.Z;
              if (Lt + gt > Bt.byteLength || !rt(Nt, kt, Lt, gt)) throw new Error(`the recorder module wrote a malformed event ${Nt} (${gt} bytes) at ${St}`);
              St = Lt + (0, Wt.Le)(gt)
            }
          }(tt, Bt)
        } finally {
          rt = null
        }
      }
    }
    class dY {
      constructor(tt, rt) {
        this.acks = tt, this.handlers = rt, this.parts = new Map
      }
      onPart(tt, rt, Bt) {
        let kt = this.parts.get(tt);
        kt || (kt = [], this.parts.set(tt, kt)), kt[rt] = Bt, this.acks.filePartDone(tt, rt)
      }
      onReady(tt) {
        var rt;
        const Bt = null !== (rt = this.parts.get(tt.save)) && void 0 !== rt ? rt : [];
        this.parts.delete(tt.save);
        const kt = function(tt, rt, Bt) {
          if (tt.length !== rt) return null;
          let kt = 0;
          for (let gt = 0; gt < rt; gt++) {
            if (void 0 === tt[gt]) return null;
            kt += tt[gt].byteLength
          }
          if (kt !== Bt) return null;
          if (1 === rt) return tt[0];
          const St = new Uint8Array(Bt);
          let Nt = 0;
          for (const gt of tt) St.set(gt, Nt), Nt += gt.byteLength;
          return St
        }(Bt, tt.parts, tt.bytes);
        this.acks.fileDone(tt.save), null === kt ? this.handlers.fileIncomplete(tt.save, tt.kind) : this.handlers.fileReady(tt.save, tt.kind, kt)
      }
      onDiscarded(tt) {
        this.parts.delete(tt)
      }
    }

    function xY() {
      return Bt.e(85).then((() => Bt(65098)))
    }
    class nY {
      constructor(tt) {
        var rt;
        this.deps = tt, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Bt
        } = tt;
        this.recorder = new NY({
          client: Bt,
          live: () => {
            var tt;
            return !0 !== (null === (tt = this.viewer) || void 0 === tt ? void 0 : tt.inPlayback)
          },
          viewerOpen: tt.viewerOpen,
          notify: tt.notify,
          download: rt => {
            var Bt;
            null === (Bt = tt.download) || void 0 === Bt || Bt.call(tt, rt)
          },
          canDownload: null !== (rt = tt.canDownload) && void 0 !== rt ? rt : () => !0,
          onState: tt.onRecorderState,
          onSaveState: tt.onSaveState
        }), this.parts = new dY(Bt, {
          fileReady: (tt, rt, Bt) => {
            var kt;
            rt === Wt.jd.Edited ? null === (kt = this.viewer) || void 0 === kt || kt.saveDone(Bt) : this.recorder.fileReady(rt, Bt)
          },
          fileIncomplete: (tt, rt) => {
            this.saveFailed(rt)
          }
        });
        const kt = {
          replayFailed: tt => {
            var rt;
            null === (rt = this.viewer) || void 0 === rt || rt.onFailed(tt)
          },
          replayOption: rt => {
            var Bt;
            null === (Bt = tt.onReplayOption) || void 0 === Bt || Bt.call(tt, rt)
          },
          replayUiEvent: rt => {
            var Bt;
            null === (Bt = tt.onReplayUiEvent) || void 0 === Bt || Bt.call(tt, rt)
          },
          filePart: (tt, rt, Bt) => {
            this.parts.onPart(tt, rt, Bt)
          },
          fileReady: tt => {
            this.parts.onReady(tt)
          },
          replayOpened: rt => {
            var Bt;
            null === (Bt = tt.onReplayOpened) || void 0 === Bt || Bt.call(tt, rt)
          },
          recorderEvent: tt => {
            var rt;
            switch (tt.what) {
              case Wt.Wc.FileDiscarded:
                this.parts.onDiscarded(tt.save);
                break;
              case Wt.Wc.SaveFailed:
                this.saveFailed(tt.kind);
                break;
              case Wt.Wc.SaveBusy:
                if (null !== (rt = this.viewer) && void 0 !== rt && rt.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(tt);
                break;
              default:
                this.recorder.onEvent(tt)
            }
          }
        };
        this.sink = function(tt, rt) {
          return {
            onReplayEvent: YY(tt, rt)
          }
        }(kt, tt.buffer), this.recorderEvents = DY(kt)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var tt;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (tt = this.deps.loadViewer) && void 0 !== tt ? tt : xY)().catch((tt => {
          throw this.viewerChunk = null, tt
        })), this.viewerChunk.then((tt => (this.viewer ??= new tt.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var tt, rt;
            null === (tt = (rt = this.deps).onViewerChange) || void 0 === tt || tt.call(rt)
          }
        }), this.viewer))))
      }
      activated(tt) {
        this.recorder.activated(tt)
      }
      afterFrame(tt) {
        try {
          tt > 0 && this.recorder.kn()
        } finally {
          var rt;
          null === (rt = this.viewer) || void 0 === rt || rt.afterFrame()
        }
      }
      end() {
        var tt;
        null === (tt = this.viewer) || void 0 === tt || tt.end()
      }
      saveFailed(tt) {
        var rt;
        tt === Wt.jd.Edited ? null === (rt = this.viewer) || void 0 === rt || rt.saveFailed(!1) : this.recorder.failed(tt)
      }
    }
    var UY = Bt(44005),
      MY = Bt(44019),
      iY = Bt(8100),
      WY = Bt(44223);
    class fY {
      constructor(tt) {
        this.deps = tt, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(tt, rt) {
        if (!this.deps.live() || 0 === tt && 0 === rt) return;
        const Bt = (0, cB.n)(0, performance.now()),
          kt = this.deps.dragScale();
        (0, WY.i)((() => {
          (0, cB.t)(Wt.vb.MouseDown, 0, 0, 0, Bt), (0, cB.t)(Wt.vb.MouseMove, 0, tt * kt, rt * kt, 0), (0, cB.t)(Wt.vb.MouseUp, 0, 0, 0, Bt)
        }))
      }
      move(tt) {
        var rt, Bt;
        this.analogue[0] = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.x) && void 0 !== rt ? rt : 0, this.analogue[1] = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.y) && void 0 !== Bt ? Bt : 0, this.send()
      }
      holdVertical(tt, rt) {
        const Bt = "freeCamUp" === tt ? Kt.Zb.Up : Kt.Zb.Down;
        this.keys = rt ? this.keys | Bt : this.keys & ~Bt, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const tt = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== tt && !(0, Kt.He)(tt, 0, this.analogue, this.keys)
      }
    }
    var KY = Bt(6669),
      ZY = Bt(1115),
      XY = Bt(112),
      QY = Bt(13389),
      wY = Bt(39288),
      hY = Bt(13322),
      OY = Bt(6079);

    function jY() {
      const tt = qk.e.get("clientEscMenuOptions"),
        rt = (0, ZY.t)(tt);
      return {
        mouse: (0, XY.isMobile)() ? rt : tt.mouseSensitivity,
        touch: rt,
        fovPercent: (0, ZY.j)(tt)
      }
    }

    function PY() {
      const tt = (0, QY.b)(),
        rt = jY().mouse;
      return rt > 0 ? tt / rt : 1
    }

    function cY(tt) {
      const rt = () => {
        tt.setSoundPrefs(qk.e.get("soundVolume"), qk.e.get("soundOnFromAd"))
      };
      let Bt = null;
      const kt = () => {
        const {
          showFog: rt,
          enableLighting: kt,
          fogChunkDistance: St,
          chunkFadeIn: Nt
        } = qk.e.get("clientEscMenuOptions"), gt = {
          showFog: rt,
          lighting: kt,
          fogChunks: St,
          chunkFade: Nt,
          cellLight: (0, KY.j)("cellLight") ? (0, KY.j)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Bt && (0, Wt.qe)(Bt) === (0, Wt.qe)(gt) && Bt.fogChunks === St || (Bt = gt, tt.setEnvPrefs(Bt))
      };
      let St = null;
      const Nt = () => {
        const rt = function() {
          const tt = qk.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: qk.e.get("areNametagsHidden"),
            crouchToggle: tt.crouchIsToggle,
            bhopDisabled: tt.disableBunnyHopping,
            disableBobbing: tt.disableBobbing,
            ezTowering: tt.ezTowering,
            ezBridging: tt.ezBridging,
            showChunkBorders: tt.showChunkBorders,
            touchWalk: !(0, hY.d)(),
            edgeGuard: tt.touchEdgeGuard,
            nametagCutDistance: (0, wY.d)(),
            plainOthers: (0, OY.i)()
          }
        }();
        (0, gt.cd)(St, rt) || (St = rt, tt.setUiPrefs(rt))
      };
      let Lt = null;
      const Dt = () => {
        const rt = jY();
        (0, gt.cd)(Lt, rt) || (Lt = rt, tt.setLookPrefs(rt))
      };
      rt(), kt(), Nt(), Dt();
      const dt = [(0, Yt.j)("appManagerUpdated|soundVolume", rt), (0, Yt.j)("appManagerUpdated|soundOnFromAd", rt), (0, Yt.j)("appManagerUpdated|clientEscMenuOptions", (() => {
        kt(), Nt(), Dt()
      })), (0, Yt.j)(hY.b, Nt), (0, Yt.j)("appManagerUpdated|enabledDebugFeatures", kt), (0, Yt.j)("appManagerUpdated|areNametagsHidden", Nt), (0, Yt.j)("appManagerUpdated|showDistantNametags", Nt), (0, ZY.x)(Dt)];
      return () => {
        for (const tt of dt) tt()
      }
    }
    var bY = Bt(44192),
      mY = Bt(44199);
    var yY = (0, mY.c)("lend"),
      FY = (0, mY.c)("starting"),
      pY = (0, mY.c)("generation"),
      aY = (0, mY.c)("end");
    class sY {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, aY, {
          value: CY
        }), Object.defineProperty(this, yY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, pY, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, bY.d)(this, yY)[yY] || (0, bY.d)(this, FY)[FY]
      }
      async start(tt) {
        if (this.active) return "busy";
        const rt = (0, bY.d)(this, pY)[pY];
        (0, bY.d)(this, FY)[FY] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, bY.d)(this, FY)[FY] = !1
        }
        if (rt !== (0, bY.d)(this, pY)[pY]) return "refused";
        const Bt = this.deps.beginSave();
        if (!Bt) return "refused";
        const kt = Number(BigInt.asUintN(32, tt)),
          St = Number(BigInt.asUintN(32, tt >> 32n));
        let Nt = "refused";
        return this.deps.recorderCall(((tt, rt) => {
          const gt = Bt.editState,
            Lt = tt.stage(gt.length);
          0 !== Lt ? (new Uint8Array(rt.buffer, Lt, gt.length).set(gt), tt.Brt(Bt.headLen, kt, St) && (Nt = "sealing")) : Nt = "tooLarge"
        }), !0), "sealing" !== Nt ? (Bt.end(), Nt) : ((0, bY.d)(this, yY)[yY] = Bt, "sealing")
      }
      beforeRecorderStep() {
        const tt = (0, bY.d)(this, yY)[yY];
        if (!tt) return null;
        let rt = -1,
          Bt = 0;
        if (!this.deps.recorderCall((tt => {
            rt = tt.krt(), rt > 0 && (Bt = tt.Srt())
          }))) return (0, bY.d)(this, aY)[aY](tt, "stopped");
        if (rt < 0) return (0, bY.d)(this, aY)[aY](tt, "read");
        if (0 === rt) return null;
        const kt = tt.head(Bt, rt);
        let St = !1;
        if (kt && this.deps.recorderCall(((tt, Bt) => {
            const Nt = tt.stage(rt);
            0 !== Nt && (new Uint8Array(Bt.buffer, Nt, rt).set(kt), St = !0)
          }), !0), St) return null;
        const Nt = tt.givenUp();
        this.deps.recorderCall((tt => {
          tt.Nrt()
        }));
        const gt = (0, bY.d)(this, aY)[aY](tt, Nt ? "givenUp" : "stopped");
        return Nt && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), gt
      }
      stop() {
        (0, bY.d)(this, pY)[pY]++;
        const tt = (0, bY.d)(this, yY)[yY];
        tt && (this.deps.recorderCall((tt => {
          tt.Nrt()
        })), (0, bY.d)(this, aY)[aY](tt, "stopped"))
      }
    }

    function CY(tt, rt) {
      return (0, bY.d)(this, yY)[yY] = null, tt.end(), rt
    }

    function VY(tt, rt) {
      const Bt = new Uint8Array(4),
        kt = new DataView(Bt.buffer);
      return kt.setUint8(0, tt ? 1 : 0), kt.setUint16(2, Math.max(0, Math.min(65535, Math.round(rt))), !0), Bt
    }

    function TY(tt, rt) {
      return tt > function(tt) {
        return 16777216 + 314572.8 * Math.max(0, tt)
      }(rt) + 33554432
    }
    let uY = null;

    function JY(tt) {
      return uY ??= async function(tt) {
        const rt = tt.loadInFlight();
        rt && await rt.catch((() => {}));
        if (tt.trapped()) return "trapped";
        if (tt.busy() || !TY(tt.memoryBytes(), tt.clipSeconds())) return "Vx";
        tt.unload();
        let Bt = !1;
        try {
          Bt = await tt.load()
        } catch {
          Bt = !1
        }
        if (!Bt) return tt.trapped() ? "trapped" : tt.nM() ? "nM" : "failed";
        return "recycled"
      }(tt).finally((() => {
        uY = null
      })), uY
    }
    const AY = "Replay recording couldn't load, so try again.",
      qY = "Replay recording stopped working, so reload the page to record replays again.",
      zY = new Set([Wt._c.ToggleRecording, Wt._c.SaveClip]);
    let lY = 0;
    const oY = new WeakSet;
    var eY = (0, mY.c)("bindings"),
      HY = (0, mY.c)("module"),
      vY = (0, mY.c)("memory"),
      IY = (0, mY.c)("trapped"),
      GY = (0, mY.c)("busyAtStep"),
      RY = (0, mY.c)("nM"),
      EY = (0, mY.c)("recycleDue"),
      tD = (0, mY.c)("loading"),
      rD = (0, mY.c)("generation"),
      BD = (0, mY.c)("viewDrawn"),
      kD = (0, mY.c)("refusedByGame"),
      SD = (0, mY.c)("loadedAhead"),
      ND = (0, mY.c)("clip"),
      gD = (0, mY.c)("session"),
      LD = (0, mY.c)("control"),
      YD = (0, mY.c)("deferred"),
      DD = (0, mY.c)("coreU8"),
      dD = (0, mY.c)("coreU32"),
      xD = (0, mY.c)("moduleU8"),
      nD = (0, mY.c)("edited"),
      UD = (0, mY.c)("sendSession"),
      MD = (0, mY.c)("checkNotInEvents"),
      iD = (0, mY.c)("clipping"),
      WD = (0, mY.c)("busy"),
      fD = (0, mY.c)("useHeldClipping"),
      KD = (0, mY.c)("loadAhead"),
      ZD = (0, mY.c)("reportLoad"),
      XD = (0, mY.c)("unloadOvertaken"),
      QD = (0, mY.c)("dropLoadAhead"),
      wD = (0, mY.c)("use"),
      hD = (0, mY.c)("ensureLoaded"),
      OD = (0, mY.c)("loadOnce"),
      jD = (0, mY.c)("recycleAfterStep"),
      PD = (0, mY.c)("settleRecycle"),
      cD = (0, mY.c)("load"),
      bD = (0, mY.c)("attach"),
      mD = (0, mY.c)("resendHeld"),
      yD = (0, mY.c)("recycle"),
      FD = (0, mY.c)("send"),
      pD = (0, mY.c)("unload"),
      aD = (0, mY.c)("moduleGone"),
      sD = (0, mY.c)("dropModule"),
      CD = (0, mY.c)("coreBytes"),
      VD = (0, mY.c)("coreWords"),
      TD = (0, mY.c)("moduleBytes"),
      uD = (0, mY.c)("loadFailed"),
      JD = (0, mY.c)("call"),
      AD = (0, mY.c)("guard"),
      qD = (0, mY.c)("trapOn");
    class zD {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, qD, {
          value: Xd
        }), Object.defineProperty(this, AD, {
          value: Zd
        }), Object.defineProperty(this, JD, {
          value: Kd
        }), Object.defineProperty(this, uD, {
          value: fd
        }), Object.defineProperty(this, TD, {
          value: Wd
        }), Object.defineProperty(this, VD, {
          value: Md
        }), Object.defineProperty(this, CD, {
          value: Ud
        }), Object.defineProperty(this, sD, {
          value: nd
        }), Object.defineProperty(this, aD, {
          value: xd
        }), Object.defineProperty(this, pD, {
          value: dd
        }), Object.defineProperty(this, FD, {
          value: Dd
        }), Object.defineProperty(this, yD, {
          value: Yd
        }), Object.defineProperty(this, mD, {
          value: Ld
        }), Object.defineProperty(this, bD, {
          value: gd
        }), Object.defineProperty(this, cD, {
          value: Nd
        }), Object.defineProperty(this, PD, {
          value: Sd
        }), Object.defineProperty(this, jD, {
          value: kd
        }), Object.defineProperty(this, OD, {
          value: Bd
        }), Object.defineProperty(this, hD, {
          value: rd
        }), Object.defineProperty(this, wD, {
          value: td
        }), Object.defineProperty(this, QD, {
          value: ED
        }), Object.defineProperty(this, XD, {
          value: RD
        }), Object.defineProperty(this, ZD, {
          value: GD
        }), Object.defineProperty(this, KD, {
          value: ID
        }), Object.defineProperty(this, fD, {
          value: vD
        }), Object.defineProperty(this, WD, {
          value: HD
        }), Object.defineProperty(this, iD, {
          value: eD
        }), Object.defineProperty(this, MD, {
          value: oD
        }), Object.defineProperty(this, UD, {
          value: lD
        }), Object.defineProperty(this, eY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, GY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, RY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, EY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rD, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, BD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, kD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, SD, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ND, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xD, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nD, {
          writable: !0,
          value: void 0
        }), (0, bY.d)(this, nD)[nD] = new sY({
          ensureLoaded: () => (0, bY.d)(this, hD)[hD]("edited"),
          recorderCall: (tt, rt) => {
            rt && (0, bY.d)(this, MD)[MD]("an edited save's stage");
            const Bt = (0, bY.d)(this, JD)[JD](((rt, Bt) => (tt(rt, Bt), !0)));
            return null !== Bt && void 0 !== Bt && Bt
          },
          beginSave: tt.beginSave,
          givenUp: tt.givenUp
        })
      }
      get active() {
        return null !== (0, bY.d)(this, HY)[HY]
      }
      get trapped() {
        return (0, bY.d)(this, IY)[IY]
      }
      get busy() {
        return (0, bY.d)(this, GY)[GY]
      }
      get loading() {
        return null !== (0, bY.d)(this, tD)[tD]
      }
      prefetch() {
        (0, bY.d)(this, RY)[RY] || (0, bY.d)(this, IY)[IY] || (0, bY.d)(this, HY)[HY] || (0, bY.d)(this, tD)[tD] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, bY.d)(this, BD)[BD] = !0, (0, bY.d)(this, fD)[fD]("clip")
      }
      gateOpened() {
        (0, bY.d)(this, kD)[kD] && (0, bY.d)(this, fD)[fD]("gate")
      }
      gateClosed() {
        (0, bY.d)(this, QD)[QD]()
      }
      prefs(tt, rt) {
        (0, bY.d)(this, ND)[ND] = {
          on: tt,
          seconds: rt
        }, (0, bY.d)(this, FD)[FD](Wt.Vc.Prefs, VY(tt, rt)), tt || (0, bY.d)(this, QD)[QD](), (0, bY.d)(this, fD)[fD]("clip")
      }
      control(tt) {
        const rt = function(tt) {
          return new Uint8Array([tt, 0, 0, 0])
        }(tt);
        if (zY.has(tt)) {
          if (!(0, bY.d)(this, IY)[IY]) return (0, bY.d)(this, HY)[HY] ? void(0, bY.d)(this, FD)[FD](Wt.Vc.Control, rt) : ((0, bY.d)(this, LD)[LD] = rt, void(0, bY.d)(this, wD)[wD]("press"));
          this.deps.failed(qY)
        } else(0, bY.d)(this, RY)[RY] || this.deps.coreCommand(Wt.Vc.Control, rt)
      }
      session(tt) {
        (0, bY.d)(this, gD)[gD] = tt, (0, bY.d)(this, UD)[UD](tt)
      }
      filePartDone(tt, rt) {
        (0, bY.d)(this, FD)[FD](Wt.Vc.FilePartDone, function(tt, rt) {
          const Bt = new Uint8Array(8),
            kt = new DataView(Bt.buffer);
          return kt.setUint32(0, tt, !0), kt.setUint32(4, rt, !0), Bt
        }(tt, rt))
      }
      fileDone(tt) {
        return (0, bY.d)(this, FD)[FD](Wt.Vc.FileDone, function(tt) {
          const rt = new Uint8Array(4);
          return new DataView(rt.buffer).setUint32(0, tt, !0), rt
        }(tt)), (0, bY.d)(this, jD)[jD]()
      }
      saveEdited(tt) {
        return (0, bY.d)(this, MD)[MD]("saveEdited"), (0, bY.d)(this, nD)[nD].start(tt)
      }
      afterFrame() {
        if (!(0, bY.d)(this, HY)[HY]) return;
        "read" === (0, bY.d)(this, nD)[nD].beforeRecorderStep() && (0, bY.d)(this, jD)[jD]();
        const tt = (0, bY.d)(this, EY)[EY];
        (0, bY.d)(this, EY)[EY] = null;
        const rt = (0, bY.d)(this, HY)[HY],
          Bt = (0, bY.d)(this, vY)[vY];
        if (!rt || !Bt) return void(null === tt || void 0 === tt || tt.resolve((0, bY.d)(this, IY)[IY] ? "trapped" : "Vx"));
        const {
          core: kt
        } = this.deps, St = kt.f_(2);
        let Nt, gt, Lt, Yt, Dt = 0,
          dt = 0;
        if (0 !== St) {
          var xt, nt;
          const tt = (0, bY.d)(this, VD)[VD]();
          Dt = null !== (xt = tt[St >>> 2]) && void 0 !== xt ? xt : 0, dt = null !== (nt = tt[1 + (St >>> 2)]) && void 0 !== nt ? nt : 0
        }
        try {
          if (dt > 0) {
            const tt = rt.feed(dt);
            0 !== tt && (0, bY.d)(this, TD)[TD](Bt).set((0, bY.d)(this, CD)[CD]().subarray(Dt, Dt + dt), tt)
          }
          Nt = rt.step(), gt = rt.Drt(), Lt = rt.drt(), Yt = rt.xrt()
        } catch (Mt) {
          if (!(0, bY.d)(this, qD)[qD](Mt)) throw null === tt || void 0 === tt || tt.resolve("Vx"), Mt;
          return void(null === tt || void 0 === tt || tt.resolve("trapped"))
        }
        if (Nt > 0) {
          const tt = kt.M_(2, Nt);
          0 !== tt && (0, bY.d)(this, CD)[CD]().set((0, bY.d)(this, TD)[TD](Bt).subarray(gt, gt + Nt), tt)
        }
        if (Lt > 0) {
          (0, bY.d)(this, YD)[YD] = [];
          try {
            this.deps.events(new Uint8Array(Bt.buffer, Yt, Lt), Bt)
          } catch (Mt) {
            throw null === tt || void 0 === tt || tt.resolve("Vx"), Mt
          } finally {
            const tt = (0, bY.d)(this, YD)[YD];
            (0, bY.d)(this, YD)[YD] = null;
            for (const [rt, Bt] of tt)(0, bY.d)(this, FD)[FD](rt, Bt)
          }
        }
        const Ut = (0, bY.d)(this, WD)[WD]();
        if (!(0, bY.d)(this, iD)[iD]() && !Ut) return (0, bY.d)(this, pD)[pD](), void(null === tt || void 0 === tt || tt.resolve("Vx"));
        Ut !== (0, bY.d)(this, GY)[GY] && null !== (0, bY.d)(this, HY)[HY] && ((0, bY.d)(this, GY)[GY] = Ut, this.deps.busyOrModuleChanged()), null === tt || void 0 === tt || tt.resolve((0, bY.d)(this, yD)[yD]())
      }
      dispose() {
        (0, bY.d)(this, RY)[RY] = !0, (0, bY.d)(this, pD)[pD]()
      }
    }

    function lD(tt) {
      (0, bY.d)(this, FD)[FD](Wt.Vc.Session, function(tt) {
        const rt = new TextEncoder,
          Bt = rt.encode(tt.game).subarray(0, 65535),
          kt = rt.encode(tt.lobby).subarray(0, 65535),
          St = new Uint8Array(22 + Bt.length + 2 + kt.length),
          Nt = new DataView(St.buffer);
        Nt.setFloat64(0, tt.unixMs, !0), Nt.setBigUint64(8, BigInt.asUintN(64, tt.session), !0), Nt.setUint8(16, tt.lobbyType);
        let gt = 20;
        for (const Lt of [Bt, kt]) Nt.setUint16(gt, Lt.length, !0), St.set(Lt, gt + 2), gt += 2 + Lt.length;
        return St
      }({
        ...tt,
        unixMs: this.deps.unixNow()
      }))
    }

    function oD(tt) {
      false
    }

    function eD() {
      var tt, rt;
      return null !== (tt = null === (rt = (0, bY.d)(this, ND)[ND]) || void 0 === rt ? void 0 : rt.on) && void 0 !== tt && tt
    }

    function HD() {
      const tt = (0, bY.d)(this, HY)[HY];
      let rt = !0;
      if (tt) try {
        rt = tt.busy()
      } catch (Bt) {
        if (!(0, bY.d)(this, qD)[qD](Bt)) throw Bt
      }
      return rt || (0, bY.d)(this, nD)[nD].active
    }

    function vD(tt) {
      (0, bY.d)(this, iD)[iD]() && ((0, bY.d)(this, BD)[BD] ? (0, bY.d)(this, wD)[wD](tt) : (0, bY.d)(this, KD)[KD]())
    }

    function ID() {
      if ((0, bY.d)(this, SD)[SD] || (0, bY.d)(this, RY)[RY] || (0, bY.d)(this, IY)[IY] || (0, bY.d)(this, HY)[HY] || (0, bY.d)(this, tD)[tD] || !this.deps.loadsAhead()) return;
      (0, bY.d)(this, SD)[SD] = !0;
      const tt = (0, bY.d)(this, rD)[rD],
        rt = ++lY,
        Bt = performance.now();
      this.deps.load().then((kt => {
        (0, bY.d)(this, ZD)[ZD](kt, "clip", "loading", Bt), tt !== (0, bY.d)(this, rD)[rD] && (0, bY.d)(this, XD)[XD](rt)
      }), (tt => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", tt)
      }))
    }

    function GD(tt, rt, Bt, kt) {
      try {
        const St = tt.grt();
        if ("object" !== typeof St || null === St || oY.has(St)) return;
        oY.add(St), this.deps.loaded(rt, Bt, performance.now() - kt)
      } catch (St) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", St)
      }
    }

    function RD(tt) {
      tt === lY && this.deps.unload()
    }

    function ED() {
      !(0, bY.d)(this, SD)[SD] || (0, bY.d)(this, HY)[HY] || (0, bY.d)(this, tD)[tD] || (0, bY.d)(this, pD)[pD]()
    }
    async function td(tt) {
      if (!(0, bY.d)(this, RY)[RY]) return this.deps.allowed() ? void await (0, bY.d)(this, hD)[hD](tt) : ((0, bY.d)(this, LD)[LD] = null, void((0, bY.d)(this, kD)[kD] = !0));
      (0, bY.d)(this, LD)[LD] = null
    }

    function rd(tt) {
      return (0, bY.d)(this, IY)[IY] || (0, bY.d)(this, RY)[RY] ? Promise.resolve(!1) : (0, bY.d)(this, HY)[HY] ? Promise.resolve(!0) : ((0, bY.d)(this, kD)[kD] = !1, (0, bY.d)(this, tD)[tD] ??= (0, bY.d)(this, OD)[OD](tt), (0, bY.d)(this, tD)[tD])
    }
    async function Bd(tt) {
      let rt = !1;
      try {
        return rt = await (0, bY.d)(this, cD)[cD](tt), rt
      } finally {
        rt || ((0, bY.d)(this, LD)[LD] = null), (0, bY.d)(this, tD)[tD] = null
      }
    }

    function kd() {
      if (!(0, bY.d)(this, HY)[HY]) return Promise.resolve((0, bY.d)(this, IY)[IY] ? "trapped" : "Vx");
      if (!(0, bY.d)(this, EY)[EY]) {
        let tt = () => {};
        const rt = new Promise((rt => {
          tt = rt
        }));
        (0, bY.d)(this, EY)[EY] = {
          promise: rt,
          resolve: tt
        }
      }
      return (0, bY.d)(this, EY)[EY].promise
    }

    function Sd(tt) {
      const rt = (0, bY.d)(this, EY)[EY];
      (0, bY.d)(this, EY)[EY] = null, null === rt || void 0 === rt || rt.resolve(tt)
    }
    async function Nd(tt) {
      let rt = (0, bY.d)(this, eY)[eY];
      if (!rt) {
        const Bt = (0, bY.d)(this, rD)[rD],
          St = ++lY,
          Nt = (0, bY.d)(this, BD)[BD] ? "in_game" : "loading",
          gt = performance.now();
        try {
          rt = await this.deps.load()
        } catch (kt) {
          return Bt === (0, bY.d)(this, rD)[rD] && await (0, bY.d)(this, uD)[uD](kt), !1
        }
        if ((0, bY.d)(this, ZD)[ZD](rt, tt, Nt, gt), Bt !== (0, bY.d)(this, rD)[rD]) return (0, bY.d)(this, XD)[XD](St), !1;
        const Lt = rt,
          Yt = (0, bY.d)(this, AD)[AD]((() => Lt.y_()));
        if (void 0 === Yt) return !1;
        const Dt = this.deps.core.F_();
        if (Yt !== Dt) return await (0, bY.d)(this, uD)[uD](new Error(`recorder port version ${Yt}, the core's ${Dt}`)), !1;
        (0, bY.d)(this, eY)[eY] = rt
      }
      const Bt = rt;
      try {
        if (!(0, bY.d)(this, AD)[AD]((() => ((0, bY.d)(this, HY)[HY] = new Bt.Yrt, (0, bY.d)(this, vY)[vY] = Bt.grt(), !0)))) return !1;
        (0, bY.d)(this, mD)[mD]();
        const tt = (0, bY.d)(this, LD)[LD];
        return (0, bY.d)(this, LD)[LD] = null, tt && (0, bY.d)(this, FD)[FD](Wt.Vc.Control, tt), (0, bY.d)(this, bD)[bD]()
      } catch (kt) {
        return (0, bY.d)(this, pD)[pD](), await (0, bY.d)(this, uD)[uD](kt), !1
      }
    }

    function gd() {
      return this.deps.core.i_(0), 1 === this.deps.core.i_(1) || ((0, bY.d)(this, pD)[pD](), this.deps.failed(AY), !1)
    }

    function Ld() {
      (0, bY.d)(this, ND)[ND] && (0, bY.d)(this, FD)[FD](Wt.Vc.Prefs, VY((0, bY.d)(this, ND)[ND].on, (0, bY.d)(this, ND)[ND].seconds)), (0, bY.d)(this, gD)[gD] && (0, bY.d)(this, UD)[UD]((0, bY.d)(this, gD)[gD])
    }

    function Yd() {
      return JY({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var tt, rt;
          return null !== (tt = null === (rt = (0, bY.d)(this, ND)[ND]) || void 0 === rt ? void 0 : rt.seconds) && void 0 !== tt ? tt : 0
        },
        trapped: () => (0, bY.d)(this, IY)[IY],
        busy: () => (0, bY.d)(this, WD)[WD](),
        loadInFlight: () => (0, bY.d)(this, tD)[tD],
        nM: () => (0, bY.d)(this, RY)[RY],
        unload: () => {
          (0, bY.d)(this, pD)[pD]()
        },
        load: () => (0, bY.d)(this, hD)[hD]("recycle")
      })
    }

    function Dd(tt, rt) {
      (0, bY.d)(this, YD)[YD] ? (0, bY.d)(this, YD)[YD].push([tt, rt]): (0, bY.d)(this, JD)[JD](((Bt, kt) => {
        const St = Bt.Lrt(rt.length);
        0 !== St && (new Uint8Array(kt.buffer, St, rt.length).set(rt), Bt.command(tt, rt.length))
      }))
    }

    function dd() {
      (0, bY.d)(this, rD)[rD]++, (0, bY.d)(this, SD)[SD] = !1, (0, bY.d)(this, PD)[PD]("Vx"), (0, bY.d)(this, nD)[nD].stop(), this.deps.core.i_(0), (0, bY.d)(this, sD)[sD](), (0, bY.d)(this, IY)[IY] || ((0, bY.d)(this, eY)[eY] = null, this.deps.unload()), (0, bY.d)(this, aD)[aD]()
    }

    function xd() {
      (0, bY.d)(this, GY)[GY] = !1, this.deps.busyOrModuleChanged()
    }

    function nd() {
      (0, bY.d)(this, JD)[JD]((tt => {
        tt.free()
      })), (0, bY.d)(this, HY)[HY] = null, (0, bY.d)(this, vY)[vY] = null, (0, bY.d)(this, xD)[xD] = null
    }

    function Ud() {
      var tt;
      const rt = this.deps.coreBuffer();
      return (null === (tt = (0, bY.d)(this, DD)[DD]) || void 0 === tt ? void 0 : tt.buffer) !== rt && ((0, bY.d)(this, DD)[DD] = new Uint8Array(rt)), (0, bY.d)(this, DD)[DD]
    }

    function Md() {
      var tt;
      const rt = this.deps.coreBuffer();
      return (null === (tt = (0, bY.d)(this, dD)[dD]) || void 0 === tt ? void 0 : tt.buffer) !== rt && ((0, bY.d)(this, dD)[dD] = new Uint32Array(rt, 0, rt.byteLength >>> 2)), (0, bY.d)(this, dD)[dD]
    }

    function Wd(tt) {
      var rt;
      const Bt = tt.buffer;
      return (null === (rt = (0, bY.d)(this, xD)[xD]) || void 0 === rt ? void 0 : rt.buffer) !== Bt && ((0, bY.d)(this, xD)[xD] = new Uint8Array(Bt)), (0, bY.d)(this, xD)[xD]
    }
    async function fd(tt) {
      await this.deps.staleOr(tt, (() => {
        this.deps.failed(AY)
      }))
    }

    function Kd(tt) {
      const rt = (0, bY.d)(this, HY)[HY],
        Bt = (0, bY.d)(this, vY)[vY];
      if (rt && Bt) return (0, bY.d)(this, AD)[AD]((() => tt(rt, Bt)))
    }

    function Zd(tt) {
      if (!(0, bY.d)(this, IY)[IY]) try {
        return tt()
      } catch (rt) {
        if (!(0, bY.d)(this, qD)[qD](rt)) throw rt;
        return
      }
    }

    function Xd(tt) {
      return tt instanceof WebAssembly.RuntimeError && ((0, bY.d)(this, IY)[IY] = !0, (0, bY.d)(this, HY)[HY] = null, (0, bY.d)(this, vY)[vY] = null, (0, bY.d)(this, xD)[xD] = null, (0, bY.d)(this, eY)[eY] = null, (0, bY.d)(this, LD)[LD] = null, (0, bY.d)(this, aD)[aD](), (0, bY.d)(this, PD)[PD]("trapped"), this.deps.core.i_(0), (0, bY.d)(this, nD)[nD].stop(), this.deps.crash(this.deps.markTrapped(tt)), this.deps.failed(qY), !0)
    }
    var Qd = Bt(54169);
    const wd = new Map([
      ["skyblock", () => Bt.e(69).then((() => Bt(65192)))]
    ]);

    function hd(tt) {
      const rt = wd.get(tt);
      return rt ? rt().then((() => {
        const rt = (0, Qd.c)(tt);
        if (!rt) throw new Error(`${tt}'s replay hook module registered no hook`);
        return rt
      })) : null
    }
    class Od {
      constructor(tt) {
        this.deps = tt, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(tt) {
        if (this.pending.clear(), tt === this.game && null !== this.hook) return void(this.all = !0);
        const rt = ++this.generation;
        this.game = tt, this.hook = null, this.all = !1;
        const Bt = this.deps.loadHook(tt);
        null === Bt || void 0 === Bt || Bt.then((tt => {
          rt === this.generation && (this.hook = tt, this.all = !0)
        }), (tt => {
          rt === this.generation && this.deps.onError(tt)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(tt) {
        null === this.hook || this.all || this.pending.set(tt, !0)
      }
      entityInfoChanged(tt) {
        null === this.hook || this.all || this.pending.has(tt) || this.pending.set(tt, !1)
      }
      flush(tt) {
        const {
          hook: rt
        } = this;
        if (null === rt || !tt || !this.all && 0 === this.pending.size) return;
        const Bt = this.deps.cmd();
        if (null === Bt) return;
        const {
          api: kt
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: tt,
            count: rt
          } = RN(kt, this.ids);
          this.ids = tt;
          for (let Bt = 0; Bt < rt; Bt++) this.pending.set(tt[Bt], !0)
        }
        const St = this.ids = EN(this.ids, this.pending.size);
        let Nt = 0;
        for (const Dt of this.pending.keys()) St[Nt++] = Dt;
        const gt = [],
          Lt = tg(kt, St, Nt, ((tt, rt) => {
            null !== rt && gt.push({
              serverId: tt,
              info: rt,
              spawned: !0 === this.pending.get(tt)
            })
          }));
        if (Lt) {
          this.pending.clear();
          for (const {
              serverId: tt,
              info: kt,
              spawned: St
            }
            of gt) try {
            rt(kt, {
              setFacingTolerance: rt => {
                null === rt && St || XN(Bt, tt, rt) || this.pending.set(tt, St)
              }
            })
          } catch (Yt) {
            this.deps.onError(Yt)
          }
        }
      }
    }
    var jd = (0, mY.c)("bindings"),
      Pd = (0, mY.c)("module"),
      cd = (0, mY.c)("memory"),
      bd = (0, mY.c)("trapped"),
      md = (0, mY.c)("generation"),
      yd = (0, mY.c)("loading"),
      Fd = (0, mY.c)("lend"),
      pd = (0, mY.c)("givenUp"),
      sd = (0, mY.c)("afterSave"),
      Cd = (0, mY.c)("opens"),
      Vd = (0, mY.c)("saveAskedAt"),
      Td = (0, mY.c)("unload"),
      ud = (0, mY.c)("dropModule"),
      Jd = (0, mY.c)("loadFailed"),
      Ad = (0, mY.c)("saveReadsBody"),
      qd = (0, mY.c)("command"),
      zd = (0, mY.c)("call"),
      ld = (0, mY.c)("guard"),
      od = (0, mY.c)("trapOn");
    class ed {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, od, {
          value: rx
        }), Object.defineProperty(this, ld, {
          value: tx
        }), Object.defineProperty(this, zd, {
          value: Ed
        }), Object.defineProperty(this, qd, {
          value: Rd
        }), Object.defineProperty(this, Ad, {
          get: Gd,
          set: void 0
        }), Object.defineProperty(this, Jd, {
          value: Id
        }), Object.defineProperty(this, ud, {
          value: vd
        }), Object.defineProperty(this, Td, {
          value: Hd
        }), Object.defineProperty(this, jd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, md, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, yd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Fd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Cd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Vd, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, bY.d)(this, Pd)[Pd] && null === (0, bY.d)(this, sd)[sd]
      }
      async open(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, bY.d)(this, bd)[bd]) return Wt.fd.ModuleTrap;
        let kt = (0, bY.d)(this, jd)[jd];
        if (!kt) {
          const tt = (0, bY.d)(this, md)[md];
          (0, bY.d)(this, yd)[yd]++;
          try {
            kt = await this.deps.load()
          } catch (Nt) {
            return (0, bY.d)(this, yd)[yd]--, tt !== (0, bY.d)(this, md)[md] ? "stopped" : (0, bY.d)(this, Jd)[Jd](Nt, rt)
          }
          if ((0, bY.d)(this, yd)[yd]--, tt !== (0, bY.d)(this, md)[md]) return (0, bY.d)(this, jd)[jd] || 0 !== (0, bY.d)(this, yd)[yd] || (0, bY.d)(this, bd)[bd] || this.deps.unload(), "stopped";
          if ((0, bY.d)(this, bd)[bd]) return Wt.fd.ModuleTrap;
          const Bt = kt.y_(),
            St = this.deps.core.F_();
          if (Bt !== St) return (0, bY.d)(this, Jd)[Jd](new Error(`replay port version ${Bt}, the core's ${St}`), rt);
          (0, bY.d)(this, jd)[jd] = kt
        }
        if (!(0, bY.d)(this, Pd)[Pd]) {
          const tt = kt;
          if (!(0, bY.d)(this, ld)[ld]((() => {
              (0, bY.d)(this, Pd)[Pd] = new tt.Urt, (0, bY.d)(this, cd)[cd] = tt.Mrt()
            }))) return Wt.fd.ModuleTrap
        }
        let St = !1;
        return (0, bY.d)(this, zd)[zd](((rt, kt) => {
          null !== (0, bY.d)(this, sd)[sd] && rt.step(0, 0);
          const Nt = rt.stage(tt.length);
          0 !== Nt && (new Uint8Array(kt.buffer, Nt, tt.length).set(tt), rt.open(), null !== Bt && rt.irt(Bt), (0, bY.d)(this, pd)[pd] = (0, bY.d)(this, Fd)[Fd], (0, bY.d)(this, sd)[sd] = null, (0, bY.d)(this, Cd)[Cd]++, St = !0)
        })) ? St ? "opening" : Wt.fd.TooLarge : Wt.fd.ModuleTrap
      }
      beforeFrame(tt) {
        const rt = (0, bY.d)(this, Pd)[Pd],
          Bt = (0, bY.d)(this, cd)[cd];
        if (!rt || !Bt || null !== (0, bY.d)(this, sd)[sd]) return;
        const {
          core: kt
        } = this.deps, St = kt.b_(tt);
        if (St < 0) return;
        const Nt = Math.floor(St);
        let gt, Lt;
        try {
          gt = rt.step(Nt, St - Nt), Lt = rt.Drt()
        } catch (Dt) {
          return void(0, bY.d)(this, od)[od](Dt)
        }
        const Yt = kt.M_(1, gt);
        if (0 === Yt) {
          const tt = (0, bY.d)(this, zd)[zd]((tt => {
            tt.close()
          }));
          if (!tt) return;
          return (0, bY.d)(this, Ad)[Ad] ? (0, bY.d)(this, sd)[sd] = "drop" : (0, bY.d)(this, ud)[ud](), void kt.P_(Wt.fd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Yt, gt).set(new Uint8Array(Bt.buffer, Lt, gt))
      }
      follow(tt) {
        (0, bY.d)(this, qd)[qd]((rt => {
          rt.irt(tt)
        }))
      }
      play() {
        (0, bY.d)(this, qd)[qd]((tt => {
          tt.play()
        }))
      }
      pause() {
        (0, bY.d)(this, qd)[qd]((tt => {
          tt.pause()
        }))
      }
      seek(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, bY.d)(this, qd)[qd]((Bt => {
          Bt.seek(tt, rt)
        }))
      }
      setMark(tt, rt) {
        return (0, bY.d)(this, qd)[qd]((Bt => {
          Bt.Wrt(tt, rt)
        }))
      }
      addKeyframe(tt, rt) {
        return (0, bY.d)(this, qd)[qd]((Bt => {
          Bt.frt(tt[0], tt[1], tt[2], rt[0], rt[1], rt[2])
        }))
      }
      setKeyframe(tt, rt) {
        return (0, bY.d)(this, qd)[qd]((Bt => {
          Bt.Krt(tt, rt)
        }))
      }
      moveKeyframe(tt, rt) {
        return (0, bY.d)(this, qd)[qd]((Bt => {
          Bt.Zrt(tt, rt)
        }))
      }
      deleteKeyframes(tt, rt) {
        return (0, bY.d)(this, qd)[qd]((Bt => {
          Bt.Xrt(tt, rt)
        }))
      }
      crop(tt, rt) {
        return null === (0, bY.d)(this, Fd)[Fd] && (0, bY.d)(this, qd)[qd]((Bt => {
          Bt.crop(tt, rt)
        }))
      }
      beginSave() {
        const tt = (0, bY.d)(this, Vd)[Vd];
        if ((0, bY.d)(this, Vd)[Vd] = null, null !== tt && tt !== (0, bY.d)(this, Cd)[Cd]) return null;
        let rt = 0,
          Bt = null;
        if ((0, bY.d)(this, zd)[zd](((tt, kt) => {
            rt = tt.save(), 0 !== rt && (Bt = new Uint8Array(kt.buffer, tt.Qrt(), tt.wrt()).slice())
          })), 0 === rt || !Bt) return null;
        const kt = {
          headLen: rt,
          editState: Bt,
          givenUp: () => (0, bY.d)(this, pd)[pd] === kt,
          head: (tt, rt) => {
            if ((0, bY.d)(this, Fd)[Fd] !== kt || !(0, bY.d)(this, Ad)[Ad]) return null;
            let Bt = null;
            return (0, bY.d)(this, zd)[zd](((kt, St) => {
              const Nt = kt.hrt();
              0 !== Nt && tt >= 0 && rt >= 0 && tt + rt <= Nt && (Bt = new Uint8Array(St.buffer, kt.Ort() + tt, rt))
            })), Bt
          },
          end: () => {
            if ((0, bY.d)(this, Fd)[Fd] !== kt) return;
            (0, bY.d)(this, Fd)[Fd] = null, (0, bY.d)(this, pd)[pd] = null, (0, bY.d)(this, zd)[zd]((tt => {
              tt.jrt()
            }));
            const tt = (0, bY.d)(this, sd)[sd];
            (0, bY.d)(this, sd)[sd] = null, "unload" === tt ? (0, bY.d)(this, Td)[Td]() : "drop" === tt && (0, bY.d)(this, ud)[ud]()
          }
        };
        return (0, bY.d)(this, Fd)[Fd] = kt, kt
      }
      askSave() {
        (0, bY.d)(this, Vd)[Vd] = (0, bY.d)(this, Cd)[Cd]
      }
      setSpeed(tt) {
        (0, bY.d)(this, qd)[qd]((rt => {
          rt.Prt(tt)
        }))
      }
      setCameraMode(tt) {
        (0, bY.d)(this, qd)[qd]((rt => {
          rt.crt(tt)
        }))
      }
      close() {
        (0, bY.d)(this, qd)[qd]((tt => {
          tt.close()
        }))
      }
      stop() {
        (0, bY.d)(this, md)[md]++, (0, bY.d)(this, Ad)[Ad] && ((0, bY.d)(this, zd)[zd]((tt => {
          tt.close()
        })), (0, bY.d)(this, Pd)[Pd]) ? (0, bY.d)(this, sd)[sd] = "unload" : (0, bY.d)(this, Td)[Td]()
      }
    }

    function Hd() {
      (0, bY.d)(this, ud)[ud](), (0, bY.d)(this, bd)[bd] || ((0, bY.d)(this, jd)[jd] = null, this.deps.unload())
    }

    function vd() {
      (0, bY.d)(this, zd)[zd]((tt => {
        tt.free()
      })), (0, bY.d)(this, Pd)[Pd] = null, (0, bY.d)(this, cd)[cd] = null
    }
    async function Id(tt, rt) {
      return await this.deps.staleOr(tt, (() => {}), {
        beforeReload: rt
      }) ? "reloading" : Wt.fd.ModuleLoad
    }

    function Gd() {
      return null !== (0, bY.d)(this, Fd)[Fd] && (0, bY.d)(this, pd)[pd] !== (0, bY.d)(this, Fd)[Fd]
    }

    function Rd(tt) {
      return null === (0, bY.d)(this, sd)[sd] && (0, bY.d)(this, zd)[zd](tt)
    }

    function Ed(tt) {
      const rt = (0, bY.d)(this, Pd)[Pd],
        Bt = (0, bY.d)(this, cd)[cd];
      return !(!rt || !Bt) && (0, bY.d)(this, ld)[ld]((() => {
        tt(rt, Bt)
      }))
    }

    function tx(tt) {
      if ((0, bY.d)(this, bd)[bd]) return !1;
      try {
        return tt(), !0
      } catch (rt) {
        return (0, bY.d)(this, od)[od](rt), !1
      }
    }

    function rx(tt) {
      if (!(tt instanceof WebAssembly.RuntimeError)) throw tt;
      (0, bY.d)(this, bd)[bd] = !0, (0, bY.d)(this, Pd)[Pd] = null, (0, bY.d)(this, cd)[cd] = null, (0, bY.d)(this, jd)[jd] = null, this.deps.crash(this.deps.markTrapped(tt)), this.deps.core.P_(Wt.fd.ModuleTrap)
    }
    var Bx = Bt(9799),
      kx = Bt(44360);
    const Sx = "[bloxd-wasm-client]";
    const Nx = String(SY);

    function gx(tt) {
      return null === tt || tt === Nx ? void 0 : tt
    }

    function Lx(tt) {
      var rt, Bt, kt, St, Nt, gt, Lt;
      switch (tt.what) {
        case Wt.nd.FlyingText: {
          let rt;
          try {
            rt = JSON.parse(tt.contentJson)
          } catch (Dt) {
            return void console.warn(`${Sx} a replay's flying text isn't JSON`, Dt)
          }
          Yt.g.Fx("forceFlyingMiddleMessage", {
            content: rt,
            sS: tt.sS,
            angle: tt.angle,
            CS: tt.CS
          });
          break
        }
        case Wt.nd.PlayerKilled:
          (0, kx.i)({
            kind: "killed",
            body: {
              deadEId: null !== (rt = gx(tt.dead)) && void 0 !== rt ? rt : "",
              killerEId: gx(tt.killer),
              withItem: null !== (Bt = tt.withItem) && void 0 !== Bt ? Bt : "",
              killstreak: tt.killstreak
            }
          });
          break;
        case Wt.nd.Killfeed:
          (0, kx.i)({
            kind: "custom",
            body: {
              killer: {
                eId: gx(tt.killerId),
                name: null !== (kt = tt.killerName) && void 0 !== kt ? kt : void 0,
                colour: null !== (St = tt.killerColour) && void 0 !== St ? St : void 0
              },
              victim: {
                eId: gx(tt.victimId),
                name: null !== (Nt = tt.victimName) && void 0 !== Nt ? Nt : void 0,
                colour: null !== (gt = tt.victimColour) && void 0 !== gt ? gt : void 0
              },
              withItem: null !== (Lt = tt.withItem) && void 0 !== Lt ? Lt : ""
            }
          })
      }
    }
    const Yx = "[bloxd-wasm-client]";

    function Dx(tt) {
      if (void 0 === tt || null === tt || "" === tt) return null;
      const rt = Number(tt);
      return Number.isInteger(rt) && rt > SY && rt <= 2147483647 ? rt : null
    }

    function dx(tt) {
      return {
        id: Dx(tt.eId),
        name: "string" === typeof tt.name ? tt.name : null,
        colour: "string" === typeof tt.colour ? tt.colour : null
      }
    }

    function xx(tt) {
      const rt = (0, MY.h)(gg.Pc.PlayerKilled, (rt => {
          var Bt, kt;
          const St = (0, UY.f)(rt);
          if (!(0, UY.c)(St)) return;
          const {
            deadEId: Nt,
            killerEId: gt,
            withItem: Lt,
            killstreak: Yt
          } = St;
          tt.recordPlayerKilled(null !== (Bt = Dx(Nt)) && void 0 !== Bt ? Bt : SY, null !== (kt = Dx(gt)) && void 0 !== kt ? kt : SY, "number" === typeof Yt ? Yt : 0, "string" === typeof Lt ? Lt : "")
        })),
        Bt = (0, MY.h)(gg.Pc.CustomKillfeed, (rt => {
          const Bt = (0, UY.f)(rt);
          if (!(0, UY.c)(Bt) || !(0, UY.c)(Bt.killer) || !(0, UY.c)(Bt.victim)) return;
          const {
            killer: kt,
            victim: St,
            withItem: Nt
          } = Bt;
          tt.recordKillfeed(dx(kt), dx(St), "string" === typeof Nt ? Nt : null)
        }));
      return () => {
        rt(), Bt()
      }
    }

    function nx(tt) {
      let rt = null;
      const Bt = () => {
        const {
          enableClipping: Bt,
          clipDurationSeconds: kt
        } = qk.e.get("clientEscMenuOptions"), St = `${Bt}:${kt}`;
        St !== rt && (rt = St, tt.recorder.setPrefs(Bt, kt))
      };
      return Bt(), (0, Yt.j)("appManagerUpdated|clientEscMenuOptions", Bt)
    }

    function Ux(tt) {
      return !0 === tt.get("canRecordReplays")
    }

    function Mx(tt) {
      return !1 === tt.get("canRecordReplays")
    }
    const ix = "replayModule",
      Wx = "recorderModule",
      fx = 64 << 20;

    function Kx(tt, rt, Bt) {
      return function() {
        return tt.isStopped ? Bt : rt(...arguments)
      }
    }
    const Zx = {
      open: () => Promise.reject(new Error(eL.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Xx() {
      return Bt.e(91).then((() => Bt(65166)))
    }

    function Qx(tt) {
      (0, eL.h)({
        text: tt,
        type: "Error"
      })
    }
    class wx {
      constructor(tt) {
        this.deps = tt, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: rt,
          api: kt,
          core: St
        } = tt, Nt = () => tt.memory().buffer, Lt = () => rt.isStopped ? null : rt.rings.cmd, Yt = Kx(rt, ((tt, rt) => St.M_(tt, rt)), 0), Dt = () => St.F_();
        let dt = null;
        this.replay = new ed({
          core: {
            b_: Kx(rt, (tt => St.b_(tt)), -1),
            M_: Yt,
            F_: Dt,
            P_: Kx(rt, (tt => {
              St.P_(tt)
            }), void 0)
          },
          coreBuffer: Nt,
          load: async () => (dt = await Bt.e(92).then((() => Bt(65176))), dt.loadReplayModule()),
          unload: () => {
            var tt;
            null === (tt = dt) || void 0 === tt || tt.unloadReplayModule()
          },
          markTrapped: tt => dt ? dt.markReplayTrapped(tt) : new Error(String(tt)),
          staleOr: (rt, Bt, kt) => tt.staleOr(ix, rt, Bt, kt),
          crash: rt => {
            tt.reportFault(ix, rt)
          }
        });
        let xt = null;
        const nt = () => {
          var tt, rt;
          return null !== (tt = null === (rt = xt) || void 0 === rt ? void 0 : rt.recorderMemoryBytes()) && void 0 !== tt ? tt : 0
        };
        this.recorder = new zD({
          core: {
            i_: Kx(rt, (tt => St.i_(tt)), 0),
            f_: Kx(rt, (tt => St.f_(tt)), 0),
            M_: Yt,
            F_: Dt
          },
          coreCommand: (tt, rt) => {
            var Bt, kt;
            return null !== (Bt = null === (kt = Lt()) || void 0 === kt ? void 0 : kt.writeCmd(tt, 0, rt)) && void 0 !== Bt && Bt
          },
          coreBuffer: Nt,
          load: async () => (xt = await Xx(), xt.loadRecorderModule()),
          prefetch: () => {
            Xx().then((tt => tt.prefetchRecorderModule())).catch((tt => {
              console.warn(`${Yx} the recorder module didn't prefetch, so a save loads it:`, tt)
            }))
          },
          unload: () => {
            var tt;
            null === (tt = xt) || void 0 === tt || tt.unloadRecorderModule()
          },
          markTrapped: tt => xt ? xt.markRecorderTrapped(tt) : new Error(String(tt)),
          memoryBytes: nt,
          staleOr: (rt, Bt) => tt.staleOr(Wx, rt, Bt),
          crash: rt => {
            tt.reportFault(Wx, rt)
          },
          allowed: () => Ux(tt.options),
          loadsAhead: () => !Mx(tt.options) && (0, IL.b)(),
          loaded: (tt, rt, Bt) => {
            (0, zL.L)({
              cause: tt,
              phase: rt,
              ms: Bt
            })
          },
          failed: tt => {
            this.runtime.recorder.stopped(), Qx(tt)
          },
          events: (tt, rt) => {
            this.runtime.recorderEvents(tt, rt)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Qx,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            it()
          }
        });
        const Ut = new kY({
          core: {
            o4: Kx(rt, (tt => St.o4(tt)), 0),
            h_: Kx(rt, (() => {
              St.h_()
            }), void 0),
            eU: Kx(rt, (() => St.eU()), 0),
            m_: Kx(rt, (() => St.m_()), 0)
          },
          buffer: Nt,
          apiView: () => kt.apiView,
          cmd: Lt,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Od({
          api: kt,
          cmd: Lt,
          loadHook: hd,
          onError: tt => {
            console.warn(`${Yx} the recorded game's replay hooks:`, tt)
          }
        });
        let Mt = null;
        const it = () => {
            var tt;
            const rt = (0, GL.f)(Wt.recorder.current, this.recorder.busy, nt()),
              Bt = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.recState) && void 0 !== tt ? tt : null;
            Bt !== Mt && (Mt = Bt, (0, vL.$)())
          },
          Wt = new nY({
            client: Ut,
            buffer: Nt,
            setHoldDraws: tt => {
              rt.setHoldDraws(tt)
            },
            notify: eL.h,
            onRecorderState: () => {
              var tt;
              null === (tt = (0, GL.i)()) || void 0 === tt || tt.recorderChanged(), it()
            },
            onViewerChange: () => {
              var tt;
              null === (tt = (0, GL.i)()) || void 0 === tt || tt.viewerChanged()
            },
            onReplayOption: rt => {
              ! function(tt, rt) {
                var Bt, kt;
                const St = gg.Sb[rt.key];
                if (void 0 === St) return;
                let Nt = null !== (Bt = rt.value) && void 0 !== Bt ? Bt : JSON.parse(JSON.stringify(null !== (kt = Bx.b[St]) && void 0 !== kt ? kt : null));
                if (null !== rt.value && rt.key < gg.uc.Environment && "string" === typeof Nt) try {
                  Nt = JSON.parse(Nt)
                } catch (gt) {
                  return void console.warn(`${Sx} a replay's ${St} isn't JSON`, gt)
                }
                tt.applyNewClientOptions({
                  [St]: Nt
                })
              }(tt.options, rt)
            },
            onReplayUiEvent: Lx,
            onReplayOpened: rt => {
              this.entityHooks.opened((0, gt.Ab)(rt)), tt.replayShaderPack(rt)
            },
            meshPending: () => {
              var tt, Bt;
              return null !== (tt = null === (Bt = rt.lastHeader) || void 0 === Bt ? void 0 : Bt.renderPending) && void 0 !== tt ? tt : 0
            },
            viewerOpen: HL.c,
            download: tt => {
              (0, lL.i)(tt)
            },
            canDownload: lL.g
          });
        this.runtime = Wt, kt.replay = Wt.sink, (0, GL.x)(Wt, {
          memoryBytes: nt,
          busy: () => this.recorder.busy
        });
        const ft = new fY({
          live: () => {
            var tt;
            return !rt.isStopped && !0 === (null === (tt = Wt.currentViewer) || void 0 === tt ? void 0 : tt.inPlayback)
          },
          cmd: Lt,
          dragScale: PY
        });
        var Kt, Zt, Xt;
        this.freecam = ft, (0, GL.u)(ft), this.recordedOptions = function(tt, rt) {
          const Bt = gg.Sb,
            kt = Bt.map(((Bt, kt) => rt.subscribe(Bt, (rt => {
              tt.setOption(kt, rt)
            }))));
          return {
            sendAll() {
              tt.setAllOptions(Bt.map((tt => rt.get(tt))))
            },
            stop() {
              for (const tt of kt) tt()
            }
          }
        }(Wt.recorder, tt.options), this.stops = [(0, fg.l)((tt => {
          ft.flush();
          try {
            this.replay.beforeFrame(tt)
          } catch (rt) {
            this.deps.reportFault("replayFrame", rt)
          }
        })), (0, fg.y)(((tt, rt) => {
          try {
            this.recorder.afterFrame(), rt && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Bt) {
            this.deps.reportFault("recorderFrame", Bt)
          }
          try {
            Wt.afterFrame(tt)
          } catch (Bt) {
            this.deps.reportFault("replayRuntime", Bt)
          }
        })), nx(Wt), (Kt = tt.options, Zt = () => {
          this.recorder.gateOpened()
        }, Xt = () => {
          this.recorder.gateClosed()
        }, Kt.subscribe("canRecordReplays", (() => {
          Ux(Kt) ? Zt() : Mx(Kt) && Xt()
        }))), () => {
          this.recordedOptions.stop()
        }, xx(Wt.recorder), (0, iY.g)((tt => {
          let {
            action: rt,
            down: Bt
          } = tt;
          var kt;
          Bt && (null === (kt = (0, GL.i)()) || void 0 === kt || kt.keyDown(rt))
        }))];
        const Qt = () => {
          const tt = Wt.currentViewer;
          return !0 === (null === tt || void 0 === tt ? void 0 : tt.isOpen) ? tt : null
        };
        (0, oL.e)({
          open: (tt, rt) => this.open(tt, rt),
          replayKey: () => {
            var tt, rt;
            return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.id) && void 0 !== tt ? tt : null
          },
          maxBytes: fx,
          saveRefusal: () => {
            var tt, rt;
            return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.saveRefusal) && void 0 !== tt ? tt : null
          },
          encode: () => {
            var tt, rt;
            return null !== (tt = null === (rt = Qt()) || void 0 === rt ? void 0 : rt.save()) && void 0 !== tt ? tt : Promise.resolve(null)
          },
          fileHandle: () => {
            var tt, rt;
            return null !== (tt = null === (rt = Wt.currentViewer) || void 0 === rt ? void 0 : rt.fileHandle) && void 0 !== tt ? tt : null
          },
          markSaved: (tt, rt) => {
            var Bt;
            null === (Bt = Wt.currentViewer) || void 0 === Bt || Bt.markSaved(tt, rt)
          }
        })
      }
      netEvent(tt) {
        if ("connection" === tt.type)
          if (tt.phase === Wt.O.Activated) {
            this.activeConn = tt.conn;
            const rt = this.deps.sessionInfo(tt.conn);
            null !== rt && (this.runtime.activated({
              lobbyType: (0, Ft.o)(rt.lobbyName),
              gameNameWithVariation: rt.gameNameWithVariation,
              lobbyName: rt.lobbyName
            }), this.recordedOptions.sendAll())
          } else tt.phase !== Wt.O.Left && tt.phase !== Wt.O.Closed || tt.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const tt of this.stops) tt();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, GL.o)() === this.runtime && (0, GL.x)(null), (0, GL.l)() === this.freecam && (0, GL.u)(null), (0, oL.e)(Zx), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(tt, rt) {
        const {
          running: Bt
        } = this.deps;
        if (Bt.isStopped) throw new Error(eL.c.coreStopped.text);
        if (tt.byteLength > fx) throw new Error(eL.c.cantOpen.text);
        const kt = performance.now();
        let St;
        try {
          St = await async function(tt) {
            const rt = await tt.loadViewer();
            return rt.inPlayback || (0, fg.G)().leaveGame(null), rt
          }(this.runtime)
        } catch (Nt) {
          throw console.warn(`${Yx} the replay viewer didn't load`, Nt), new Error(eL.c.viewerLoadFailed.text)
        }
        if (Bt.isStopped) throw new Error(eL.c.coreStopped.text);
        await St.open(tt, rt), (0, zL.P)(performance.now() - kt)
      }
    }
    var hx = Bt(41685),
      Ox = Bt(41770),
      jx = Bt(44257),
      Px = Bt(44337),
      cx = Bt(3304),
      bx = Bt(44277);
    class mx extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class yx extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${jx.e} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function Fx(tt) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const rt = URL.createObjectURL(new Blob([tt], {
        type: "text/javascript"
      }));
      let Bt;
      try {
        Bt = new Worker(rt)
      } catch (kt) {
        throw URL.revokeObjectURL(rt), kt
      }
      return {
        worker: Bt,
        stop: () => {
          Bt.terminate(), URL.revokeObjectURL(rt)
        }
      }
    }
    const px = new class {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fx;
          this.start = tt, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(tt, rt) {
          return new Promise(((Bt, kt) => {
            let St;
            try {
              var Nt;
              St = null !== (Nt = this.running) && void 0 !== Nt ? Nt : this.started()
            } catch (Yt) {
              return void kt(Yt)
            }
            const gt = this.nextJob++;
            this.jobs.set(gt, {
              resolve: Bt,
              reject: kt
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const Lt = tt.slice();
            St.worker.postMessage({
              job: gt,
              png: Lt.buffer,
              maxSide: rt
            }, [Lt.buffer])
          }))
        }
        started() {
          const tt = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return tt.worker.onmessage = tt => {
            this.answered(tt.data)
          }, tt.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, tt.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = tt, tt
        }
        answered(tt) {
          const rt = null !== tt && void 0 !== tt ? tt : {},
            Bt = "number" === typeof rt.job ? this.jobs.get(rt.job) : void 0;
          if (void 0 === Bt) return;
          this.jobs.delete(rt.job);
          const {
            width: kt,
            height: St,
            texels: Nt
          } = rt;
          "number" === typeof kt && "number" === typeof St && Nt instanceof Uint8Array && Nt.length === kt * St && kt > 0 ? Bt.resolve({
            texels: Nt,
            width: kt,
            height: St
          }) : Bt.reject(new Error("string" === typeof rt.error ? rt.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(tt) {
          const rt = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Bt = [...this.jobs.values()];
          this.jobs.clear();
          for (const kt of Bt) kt.reject(null !== tt && void 0 !== tt ? tt : new Error("the R8 texels worker stopped"));
          null === rt || void 0 === rt || rt.stop()
        }
      },
      ax = {
        takes: jx.I,
        decode: (tt, rt) => px.decode(tt, rt),
        register: tt => {
          let {
            texels: rt,
            width: Bt,
            height: kt
          } = tt;
          return (0, jx.z)(rt, Bt, kt)
        }
      },
      sx = new Set;

    function Cx(tt, rt) {
      const Bt = rt instanceof Error ? rt.message : String(rt);
      !sx.has(Bt) && sx.size < 4 && (sx.add(Bt), console.warn(`skyTexels: ${tt} didn't decode to R8 texels; the stars load as bitmaps`, rt))
    }
    const Vx = [1e3, 3e3, 9e3];
    class Tx {
      constructor(tt) {
        this.host = tt, this.sets = new Map, this.table = [], this.generation = 0, this.nM = !1
      }
      onEvent(tt) {
        const rt = function(tt) {
          if (tt.byteLength !== Wt.zd) return null;
          const rt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
          return {
            want: rt.getUint16(0, !0),
            release: rt.getUint16(2, !0)
          }
        }(tt);
        rt && !this.nM && (rt.release !== Wt.Dd && this.release(rt.release), rt.want !== Wt.Dd && this.want(rt.want))
      }
      reset(tt) {
        if (!this.nM) {
          for (const [tt, rt] of this.sets) "ready" === rt.state && this.releaseAll(rt.distinct), this.sets.delete(tt);
          this.table = tt, this.generation++
        }
      }
      dispose() {
        if (this.nM) return;
        this.nM = !0, this.generation++, this.table = [];
        const tt = [...this.sets.values()];
        this.sets.clear();
        let rt = null;
        for (const kt of tt)
          for (const tt of "ready" === kt.state ? kt.distinct : []) try {
            this.host.nG(tt)
          } catch (Bt) {
            rt ??= {
              error: Bt
            }
          }
        if (rt) throw rt.error
      }
      isReady(tt) {
        var rt;
        return "ready" === (null === (rt = this.sets.get(tt)) || void 0 === rt ? void 0 : rt.state)
      }
      want(tt) {
        const rt = this.sets.get(tt);
        if ("loading" === (null === rt || void 0 === rt ? void 0 : rt.state)) return rt.wanted = !0, void this.capAnswer(tt, rt);
        if ("ready" === (null === rt || void 0 === rt ? void 0 : rt.state)) return void this.host.sendReady(Jx(tt, rt.images, rt.size));
        const Bt = this.table[tt];
        if (!Bt || 1 !== Bt.urls.length && Bt.urls.length !== gg.Kc.CubeFaces) return this.host.sendReady(Ax(tt)), void this.host.onLoadFailed(tt, "", new Error(`no image set ${tt}`));
        const kt = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(tt, kt), this.load(tt, Bt, kt, this.generation, 0), this.capAnswer(tt, kt)
      }
      capAnswer(tt, rt) {
        this.host.wait(4e3, (() => {
          this.sets.get(tt) === rt && rt.wanted && this.host.sendReady(Ax(tt))
        }))
      }
      load(tt, rt, Bt, kt, St) {
        const Nt = [...new Set(rt.urls)];
        Promise.allSettled(Nt.map((tt => this.host.loadImage(tt, rt)))).then((gt => {
          const Lt = gt.flatMap((tt => "fulfilled" === tt.status ? [tt.value] : [])),
            Yt = kt === this.generation && this.sets.get(tt) === Bt,
            Dt = gt.findIndex((tt => "rejected" === tt.status));
          if (!Yt || !Bt.wanted) return this.nM ? void this.releaseAfterDispose(Lt.map(ux)) : (this.releaseAll(Lt.map(ux)), void(Yt && this.sets.delete(tt)));
          Dt < 0 ? this.loaded(tt, rt, Nt, Lt) : (this.releaseAll(Lt.map(ux)), this.host.sendReady(Ax(tt)), St < Vx.length ? this.host.wait(Vx[St], (() => {
            kt === this.generation && this.sets.get(tt) === Bt && (Bt.wanted ? this.load(tt, rt, Bt, kt, St + 1) : this.sets.delete(tt))
          })) : (this.sets.delete(tt), this.host.onLoadFailed(tt, Nt[Dt], gt[Dt].reason)))
        }))
      }
      loaded(tt, rt, Bt, kt) {
        const [St] = kt, Nt = [St.width, St.height], gt = kt.every((tt => tt.width === Nt[0] && tt.height === Nt[1])), Lt = rt.urls.length === gg.Kc.CubeFaces;
        if (!gt || Nt[0] <= 0 || Nt[1] <= 0 || Nt[0] > 65535 || Nt[1] > 65535 || Lt && Nt[0] !== Nt[1]) {
          this.releaseAll(kt.map(ux)), this.sets.delete(tt), this.host.sendReady(Ax(tt));
          const Bt = kt.map((tt => `${tt.width}x${tt.height}`));
          return void this.host.onLoadFailed(tt, rt.urls[0], new Error(`set ${tt}'s images can't make its texture: ${Bt.join(", ")}`))
        }
        const Yt = rt.urls.map((tt => kt[Bt.indexOf(tt)].id)),
          Dt = kt.map(ux);
        this.sets.set(tt, {
          state: "ready",
          images: Yt,
          distinct: Dt,
          size: Nt
        }), this.host.sendReady(Jx(tt, Yt, Nt))
      }
      release(tt) {
        const rt = this.sets.get(tt);
        "loading" === (null === rt || void 0 === rt ? void 0 : rt.state) ? rt.wanted = !1: "ready" === (null === rt || void 0 === rt ? void 0 : rt.state) && (this.releaseAll(rt.distinct), this.sets.delete(tt))
      }
      releaseAll(tt) {
        for (const rt of tt) this.host.nG(rt)
      }
      releaseAfterDispose(tt) {
        for (const rt of tt) try {
          this.host.nG(rt)
        } catch {}
      }
    }

    function ux(tt) {
      return tt.id
    }

    function Jx(tt, rt, Bt) {
      const kt = new Uint8Array(gg.Kc.SkyImagesReadyBytes),
        St = new DataView(kt.buffer);
      return St.setUint16(0, tt, !0), St.setUint16(2, rt.length, !0), St.setUint16(4, Bt[0], !0), St.setUint16(6, Bt[1], !0), rt.slice(0, gg.Kc.CubeFaces).forEach(((tt, rt) => {
        St.setUint32(8 + 4 * rt, tt, !0)
      })), kt
    }

    function Ax(tt) {
      const rt = new Uint8Array(gg.Kc.SkyImagesReadyBytes),
        Bt = new DataView(rt.buffer);
      return Bt.setUint16(0, tt, !0), Bt.setUint16(2, gg.Kc.Failed, !0), rt
    }
    const qx = new class {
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
      request(tt, rt) {
        let {
          downloads: Bt = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((kt, St) => {
          const Nt = {
              resolve: kt,
              reject: St
            },
            gt = this.byKey.get(tt);
          if (void 0 !== gt) {
            var Lt;
            const rt = gt.request,
              kt = Bt && (null !== (Lt = this.olderByKey.get(tt)) && void 0 !== Lt ? Lt : 0) >= 1;
            if ("waiting" === gt.state || "running" === gt.state || kt) return gt.request = Nt, void(null === rt || void 0 === rt || rt.reject(new mx));
            gt.request = null, gt.older = !0, this.countOlder(tt, 1), null === rt || void 0 === rt || rt.reject(new mx)
          }
          const Yt = {
            key: tt,
            state: "waiting",
            make: rt,
            request: Nt,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(tt, Yt), this.waiting.push(Yt), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(tt) {
        let rt;
        tt.state = "running", this.inSlots.add(tt), tt.slotTimer = setTimeout((() => {
          tt.slotTimer = null, tt.state = "overdue", this.freeOverdueSlots()
        }), bx.c), tt.abandonTimer = setTimeout((() => {
          tt.abandonTimer = null, this.leave(tt), tt.state = "abandoned";
          const rt = tt.request;
          tt.request = null, null === rt || void 0 === rt || rt.reject(new yx), this.freeOverdueSlots()
        }), jx.e);
        try {
          rt = tt.make()
        } catch (Bt) {
          rt = Promise.reject(Bt)
        }
        rt.then((rt => {
          this.settle(tt, rt, null)
        }), (rt => {
          this.settle(tt, null, rt)
        }))
      }
      leave(tt) {
        this.inSlots.delete(tt), "hung" === tt.state && this.hung--
      }
      countOlder(tt, rt) {
        var Bt;
        const kt = (null !== (Bt = this.olderByKey.get(tt)) && void 0 !== Bt ? Bt : 0) + rt;
        kt > 0 ? this.olderByKey.set(tt, kt) : this.olderByKey.delete(tt)
      }
      freeOverdueSlots() {
        for (const tt of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === tt.state && (this.inSlots.delete(tt), tt.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(tt, rt, Bt) {
        for (const Nt of [tt.slotTimer, tt.abandonTimer]) null !== Nt && clearTimeout(Nt);
        tt.slotTimer = null, tt.abandonTimer = null, this.leave(tt), tt.older && this.countOlder(tt.key, -1);
        const kt = this.byKey.get(tt.key);
        kt === tt && this.byKey.delete(tt.key);
        const St = tt.request;
        if (tt.request = null, null === rt) null === St || void 0 === St || St.reject(Bt);
        else if (null !== St) St.resolve(rt);
        else if (void 0 !== kt && kt !== tt && null !== kt.request) {
          const Bt = kt.request;
          kt.request = null, "waiting" === kt.state && (this.waiting.splice(this.waiting.indexOf(kt), 1), this.byKey.delete(tt.key)), Bt.resolve(rt)
        } else rt.close();
        this.freeOverdueSlots()
      }
    };
    async function zx(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ax;
      const {
        orientation: kt
      } = rt;
      let St, Nt;
      try {
        St = await (0, cx.I)(tt)
      } catch (Lt) {
        throw new jx.f("fetch", tt, {
          cause: Lt
        })
      }
      if (!0 === rt.r8 && "none" === kt && Bt.takes()) {
        const rt = await async function(tt, rt, Bt, kt) {
          let St;
          try {
            St = await kt.decode(tt, Bt)
          } catch (gt) {
            return Cx(rt, gt), null
          }
          const Nt = kt.register(St);
          return null === Nt ? (Cx(rt, new Error("the renderer no longer takes R8 texels")), null) : {
            id: Nt,
            width: St.width,
            height: St.height
          }
        }(St, tt, 1024, Bt);
        if (null !== rt) return rt
      }
      try {
        Nt = await qx.request({}, (() => ox(St, kt)))
      } catch (Lt) {
        throw new jx.f("decode", tt, {
          cause: Lt
        })
      }
      const gt = St.byteLength <= Nt.width * Nt.height * 4 ? St : null;
      return {
        id: (0, jx.x)(Nt, null !== gt && void 0 !== gt ? gt : new Uint8Array(0), lx(gt, tt, kt), tt),
        width: Nt.width,
        height: Nt.height
      }
    }

    function lx(tt, rt, Bt) {
      const kt = {};
      return () => qx.request(kt, (async () => ox(null !== tt && void 0 !== tt ? tt : await (0, cx.I)(rt), Bt)), {
        downloads: null === tt
      })
    }
    async function ox(tt, rt) {
      const Bt = new Blob([tt.slice()]);
      let kt = await createImageBitmap(Bt, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: rt
      });
      const St = 1024 / Math.max(kt.width, kt.height);
      if (St < 1) {
        const tt = kt;
        try {
          kt = await createImageBitmap(tt, {
            resizeWidth: Math.max(1, Math.round(tt.width * St)),
            resizeHeight: Math.max(1, Math.round(tt.height * St)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          tt.close()
        }
      }
      return kt
    }
    var ex = Bt(3013),
      Hx = Bt(38941),
      vx = (Bt(978), Bt(6178));
    const Ix = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function Gx(tt) {
      return tt.map((tt => tt.replace(Ix, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Rx = ex.h.length,
      Ex = new Set([...ex.h, "earth"]);

    function tn(tt) {
      const rt = [],
        Bt = [],
        kt = (tt, kt) => {
          if ("custom" === kt.type) {
            Bt.push({
              id: tt,
              kind: gg.Kc.KindCustom,
              set: rt.length,
              earth: null
            });
            const St = [kt.px, kt.py, kt.pz, kt.nx, kt.ny, kt.nz];
            rt.push({
              urls: Gx(St),
              orientation: "none"
            })
          } else Bt.push({
            id: tt,
            kind: gg.Kc.KindEarth,
            set: 0,
            earth: kt
          })
        };
      ex.h.forEach(((rt, Bt) => {
        var St;
        kt(Bt, null !== (St = rn(tt[rt])) && void 0 !== St ? St : Hx.l[rt])
      }));
      const St = rn(tt.earth);
      "earth" === (null === St || void 0 === St ? void 0 : St.type) && kt(Rx, St);
      const Nt = new TextEncoder,
        gt = [],
        Lt = [];
      for (const [Ut, Mt] of Object.entries(tt)) {
        const tt = Ex.has(Ut) ? null : rn(Mt);
        if (null === tt) continue;
        const rt = Nt.encode(Ut);
        rt.length > 255 ? Lt.push(`Ignoring texture pack skybox ${Ut}, whose name is over 255 bytes`) : gt.length === gg.Kc.MaxAdded ? Lt.push(`Ignoring texture pack skybox ${Ut}, past the ${gg.Kc.MaxAdded} skies a pack can add`) : (gt.push(rt), kt(gg.Kc.AddedId, tt))
      }
      const Yt = rt.length;
      rt.push({
        urls: Hx.f.map((tt => Hx.h + tt)),
        orientation: "none",
        r8: !0
      }), rt.push({
        urls: [Hx.k],
        orientation: "flipY"
      }), rt.push({
        urls: [Hx.b],
        orientation: "flipY"
      });
      const Dt = gg.Kc.SkyTableHeaderBytes + Bt.length * gg.Kc.SkyTableEntryBytes,
        dt = new Uint8Array(Dt + gt.reduce(((tt, rt) => tt + 1 + rt.length), 0)),
        xt = new DataView(dt.buffer);
      xt.setUint16(0, Yt, !0), xt.setUint16(2, Yt + 1, !0), xt.setUint16(4, Yt + 2, !0), xt.setUint16(6, Bt.length, !0), Bt.forEach(((tt, rt) => {
        const Bt = gg.Kc.SkyTableHeaderBytes + rt * gg.Kc.SkyTableEntryBytes;
        xt.setUint16(Bt, tt.id, !0), xt.setUint8(Bt + 2, tt.kind);
        const kt = Bt + 4;
        tt.earth ? function(tt, rt, Bt) {
          const kt = tt;
          let St = 0,
            Nt = 0;
          for (const [gt, Lt] of Bn) {
            const tt = kt[gt];
            "number" === typeof tt && Number.isFinite(tt) && (rt.setFloat32(Bt + 4 * Lt, tt, !0), St |= 1 << Lt)
          }
          for (const [gt, Lt, Yt] of kn) {
            const tt = kt[gt];
            Array.isArray(tt) && 3 === tt.length && tt.every((tt => "number" === typeof tt && Number.isFinite(tt))) && (tt.forEach(((tt, kt) => {
              rt.setFloat32(Bt + Yt + 4 * kt, tt, !0)
            })), St |= Lt)
          }
          Sn.forEach(((tt, Nt) => {
            let [gt, Lt] = tt;
            const Yt = kt[gt];
            "number" === typeof Yt && Number.isFinite(Yt) && (rt.setFloat32(Bt + gg.I.CameraOffsetAt + 4 * Nt, Yt, !0), St |= Lt)
          }));
          for (const [gt, Lt] of Nn) {
            const tt = kt[gt];
            null !== tt && void 0 !== tt && (St |= Lt, tt && (Nt |= Lt >>> 14))
          }
          rt.setUint32(Bt + gg.I.PresentAt, St, !0), rt.setUint8(Bt + gg.I.FlagsAt, Nt)
        }(tt.earth, xt, kt) : xt.setUint16(kt, tt.set, !0)
      }));
      let nt = Dt;
      for (const Ut of gt) dt[nt] = Ut.length, dt.set(Ut, nt + 1), nt += 1 + Ut.length;
      return {
        payload: dt,
        sets: rt,
        leftOut: Lt
      }
    }

    function rn(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const rt = tt;
      if ("earth" === rt.type) return tt;
      return "custom" === rt.type && ["px", "py", "pz", "nx", "ny", "nz"].every((tt => {
        const Bt = rt[tt];
        return "string" === typeof Bt && Bt.length > 0
      })) ? tt : null
    }
    const Bn = [
        ["inclination", gg.I.Inclination],
        ["turbidity", gg.I.Turbidity],
        ["luminance", gg.I.Luminance],
        ["rayleigh", gg.I.Rayleigh],
        ["mieCoefficient", gg.I.MieCoefficient],
        ["mieDirectionalG", gg.I.MieDirectionalG],
        ["distance", gg.I.Distance],
        ["azimuth", gg.I.Azimuth]
      ],
      kn = [
        ["sunPosition", gg.I.SunPosition, gg.I.SunPositionAt],
        ["up", gg.I.Up, gg.I.UpAt],
        ["vertexTint", gg.I.VertexTint, gg.I.VertexTintAt]
      ],
      Sn = [
        ["xCameraOffset", gg.I.CameraOffsetX],
        ["yCameraOffset", gg.I.CameraOffsetY],
        ["zCameraOffset", gg.I.CameraOffsetZ]
      ],
      Nn = [
        ["useSunPosition", gg.I.UseSunPosition],
        ["dithering", gg.I.Dithering],
        ["infiniteDistance", gg.I.InfiniteDistance]
      ];

    function gn(tt, rt, Bt) {
      const kt = new Yn({
        writeCmd: tt,
        warn: rt,
        followPack: Ln(Bt, rt)
      });
      return kt.start(), kt
    }

    function Ln(tt, rt) {
      return Bt => {
        let kt = () => {};
        const St = tt((tt => {
          kt(), kt = () => {}, null !== tt ? kt = tt.subscribe((tt => {
            Bt(function(tt, rt, Bt) {
              if ("object" !== typeof tt || null === tt) return null;
              const kt = tt.skyBoxes;
              if ("object" !== typeof kt || null === kt) return null;
              if ("player" === rt) return kt;
              return Object.fromEntries(Object.entries(kt).filter((tt => {
                let [rt, kt] = tt;
                return !! function(tt) {
                  if ("object" !== typeof tt || null === tt) return !1;
                  return "earth" === tt.type || Object.entries(tt).every((tt => {
                    let [rt, Bt] = tt;
                    return "type" === rt || ("" === (kt = Bt) || null !== function(tt) {
                      var rt, Bt, kt;
                      return "string" !== typeof tt ? null : null !== (rt = null === (Bt = Dn.exec(tt)) || void 0 === Bt || null === (kt = Bt.groups) || void 0 === kt ? void 0 : kt.base64) && void 0 !== rt ? rt : null
                    }(kt));
                    var kt
                  }))
                }(kt) || (Bt(`Ignoring texture pack skybox ${rt}, whose faces are not all data URLs`, null), !1)
              })))
            }(tt.pack, null === tt.gameSource ? "player" : "customGame", rt))
          })) : Bt(null)
        }));
        return () => {
          St(), kt()
        }
      }
    }
    class Yn {
      constructor(tt) {
        var rt, Bt, kt;
        this.host = tt, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.nM = !1, this.wait = null !== (rt = tt.wait) && void 0 !== rt ? rt : (tt, rt) => {
          setTimeout(rt, tt)
        }, this.loader = new Tx({
          loadImage: null !== (Bt = tt.loadImage) && void 0 !== Bt ? Bt : zx,
          nG: null !== (kt = tt.nG) && void 0 !== kt ? kt : jx.E,
          sendReady: tt => {
            this.queue.push({
              kind: gg.Kc.SkyImagesReady,
              payload: tt
            })
          },
          onLoadFailed: (rt, Bt, kt) => {
            tt.warn(`sky image set ${rt} (${Bt}) didn't load: the last sky stays`, kt)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Px.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((tt => {
          this.write(null !== tt && void 0 !== tt ? tt : {})
        }))
      }
      onEvent(tt) {
        this.loader.onEvent(tt)
      }
      drain() {
        if (0 === this.queue.length) return;
        let tt = 0;
        for (; tt < this.queue.length && this.host.writeCmd(this.queue[tt].kind, 0, this.queue[tt].payload);) tt++;
        tt > 0 && this.queue.splice(0, tt)
      }
      dispose() {
        this.nM = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(tt) {
        if (this.nM) return;
        const rt = tn(tt);
        if (!(this.written && (Bt = this.written, kt = rt, Bt.payload.length === kt.payload.length && Bt.payload.every(((tt, rt) => tt === kt.payload[rt])) && Bt.sets.length === kt.sets.length && Bt.sets.every(((tt, rt) => {
            const Bt = kt.sets[rt];
            return tt.orientation === Bt.orientation && tt.urls.length === Bt.urls.length && tt.urls.every(((tt, rt) => tt === Bt.urls[rt]))
          }))))) {
          var Bt, kt;
          for (const tt of rt.leftOut) this.host.warn(tt, null);
          this.written = rt, this.loader.reset(rt.sets), this.queue = this.queue.filter((tt => tt.kind !== gg.Kc.SkyImagesReady)), this.queue.push({
            kind: gg.Kc.SkyTable,
            payload: rt.payload
          })
        }
      }
    }
    const Dn = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var dn = Bt(3828);

    function xn(tt, rt) {
      return 1e3 / tt >= .85 * rt
    }

    function nn(tt) {
      return null !== tt && tt >= 48
    }

    function Un(tt) {
      return 1e3 / (nn(tt) ? tt : 60)
    }
    const Mn = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function Wn(tt, rt) {
      let {
        busyMs: Bt,
        frameMs: kt
      } = tt;
      if (Bt / rt < .9) return null;
      const St = kt - Bt;
      return Bt / kt >= .85 || St < 3 ? "main_saturated" : St < rt + 2 ? "main_partial" : null
    }

    function fn(tt, rt) {
      let {
        busyMs: Bt,
        frameMs: kt
      } = tt;
      return Bt / rt <= .6 || kt - Bt >= rt + 6 ? "downstream" : "unclear"
    }

    function Kn(tt) {
      let {
        frameMs: rt,
        refreshHz: Bt,
        windowRefreshHz: kt,
        slowFrames: St
      } = tt;
      if (null === rt) return "unknown";
      const Nt = nn(Bt);
      if (Nt && xn(rt, Bt)) return "cap";
      if (!Nt && xn(rt, 48)) return "unknown";
      const gt = Un(Bt);
      var Lt;
      if (Nt && Bt > 60 && xn(rt, 60)) return null === St ? Mn.unclear : Mn[null !== (Lt = Wn(St, gt)) && void 0 !== Lt ? Lt : fn(St, gt)];
      if (null === St) return "unknown";
      const Yt = Wn(St, gt);
      if (null !== Yt) return Yt;
      const Dt = Nt ? null : null !== Bt && void 0 !== Bt ? Bt : kt;
      return null !== Dt && !nn(kt) && xn(rt, Dt) ? "throttled" : fn(St, gt)
    }
    var Zn = Bt(1595),
      Xn = Bt(1664);
    const Qn = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class wn {
      constructor() {
        var tt, rt;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (tt = null === (rt = PerformanceObserver.supportedEntryTypes) || void 0 === rt ? void 0 : rt.includes("long-animation-frame")) && void 0 !== tt && tt, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(tt) {
        this.supported && (this.worst = Zn.thisPageLoadSampled ? new Xn.g(tt, (tt => {
          let {
            values: rt,
            context: Bt
          } = tt;
          (0, Zn.logClientMeasurement)(Xn.d, rt, Bt)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((tt => {
          this.onEntries(tt.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const tt = performance.now();
          var rt;
          document.hidden ? (this.closeVisibleSpan(tt), this.closeWorstFrameWindow(), null === (rt = this.worst) || void 0 === rt || rt.flush()) : this.visibleSinceMs = tt
        }), {
          capture: !0
        }))
      }
      markFrame(tt) {
        this.blockingFromMs = tt, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const tt = performance.now();
        this.closeVisibleSpan(tt), this.closeWorstFrameWindow();
        const rt = this.supported ? function(tt) {
          const {
            count: rt,
            durationMs: Bt,
            scriptMs: kt,
            foregroundMs: St
          } = tt;
          return St < 5e3 ? Qn : {
            perMin: 6e4 * rt / St,
            timeShare: Math.min(1, Bt / St),
            scriptShare: Math.min(1, kt / St)
          }
        }(this.totals) : Qn;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : tt, rt
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const tt = "inGame" === qk.e.get("gameState");
        this.worst.closeWindow(tt && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = tt
      }
      onEntries(tt) {
        if (!document.hidden)
          for (const Bt of tt) {
            var rt;
            this.totals.count++, this.totals.durationMs += Bt.duration, this.totals.scriptMs += (0, Xn.o)(Bt), null === (rt = this.worst) || void 0 === rt || rt.onEntry(Bt), Bt.startTime + Bt.duration > this.blockingFromMs && (this.blockingMs += Bt.blockingDuration)
          }
      }
      closeVisibleSpan(tt) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += tt - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var hn = Bt(2404);
    const On = 5e3;
    class jn {
      constructor(tt) {
        this.onProbe = tt, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(tt) {
        if (this.probedVisit = null !== tt && function(tt) {
            return hn.c.indexOf(tt[tt.length - 1]) % 4 === 0
          }(tt) && !(0, OY.g)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var rt;
          null === (rt = this.stopWorker) || void 0 === rt || rt.call(this)
        }
      }
      startWorker() {
        let tt;
        const rt = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          tt = new Worker(rt)
        } catch (St) {
          return URL.revokeObjectURL(rt), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", St)
        }
        const Bt = () => {
            tt.postMessage(!document.hidden)
          },
          kt = () => {
            document.removeEventListener("visibilitychange", Bt), tt.terminate(), URL.revokeObjectURL(rt), this.stopWorker === kt && (this.stopWorker = null)
          };
        this.stopWorker = kt, tt.onerror = tt => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", tt.message), kt()
        }, tt.onmessage = Bt => {
          if ("number" === typeof Bt.data) return URL.revokeObjectURL(rt), void(this.workerClockOffsetMs = Bt.data - performance.timeOrigin);
          const [kt, St] = Bt.data;
          tt.postMessage(kt);
          for (let tt = 0; tt < St.length; tt += 2) {
            const rt = St[tt + 1];
            this.onProbe(St[tt] + this.workerClockOffsetMs, rt - this.baselineRoundTripMs(rt))
          }
        }, document.addEventListener("visibilitychange", Bt), Bt()
      }
      baselineRoundTripMs(tt) {
        const rt = performance.now();
        if (rt >= this.bucketEndsAtMs) {
          const tt = 6,
            Bt = Math.min(tt, Math.floor((rt - this.bucketEndsAtMs) / On) + 1);
          for (let rt = 0; rt < Bt; rt++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - tt), this.bucketEndsAtMs = rt + On
        }
        const Bt = this.recentFastestMs.length - 1;
        return this.recentFastestMs[Bt] = Math.min(this.recentFastestMs[Bt], tt), Math.min(...this.recentFastestMs)
      }
    }
    const Pn = 4096;
    class cn {
      constructor() {
        this.spanEndMs = new Float64Array(Pn), this.spanCounted = new Uint8Array(Pn), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(tt, rt) {
        this.spanCount === Pn && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const Bt = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[Bt] = tt, this.spanCounted[Bt] = rt ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < tt - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const kt = this.pending;
        this.pending = this.spare, this.spare = kt;
        for (let St = 0; St < kt.length; St += 2) this.onProbe(kt[St], kt[St + 1]);
        kt.length = 0
      }
      onProbe(tt, rt) {
        const Bt = this.spanCount;
        if (0 === Bt || tt > this.spanEnd(Bt - 1)) return this.pending.push(tt, rt), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let kt = Bt - 1;
        for (; kt > 0 && this.spanEnd(kt - 1) >= tt;) kt--;
        0 !== kt && 0 !== this.spanCounted[this.spanHead + kt & 4095] && (this.probes.push([this.spanEnd(kt) - this.spanEnd(kt - 1), rt > 1]), this.delaySumMs += rt)
      }
      spanEnd(tt) {
        return this.spanEndMs[this.spanHead + tt & 4095]
      }
      snapshotAndReset(tt, rt) {
        const {
          probes: Bt
        } = this, kt = tt && Bt.length >= 50, St = {
          busyShare: kt ? bn(Bt) : null,
          meanDelayMs: kt ? this.delaySumMs / Bt.length : null,
          slowFrames: kt ? mn(Bt, rt) : null
        };
        return Bt.length = 0, this.delaySumMs = 0, St
      }
    }

    function bn(tt) {
      return tt.filter((tt => {
        let [, rt] = tt;
        return rt
      })).length / tt.length
    }

    function mn(tt, rt) {
      const Bt = tt.filter((tt => {
          let [Bt] = tt;
          return Bt >= 1.5 * rt
        })),
        kt = Bt.length >= 20 ? Bt : tt;
      let St = 0;
      for (const [gt] of kt) St += 1 / gt;
      const Nt = kt.length / St;
      return {
        busyMs: bn(kt) * Nt,
        frameMs: Nt
      }
    }
    class yn {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(tt) {
        var rt;
        tt !== (null !== this.channel) && (null === (rt = this.channel) || void 0 === rt || rt.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, tt && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
          this.rendered(performance.now())
        }))
      }
      listenRendered(tt) {
        this.onRendered = tt
      }
      get verdict() {
        return this.lastVerdict
      }
      onAnimationFrame(tt) {
        null !== this.channel && (this.animated = !0, this.inTask = !1, this.busySinceMs < 0 && (this.busySinceMs = tt), this.channel.port2.postMessage(null))
      }
      onTask(tt) {
        null !== this.channel && (this.busySinceMs >= 0 && !this.inTask && this.rendered(tt), this.busySinceMs < 0 && (this.busySinceMs = tt, this.inTask = !0), this.taskUnended = !0, this.channel.port2.postMessage(null))
      }
      onTaskEnd(tt) {
        this.taskUnended = !1, this.inTask && this.closeSpan(tt)
      }
      rendered(tt) {
        var rt;
        this.closeSpan(tt), null === (rt = this.onRendered) || void 0 === rt || rt.call(this, tt)
      }
      onUndrawnFrame(tt, rt) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, tt), this.addBusy(tt, rt)
      }
      onFrameStart(tt, rt) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, tt), this.lastVerdict = this.verdictOf(tt), this.prevStartMs = tt, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = tt, !rt || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(tt, rt) {
        const {
          missed: Bt,
          missedMainIdle: kt,
          periodMs: St
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === tt) return null;
        const Nt = tt < 48 || null !== rt && rt > 1.26 * tt;
        return this.periodMs = Nt ? 0 : 1e3 / tt, null === this.channel || 0 === St || 0 === this.periodMs ? null : Math.max(St / this.periodMs, this.periodMs / St) <= 1.26 ? {
          missed: Bt,
          missedMainIdle: kt
        } : null
      }
      closeSpan(tt) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, tt), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(tt, rt) {
        const Bt = Math.max(tt, this.busyUntilMs);
        rt > Bt && (this.busyMs += rt - Bt, this.busyUntilMs = rt)
      }
      verdictOf(tt) {
        const {
          periodMs: rt,
          prevStartMs: Bt
        } = this;
        if (null === this.channel || 0 === rt || Bt < 0 || !this.animated) return "frame_unknown";
        const kt = tt - Bt;
        return kt < 1.5 * rt ? "frame_on_time" : kt - this.busyMs >= rt ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var Fn = Bt(1187);
    const pn = {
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
    class an {
      constructor(tt) {
        this.minFrameIntervals = tt, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new yn, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new wn, this.busyShare = new cn, this.busyProbe = new jn(((tt, rt) => {
          this.busyShare.onProbe(tt, rt)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(tt, rt) {
        this.gpuSource = tt, this.longAnimationFrameTracker.start(rt), this.followVisit((0, Fn.peekVisitSessionId)()), this.stopFollowingVisits = (0, Fn.onVisitStarted)((tt => {
          this.followVisit(tt)
        }))
      }
      followVisit(tt) {
        this.busyProbe.followVisit(tt), this.missedFrames.measure(this.judgesEveryVisit || this.busyProbe.probed)
      }
      judgeFrames(tt) {
        this.judgesEveryVisit = !0, this.missedFrames.listenRendered(tt), this.missedFrames.measure(!0)
      }
      stop() {
        var tt;
        null === (tt = this.stopFollowingVisits) || void 0 === tt || tt.call(this), this.busyProbe.followVisit(null), this.missedFrames.measure(!1)
      }
      lK(tt) {
        this.tickMsSum += tt
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(tt, rt, Bt) {
        const kt = null !== rt && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(tt, kt), this.missedFrames.onFrameStart(tt, kt), kt && (this.frameTimeSumMs += rt, this.frameTimeCount++, rt > 50 && (this.framesOver50ms++, rt > 100 && this.framesOver100ms++)), Bt && this.foregroundFrames++
      }
      reset() {
        var tt;
        null === (tt = this.gpuSource) || void 0 === tt || tt.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(tt, rt) {
        var Bt, kt, St;
        const Nt = this.frameTimeCount >= this.minFrameIntervals,
          gt = Nt ? this.frameTimeSumMs / this.frameTimeCount : null,
          Lt = tt => Nt && this.frameTimeSumMs >= 5e3 ? 6e4 * tt / this.frameTimeSumMs : null,
          Yt = this.longAnimationFrameTracker.snapshotAndReset(),
          Dt = this.busyShare.snapshotAndReset(this.busyProbe.running, Un(tt)),
          dt = null === (Bt = this.gpuSource) || void 0 === Bt ? void 0 : Bt.snapshotAndReset(),
          xt = this.missedFrames.snapshotAndReset(rt, tt),
          nt = {
            frameMs: gt,
            tickMs: Nt ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? Kn({
              frameMs: gt,
              refreshHz: tt,
              windowRefreshHz: rt,
              slowFrames: Dt.slowFrames
            }) : null,
            mainBusyShare: Dt.busyShare,
            mainProbeDelayMs: Dt.meanDelayMs,
            longAnimationFramesPerMin: Yt.perMin,
            longAnimationFrameTimeShare: Yt.timeShare,
            longAnimationFrameScriptShare: Yt.scriptShare,
            framesOver50msPerMin: Lt(this.framesOver50ms),
            framesOver100msPerMin: Lt(this.framesOver100ms),
            missedFramesPerMin: null === xt ? null : Lt(xt.missed),
            missedFramesMainIdlePerMin: null === xt ? null : Lt(xt.missedMainIdle),
            gpuPassMs: null !== (kt = null === dt || void 0 === dt ? void 0 : dt.passMs) && void 0 !== kt ? kt : null,
            gpuSubmitToDoneMs: null !== (St = null === dt || void 0 === dt ? void 0 : dt.submitToDoneMs) && void 0 !== St ? St : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, nt
      }
    }
    class sn {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cn;
        this.onChange = tt, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(tt, rt) {
        -1 === this.firstFrameMs && (this.firstFrameMs = tt - rt), this.framesMs += rt
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(tt, rt, Bt, kt) {
        const {
          firstFrameMs: St,
          framesMs: Nt
        } = this, gt = null === Bt ? null : Bt + .5 * (null !== kt && void 0 !== kt ? kt : 0);
        this.discardWindow(), null === tt || Nt < 5e3 || !this.countsTowardChange(tt, rt, gt) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = St), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(tt, rt, Bt) {
        return this.dropped ? tt >= 48 : 30 === tt && null !== rt && rt >= 48 && null !== Bt && Bt < 12.5
      }
    }

    function Cn(tt) {
      Yt.g.Fx("refreshRateChange", tt)
    }
    class Vn {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new an(30), this.refreshDrops = new sn
      }
      get started() {
        return null !== this.paused
      }
      start(tt, rt, Bt) {
        this.paused = tt, this.limiterTelemetry.start(rt, Bt)
      }
      onAnimationFrame(tt) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(tt), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const rt = tt - this.prevAnimationFrameMs;
            if (rt < 1.5 || rt > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(rt, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(tt, rt), this.prevAnimationFrameIntervalMs = rt
          }
          this.prevAnimationFrameMs = tt
        } else this.discardRefreshWindow()
      }
      onFrameStart(tt) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(tt, null, !1), void this.resetRenderTickChain();
        const rt = tt - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(tt, -1 !== this.prevRenderTickBeginMs && rt <= 400 ? rt : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const rt = tt - this.prevRenderTickBeginMs;
          rt >= 1.5 && rt <= 400 && (this.frameIntervalSumMs += rt, this.frameIntervalSumSqMs += rt * rt, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = tt, this.renderTickStartMs = tt
      }
      onFrameEnd(tt) {
        this.onFrameCpu(tt - this.renderTickStartMs)
      }
      onFrameCpu(tt) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, tt >= 0 && tt < 100 ? (this.cpuFrameMsSum += tt, this.cpuFrameMsCount++) : tt >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      lK(tt) {
        this.isSampling() && this.limiterTelemetry.lK(tt)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var tt;
        const rt = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let Bt = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Bt = function(tt) {
          const rt = Math.max(3, Math.floor(.1 * (tt.length - 1))),
            Bt = Tn(1e3 / tt[rt]),
            kt = function(tt) {
              const rt = 3,
                Bt = 1.1 * tt[rt];
              let kt = rt + 1;
              for (; kt < tt.length && tt[kt] <= Bt;) kt++;
              return tt[rt + Math.floor((kt - 1 - rt) / 2)]
            }(tt),
            St = Tn(1e3 / kt);
          if (St <= Bt) return Bt;
          const Nt = tt.every((tt => Number.isInteger(tt)));
          return function(tt, rt) {
            const Bt = Math.max(.1 * rt, 1);
            let kt = 0;
            for (const St of tt) {
              const tt = Math.max(1, Math.round(St / rt));
              Math.abs(St - tt * rt) <= Bt && kt++
            }
            return kt / tt.length
          }(tt, Nt ? 1e3 / St : kt) >= .9 ? St : Bt
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let kt = null,
          St = null;
        if (this.frameIntervalCount >= 30 && (kt = this.frameIntervalSumMs / this.frameIntervalCount, kt > 0)) {
          const tt = kt * kt,
            rt = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - tt);
          St = Math.sqrt(rt) / kt
        }
        var Nt;
        null !== Bt && this.refreshRateVoteCounts.set(Bt, (null !== (Nt = this.refreshRateVoteCounts.get(Bt)) && void 0 !== Nt ? Nt : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const gt = null === Bt ? null : this.latchedRefreshHz;
        let Lt = null;
        if (null !== gt && null !== kt && null !== rt) {
          1e3 / kt < .85 * gt && (Lt = Math.min(1, Math.max(0, rt / kt)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Yt = this.limiterTelemetry.snapshotAndReset(null !== (tt = this.latchedRefreshHz) && void 0 !== tt ? tt : this.provisionalRefreshHz(), Bt);
        return this.refreshDrops.onWindow(Bt, this.latchedRefreshHz, rt, Yt.tickMs), {
          cpuFrameMs: rt,
          refreshHz: gt,
          cpuBottleneck: Lt,
          frameIntervalCv: St,
          ...Yt
        }
      }
      provisionalRefreshHz() {
        let tt = null,
          rt = 2;
        for (const [Bt, kt] of this.refreshRateVoteCounts) kt > rt && (tt = Bt, rt = kt);
        return tt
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
        let tt = 0;
        for (const Bt of this.refreshRateVoteCounts.values()) tt += Bt;
        if (tt < 20) return this.latchedRefreshHz;
        let rt = this.latchedRefreshHz;
        for (const [Bt, kt] of this.refreshRateVoteCounts) {
          kt >= 5 && kt >= .05 * tt && (null === rt || Bt > rt) && (rt = Bt)
        }
        return rt
      }
    }

    function Tn(tt) {
      let rt = dn.d[0],
        Bt = Math.abs(tt - rt);
      for (const kt of dn.d) {
        const St = Math.abs(tt - kt);
        St < Bt && (rt = kt, Bt = St)
      }
      return rt
    }
    var un = Bt(5947),
      Jn = Bt(5973);
    class An {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, MY.h)(sg.P, (tt => {
          this.onReply((0, UY.e)(sg.P, tt), performance.now())
        }))
      }
      onFrame(tt, rt) {
        null === this.id ? this.id = tt : tt !== this.id && (this.id = tt, this.sentMs = document.hidden ? null : rt)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(tt, rt) {
        tt === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(rt - this.sentMs), (0, Dg.o)(this.roundTripMs, rt), this.sentMs = null)
      }
      take() {
        const tt = this.roundTripMs;
        return this.roundTripMs = null, tt
      }
      stop() {
        this.stopReplies()
      }
    }
    var qn = Bt(39274);
    class zn {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(tt, rt, Bt, kt) {
        const St = tt - this.sampled >>> 0,
          Nt = rt - this.timed >>> 0,
          gt = Bt - this.frameUs >>> 0,
          Lt = this.primed;
        return this.sampled = tt, this.timed = rt, this.frameUs = Bt, this.primed = !0, !(!Lt || St > qn.k || Nt > qn.k) && (kt && gt <= Nt * qn.g && (this.windowTimed += Nt, this.windowUs += gt), kt && St > 0)
      }
      reset() {}
      snapshotAndReset() {
        const tt = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: tt,
          submitToDoneMs: null
        }
      }
    }
    const en = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Hn {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(tt, rt) {
        const Bt = Math.min(4096, this.count + rt);
        this.samples.fill(tt, this.count, Bt), this.count = Bt
      }
      clear() {
        this.count = 0
      }
      take() {
        const tt = this.count;
        if (this.count = 0, tt < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const rt = this.samples.subarray(0, tt).sort(),
          Bt = Bt => rt[Math.min(tt - 1, Math.floor(Bt * tt))];
        return {
          lagP50Ms: Bt(.5),
          lagP90Ms: Bt(.9)
        }
      }
    }
    class vn {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(tt) {
        "held" === tt ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const tt = this.held + this.drawn,
          rt = tt >= 60 ? this.held / tt : null;
        return this.clear(), rt
      }
    }
    class In {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Hn, this.frames = new vn
      }
      onFrame(tt, rt, Bt) {
        const kt = tt.headerWord(gg.Z.Pacing),
          St = tt.headerWord(gg.Z.PacingLagUs),
          Nt = (kt >>> gg.xb.LagsShift) - (this.word >>> gg.xb.LagsShift) & gg.xb.CountMask,
          gt = Nt > 0 ? (St - this.lagUs >>> 0) / Nt / 1e3 : 0,
          Lt = this.primed && Nt <= 64 && gt <= 6e4;
        this.word = kt, this.lagUs = St, this.primed = !0, rt && this.atDefault() && (Lt && Nt > 0 && this.lags.add(gt, Nt), "paced" === Bt ? this.frames.add("held") : "drawn" === Bt && this.frames.add("drawn"))
      }
      onPeekHeld(tt) {
        tt && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & gg.xb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(tt) {
        return tt ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), en)
      }
    }
    var Gn = Bt(54172);
    const Rn = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class En {
      constructor(tt) {
        this.source = tt, this.now = {
          results: 0,
          workerMs: 0,
          Vx: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          Vx: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(tt, rt) {
        if (!this.source(this.now)) return this.beforeMs = -1, Rn;
        const {
          now: Bt,
          before: kt
        } = this, St = tt - this.beforeMs, Nt = this.beforeMs < 0;
        if (this.before = Bt, this.now = kt, this.beforeMs = tt, this.generated ||= Bt.results > 0, Nt || St <= 0 || !rt || !this.generated) return Rn;
        const gt = tt => 6e4 * tt / St,
          Lt = (0, Gn.b)(Bt.Vx, kt.Vx),
          Yt = (0, Gn.b)(Bt.replaced, kt.replaced),
          Dt = Lt + Yt > 0;
        return {
          busyness: Math.min(1, (0, Gn.b)(Bt.workerMs, kt.workerMs) / St),
          tasksPerMin: gt((0, Gn.b)(Bt.results, kt.results)),
          keptPerMin: Dt ? gt(Lt) : null,
          replacedPerMin: Dt ? gt(Yt) : null
        }
      }
    }
    var tU = Bt(44190);
    class rU {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = tt, this.stalled = rt, this.lastBlockingLinkRead = Bt, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new tU.e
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
      drawn(tt) {
        this.endGap(tt, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(tt) {
        this.lastDrawnMs >= 0 && this.endGap(tt, !0, !1), this.reset()
      }
      endGap(tt, rt) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const Bt = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          kt = this.lastDrawnMs < 0 ? 0 : tt - this.lastDrawnMs;
        this.lastDrawnMs = tt, rt && this.firstDrawnMs < 0 && (this.firstDrawnMs = tt);
        const St = !this.stallPending && kt > 5e3,
          Nt = this.firstDrawnMs >= 0 && tt - this.firstDrawnMs <= 3e4,
          gt = St ? this.gap.words(rt, tt, this.lastBlockingLinkRead(tt), Nt) : "",
          Lt = St ? this.gap.seenTimers(tt) : null;
        this.gap.restart(tt), this.stallPending || (null !== Lt ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(kt, Bt.blockingSinceMark(), gt, Lt)
        }), 0)) : Bt.markFrame(tt))
      }
      stop() {
        this.gap.stop()
      }
    }
    var BU = Bt(54180);
    class kU {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = tt => {
          this.cancel = null;
          const rt = !0 === tt.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let Bt = !1;
          for (; this.steps.length > 0 && (tt.timeRemaining() >= 4 || !Bt && rt) && (this.runStep(), Bt = !0, (0, kS.b)()););
          Bt && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(tt) {
        this.drain(), this.steps = tt, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (tt) {
          queueMicrotask((() => {
            throw tt
          }))
        }
      }
      runStep() {
        const tt = this.steps,
          rt = tt.shift();
        if (void 0 !== rt) try {
          rt() || this.steps !== tt || tt.unshift(rt)
        } catch (Bt) {
          throw this.steps = [], Bt
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let tt = !1;
          const rt = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            Bt = (0, kS.c)((rt => {
              tt = !0, this.onIdle(rt)
            }), {
              timeoutMs: rt
            });
          tt || (this.cancel = Bt)
        }
      }
      unschedule() {
        var tt;
        null === (tt = this.cancel) || void 0 === tt || tt.call(this), this.cancel = null
      }
    }
    var SU = Bt(56),
      NU = Bt(1326),
      gU = Bt(2231),
      LU = Bt(42386),
      YU = Bt(44170);
    const DU = Math.random() < .02,
      dU = 5e3,
      xU = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((tt => SU.i[tt]))),
      nU = new Map;
    class UU {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU;
        this.deps = tt, this.page = rt, this.press = null, this.open = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = tt => {
          if ((0, gU.k)(tt)) return;
          if (this.deps.taskBegan(), tt.target instanceof Element && null !== tt.target.closest(".JoystickZone")) return;
          const rt = tt.target instanceof HTMLCanvasElement;
          "pointerdown" !== tt.type && rt || (this.press = {
            atMs: tt.timeStamp,
            forLockOnly: rt
          })
        }, this.onKeyDown = tt => {
          this.deps.taskBegan(), tt.repeat || (this.press = {
            atMs: tt.timeStamp,
            forLockOnly: xU.has(tt.code)
          })
        }, this.onKeyUp = tt => {
          this.deps.taskBegan(), "Escape" === tt.key && (this.press = {
            atMs: tt.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const tt = new AbortController,
          {
            signal: rt
          } = tt,
          Bt = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [gt, Lt] of Bt) window.addEventListener(gt, Lt, {
          capture: !0,
          passive: !0,
          signal: rt
        });
        const kt = ["pointerlockchange", "fullscreenchange"];
        for (const gt of kt) window.addEventListener(gt, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: rt
        });
        for (const gt of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...kt]) window.addEventListener(gt, this.deps.taskEnded, {
          passive: !0,
          signal: rt
        });
        const St = this.followLock(),
          Nt = (0, LU.g)((() => {
            (0, LU.b)() && this.opened("open_chat", performance.now())
          }));
        this.unlisten = () => {
          tt.abort(), St(), Nt()
        }
      }
      stop() {
        var tt;
        null === (tt = this.unlisten) || void 0 === tt || tt.call(this), this.unlisten = null, this.hidden()
      }
      drawn(tt, rt) {
        const Bt = tt - this.lastDrawnMs;
        this.lastDrawnMs = tt, this.drewLast = !0;
        const {
          open: kt
        } = this;
        if (null !== kt) {
          if (kt.firstFrameMs < 0) {
            if (kt.firstFrameMs = tt, Bt > dU) return
          } else if (Bt > dU || !this.deps.inGame()) return void(this.open = null);
          Bt > kt.worstMs && (kt.worstMs = Bt, kt.worstVerdict = rt), tt - kt.firstFrameMs > 500 && (this.deps.report({
            milestone: "open_worst_frame",
            ms: kt.worstMs,
            value: `${kt.value}:${kt.worstVerdict}`
          }), this.open = null)
        }
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(tt) {
        this.drewLast = !1;
        const {
          open: rt
        } = this;
        if (null === rt || rt.shown || rt.firstFrameMs < 0) return;
        rt.shown = !0;
        const Bt = tt - rt.pressMs;
        Bt > dU ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: Bt,
          value: rt.value
        })
      }
      hidden() {
        this.open = null, this.press = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(tt, rt) {
        var Bt;
        if (!this.deps.inGame()) return;
        const kt = null !== (Bt = this.page.get(tt)) && void 0 !== Bt ? Bt : {
          seen: 0,
          timed: 0
        };
        this.page.set(tt, kt);
        const St = 0 === kt.seen++ ? "turn_first" : "turn_later";
        this.open = null;
        const {
          press: Nt
        } = this;
        if (null === Nt || rt - Nt.atMs > 1e3 || Nt.forLockOnly && "open_lock" !== tt) return;
        if (kt.timed >= 3) return;
        kt.timed++, this.press = null;
        const gt = this.drewLast && this.deps.inFrame();
        this.open = {
          value: `${tt}:${St}`,
          pressMs: Nt.atMs,
          firstFrameMs: gt ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }
      }
      followLock() {
        let tt = (0, YU.B)(),
          rt = null;
        const Bt = (0, YU.F)(((Bt, kt) => {
          tt = Bt, tt ? this.opened("open_lock", performance.now()) : ((0, YU.k)() && document.hasFocus() && (this.press = {
            atMs: kt,
            forLockOnly: !1
          }), null !== rt && (this.opened(rt, performance.now()), rt = null))
        }));
        let kt = qk.e.get("menuStack");
        const St = Yt.g.subscribe("appManagerUpdated|menuStack", (Bt => {
          const St = function(tt, rt) {
            const Bt = (0, NU.P)(rt);
            return null === Bt || tt.includes(Bt) ? null : "dialog" === Bt.kind ? "open_dialog" : "page" === Bt.kind && Bt.page === bB.j.SHOP ? "open_shop" : "open_menu"
          }(kt, Bt);
          kt = Bt, null !== St && (!tt || (0, YU.B)() ? this.opened(St, performance.now()) : rt = St)
        }));
        return () => {
          Bt(), Yt.g.unsubscribe(St)
        }
      }
    }
    var MU = Bt(2127),
      iU = Bt(1003),
      WU = Bt(8083),
      fU = Bt(44358);
    const KU = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class ZU {
      constructor(tt) {
        this.deps = tt, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = tt.startedHiddenAtMs, this.hiddenFromStart = tt.startedHiddenAtMs >= 0
      }
      visibilityChanged(tt, rt) {
        if (tt) return this.end(rt, !0), this.hiddenAtMs = rt, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Bt = rt - this.hiddenAtMs,
          kt = this.hiddenFromStart,
          St = kt ? fU.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(rt);
        const Nt = this.deps.menuOpen(),
          gt = Nt && !this.menuSeen;
        this.menuSeen ||= Nt, !this.deps.sampled || Bt < 1e3 || this.sent >= 5 || (this.show = {
          showMs: rt,
          hiddenMs: Bt,
          showIndex: this.shows,
          hideCause: St,
          startedHidden: kt,
          menuOpen: Nt,
          firstMenuShow: gt,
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
      animationFrame(tt) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const rt = this.show;
        if (null !== rt) {
          if (rt.firstRafMs < 0) rt.firstRafMs = tt;
          else {
            const Bt = tt - rt.lastRafMs;
            rt.firstGapMs < 0 && (rt.firstGapMs = Bt), rt.longestGapMs = Math.max(rt.longestGapMs, Bt)
          }
          rt.lastRafMs = tt, tt - rt.showMs >= 2e3 && this.end(tt, !1)
        }
      }
      frameRan(tt, rt) {
        const Bt = this.show;
        null !== Bt && ("skipped" === rt ? Bt.frameSkipped = !0 : (0, WU.d)(rt) && Bt.coreRenderUs < 0 && (Bt.coreRenderUs = tt.headerWord(gg.Z.RenderUs)))
      }
      stop() {
        var tt, rt;
        null === (tt = this.show) || void 0 === tt || null === (rt = tt.longFrames) || void 0 === rt || rt.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(tt, rt) {
        const Bt = this.show;
        if (null === Bt) return;
        this.show = null, this.sent++;
        const kt = {
          hidden_ms: Math.round(Bt.hiddenMs),
          window_ms: Math.round(tt - Bt.showMs),
          show_index: Bt.showIndex
        };
        Number.isNaN(Bt.hideCause.blurToHideMs) || (kt.blur_to_hide_ms = Math.round(Bt.hideCause.blurToHideMs)), Number.isNaN(Bt.hideCause.lockLossToHideMs) || (kt.lock_loss_to_hide_ms = Math.round(Bt.hideCause.lockLossToHideMs)), Bt.firstRafMs >= 0 && (kt.show_to_first_raf_ms = Math.round(Math.max(0, Bt.firstRafMs - Bt.showMs))), Bt.firstGapMs >= 0 && (kt.first_gap_ms = Math.round(Bt.firstGapMs), kt.longest_gap_2s_ms = Math.round(Bt.longestGapMs)), null !== Bt.longFrames && (kt.loaf_blocking_2s_ms = Math.round(Bt.longFrames.blockingBetween(Bt.showMs, Math.min(tt, Bt.showMs + 2e3))), Bt.longFrames.stop()), Bt.coreRenderUs >= 0 && (kt.core_render_us = Bt.coreRenderUs), this.deps.send({
          values: kt,
          context: {
            client: "wasm",
            renderer: KU[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Bt.lossesAtShow),
            frame_skipped: String(Bt.frameSkipped),
            menu_open_at_show: String(Bt.menuOpen),
            first_menu_show_this_page: String(Bt.firstMenuShow),
            in_game: String(Bt.inGame),
            rehid: String(rt),
            started_hidden: String(Bt.startedHidden),
            hide_reason: Bt.hideCause.reason
          }
        })
      }
    }

    function XU() {
      var tt, rt;
      if ("undefined" === typeof PerformanceObserver || null === (tt = null === (rt = PerformanceObserver.supportedEntryTypes) || void 0 === rt ? void 0 : rt.includes("long-animation-frame")) || void 0 === tt || !tt) return null;
      const Bt = [],
        kt = tt => {
          Bt.push(...tt)
        },
        St = new PerformanceObserver((tt => {
          kt(tt.getEntries())
        }));
      return St.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(tt, rt) {
          kt(St.takeRecords());
          let Nt = 0;
          for (const kt of Bt) kt.startTime + kt.duration > tt && kt.startTime < rt && (Nt += kt.blockingDuration);
          return Nt
        },
        stop() {
          St.disconnect()
        }
      }
    }
    var QU = Bt(39279),
      wU = Bt(44181);
    var hU = Bt(6182),
      OU = Bt(3820),
      jU = Bt(846),
      PU = Bt(921),
      cU = Bt(967),
      bU = Bt(969),
      mU = Bt(6963),
      yU = Bt(6934),
      FU = Bt(811),
      pU = Bt(6040),
      aU = Bt(7460),
      sU = Bt(42281),
      CU = Bt(5964),
      VU = Bt(42084),
      TU = Bt(42013),
      uU = Bt(39267);
    const JU = {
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
    class AU {
      constructor(tt) {
        this.update = tt, this.data = {}, this.fields = (qU ??= (0, OU.e)(), qU), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, mU.b)({
          refreshHz: tt.frame.refreshHz,
          msaa: tt.shell.msaa(),
          autoMsaaOff: (0, uU.e)()
        })
      }
      step(tt) {
        const rt = Math.min(this.fields.length, this.next + tt);
        for (; this.next < rt; this.next++) {
          const tt = this.fields[this.next].name;
          this.data[tt] = zU(tt, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let qU = null;

    function zU(tt, rt, Bt) {
      var kt, St, Nt, gt, Lt;
      const {
        shell: Yt,
        frame: Dt,
        pacing: dt,
        fps: xt,
        initialFps: nt,
        lightFailures: Ut,
        colyseusPing: Mt,
        page: it,
        spotDrawn: Wt,
        worn: ft,
        worldgen: Kt
      } = rt, {
        canvas: Zt
      } = Yt;
      let Xt;
      if ((0, jU.Sb)(tt)) Xt = (0, un.e)(tt);
      else if ((0, un.k)(tt)) Xt = it[tt];
      else if ((0, mU.c)(tt)) Xt = Bt[tt];
      else switch (tt) {
        case "fps":
          Xt = xt;
          break;
        case "Wg":
          Xt = nt;
          break;
        case "Qg":
          Xt = (0, vx.B)((0, wU.h)().n);
          break;
        case "hg":
          Xt = Math.max(Zt.width, Zt.height);
          break;
        case "Og":
          Xt = Math.min(Zt.width, Zt.height);
          break;
        case "jg":
          Xt = navigator.hardwareConcurrency || null;
          break;
        case "Pg":
          Xt = (0, XY.getWebGpuSupported)();
          break;
        case "cg":
          Xt = null === Yt.fallbackReason ? null : JU[Yt.fallbackReason];
          break;
        case "bg":
          Xt = Dt.cpuFrameMs;
          break;
        case "mg":
          Xt = Dt.refreshHz;
          break;
        case "yg":
          Xt = Dt.cpuBottleneck;
          break;
        case "Fg":
          Xt = Dt.frameIntervalCv;
          break;
        case "pg":
          Xt = Dt.frameMs;
          break;
        case "ag":
          Xt = Dt.tickMs;
          break;
        case "qg":
          Xt = Dt.mainBusyShare;
          break;
        case "zg":
          Xt = Dt.mainProbeDelayMs;
          break;
        case "sg":
          Xt = Dt.longAnimationFramesPerMin;
          break;
        case "Cg":
          Xt = Dt.longAnimationFrameTimeShare;
          break;
        case "Vg":
          Xt = Dt.longAnimationFrameScriptShare;
          break;
        case "Tg":
          Xt = Dt.framesOver50msPerMin;
          break;
        case "ug":
          Xt = Dt.framesOver100msPerMin;
          break;
        case "Jg":
          Xt = Dt.missedFramesPerMin;
          break;
        case "Ag":
          Xt = Dt.missedFramesMainIdlePerMin;
          break;
        case "lg":
          Xt = Dt.gpuPassMs;
          break;
        case "og":
          Xt = Dt.gpuSubmitToDoneMs;
          break;
        case "Hg":
          Xt = dt.lagP50Ms;
          break;
        case "vg":
          Xt = dt.lagP90Ms;
          break;
        case "Ig":
          Xt = dt.heldShare;
          break;
        case "DL":
          Xt = (0, dn.g)(Ut);
          break;
        case "Xg":
          Xt = Mt;
          break;
        case "Gg":
        case "Rg":
        case "Eg":
        case "tL":
        case "rL":
        case "BL":
        case "kL":
        case "NL":
        case "gL":
        case "LL":
        case "YL":
        case "ML":
        case "iL":
          Xt = null;
          break;
        case "dL":
          Xt = Kt.busyness;
          break;
        case "xL":
          Xt = Kt.tasksPerMin;
          break;
        case "nL":
          Xt = Kt.keptPerMin;
          break;
        case "UL":
          Xt = Kt.replacedPerMin;
          break;
        case "WL":
          Xt = ft.wearers;
          break;
        case "sL":
          Xt = (0, XY.getPlatformType)();
          break;
        case "CL":
          Xt = (0, XY.getGpuVendor)();
          break;
        case "VL":
          Xt = VU.c[Yt.backend];
          break;
        case "TL":
          Xt = (0, FU.b)();
          break;
        case "uL":
          Xt = (0, XY.getOperatingSystem)();
          break;
        case "JL":
          Xt = (0, XY.getTrafficSource)();
          break;
        case "AL":
          Xt = null !== (kt = qk.e.get("gameEntrySource")) && void 0 !== kt ? kt : PU.h;
          break;
        case "qL":
          Xt = null !== (St = Dt.frameLimiter) && void 0 !== St ? St : PU.h;
          break;
        case "zL":
          Xt = (0, cU.g)();
          break;
        case "lL":
          Xt = null !== (Nt = (0, bU.c)()) && void 0 !== Nt ? Nt : PU.h;
          break;
        case "oL":
          Xt = (0, cU.c)(Zt.width, Zt.height);
          break;
        case "eL":
          Xt = (0, OU.f)(-(new Date).getTimezoneOffset());
          break;
        case "rY":
          Xt = null !== (gt = Yt.fallbackReason) && void 0 !== gt ? gt : PU.h;
          break;
        case "SY":
          Xt = "ready";
          break;
        case "NY":
          Xt = (0, XY.getSoftwareRenderer)();
          break;
        case "vL":
          Xt = (0, pU.c)();
          break;
        case "IL":
          Xt = (0, aU.f)().replayState;
          break;
        case "GL":
          Xt = (0, aU.f)().replaySelection;
          break;
        case "RL":
          Xt = null !== Yt.shaderPackReach() ? "true" : "false";
          break;
        case "EL":
          Xt = sU.shaderPackPage.presetLabel(null !== Yt.shaderPackReach());
          break;
        case "tY": {
          const tt = Yt.shaderPackImpl();
          Xt = null === tt ? "none" : (0, TU.h)(tt, Wt);
          break
        }
        case "gY":
          Xt = null !== (Lt = Yt.shaderPackReach()) && void 0 !== Lt && Lt.sceneDepth ? "true" : "false";
          break;
        case "LY":
          Xt = (0, TU.i)(Yt.shaderPackReach());
          break;
        case "YY":
          Xt = (0, CU.c)();
          break;
        case "DY":
          Xt = iU.C;
          break;
        case "WY":
          Xt = (0, un.l)();
          break;
        case "fY":
          Xt = yU.b;
          break;
        case "KY":
          Xt = ft.shownBand;
          break;
        case "ZY":
          Xt = ft.nearBand;
          break;
        case "HL": {
          const tt = Yt.lH();
          Xt = null === tt ? PU.h : String(tt);
          break
        }
        case "BY":
        case "kY":
          Xt = PU.h;
          break;
        default:
          throw new Error(`Unhandled field name: ${tt}`)
      }
      if (void 0 === Xt) throw new Error(`Metric ${tt} has no value`);
      return Xt
    }

    function lU(tt) {
      return new oU(tt)
    }
    class oU {
      constructor(tt) {
        var rt, kt, St;
        this.shell = tt, this.tracker = new Vn, this.gpu = new zn, this.pacing = new In, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new kU, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new An, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new rU(this.tracker, ((tt, rt, Bt, kt) => {
          this.shell.mainStalled(tt, rt, Bt, kt)
        }), (tt => this.shell.IH(tt))), this.showFrames = void 0, this.opens = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = tt => {
          var rt;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, tt.timeStamp), document.hidden) && (null === (rt = this.opens) || void 0 === rt || rt.hidden(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.onPageHide = () => {
          this.sending.drain()
        }, this.showFrames = function(tt) {
          const rt = Zn.thisPageLoadSampled;
          let Bt = 0;
          rt && "webgpu" !== tt.backend && tt.canvas.addEventListener("webglcontextlost", (() => {
            Bt++
          }));
          const kt = new fU.d,
            St = new ZU({
              sampled: rt,
              backend: tt.backend,
              menuOpen: MU.s,
              inGame: () => tt.inGame(),
              renderLosses: () => Bt + iU.G.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: XU,
              hideCauses: kt,
              send: tt => {
                let {
                  values: rt,
                  context: Bt
                } = tt;
                (0, Zn.logClientMeasurement)("tab_show_frames", rt, Bt)
              }
            });
          return rt && kt.listen(), St
        }(tt), this.opens = function(tt, rt) {
          if (!DU) return null;
          const Bt = new UU({
            inGame: () => tt.inGame(),
            inFrame: () => tt.inFrame(),
            taskBegan: () => {
              rt.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              rt.missedFrames.onTaskEnd(performance.now())
            },
            report: zL.T
          });
          return Bt.listen(), rt.judgeFrames((tt => {
            Bt.rendered(tt)
          })), Bt
        }(tt, this.tracker.limiterTelemetry), this.worldgen = new En(tt.readWorldgenCounts), (0, QU.l)(tt.backend, tt.canvas, tt.adapterVendor), this.tracker.start((() => !tt.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), rt = "wasm", kt = () => {
          const {
            n: rt,
            sampleCount: Bt
          } = (0, wU.h)();
          return `${tt.backend}, quality steps aim at up to ${hU.d.target.maxFps} fps, pixel n ${rt}, msaa ${Bt}`
        }, St = rt => {
          rt.setLoadCounts(tt.readLoadCounts), this.frameDebug = rt
        }, (0, ZS.p)("frame") && Bt.e(44).then((() => Bt(65201))).then((tt => {
          let {
            startFrameDebug: Bt
          } = tt;
          St(Bt(rt, kt()))
        }), (tt => {
          console.error("[debug:frame] the frame topic didn't load", tt)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(tt) {
        var rt;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(tt), this.tracker.onAnimationFrame(tt), null === (rt = this.frameDebug) || void 0 === rt || rt.animationFrame()
      }
      sendsWent(tt, rt, Bt) {
        this.ping.onFrame(tt.headerWord(gg.Z.PingSent), rt), this.sendsStartMs = rt, this.sendsEndMs = Bt
      }
      frameRan(tt, rt, Bt, kt) {
        var St, Nt;
        this.ping.onFrame(tt.headerWord(gg.Z.PingSent), Bt);
        const gt = this.tracker;
        this.pacing.onFrame(tt, gt.isSampling(), kt);
        const Lt = tt.headerWord(gg.Z.TickUs) / 1e3 + (0, fg.J)();
        var Yt;
        (gt.lK(Lt), this.showFrames.frameRan(tt, kt), null === (St = this.frameDebug) || void 0 === St || St.wasmFrame(tt, rt, Bt, kt, gt.isSampling(), Lt), null !== this.game) && (null === (Yt = this.frameDebug) || void 0 === Yt || Yt.inGame());
        const Dt = this.sendsStartMs >= rt ? this.sendsEndMs - this.sendsStartMs : 0,
          dt = Math.max(0, Bt - rt - Lt - Dt);
        var xt;
        if ("drawn" !== kt) return gt.limiterTelemetry.missedFrames.onUndrawnFrame(rt, Bt), null === (xt = this.opens) || void 0 === xt || xt.undrawn(), void("paced" === kt ? (this.pacedCpuMs += dt, this.mainStall.paced()) : "skipped" === kt && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(rt), gt.onFrameStart(rt), null === (Nt = this.opens) || void 0 === Nt || Nt.drawn(rt, gt.limiterTelemetry.missedFrames.verdict);
        this.gpu.onFrame(tt.headerWord(gg.Z.GpuSampled), tt.headerWord(gg.Z.GpuTimed), tt.headerWord(gg.Z.GpuFrameUs), gt.isSampling()) && gt.onGpuSampleStarted(), gt.onFrameCpu(dt + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(rt)
      }
      framePaced() {
        var tt;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (tt = this.frameDebug) || void 0 === tt || tt.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var tt;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (tt = this.opens) || void 0 === tt || tt.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const tt = this.shell.joinedGame();
        if (tt !== this.game) {
          const Bt = null === this.game;
          var rt;
          if (this.game = tt, null !== tt) null === (rt = this.frameDebug) || void 0 === rt || rt.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Bt ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== tt
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(tt) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = tt
        }
        this.fpsFrames++;
        const rt = tt - this.fpsSpanStartMs;
        if (!(rt < Jn.e)) {
          if (!document.hidden) {
            const Bt = 1e3 * this.fpsFrames / rt;
            this.firstSpanFps ??= Bt, this.initialFps = this.firstSpanFps, this.fpsOverTime = Bt, (0, Dg.l)({
              fps: Bt,
              startMs: this.fpsSpanStartMs,
              endMs: tt
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = tt
        }
      }
      flush() {
        this.sending.drain();
        const tt = this.followGame(),
          {
            cpuFrameMs: rt,
            refreshHz: Bt,
            cpuBottleneck: kt,
            frameIntervalCv: St,
            ...Nt
          } = this.tracker.snapshotAndReset(),
          gt = this.shell.inGame(),
          Lt = gt && this.inGameAtLastFlush,
          Yt = Lt ? Nt : function(tt) {
            let {
              frameLimiter: rt
            } = tt;
            return {
              ...pn,
              frameLimiter: null === rt ? null : "unknown"
            }
          }(Nt),
          Dt = this.pacing.snapshotAndReset(Lt),
          dt = (0, BU.o)();
        this.inGameAtLastFlush = gt;
        const xt = this.shell.canSend(),
          nt = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && xt);
        this.ranSinceFlush = !document.hidden && xt, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const Ut = this.shell.shaderPackSpotFrames(),
          Mt = this.spotFramesAtLastFlush,
          it = null !== Ut && null !== Mt && Ut !== Mt && Ut > 0;
        if (this.spotFramesAtLastFlush = Ut, !tt || !xt) return;
        const Wt = performance.now(),
          ft = (0, un.u)((0, un.q)(Wt), this.unsentPage),
          Zt = new AU({
            shell: this.shell,
            frame: {
              cpuFrameMs: rt,
              refreshHz: Bt,
              cpuBottleneck: kt,
              frameIntervalCv: St,
              ...Yt
            },
            pacing: Dt,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: ft,
            spotDrawn: it,
            worn: dt,
            worldgen: nt
          }),
          Xt = this.game;
        let Qt = null,
          wt = !1;
        this.sending.start([() => Zt.step(40), () => (Qt = function(tt) {
          const rt = (0, PB.d)((0, gN.i)(tt)),
            Bt = new Uint8Array(Kt.de.BYTES + rt.length);
          return new DataView(Bt.buffer).setUint16(0, gN.e.AnalyticsUpdate, !0), Bt.set(rt, Kt.de.BYTES), Bt
        }(Zt.data), !0), () => (wt = null !== Qt && this.send(Xt, ft, Qt), !0), () => (wt && (0, un.p)(Zt.data, "wasm", Wt), !0)]), document.hidden && this.sending.drain()
      }
      send(tt, rt, Bt) {
        return this.shell.joinedGame() === tt && this.shell.canSend() ? function(tt, rt, Bt) {
          return (0, SN.c)(), tt(Kt.o.Send, rt, Bt)
        }(this.shell.writeCmd, Wt.yd, Bt) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, dn.f), !0) : (this.unsentPage = rt, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = rt, !1)
      }
    }
    var eU = Bt(1825),
      HU = Bt(1857),
      vU = Bt(1203),
      IU = Bt(855),
      GU = Bt(42423),
      RU = Bt(7870);
    const EU = new Set(["forward", "backward", "left", "right"].flatMap((tt => SU.i[tt]))),
      tM = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class rM {
      constructor(tt) {
        this.deps = tt, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(tt, rt, Bt) {
        const kt = BM(tt, rt);
        !this.reported && null !== kt && this.deps.inTouchLayout() && (this.held.add(kt), this.keys.add(`${tt||"none"}/${rt}`), this.since ??= Bt)
      }
      keyUp(tt, rt) {
        const Bt = BM(tt, rt);
        null !== Bt && this.held.delete(Bt), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(tt) {
        if (this.reported || null === this.since) return;
        const rt = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === rt) return void this.releaseAll();
        if (tt - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, rt)), this.padInHold ||= this.deps.padActive(), tt - this.since < 1500) return;
        const Bt = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Bt || this.stillHolds++, (Bt || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: Bt,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Bt ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function BM(tt, rt) {
      if ("" !== tt) return EU.has(tt) ? tt : null;
      const Bt = rt.toLowerCase();
      return tM.has(Bt) ? Bt : null
    }

    function kM() {
      const tt = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((tt => tt ? [tt.id.slice(0, 60)] : []));
      return tt.length > 0 ? tt.join(" | ") : "none"
    }

    function SM(tt) {
      const rt = tt.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Zn.logClientLineFromEveryPage)(rt, {
        ...(0, vU.c)(),
        client: "wasm",
        keys: tt.keys.slice(0, 120),
        holds: String(tt.holds),
        max_speed: tt.maxSpeed.toFixed(2),
        active_device: qk.e.get("activeInputDevice"),
        pads: kM().slice(0, 160),
        pad_holds: String(tt.padHolds),
        focused: String(document.hasFocus()),
        site: IU.siteUsed,
        mobile: String((0, XY.isMobile)()),
        TL: (0, FU.b)(),
        android: String((0, HU.e)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, HU.l)(navigator.userAgent))
      })
    }

    function NM(tt) {
      const rt = new rM({
        speed: () => function(tt) {
          if (null === tt || void 0 === tt || !tt.isCoreRunning || !tt.localPlayerAlive()) return null;
          const rt = tt.api.apiView;
          return Math.hypot(Kt.u.localVel(rt, 0, 0), Kt.u.localVel(rt, 0, 2))
        }(tt()),
        inTouchLayout: () => qk.e.get("isTouchScreen") && "inGame" === qk.e.get("gameState") && !(0, MU.s)(),
        joystickPushed: GU.f,
        padActive: eU.j,
        report: SM
      });
      let Bt = 0;
      const kt = () => {
          window.clearInterval(Bt), Bt = 0
        },
        St = tt => {
          tt.repeat || (0, RU.d)(tt.target) || (rt.keyDown(tt.code, tt.key, performance.now()), rt.timing && 0 === Bt && (Bt = window.setInterval((() => {
            rt.sample(performance.now()), rt.done ? Lt() : rt.timing || kt()
          }), 100)))
        },
        Nt = tt => {
          rt.keyUp(tt.code, tt.key)
        },
        gt = () => {
          rt.releaseAll()
        };
      window.addEventListener("keydown", St, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Nt, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", gt);
      const Lt = () => {
        kt(), window.removeEventListener("keydown", St, {
          capture: !0
        }), window.removeEventListener("keyup", Nt, {
          capture: !0
        }), window.removeEventListener("blur", gt)
      };
      return Lt
    }
    var gM = Bt(10023);
    const LM = (0, kk.o)("Noticeboard"),
      YM = (0, kk.o)("Standing Noticeboard|meta|rot4|lrud");

    function DM(tt) {
      return LM <= tt && tt <= YM
    }
    const dM = new Uint8Array(YM - LM + 1);
    for (let AM = LM; AM <= YM; AM++) dM[AM - LM] = (0, gM.l)(kk.k[AM].meta.metaStr);
    const xM = 64,
      nM = xM * xM,
      [UM, MM, iM, WM] = [0, 1, 2, 3];

    function fM(tt) {
      var rt, Bt;
      return "string" === typeof(null === tt || void 0 === tt || null === (rt = tt.persisted) || void 0 === rt || null === (Bt = rt.shared) || void 0 === Bt ? void 0 : Bt.text)
    }

    function KM(tt, rt) {
      let [Bt, , kt] = rt;
      const [St, , Nt] = gM.q[tt][MM];
      return Bt * St + kt * Nt
    }

    function ZM(tt, rt, Bt) {
      return Bt[1] - rt[1] || KM(tt, rt) - KM(tt, Bt)
    }

    function XM(tt, rt, Bt, kt, St) {
      var Nt;
      let gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt(rt[0], rt[1], rt[2]);
      if (!(dM[gt - LM] & 1 << Bt)) return null;
      const [Lt, Yt, Dt] = gM.q[St][Bt], dt = [rt[0] + Lt, rt[1] + Yt, rt[2] + Dt], xt = tt(dt[0], dt[1], dt[2]), nt = null === (Nt = kk.k[xt]) || void 0 === Nt ? void 0 : Nt.meta;
      return (null === nt || void 0 === nt ? void 0 : nt.rootId) === kt && nt.rot === St && dM[xt - LM] & 1 << (1 ^ Bt) ? dt : null
    }

    function QM(tt, rt, Bt, kt) {
      const St = tt(rt, Bt, kt);
      if (!DM(St)) return null;
      const {
        rootId: Nt,
        rot: gt
      } = kk.k[St].meta, Lt = (rt, Bt) => {
        let kt = rt,
          St = 1;
        for (let Lt = XM(tt, kt, Bt, Nt, gt); Lt && St < xM; Lt = XM(tt, kt, Bt, Nt, gt)) kt = Lt, St++;
        return {
          end: kt,
          cells: St
        }
      }, Yt = Lt(Lt([rt, Bt, kt], UM).end, iM).end, Dt = Lt(Yt, MM).cells, [dt, , xt] = gM.q[gt][MM];
      let nt = 1;
      tt: for (; nt < xM; nt++)
        for (let rt = 0; rt < Dt; rt++)
          if (!XM(tt, [Yt[0] + dt * rt, Yt[1] - nt + 1, Yt[2] + xt * rt], WM, Nt, gt)) break tt;
      return {
        anchor: Yt,
        rootId: Nt,
        rot: gt,
        width: Dt,
        height: nt
      }
    }

    function wM(tt, rt) {
      for (const Bt of function(tt) {
          let {
            anchor: rt,
            rot: Bt,
            width: kt,
            height: St
          } = tt;
          const [Nt, , gt] = gM.q[Bt][MM], Lt = [];
          for (let Yt = 0; Yt < St; Yt++)
            for (let tt = 0; tt < kt; tt++) Lt.push([rt[0] + Nt * tt, rt[1] - Yt, rt[2] + gt * tt]);
          return Lt
        }(tt))
        if (fM(rt(Bt[0], Bt[1], Bt[2]))) return Bt;
      return null
    }

    function hM(tt, rt, Bt, kt, St) {
      const Nt = tt(Bt, kt, St);
      if (!DM(Nt)) return null;
      const {
        rootId: gt,
        rot: Lt
      } = kk.k[Nt].meta, Yt = [
        [Bt, kt, St]
      ], Dt = new Set([Yt[0].join()]);
      let dt = Yt[0],
        xt = null;
      for (let nt = 0; nt < Yt.length; nt++) {
        const Bt = Yt[nt];
        if (ZM(Lt, Bt, dt) < 0 && (dt = Bt), fM(rt(Bt[0], Bt[1], Bt[2]))) {
          const rt = QM(tt, Bt[0], Bt[1], Bt[2]);
          (!xt || ZM(Lt, rt.anchor, xt.anchor) < 0) && (xt = rt)
        }
        for (let rt = 0; rt < 4 && Yt.length < nM; rt++) {
          const kt = XM(tt, Bt, rt, gt, Lt);
          kt && !Dt.has(kt.join()) && (Dt.add(kt.join()), Yt.push(kt))
        }
      }
      return xt ??= QM(tt, dt[0], dt[1], dt[2]), {
        cells: Yt,
        topLeft: dt,
        rect: xt,
        textCell: wM(xt, rt)
      }
    }

    function OM(tt, rt, Bt) {
      const kt = new Map;
      return function(tt, rt, Bt) {
        var kt, St, Nt, gt, Lt, Yt, Dt;
        const dt = hM(tt, rt, Bt[0], Bt[1], Bt[2]),
          xt = dt ? null !== (kt = dt.textCell) && void 0 !== kt ? kt : dt.rect.anchor : Bt,
          nt = rt(xt[0], xt[1], xt[2]);
        return {
          pos: [Bt[0], Bt[1], Bt[2]],
          noticeboardSpan: dt && {
            width: dt.rect.width,
            height: dt.rect.height
          },
          text: null !== (St = null === nt || void 0 === nt || null === (Nt = nt.persisted) || void 0 === Nt || null === (gt = Nt.shared) || void 0 === gt ? void 0 : gt.text) && void 0 !== St ? St : "",
          textSize: null !== (Lt = null === nt || void 0 === nt || null === (Yt = nt.persisted) || void 0 === Yt || null === (Dt = Yt.shared) || void 0 === Dt ? void 0 : Dt.textSize) && void 0 !== Lt ? Lt : null
        }
      }(((tt, Bt, kt) => rt.Id(tt, Bt, kt)), ((rt, Bt, St) => {
        const Nt = `${rt},${Bt},${St}`;
        return kt.has(Nt) || kt.set(Nt, (0, vS.d)(tt, rt, Bt, St)), kt.get(Nt)
      }), Bt)
    }

    function jM(tt) {
      if (tt === cL.c) return 0;
      const rt = (0, FL.b)(tt);
      if (void 0 !== rt && rt <= Wg.MAX_BLOCK_ID) return rt;
      const Bt = (0, FL.b)(tt.split("|")[0]);
      if (void 0 !== Bt && Bt <= Wg.MAX_BLOCK_ID && (0, Wg.rootMetaDescOf)(Bt) === tt) return Bt;
      throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function PM(tt) {
      const rt = null !== tt && 0 !== (Kt.u.playerFlags(tt.api.apiView, 0) & Kt.Hd.CursorAim);
      rt !== (0, YU.w)() && (0, YU.L)(rt, null !== tt)
    }

    function cM(tt) {
      return (0, ag.d)(sg.H, tt)
    }
    var bM = Bt(44362);
    const mM = new class {
      constructor(tt) {
        this.importGame = tt, this.loads = new Map, this.loaded = new Map
      }
      load(tt) {
        const rt = (0, gt.Ab)(tt);
        if (!Lt.has(rt)) return Promise.resolve(void 0);
        let Bt = this.loads.get(rt);
        return Bt || (Bt = this.importGame(rt).then((tt => {
          const Bt = tt.default;
          if ("function" !== typeof Bt) throw new Error(`${rt}'s client code has no default-exported factory`);
          return this.loaded.set(rt, Bt), Bt
        })).catch((tt => {
          throw this.loads.delete(rt), tt
        })), this.loads.set(rt, Bt)), Bt
      }
      loadedFactory(tt) {
        const rt = (0, gt.Ab)(tt);
        if (!Lt.has(rt)) return;
        const Bt = this.loaded.get(rt);
        if (!Bt) throw new Error(`${rt}'s client code started before it loaded`);
        return Bt
      }
    }((tt => Bt(54182)(`./${tt}/${tt}Client`)));
    let yM = null,
      FM = null;
    async function pM(tt) {
      yM ??= Promise.all([Bt.e(132), Bt.e(36)]).then((() => Bt(65127))).then((tt => {
        FM = tt.createDefaultClientPlugins
      }), (tt => {
        throw yM = null, tt
      })), await Promise.all([mM.load(tt), yM])
    }

    function aM(tt) {
      tt.load(new oS(iL, new KL, void 0, xL.f))
    }
    let sM = !1;
    const CM = new WeakMap;

    function VM(tt) {
      try {
        tt()
      } catch (rt) {
        console.error("[bloxd-wasm-client] a session-end step failed", rt)
      }
    }

    function TM(tt, rt) {
      ! function() {
        var tt, rt;
        BS.Howler.volume();
        const Bt = BS.Howler;
        null === (tt = Bt._autoResume) || void 0 === tt || tt.call(Bt), null === (rt = Bt._autoSuspend) || void 0 === rt || rt.call(Bt)
      }();
      const Bt = new Ot(rt.core, rt.memory, rt.audio);
      let gt;
      try {
        gt = new JL(Bt, rt.options)
      } catch (Ut) {
        return tt.crash(qL.H, Ut), null
      }(0, dt.f)(AL(Bt, gt));
      const Lt = new wx({
        running: tt,
        api: Bt,
        core: rt.core,
        memory: rt.memory,
        staleOr: rt.staleOr,
        reportFault: rt.reportReplayFault,
        options: rt.options,
        sessionInfo: rt.sessionInfo,
        replayShaderPack: rt.replayShaderPack
      });
      (0, fg.z)();
      const nt = new rL({
        api: Bt,
        tables: gt,
        sessionInfo: rt.sessionInfo,
        gameFactory: tt => mM.loadedFactory(tt),
        defaultPlugins: (tt, rt, Bt, kt) => {
          if (null === FM) throw new Error("The default plugins started before they loaded");
          return FM(tt, rt, Bt, kt)
        },
        serverOptions: rt.options,
        onNetEvent: tt => {
          Lt.netEvent(tt), rt.onNetEvent(tt)
        },
        playSound: (tt, Bt, kt, St, Nt, gt, Lt) => rt.audio.playGame(tt, Bt, kt, St, Nt, gt, Lt),
        preloadSounds: tt => {
          rt.audio.preload(VS(tt))
        },
        onSessionEnd: () => {
          VM(Nt.h), VM(jL), VM((() => {
            St.g.closeDialog()
          })), VM((() => {
            rt.audio.endSession()
          }))
        },
        beforeWrite: rt.beforeWrite,
        beforeOp: rt.beforeOp,
        cameraScreen: OL,
        showCameraFacing: PL,
        reportCameraFault: rt.reportCameraFault,
        onEventOverflow: rt.onEventOverflow,
        screenBandY: Dt.i,
        replayEntities: Lt.entityHooks,
        hasPackModel: rt.hasPackModel,
        connectionSuspended: rt.connectionSuspended,
        batchUpdates: tt => {
          (0, kt.unstable_batchedUpdates)(tt)
        }
      });
      return nt.attach(tt), CM.set(nt, Lt), NL(nt.items, rt.audio), rt.audio.preload(VS(dL)),
        function(tt) {
          tt.setClientFreeCameraGrant("isDev", !1);
          const rt = rt => {
            tt.setClientFreeCameraGrant("hasDeveloperRank", rt.playerHasRank("developer"))
          };
          JM.set(tt, (0, Yt.j)("userContextUpdated", rt))
        }(nt), sM || (sM = !0, (0, Yt.j)("appManagerUpdated|menuStack", (tt => {
          0 === tt.length && (0, xt.v)().includes(xt.h) && (0, xt.z)(xt.h)
        }))), nt
    }

    function uM(tt) {
      try {
        tt.closeGame()
      } finally {
        var rt, Bt;
        null === (rt = CM.get(tt)) || void 0 === rt || rt.stop(), CM.delete(tt), null === (Bt = JM.get(tt)) || void 0 === Bt || Bt(), JM.delete(tt)
      }
    }
    const JM = new WeakMap
  },
  39279: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      h: () => Dt,
      l: () => Nt
    });
    var kt = Bt(112),
      St = Bt(824);

    function Nt(tt, rt, Bt) {
      if ("webgpu" === tt) return Bt ? ((0, kt.seedGpuVendor)(Bt), {
        vendor: Bt,
        renderer: ""
      }) : null;
      try {
        const Bt = dt(tt, rt);
        "webgl" === tt && Bt && (0, St.C)(Bt);
        const Nt = null === Bt || void 0 === Bt ? void 0 : Bt.getExtension("WEBGL_debug_renderer_info");
        if (Bt && Nt) {
          const tt = String(Bt.getParameter(Nt.UNMASKED_VENDOR_WEBGL)),
            rt = String(Bt.getParameter(Nt.UNMASKED_RENDERER_WEBGL));
          return (0, kt.seedGpuVendor)(tt), (0, St.F)(tt, rt), {
            vendor: tt,
            renderer: rt
          }
        }
        Bt && (0, St.F)(String(Bt.getParameter(Bt.VENDOR)), String(Bt.getParameter(Bt.RENDERER)))
      } catch {}
      return null
    }
    const gt = !0;
    let Lt = !1;

    function Yt(tt) {
      const rt = [];
      try {
        const Bt = dt("webgl", tt);
        if (Bt) {
          const tt = Bt.getExtension("WEBGL_debug_renderer_info"),
            kt = [Bt.VENDOR, Bt.RENDERER, ...tt ? [tt.UNMASKED_VENDOR_WEBGL, tt.UNMASKED_RENDERER_WEBGL] : []];
          rt.push(...kt.map((tt => String(Bt.getParameter(tt)))))
        }
      } catch {}
      const Bt = rt.join(" ");
      Lt = gt && /PowerVR|Imagination/.test(Bt) && Bt.includes("ANGLE"), Lt && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Dt() {
      return Lt
    }

    function dt(tt, rt) {
      return "transferControlToOffscreen" in rt ? "webgl" === tt ? rt.getContext("webgl2") : rt.getContext("webgl") : rt.getContext("webgl2")
    }
  },
  54154: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt,
      i: () => Lt
    });
    var kt = Bt(10017),
      St = Bt(9997),
      Nt = Bt(155),
      gt = Bt(6363);
    const Lt = {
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
      ...Yt("White"),
      ...Yt("Orange"),
      ...Yt("Magenta"),
      ...Yt("Light Blue"),
      ...Yt("Yellow"),
      ...Yt("Lime"),
      ...Yt("Pink"),
      ...Yt("Gray"),
      ...Yt("Light Gray"),
      ...Yt("Cyan"),
      ...Yt("Purple"),
      ...Yt("Blue"),
      ...Yt("Brown"),
      ...Yt("Green"),
      ...Yt("Red"),
      ...Yt("Black"),
      ...Yt("Draugr"),
      ...Yt("Skull"),
      ...Yt("Rainbow"),
      ...Dt("Sheep"),
      ...Dt("Cow"),
      ...Dt("Pig"),
      ...Dt("Horse"),
      ...Dt("Camel"),
      ...Dt("Wolf"),
      ...Dt("Deer"),
      ...Dt("Wildcat"),
      ...dt("Radar"),
      ...dt("Inactive Radar"),
      ...dt("Active Radar"),
      ...xt("Magenta"),
      ...xt("Light Gray"),
      ...xt("Red"),
      ...xt("White"),
      ...xt("Orange"),
      ...xt("Light Blue"),
      ...xt("Yellow"),
      ...xt("Lime"),
      ...xt("Pink"),
      ...xt("Gray"),
      ...xt("Cyan"),
      ...xt("Purple"),
      ...xt("Blue"),
      ...xt("Brown"),
      ...xt("Green"),
      ...xt("Black"),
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
        const tt = "Lunite Auto Miner";
        return {
          [tt]: {
            positions: [{
              block: tt,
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
          [`${tt}|meta|rot2`]: {
            positions: [{
              block: `${tt}|meta|rot2`,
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
          [`${tt}|meta|rot3`]: {
            positions: [{
              block: `${tt}|meta|rot3`,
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
          [`${tt}|meta|rot4`]: {
            positions: [{
              block: `${tt}|meta|rot4`,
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
        const tt = {
            1: tt => ({
              x: 0,
              z: tt
            }),
            2: tt => ({
              x: tt,
              z: 0
            }),
            3: tt => ({
              x: 0,
              z: -tt
            }),
            4: tt => ({
              x: -tt,
              z: 0
            })
          },
          rt = {};
        for (let Bt = 1; Bt <= 4; Bt++) {
          const St = 1 === Bt ? "" : `|meta|rot${Bt}`;
          rt[`${kt.b[0].block}${St}`] = {
            positions: kt.b.map((rt => {
              let {
                block: kt,
                y: Nt,
                z: gt
              } = rt;
              return {
                block: `${kt}${St}`,
                y: Nt,
                ...tt[Bt](gt)
              }
            }))
          }
        }
        return rt
      }(),
      ... function() {
        const tt = {};
        for (let rt = 1; rt <= kt.l; rt++) {
          const Bt = (0, kt.Vb)(rt),
            St = kt.o[rt - 1],
            Nt = [{
              block: Bt,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const tt of kt.h)
            for (let rt = 1; rt <= St; rt++) {
              if ("southwest" === tt && 1 === rt) continue;
              const {
                x: Bt,
                z: St
              } = kt.k[tt];
              Nt.push({
                block: (0, kt.Sb)(tt, rt),
                x: Bt,
                y: rt - 1,
                z: St
              })
            }
          tt[Bt] = {
            positions: Nt
          }
        }
        return tt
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
        const tt = {};
        for (const rt in St.k) {
          const {
            model: Bt,
            meta: kt
          } = St.k[rt];
          if ("door" === Bt && !rt.includes("|") && !rt.startsWith("_") && rt === kt.rootName)
            for (let St = 1; St <= 4; St++)
              for (const Bt of [!1, !0]) {
                const kt = (0, gt.o)(rt, St, Bt);
                tt[kt] = {
                  positions: [{
                    block: kt,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, gt.o)(`_${rt} Top`, St, Bt),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return tt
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

    function Yt(tt) {
      return {
        [`${tt} Banner`]: {
          positions: [{
            block: `${tt} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${tt} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${tt} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${tt} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${tt} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${tt} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${tt} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${tt} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function Dt(tt) {
      const rt = (0, Nt.Jb)(tt);
      return {
        [rt]: {
          positions: [{
            block: rt,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${rt} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${rt} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${rt} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${rt}|meta|rot2`]: {
          positions: [{
            block: `${rt}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${rt} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${rt} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${rt} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${rt}|meta|rot3`]: {
          positions: [{
            block: `${rt}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${rt} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${rt} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${rt} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${rt}|meta|rot4`]: {
          positions: [{
            block: `${rt}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${rt} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${rt} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${rt} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function dt(tt) {
      const rt = `_${tt} Back`,
        Bt = `_${tt} Dish`;
      return {
        [tt]: {
          positions: [{
            block: tt,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: rt,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Bt,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${tt}|meta|rot2`]: {
          positions: [{
            block: `${tt}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${rt}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Bt}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${tt}|meta|rot3`]: {
          positions: [{
            block: `${tt}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${rt}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Bt}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${tt}|meta|rot4`]: {
          positions: [{
            block: `${tt}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${rt}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Bt}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function xt(tt) {
      const rt = `Small ${tt} Pod`;
      return {
        [rt]: {
          positions: [{
            block: rt,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${tt} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${tt} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const Ut in Lt) {
      for (const tt of Lt[Ut].positions)
        if (tt.id = St.k[tt.block].id, Ut === tt.block && (0 !== tt.x || 0 !== tt.y || 0 !== tt.z)) throw new Error(`Multiblock "${Ut}" has main block "${tt.block}" at non-origin position (${tt.x}, ${tt.y}, ${tt.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Lt[St.k[Ut].id] = Lt[Ut]
    }
    const nt = {};
    for (const Ut in Lt)
      for (const {
          block: tt,
          x: rt,
          y: Bt,
          z: kt
        }
        of Lt[Ut].positions) {
        const Nt = {
          mainMultiblock: Ut,
          compX: rt,
          compY: Bt,
          compZ: kt
        };
        nt[tt] = Nt, nt[St.k[tt].id] = Nt
      }
  },
  44066: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      f: () => St
    });
    const kt = ["creative", "useCreativeInventory"];

    function St(tt) {
      return Boolean(tt("creative")) || Boolean(tt("useCreativeInventory"))
    }
  },
  38941: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      f: () => Lt,
      h: () => gt,
      k: () => St,
      l: () => kt
    });
    const kt = {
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
      St = "/textures/dayNight/sun.png",
      Nt = "/textures/dayNight/moon.png",
      gt = "/textures/dayNight/stars",
      Lt = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45343: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      f: () => Nt,
      i: () => Lt,
      l: () => gt,
      m: () => Dt
    });
    const kt = 64,
      St = 8e3,
      Nt = 20,
      gt = 10,
      Lt = 5e3,
      Yt = Lt + 3e3;

    function Dt(tt, rt) {
      const Bt = JSON.stringify(rt);
      return 0 === tt.length || tt.length > kt || Bt.length > St ? (console.error(`Not sending game message ${JSON.stringify(tt.slice(0,kt))}: its type must be 1-${kt} characters and its data's JSON at most ${St} (${Bt.length})`), null) : {
        YD: tt,
        DD: Bt
      }
    }
  },
  44054: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      c: () => Lt
    });
    var kt = Bt(155),
      St = Bt(10072);
    const Nt = new Set(St.m),
      gt = new Map;

    function Lt(tt, rt) {
      let Bt = gt.get(rt);
      void 0 === Bt && (Bt = new Map, gt.set(rt, Bt));
      let St = Bt.get(tt);
      return void 0 === St && (St = `${tt}${(0,kt.o)(rt)}`, Bt.set(tt, St)), St
    }
  },
  54158: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt
    });
    const kt = {
      gd: 1,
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
  },
  54182: (tt, rt, Bt) => {
    var kt = {
      "./bedwars/bedwarsClient": [65204, 191, 226, 148, 230, 10],
      "./bridgeBattle/bridgeBattleClient": [65336, 11],
      "./buildAFactory2/buildAFactory2Client": [65341, 103, 102, 104, 100, 227, 12],
      "./carDash/carDashClient": [65389, 104, 13],
      "./classic/classicClient": [65396, 14],
      "./classic/smp2/smp2Client": [65402, 15],
      "./clutch/clutchClient": [65414, 16],
      "./containmentBreach/containmentBreachClient": [65416, 17],
      "./cooking/cookingClient": [65561, 18],
      "./defusal/defusalClient": [65566, 19],
      "./frontline/frontlineClient": [65570, 103, 102, 104, 100, 20],
      "./goalRush/goalRushClient": [65591, 21],
      "./greenville/greenvilleClient": [65593, 180, 22],
      "./hideseek/hideseekClient": [65690, 23],
      "./luckyBedwars/luckyBedwarsClient": [65693, 191, 226, 148, 230, 24],
      "./murderMystery/murderMysteryClient": [65696, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [65699, 26],
      "./oneBlock/oneBlockClient": [65706, 27],
      "./plots/plotsClient": [65729, 227, 28],
      "./pvpCiv/pvpCivClient": [65806, 29],
      "./secretSanta/secretSantaClient": [65809, 30],
      "./shooting/shootingClient": [65827, 226, 148, 31],
      "./skyIslands/skyIslandsClient": [65831, 32],
      "./skyblock/skyblockClient": [65840, 103, 322, 132, 180, 33],
      "./snowballForts/snowballFortsClient": [65912, 226, 34],
      "./tsunami/tsunamiClient": [65917, 35]
    };

    function St(tt) {
      if (!Bt.o(kt, tt)) return Promise.resolve().then((() => {
        var rt = new Error("Cannot find module '" + tt + "'");
        throw rt.code = "MODULE_NOT_FOUND", rt
      }));
      var rt = kt[tt],
        St = rt[0];
      return Promise.all(rt.slice(1).map(Bt.e)).then((() => Bt(St)))
    }
    St.keys = () => Object.keys(kt), St.id = 54182, tt.exports = St
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
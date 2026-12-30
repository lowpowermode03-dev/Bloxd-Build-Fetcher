export const id = 82;
export const ids = [82];
export const modules = {
  54927: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      f: () => Pm,
      i: () => Rm,
      k: () => Im,
      m: () => km
    });
    var dm = Um(903),
      xm = Um(4687),
      Am = Um(3741),
      Dm = Um(451);
    const Bm = Object.freeze({
      wearers: null,
      shownBand: dm.f,
      nearBand: dm.f
    });

    function Pm() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function Lm(mm) {
      for (const Hm of xm.s) mm[Hm] = 0
    }
    const Fm = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let hm = 0,
      bm = 0;

    function am(mm, Hm) {
      var Um, dm;
      const xm = mm[Hm];
      return void 0 !== xm && "default" !== (null !== (Um = null === (dm = (0, Am.i)(Hm, xm)) || void 0 === dm ? void 0 : dm.cosmeticPack) && void 0 !== Um ? Um : "default")
    }

    function km(mm, Hm, Um, dm) {
      mm.players++, mm.aura += Um ? 1 : 0, mm.pet += dm ? 1 : 0, mm.cape += void 0 !== Hm.cape && Hm.cape !== Dm.i ? 1 : 0, mm.other += am(Hm, "walk") || am(Hm, "hands") ? 1 : 0
    }

    function Rm(mm, Hm) {
      for (const Um of xm.s) Fm[Um] += mm[Um];
      hm += Hm, bm++
    }

    function lm(mm, Hm, Um) {
      const dm = Math.round(mm),
        xm = Hm.findIndex((mm => dm < mm));
      return Um[xm < 0 ? Hm.length : xm]
    }

    function Im() {
      if (0 === bm) return Bm;
      const mm = {
        wearers: xm.s.map((mm => Fm[mm] / bm)),
        shownBand: lm(hm / bm, [1, 4, 12], dm.T),
        nearBand: lm(Fm.players / bm, [2, 6, 16], dm.E)
      };
      return Lm(Fm), hm = 0, bm = 0, mm
    }
  },
  46127: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      e: () => Dm
    });
    var dm = Um(135),
      xm = Um(40100);

    function Am(mm, Hm) {
      return "pet" === mm || "aura" === mm ? (0, xm.e)(Hm, mm) : null
    }

    function Dm(mm, Hm) {
      var Um, Am, Dm;
      return null !== (Um = null !== (Am = (0, dm.c)(mm, Hm)) && void 0 !== Am ? Am : null === (Dm = (0, xm.g)(Hm)) || void 0 === Dm ? void 0 : Dm.ownInFirstPerson) && void 0 !== Um && Um
    }
  },
  10905: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      d: () => Am
    });
    var dm = Um(10885);
    let xm = {
      open: async () => {
        throw new Error(dm.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Am(mm) {
      xm = mm
    }

    function Dm() {
      return xm
    }
  },
  54914: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm
    });
    const dm = new Map;

    function xm(mm, Hm) {
      dm.set(mm, Hm)
    }

    function Am(mm) {
      return mm ? dm.get(mm) : void 0
    }
  },
  10885: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Lm,
      j: () => Fm,
      l: () => Pm
    });
    var dm = Um(17);
    const xm = 1500,
      Am = 1e3,
      Dm = {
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
      Bm = new Set(Object.values(Dm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Pm(mm) {
      return mm instanceof Error && Bm.has(mm.message) ? mm.message : void 0
    }

    function Lm(mm) {
      dm.l.Oh("hideBottomMessage", mm.text)
    }

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
      dm.l.Oh("showBottomMessage", {
        message: mm.text,
        timeoutLength: Um,
        type: mm.type
      })
    }
  },
  46124: (mm, Hm, Um) => {
    function dm(mm) {
      switch (mm.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Um.d(Hm, {
      c: () => Am,
      g: () => Dm,
      i: () => xm,
      k: () => dm
    });
    const xm = 8,
      Am = 4,
      Dm = 3
  },
  54923: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return Hm < 0 || mm < Hm ? mm : mm - Hm
    }
    Um.d(Hm, {
      b: () => dm
    })
  },
  13878: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(14),
      xm = Um(1131),
      Am = Um(92);

    function Dm() {
      const mm = dm.d.get("clientEscMenuOptions");
      return dm.d.get("isTouchScreen") || (0, Am.isMobile)() ? (0, xm.v)(mm) : mm.mouseSensitivity
    }
  },
  54911: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      f: () => xm
    });
    const dm = ["recording", "freecam", "keyframe"];

    function xm() {
      const mm = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(mm[1]) << 32n | BigInt(mm[0])
    }
  },
  44747: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      f: () => Pm,
      g: () => Bm
    });
    var dm = Um(1533),
      xm = Um(44727);
    const Am = new TextDecoder,
      Dm = new TextEncoder;

    function Bm(mm, Hm) {
      const Um = mm.queries.entityName(Hm);
      if (Um === xm.Ac) return;
      const Dm = mm.memoryData(mm.scratch(), 4 + Um, 4, "entity_name's answer");
      if (!Dm) return;
      const Bm = Dm.getUint32(0, !0),
        Pm = Am.decode(new Uint8Array(Dm.buffer, Dm.byteOffset + 4, Um));
      return (0, dm.c)(Pm, !1, Bm === xm.Cd ? null : Bm)
    }

    function Pm(mm, Hm, Um) {
      const dm = Dm.encode(Um);
      if (dm.length > xm.Fb) return !1;
      const Am = mm.memoryView(Uint8Array, mm.scratch(), dm.length, "has_effect's name");
      return !!Am && (Am.set(dm), 1 === mm.queries.hasEffect(Hm, dm.length))
    }

    function Lm(mm, Hm, Um, dm) {
      const Dm = mm.queries.blockData(Hm, Um, dm);
      if (Dm === xm.Ac) return;
      const Bm = mm.memoryView(Uint8Array, mm.scratch(), Dm, "block_data's answer");
      return Bm ? JSON.parse(Am.decode(Bm)) : void 0
    }
  },
  39938: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      f: () => Pm
    });
    var dm = Um(14);
    const xm = 24,
      Am = "farNametags",
      Dm = 1e5;

    function Bm() {
      var mm;
      return null === (mm = dm.d.get("showDistantNametags")) || void 0 === mm || mm
    }

    function Pm() {
      var mm;
      return null !== (mm = function() {
        const mm = new URLSearchParams(window.location.search).get(Am),
          Hm = null === mm || "" === mm ? NaN : Number(mm);
        return Number.isFinite(Hm) && Hm >= 0 ? Math.min(Hm, Dm) : null
      }()) && void 0 !== mm ? mm : Bm() ? 0 : xm
    }
  },
  46116: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      blockIdOf: () => yk,
      clearWasmCameraScreen: () => ZB,
      creativeItemIds: () => MD.creativeItemIds,
      decodeMapSettings: () => Vk,
      drainTextRerasters: () => Xh.c,
      enchantmentPerksOf: () => MD.enchantmentPerksOf,
      endGameHost: () => dR,
      followCursorAim: () => Ek,
      followMenuPrefs: () => nP,
      loadAudio: () => Yk,
      loadClientGame: () => wk,
      loadTextIcons: () => Xh.f,
      rasterText: () => vh.b,
      readBoardToEdit: () => gk,
      readDrawCensus: () => Wk.i,
      reloadTextImages: () => Xh.o,
      setTextHost: () => Xh.s,
      setTextLocalPlayer: () => Xh.t,
      showInCreativeInvenOf: () => MD.showInCreativeInvenOf,
      startGameHost: () => UR,
      startShellAnalytics: () => Bk,
      startSkyFeed: () => Lb,
      textChanged: () => Xh.B,
      warmText: () => vh.h,
      wasmCameraScreen: () => jB,
      watchTouchWalkKeys: () => Mk
    });
    var dm = Um(65),
      xm = (Um(43058), Um(1321)),
      Am = Um(43254),
      Dm = Um(151);
    const Bm = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Pm = Um(17),
      Lm = Um(7026),
      Fm = Um(43245),
      hm = Um(1592),
      bm = Um(456),
      am = Um(156),
      km = Um(462);
    const Rm = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...km.q.map((mm => `${mm} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...am.i, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var lm = Um(8570),
      Im = Um(42680),
      Nm = Um(44727);
    const sm = Nm.Jb / 4,
      pm = Nm.s.PlaySound,
      Mm = Nm.s.SoundReset,
      Km = lm.gb.ReplayFailed,
      Qm = lm.gb.RecorderEvent;
    class qm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = mm, this.memory = Hm, this.audio = Um, this.serverIds = new Int32Array(256).fill(Nm.Rc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Nm.x.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Nm.$(mm, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Umm(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(mm, Hm) {
        const Um = this.eventView();
        return new Uint8Array(Um.buffer, Um.byteOffset + mm, Hm)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Nm.x.localId(this.apiView, 0)
      }
      localDeaths() {
        return Nm.x.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const mm = this.apiView,
          Hm = Nm.x.entRenderPtr(mm, 0),
          Um = Nm.x.entVisPtr(mm, 0),
          dm = Nm.x.entCapacity(mm, 0);
        if (Hm !== this.renderPtr || Um !== this.visPtr || dm !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Hm, this.visPtr = Um, this.capacity = dm, this.renderBuffer = this.buffer;
          const mm = this.memoryView(Float32Array, Hm, dm * sm, "the render array"),
            xm = this.memoryView(Uint8Array, Um, dm, "the visibility array");
          this.renderCapacity = mm && xm ? dm : 0, this.render = mm && xm ? mm : new Float32Array(0), this.vis = mm && xm ? xm : new Uint8Array(0)
        }
      }
      memoryView(mm, Hm, Um, dm) {
        try {
          return (0, Im.m)(mm, this.memory().buffer, Hm, Um, dm)
        } catch (xm) {
          return this.keepCorruption(xm), null
        }
      }
      memoryData(mm, Hm, Um, dm) {
        try {
          return (0, Im.d)(this.memory().buffer, mm, Hm, Um, dm)
        } catch (xm) {
          return this.keepCorruption(xm), null
        }
      }
      scratchData(mm, Hm) {
        const Um = this.scratch(),
          dm = this.scratchView;
        return (null === dm || void 0 === dm ? void 0 : dm.buffer) === this.memory().buffer && dm.byteOffset === Um && dm.byteLength >= mm ? dm : (this.scratchView = this.memoryData(Um, mm, 8, Hm), this.scratchView)
      }
      reportCorruption(mm) {
        this.keepCorruption(new Im.b(mm))
      }
      keepCorruption(mm) {
        if (!(mm instanceof Im.b)) throw mm;
        this.corruption ??= mm
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(mm, Hm, Um) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: dm,
          len: xm
        } = mm;
        this.eventsPtr = dm, this.eventsLen = xm, this.eventsBuffer = null;
        const Am = this.eventView();
        for (let Lm = 0; Lm < xm;) {
          const mm = Am.getUint32(Lm, !0),
            Um = 65535 & mm,
            dm = mm >>> 16,
            xm = Lm + lm.cb;
          if (Um === Nm.s.EntitySpawned) {
            var Dm;
            if (dm !== Nm.Rb.BYTES) throw Zm(Um, Lm, dm);
            const mm = Nm.Rb.serverId(Am, xm);
            this.spawned(mm, Nm.Rb.index(Am, xm), Nm.Rb.kind(Am, xm)), null === (Dm = Hm.entityAdded) || void 0 === Dm || Dm.call(Hm, mm)
          } else if ((Um === Nm.s.ChunkSlot || Um === Nm.s.EntityInfoChanged) && !(0, Nm.Xd)(Um, Am, xm, dm, Hm)) throw Zm(Um, Lm, dm);
          Lm = xm + (0, lm.Pe)(dm)
        }
        try {
          var Bm;
          null === (Bm = Hm.afterPrescan) || void 0 === Bm || Bm.call(Hm), this.throwCorruption(), !Um() && this.dispatch(mm, Hm, Um) && (this.throwCorruption(), this.applyListener(), void 0 !== mm.afterWalkMs && (mm.afterWalkMs = performance.now()), Hm.afterWalk(mm.kind)), this.throwCorruption()
        } catch (Pm) {
          throw Pm instanceof Im.b && (this.corruption ??= Pm), Pm
        } finally {
          Um() || null !== this.corruption || this.applyDespawns(xm, Hm)
        }
      }
      applyDespawns(mm, Hm) {
        const Um = this.eventView();
        for (let xm = 0; xm < mm;) {
          const mm = Um.getUint32(xm, !0),
            Am = xm + lm.cb;
          if ((65535 & mm) === Nm.s.EntityDespawned && mm >>> 16 === Nm.Rb.BYTES) {
            const mm = Nm.Rb.serverId(Um, Am);
            var dm;
            if (this.despawned(mm, Nm.Rb.index(Um, Am))) null === (dm = Hm.entityRemoved) || void 0 === dm || dm.call(Hm, mm)
          }
          xm = Am + (0, lm.Pe)(mm >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(mm, Hm, Um) {
        const {
          len: dm,
          net: xm,
          netOffsets: Am
        } = mm;
        let Dm = this.eventView(),
          Bm = 0;
        const Pm = Hm.netBatch;
        for (let qm = 0; qm < dm;) {
          const mm = Dm.getUint32(qm, !0),
            cm = 65535 & mm,
            Xm = mm >>> 16,
            tm = qm + lm.cb,
            Cm = Bm < xm.length && Am[Bm] === qm;
          if (Cm && null !== Pm && void 0 !== Pm && Pm.joins(xm[Bm])) {
            const mm = Bm;
            let Lm = tm + (0, lm.Pe)(Xm);
            for (Bm++; Lm < dm && Bm < xm.length && Am[Bm] === Lm && Pm.joins(xm[Bm]);) Lm += lm.cb + (0, lm.Pe)(Dm.getUint32(Lm, !0) >>> 16), Bm++;
            const Fm = Bm;
            if (Pm.run((() => {
                for (let dm = mm; dm < Fm && !Um(); dm++) Hm.netEvent(xm[dm])
              })), Um()) return !1;
            Dm = this.eventView(), qm = Lm;
            continue
          }
          let nm = !1;
          if (Cm) Hm.netEvent(xm[Bm]), Bm++, nm = !0;
          else if (cm === lm.gb.LocalPlayerBound) {
            var Lm;
            if (Xm !== lm.Pb) throw Zm(cm, qm, Xm);
            null === (Lm = Hm.localPlayerBound) || void 0 === Lm || Lm.call(Hm, Dm.getInt32(tm, !0)), nm = !0
          } else if (cm === lm.gb.LocalHurt) {
            var Fm;
            if (Xm !== lm.Nb) throw Zm(cm, qm, Xm);
            null === (Fm = Hm.localHurt) || void 0 === Fm || Fm.call(Hm, Dm.getInt32(tm, !0), Dm.getFloat32(tm + 4, !0), Dm.getUint32(tm + 8, !0)), nm = !0
          } else if (cm === lm.gb.AttackHit) {
            var hm;
            if (Xm !== lm.k) throw Zm(cm, qm, Xm);
            const mm = Dm.getFloat32(tm, !0),
              Um = Dm.getFloat32(tm + 4, !0),
              dm = Dm.getFloat32(tm + 8, !0),
              xm = Dm.getUint32(tm + 12, !0);
            null === (hm = Hm.attackHit) || void 0 === hm || hm.call(Hm, mm, Um, dm, 0 !== (xm & lm.v.Crit), 0 !== (xm & lm.v.HitSelf))
          } else if (cm === lm.gb.PhysicsType) {
            var bm;
            if (Xm !== lm.vc) throw Zm(cm, qm, Xm);
            null === (bm = Hm.physicsType) || void 0 === bm || bm.call(Hm, Dm.getUint32(tm, !0), Dm.getInt32(tm + 4, !0)), nm = !0
          } else if (cm === lm.gb.VehicleEffect) {
            var am;
            const mm = jm(Dm, tm, Xm);
            if (null === mm) throw Zm(cm, qm, Xm);
            null === (am = Hm.vehicleEffect) || void 0 === am || am.call(Hm, mm.op, mm.name, mm.icon, mm.level, mm.durationMs), nm = !0
          } else if (cm === lm.gb.ZoomChanged) {
            var km;
            if (Xm !== lm.se) throw Zm(cm, qm, Xm);
            null === (km = Hm.zoomChanged) || void 0 === km || km.call(Hm, Dm.getFloat32(tm, !0), Dm.getUint8(tm + 4)), nm = !0
          } else if (cm === lm.gb.ZoomDisabled) {
            var Rm;
            if (0 !== Xm) throw Zm(cm, qm, Xm);
            null === (Rm = Hm.zoomDisabled) || void 0 === Rm || Rm.call(Hm), nm = !0
          } else if (cm === lm.gb.BhopDisabled) {
            var Im;
            if (0 !== Xm) throw Zm(cm, qm, Xm);
            null === (Im = Hm.bhopDisabled) || void 0 === Im || Im.call(Hm), nm = !0
          } else if (cm === lm.gb.GameCamera) {
            var sm;
            null === (sm = Hm.gameCamera) || void 0 === sm || sm.call(Hm, new Uint8Array(Dm.buffer, Dm.byteOffset + tm, Xm).slice()), nm = !0
          } else if (cm === Nm.s.ChunkSlot || cm === Nm.s.EntityInfoChanged);
          else if (cm >= pm && cm <= Mm) {
            if (this.audio && !this.audio.onAudioEvent(cm, Dm, tm, Xm)) throw Zm(cm, qm, Xm)
          } else if (cm >= Km && cm <= Qm) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(cm, Dm, tm, Xm)) throw Zm(cm, qm, Xm);
              nm = !0
            }
          } else if (cm >= Nm.ad && cm <= Nm.dd && cm !== lm.gb.EnvLighting) {
            if (!(0, Nm.Xd)(cm, Dm, tm, Xm, Hm)) throw Zm(cm, qm, Xm);
            nm = !0
          }
          if (nm) {
            if (Um()) return !1;
            Dm = this.eventView()
          }
          qm = tm + (0, lm.Pe)(Xm)
        }
        return !Um()
      }
      applyListener() {
        var mm;
        if (!this.audio) return;
        const Hm = Nm.x.audioViewPtr(this.apiView, 0),
          Um = this.memory().buffer;
        let dm = this.audioView;
        (null === (mm = dm) || void 0 === mm ? void 0 : mm.buffer) === Um && dm.byteOffset === Hm || (dm = (0, Im.d)(Um, Hm, Nm.B.BYTES, 8, "the audio view"), this.audioView = dm), dm && this.audio.applyListener(dm)
      }
      indexOf(mm) {
        return this.indexById.get("number" === typeof mm ? mm : +mm)
      }
      isLocal(mm) {
        return mm !== Nm.Rc && mm === Nm.x.localId(this.apiView, 0)
      }
      zN(mm) {
        const Hm = [0, 0, 0];
        return this.readPosition("number" === typeof mm ? mm : +mm, Hm) ? Hm : null
      }
      readPosition(mm, Hm) {
        const Um = this.apiView;
        if (void 0 !== this.indexById.get(mm) && this.isLocal(mm)) {
          for (let mm = 0; mm < 3; mm++) Hm[mm] = Nm.x.localPos(Um, 0, mm);
          return !0
        }
        return this.readDrawnPosition(mm, Hm)
      }
      readDrawnPosition(mm, Hm) {
        const Um = this.apiView,
          dm = this.indexById.get(mm);
        if (void 0 === dm || dm >= this.renderCapacity) return Hm[0] = Hm[1] = Hm[2] = NaN, !1;
        const xm = dm * sm;
        for (let Am = 0; Am < 3; Am++) Hm[Am] = this.render[xm + Am] + Nm.x.origin(Um, 0, Am);
        return !0
      }
      checkValid(mm) {
        return void 0 !== this.indexOf(mm)
      }
      isAlive(mm) {
        const Hm = this.indexOf(mm);
        if (void 0 === Hm) return null;
        if (this.ensureViews(), Hm >= this.renderCapacity) return null;
        const Um = this.vis[Hm];
        return 0 === Um ? null : 0 !== (Um & Nm.Td.Alive)
      }
      getEntityType(mm) {
        const Hm = this.indexOf(mm);
        return void 0 === Hm ? this.isLocal("number" === typeof mm ? mm : +mm) ? "Player" : null : Xm(this.kinds[Hm])
      }
      spawned(mm, Hm, Um) {
        if (Hm >= 1048576) throw new Im.b(`entity ${mm} spawned at index ${Hm}`);
        this.ensureIndex(Hm), this.serverIds[Hm] === mm && null !== this.idStr[Hm] || (this.idStr[Hm] = String(mm)), this.serverIds[Hm] = mm, this.kinds[Hm] = Um, this.indexById.set(mm, Hm)
      }
      despawned(mm, Hm) {
        let Um = !1;
        return this.indexById.get(mm) === Hm && (this.indexById.delete(mm), Um = !0), Hm < this.serverIds.length && this.serverIds[Hm] === mm && (this.serverIds[Hm] = Nm.Rc, this.kinds[Hm] = 0, this.idStr[Hm] = null), Um
      }
      ensureIndex(mm) {
        const Hm = this.serverIds.length;
        if (mm < Hm) return;
        let Um = 2 * Hm;
        for (; Um <= mm;) Um *= 2;
        const dm = new Int32Array(Um).fill(Nm.Rc);
        dm.set(this.serverIds), this.serverIds = dm;
        const xm = new Uint16Array(Um);
        xm.set(this.kinds), this.kinds = xm;
        for (let Am = Hm; Am < Um; Am++) this.idStr.push(null)
      }
      eventView() {
        const mm = this.memory().buffer;
        return mm !== this.eventsBuffer && (this.eventsBuffer = mm, this.events = new DataView(mm, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const mm = this.memory().buffer;
        this.buffer = mm, this.viewPtr < 0 && (this.viewPtr = this.core.RY()), this.view = new DataView(mm, this.viewPtr, Nm.x.BYTES), this.rereadDirectory()
      }
    }

    function cm(mm) {
      return mm >>> Nm.e === Nm.t.Item
    }

    function Xm(mm) {
      var Hm, Um;
      const dm = mm & Nm.f;
      switch (mm >>> Nm.e) {
        case Nm.t.Lifeform:
          return null !== (Hm = bm.j[dm]) && void 0 !== Hm ? Hm : null;
        case Nm.t.Throwable:
          return null !== (Um = Rm[dm]) && void 0 !== Um ? Um : null;
        case Nm.t.Mesh:
          return "Mesh";
        case Nm.t.Audio:
          return "AudioEntity";
        case Nm.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const tm = new TextDecoder;

    function jm(mm, Hm, Um) {
      if (Um < lm.Ud.HEAD_BYTES) return null;
      const dm = mm.getUint32(Hm, !0),
        xm = mm.getUint32(Hm + 20, !0),
        Am = mm.getUint32(Hm + 24, !0),
        Dm = lm.Ud.HEAD_BYTES + (0, lm.Pe)(xm);
      if (dm !== lm.Ud.UPDATE && dm !== lm.Ud.REMOVE || xm > Um || Dm + Am > Um) return null;
      const Bm = (Um, dm) => tm.decode(new Uint8Array(mm.buffer, mm.byteOffset + Hm + Um, dm)),
        Pm = mm.getFloat64(Hm + 12, !0);
      return {
        op: dm,
        level: mm.getFloat64(Hm + 4, !0),
        durationMs: Number.isNaN(Pm) ? null : Pm,
        name: Bm(lm.Ud.HEAD_BYTES, xm),
        icon: Bm(Dm, Am)
      }
    }

    function Zm(mm, Hm, Um) {
      return new Im.b(`event ${mm} at ${Hm} of ${Um} bytes`)
    }
    var Cm = Um(43418),
      nm = Um(780),
      om = Um(44815);
    var zm = Um(14238),
      Jm = Um(43282),
      um = Um(2719),
      Tm = Um(13597),
      em = Um(45136),
      Sm = Um(2658),
      rm = Um(43187);
    const gm = ["linear", "easeIn", "easeOut", "easeInOut"],
      ym = ["feet", "eye"],
      Em = ["movement", "camera", "cursor"],
      Vm = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function Wm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (mm === Hm || Number.isNaN(mm) && Number.isNaN(Hm)) return !0;
      if ("object" !== typeof mm || "object" !== typeof Hm || null === mm || null === Hm || Array.isArray(mm) !== Array.isArray(Hm)) return !1;
      const dm = mm,
        xm = Hm;
      for (const Am of new Set([...Object.keys(dm), ...Object.keys(xm)]))
        if (!Um.includes(Am) && !Wm(dm[Am], xm[Am])) return !1;
      return !0
    }
    const Om = 1e4,
      fm = 10,
      Gm = 120,
      wm = 128,
      Ym = 5e3,
      im = 1e4,
      mH = 5e3,
      HH = 200,
      UH = 333,
      dH = 180,
      xH = 64,
      AH = 6e5,
      DH = 64,
      BH = 128,
      PH = 360,
      LH = 90,
      FH = 1e6,
      hH = 1e-6,
      bH = -1,
      aH = 2,
      kH = "#000000";
    var RH = Um(43457);

    function lH(mm, Hm, Um, dm) {
      if (!(dm > 0)) return Hm;
      const xm = Hm > mm ? Math.min(Hm, mm + Um / dm) : Math.max(Hm, mm - Um / dm);
      return Math.abs(Hm - xm) < 1e-9 ? Hm : xm
    }
    class IH {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.vN = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: kH,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(mm) {
        !this.isGoingOut() && this.sinceTurnMs < UH ? this.waiting = {
          turn: "out",
          transition: mm
        } : (this.waiting = null, this.startOut(mm))
      }
      fadeIn(mm) {
        this.isGoingOut() ? this.sinceTurnMs < UH ? this.waiting = {
          turn: "in",
          minMs: mm
        } : (this.waiting = null, this.startIn(mm)) : this.waiting = null
      }
      advance(mm) {
        const Hm = this.waiting;
        if (null === Hm) return this.step(mm);
        const Um = UH - this.sinceTurnMs;
        if (Um > mm) return this.step(mm);
        const dm = this.step(Um);
        return this.waiting = null, "out" === Hm.turn ? this.startOut(Hm.transition) : this.startIn(Hm.minMs), this.step(mm - Um) || dm
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(mm) {
        ("in" === this.phase || null === this.phase && this.clearMs < UH) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = mm.colour), this.outMs = mm.outMs, this.holdMs = mm.holdMs, this.inMs = mm.inMs
      }
      startIn(mm) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(mm, this.inMs)
      }
      step(mm) {
        const Hm = this.screen;
        this.sinceTurnMs += mm, null === this.phase && (this.clearMs += mm);
        let Um = !1,
          dm = mm;
        if ("out" === this.phase) {
          const xm = (1 - Hm.alpha) * this.outMs;
          if (Hm.alpha = lH(Hm.alpha, 1, mm, this.outMs), Hm.alpha < 1) return !1;
          this.phase = "hold", this.vN = 0, dm = Math.max(0, mm - xm), Um = !0
        }
        let xm = mm;
        if ("hold" === this.phase) {
          this.vN += dm;
          const mm = Math.min(this.vN - this.holdMs, this.sinceTurnMs - UH);
          if (mm < 0 || Um) return Um;
          this.phase = "in", this.sinceTurnMs = mm, xm = mm
        }
        return "in" === this.phase && (Hm.alpha = lH(Hm.alpha, 0, xm, this.inMs), Hm.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Um
      }
    }
    const NH = {
      RJ: 0,
      QJ: 0
    };

    function sH(mm, Hm) {
      return Hm[0] = mm[0], Hm[1] = mm[1], Hm[2] = mm[2], Hm
    }

    function pH(mm, Hm) {
      return sH(mm.position, Hm.position), Hm.heading = mm.heading, Hm.pitch = mm.pitch, Hm.fov = mm.fov, Hm
    }

    function MH(mm, Hm) {
      return Array.isArray(mm) && mm.length === Hm && mm.every(Number.isFinite)
    }

    function KH(mm) {
      return MH(mm.position, 3) && Number.isFinite(mm.heading) && Number.isFinite(mm.pitch) && Number.isFinite(mm.fov)
    }
    const QH = gm,
      qH = Em,
      cH = ym;

    function vH(mm, Hm, Um, dm) {
      return Number.isFinite(mm) ? Math.min(Um, Math.max(Hm, mm)) : dm
    }

    function XH(mm, Hm, Um) {
      return void 0 !== mm && Number.isFinite(mm) ? Math.min(Um, Math.max(Hm, mm)) : void 0
    }

    function tH(mm) {
      const Hm = FH;
      return [Math.min(Hm, Math.max(-Hm, mm[0])), Math.min(Hm, Math.max(-Hm, mm[1])), Math.min(Hm, Math.max(-Hm, mm[2]))]
    }

    function jH(mm) {
      return "string" === typeof mm ? mm : MH(mm, 3) ? tH(mm) : void 0
    }
    const ZH = new RegExp("^-[1-9][0-9]*$");

    function CH(mm) {
      return "string" === typeof mm && ZH.test(mm)
    }

    function nH(mm) {
      const Hm = [];
      if (!Array.isArray(mm)) return Hm;
      for (const Um of mm.slice(0, DH)) {
        const mm = jH(Um);
        void 0 === mm || "string" === typeof mm && !CH(mm) || Hm.push(mm)
      }
      return Hm
    }

    function oH(mm) {
      if (!MH(mm, 3)) return;
      const Hm = Math.max(Math.abs(mm[0]), Math.abs(mm[1]), Math.abs(mm[2])),
        Um = Math.hypot(mm[0] / Hm, mm[1] / Hm, mm[2] / Hm);
      return 0 === Hm || Hm * Um < hH ? void 0 : [mm[0] / Hm / Um, mm[1] / Hm / Um, mm[2] / Hm / Um]
    }

    function zH(mm) {
      if (void 0 !== mm) return "string" === typeof mm ? QH.includes(mm) ? mm : void 0 : MH(mm, 4) ? [vH(mm[0], 0, 1, 0), vH(mm[1], bH, aH, 0), vH(mm[2], 0, 1, 1), vH(mm[3], bH, aH, 1)] : "linear"
    }

    function JH(mm) {
      if (mm) return {
        maxYaw: vH(mm.maxYaw, 0, dH, 0),
        maxPitch: vH(mm.maxPitch, 0, dH, 0),
        returnMs: XH(mm.returnMs, 0, im)
      }
    }
    const uH = new RegExp("^#[0-9a-fA-F]{6}$");

    function TH(mm) {
      var Hm;
      if ("object" !== typeof mm || null === mm) return;
      const Um = mH,
        dm = HH;
      return {
        colour: "string" === typeof mm.colour && uH.test(mm.colour) ? mm.colour : kH,
        outMs: vH(mm.outMs, dm, Um, dm),
        holdMs: vH(null !== (Hm = mm.holdMs) && void 0 !== Hm ? Hm : 0, 0, Um, 0),
        inMs: vH(mm.inMs, dm, Um, dm)
      }
    }

    function eH(mm) {
      return !0 === mm || void 0
    }

    function SH(mm) {
      if ("object" !== typeof mm || null === mm) return !1;
      const Hm = mm.lookAt;
      return Number.isFinite(mm.timeMs) && MH(mm.position, 3) && (void 0 === Hm || "string" === typeof Hm || MH(Hm, 3))
    }

    function rH(mm) {
      return {
        ...mm,
        timeMs: vH(mm.timeMs, 0, AH, 0),
        position: tH(mm.position),
        lookAt: jH(mm.lookAt),
        lookDirection: oH(mm.lookDirection),
        fov: XH(mm.fov, fm, Gm),
        easing: zH(mm.easing)
      }
    }

    function gH(mm) {
      const Hm = [];
      if (!Array.isArray(mm)) return Hm;
      for (const Um of mm.slice(0, xH)) {
        if (!SH(Um)) continue;
        const mm = rH(Um);
        (0 === Hm.length || mm.timeMs > Hm[Hm.length - 1].timeMs) && Hm.push(mm)
      }
      return Hm
    }
    var yH = Um(43466),
      EH = Um(4764);

    function VH(mm, Hm) {
      for (let Um = 0; Um < Hm.length; Um++) Hm[Um] = mm[Um]
    }

    function WH(mm, Hm) {
      var Um;
      return null !== (Um = mm.fov) && void 0 !== Um ? Um : Hm.getDefaultFov()
    }

    function OH(mm, Hm, Um, dm, xm) {
      const Am = 2 / dm,
        Dm = Math.exp(-Am * xm);
      for (let Bm = 0; Bm < mm.length; Bm++) {
        const dm = mm[Bm] - Um[Bm],
          Pm = (Hm[Bm] + Am * dm) * xm;
        mm[Bm] = Um[Bm] + (dm + Pm) * Dm, Hm[Bm] = (Hm[Bm] - Am * Pm) * Dm
      }
    }
    class fH {
      constructor(mm, Hm, Um, dm) {
        var xm, Am, Dm, Bm, Pm;
        this.settings = mm, this.Ib = Hm, this.targets = Um, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.wZ = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, rm.u)((0, Sm.i)(null !== (xm = mm.viewHeading) && void 0 !== xm ? xm : 0)),
          pitch: (0, rm.j)((0, Sm.i)(null !== (Am = mm.viewElevation) && void 0 !== Am ? Am : 45))
        }, this.closestDistance = null !== (Dm = mm.closestDistance) && void 0 !== Dm ? Dm : Math.min(6, null !== (Bm = mm.furthestDistance) && void 0 !== Bm ? Bm : 1 / 0), this.furthestDistance = null !== (Pm = mm.furthestDistance) && void 0 !== Pm ? Pm : Math.max(64, this.closestDistance);
        const Lm = (0, rm.i)(this.base.heading, this.base.pitch, this.forward),
          Fm = dm.position,
          hm = this.closestDistance;
        this.goal = [Fm[0] + Lm[0] * hm, Fm[1] + Lm[1] * hm, Fm[2] + Lm[2] * hm, hm, this.base.heading, this.base.pitch]
      }
      update(mm, Hm, Um) {
        var dm, xm;
        this.placeGoal(null !== (dm = this.settings.fov) && void 0 !== dm ? dm : this.Ib.getBaseFov()), this.goal[4] = (0, rm.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Am = null !== (xm = this.settings.smoothMs) && void 0 !== xm ? xm : 400;
        !this.started || Am < 1 ? (VH(this.goal, this.smoothed), this.wZ.fill(0), this.started = !0) : OH(this.smoothed, this.wZ, this.goal, Am, mm), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, rm.j)(this.smoothed[5]), Hm.apply(this.angles, Um);
        const Dm = (0, rm.i)(Um.heading, Um.pitch, this.forward);
        for (let Bm = 0; Bm < 3; Bm++) Um.position[Bm] = this.smoothed[Bm] - Dm[Bm] * this.smoothed[3];
        Um.fov = WH(this.settings, this.Ib)
      }
      continueFrom(mm) {
        mm instanceof fH && (VH(mm.goal, this.goal), VH(mm.smoothed, this.smoothed), VH(mm.wZ, this.wZ), this.framedTargets = mm.framedTargets, this.started = mm.started)
      }
      reset() {
        this.wZ.fill(0), this.started = !1
      }
      placeGoal(mm) {
        var Hm;
        let Um = 0;
        for (const Lm of this.settings.targets) {
          const mm = this.targets.currentAimPoint(Lm);
          mm && sH(mm, this.pointAt(Um++))
        }
        if (Um > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const mm = this.targets.aimPoint(this.Ib.localPlayerId);
          mm && sH(mm, this.pointAt(Um++))
        }
        const dm = this.goal;
        if (0 === Um) return void(dm[3] = this.withinDistances(dm[3]));
        for (let Lm = 0; Lm < 3; Lm++) {
          let mm = 1 / 0,
            Hm = -1 / 0;
          for (let dm = 0; dm < Um; dm++) mm = Math.min(mm, this.points[dm][Lm]), Hm = Math.max(Hm, this.points[dm][Lm]);
          dm[Lm] = (mm + Hm) / 2
        }
        let xm = 0;
        for (let Lm = 0; Lm < Um; Lm++) {
          const mm = this.points[Lm];
          xm = Math.max(xm, Math.hypot(mm[0] - dm[0], mm[1] - dm[1], mm[2] - dm[2]))
        }
        const Am = Math.tan((0, Sm.i)(mm) / 2),
          Dm = Math.atan(Am * (!0 === this.settings.letterbox ? EH.d : 1)),
          Bm = Math.atan(Am * this.Ib.getAspectRatio()),
          Pm = (xm + (null !== (Hm = this.settings.padding) && void 0 !== Hm ? Hm : 2)) / Math.sin(Math.min(Dm, Bm));
        dm[3] = this.withinDistances(Pm)
      }
      withinDistances(mm) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, mm))
      }
      pointAt(mm) {
        return mm === this.points.length && this.points.push([0, 0, 0]), this.points[mm]
      }
    }
    class GH {
      constructor(mm) {
        this.limits = mm, this.yawOffset = 0, this.pitchOffset = 0, this.vy = 0, this.pointedAt = null
      }
      continueFrom(mm) {
        this.limits && (this.yawOffset = mm.yawOffset, this.pitchOffset = mm.pitchOffset, this.vy = mm.vy)
      }
      update(mm, Hm) {
        const Um = this.limits;
        if (!Um) return;
        const dm = Number.isFinite(Hm.RJ) ? Hm.RJ : 0,
          xm = Number.isFinite(Hm.QJ) ? Hm.QJ : 0;
        if (Hm.pointedAt) this.vy = 0, this.pointedAt = {
          heading: Hm.pointedAt.heading,
          pitch: Hm.pointedAt.pitch
        };
        else if (0 !== dm || 0 !== xm) this.vy = 0, this.yawOffset += dm, this.pitchOffset += xm;
        else {
          const Hm = Math.max(0, this.vy + mm - 200) - Math.max(0, this.vy - 200);
          if (this.vy += mm, void 0 !== Um.returnMs && Hm > 0) {
            const mm = Um.returnMs > 0 ? Math.exp(-3 * Hm / Um.returnMs) : 0;
            this.yawOffset *= mm, this.pitchOffset *= mm
          }
        }
        this.clampOffsets(Um)
      }
      clampOffsets(mm) {
        if (mm.maxYaw >= 180) this.yawOffset = (0, rm.x)(0, this.yawOffset);
        else {
          const Hm = (0, Sm.i)(mm.maxYaw);
          this.yawOffset = Math.max(-Hm, Math.min(Hm, this.yawOffset))
        }
        const Hm = (0, Sm.i)(mm.maxPitch);
        this.pitchOffset = Math.max(-Hm, Math.min(Hm, this.pitchOffset))
      }
      apply(mm, Hm) {
        this.pointedAt && this.limits && (this.yawOffset = (0, rm.x)(mm.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - mm.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Um = (0, rm.j)(mm.pitch + this.pitchOffset);
        this.pitchOffset = Um - mm.pitch, Hm.heading = (0, rm.u)(mm.heading + this.yawOffset), Hm.pitch = Um
      }
      unapply(mm, Hm) {
        Hm.heading = (0, rm.u)(mm.heading - this.yawOffset), Hm.pitch = (0, rm.j)(mm.pitch - this.pitchOffset)
      }
    }
    const wH = 1e-6;

    function YH(mm) {
      return Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1] + mm[2] * mm[2])
    }

    function iH(mm, Hm, Um, dm, xm) {
      const Am = xm * xm,
        Dm = Am * xm;
      return (2 * Dm - 3 * Am + 1) * mm + (Dm - 2 * Am + xm) * Hm + (-2 * Dm + 3 * Am) * Um + (Dm - Am) * dm
    }

    function mU(mm, Hm, Um, dm, xm) {
      const Am = xm * xm;
      return (6 * Am - 6 * xm) * mm + (3 * Am - 4 * xm + 1) * Hm + (-6 * Am + 6 * xm) * Um + (3 * Am - 2 * xm) * dm
    }

    function HU(mm, Hm) {
      const Um = Hm[0] - mm[0],
        dm = Hm[1] - mm[1],
        xm = Hm[2] - mm[2];
      return Math.sqrt(Um * Um + dm * dm + xm * xm)
    }

    function UU(mm, Hm, Um, dm, xm, Am) {
      for (let Dm = 0; Dm < 3; Dm++) Am[Dm] = xm ? mm[Dm] * dm : Um[Dm] - Hm[Dm];
      return xm && function(mm, Hm) {
        const Um = YH(mm);
        if (Um > Hm) {
          const dm = Hm / Um;
          mm[0] *= dm, mm[1] *= dm, mm[2] *= dm
        }
      }(Am, 3 * HU(Hm, Um)), Am
    }

    function dU(mm, Hm, Um, dm) {
      for (let xm = 0; xm < 3; xm++) dm[xm] = 6 * (Hm[xm] - mm[xm]) - 2 * Um[xm];
      if (YH(dm) < wH)
        for (let xm = 0; xm < 3; xm++) dm[xm] = Hm[xm] - mm[xm];
      return dm
    }

    function xU(mm, Hm) {
      return [2 * Hm[0] - mm[0], 2 * Hm[1] - mm[1], 2 * Hm[2] - mm[2]]
    }

    function AU(mm, Hm, Um, dm, xm, Am, Dm) {
      if (!Am && !Dm) return 0;
      const Bm = Am ? mm : 2 * Hm - Um,
        Pm = Dm ? Um : 2 * Hm - mm,
        Lm = Am ? dm : xm,
        Fm = Dm ? xm : dm,
        hm = (Hm - Bm) / Lm,
        bm = (Pm - Hm) / Fm;
      if (hm * bm <= 0) return 0;
      const am = (Pm - Bm) / (Lm + Fm),
        km = 3 * Math.min(Math.abs(hm), Math.abs(bm));
      return Math.max(-km, Math.min(km, am))
    }

    function DU(mm, Hm, Um, dm, xm, Am, Dm) {
      const {
        u: Bm,
        segmentMs: Pm
      } = mm;
      if (!mm.curved) return Um + (dm - Um) * Bm;
      return iH(Um, AU(Hm, Um, dm, mm.beforeMs, Pm, Am, !0) * Pm, dm, AU(Um, dm, xm, Pm, mm.afterMs, !0, Dm) * Pm, Bm)
    }

    function BU(mm) {
      return Math.abs(mm.pitch) >= rm.d
    }
    class PU {
      constructor(mm, Hm, Um, dm, xm) {
        this.nodes = mm, this.prevNodes = Um, this.nextNodes = dm, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = mm.map(((mm, Um) => this.nodeTangent(Hm, xm, Um)))
      }
      sample(mm, Hm, Um) {
        const {
          index: dm,
          toIndex: xm,
          segmentMs: Am,
          curved: Dm
        } = mm, Bm = this.fromAngles, Pm = this.toAngles, Lm = this.nodeAngles(dm, Um.position, Hm, Bm), Fm = this.nodeAngles(xm, Um.position, Hm, Pm);
        if (Am > 0 && "aim" !== Lm && "aim" !== Fm && this.liveTangent(mm, Bm)) return Um.heading = (0, rm.u)(Bm.heading), void(Um.pitch = Bm.pitch);
        if ("none" === Lm && "none" === Fm) return;
        !Dm && Am > 0 && ("tangent" === Lm && this.liveTangent(mm, Bm), "tangent" === Fm && this.liveTangent(mm, Pm)), "none" === Lm ? (0, rm.m)(Pm, Bm) : "none" === Fm && (0, rm.m)(Bm, Pm);
        const hm = Dm && mm.beforeIndex >= 0 && "none" !== this.nodeAngles(mm.beforeIndex, Um.position, Hm, this.beforeAngles),
          bm = Dm && mm.afterIndex >= 0 && "none" !== this.nodeAngles(mm.afterIndex, Um.position, Hm, this.afterAngles),
          am = (0, rm.B)(Bm.heading, Pm.heading),
          km = DU(mm, hm ? (0, rm.B)(Bm.heading, this.beforeAngles.heading) : 0, Bm.heading, am, bm ? (0, rm.B)(am, this.afterAngles.heading) : 0, hm, bm);
        Um.heading = (0, rm.u)(km), Um.pitch = (0, rm.j)(DU(mm, this.beforeAngles.pitch, Bm.pitch, Pm.pitch, this.afterAngles.pitch, hm, bm))
      }
      nodeAngles(mm, Hm, Um, dm) {
        const xm = this.rawNodeAngles(mm, Hm, Um, dm);
        return "none" !== xm && BU(dm) && !this.borrowHeading(this.prevNodes[mm], Hm, Um, dm) && this.borrowHeading(this.nextNodes[mm], Hm, Um, dm), xm
      }
      borrowHeading(mm, Hm, Um, dm) {
        const xm = this.borrowedAngles;
        return !(mm < 0 || "none" === this.rawNodeAngles(mm, Hm, Um, xm) || BU(xm)) && (dm.heading = xm.heading, !0)
      }
      rawNodeAngles(mm, Hm, Um, dm) {
        const xm = this.nodes[mm].keyframe;
        if (xm.lookDirection) return (0, rm.q)(xm.lookDirection, dm), "aim";
        if (void 0 !== xm.lookAt) {
          const mm = Um(xm.lookAt);
          if (mm) return (0, rm.t)(Hm, mm, dm), "aim"
        }
        const Am = this.tangents[mm];
        return Am ? ((0, rm.m)(Am, dm), "tangent") : "none"
      }
      liveTangent(mm, Hm) {
        const Um = this.nodes[mm.index].position,
          dm = this.nodes[mm.toIndex].position,
          xm = this.derivative;
        for (let Am = 0; Am < 3; Am++) xm[Am] = mU(Um[Am], mm.fromTangent[Am], dm[Am], mm.toTangent[Am], mm.u);
        return YH(xm) > 1e-9 ? ((0, rm.q)(xm, Hm), !0) : !(HU(Um, dm) < wH) && ((0, rm.q)(dU(Um, dm, mm.u < .5 ? mm.toTangent : mm.fromTangent, xm), Hm), !0)
      }
      nodeTangent(mm, Hm, Um) {
        var dm;
        const xm = mm[Um];
        if (YH(xm) > 1e-9) return (0, rm.q)(xm, {
          heading: 0,
          pitch: 0
        });
        const Am = null !== (dm = this.restDirectionTo(Um, Um + 1, mm, Hm)) && void 0 !== dm ? dm : this.restDirectionTo(Um, Um - 1, mm, Hm);
        return Am ? (0, rm.q)(Am, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(mm, Hm, Um, dm) {
        const xm = this.nodes[mm],
          Am = this.nodes[Hm];
        if (!Am || HU(xm.position, Am.position) < wH) return null;
        const [Dm, Bm] = Hm > mm ? [xm, Am] : [Am, xm], Pm = UU(Um[Hm], Dm.position, Bm.position, Bm.timeMs - Dm.timeMs, dm, [0, 0, 0]);
        return dU(Dm.position, Bm.position, Pm, [0, 0, 0])
      }
    }

    function LU(mm, Hm) {
      const Um = mm.lookDirection || Hm.lookDirection ? function(mm, Hm) {
        if (!mm || !Hm) return mm === Hm;
        const Um = YH(mm),
          dm = YH(Hm);
        return Math.hypot(mm[0] / Um - Hm[0] / dm, mm[1] / Um - Hm[1] / dm, mm[2] / Um - Hm[2] / dm) < wH
      }(mm.lookDirection, Hm.lookDirection) : (dm = mm.lookAt, xm = Hm.lookAt, "object" !== typeof dm || "object" !== typeof xm ? dm === xm : HU(dm, xm) < wH);
      var dm, xm;
      return HU(mm.position, Hm.position) < wH && mm.fov === Hm.fov && Um
    }
    class FU {
      constructor(mm, Hm, Um) {
        if (this.smooth = Hm, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
        for (let Dm = 1; Dm < mm.length; Dm++)
          if (!(mm[Dm].timeMs > mm[Dm - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = mm.map((mm => {
          var Hm;
          return {
            timeMs: mm.timeMs,
            position: [...mm.position],
            keyframe: mm,
            easing: (0, RH.p)(null !== (Hm = mm.easing) && void 0 !== Hm ? Hm : "linear")
          }
        }));
        const dm = this.nodes[0],
          xm = this.nodes[this.nodes.length - 1],
          Am = Um && this.nodes.length > 1;
        Am && !LU(dm.keyframe, xm.keyframe) && this.nodes.push({
          ...dm,
          timeMs: xm.timeMs + (xm.timeMs - dm.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Am ? this.nodes[this.nodes.length - 1].timeMs - dm.timeMs : 0, this.prevNodes = this.nodes.map(((mm, Hm) => this.neighbour(Hm, -1))), this.nextNodes = this.nodes.map(((mm, Hm) => this.neighbour(Hm, 1))), this.prevGaps = this.prevNodes.map(((mm, Hm) => mm >= 0 ? this.gapMs(Hm, -1) : 0)), this.nextGaps = this.nextNodes.map(((mm, Hm) => mm >= 0 ? this.gapMs(Hm, 1) : 0)), this.velocities = this.nodes.map(((mm, Hm) => {
          const Um = this.prevNodes[Hm],
            dm = this.nextNodes[Hm];
          return function(mm, Hm, Um, dm, xm, Am) {
            if (Am[0] = 0, Am[1] = 0, Am[2] = 0, !mm && !Um) return Am;
            const Dm = null !== mm && void 0 !== mm ? mm : xU(null !== Um && void 0 !== Um ? Um : Hm, Hm),
              Bm = null !== Um && void 0 !== Um ? Um : xU(null !== mm && void 0 !== mm ? mm : Hm, Hm),
              Pm = mm ? dm : xm,
              Lm = Um ? xm : dm,
              Fm = HU(Dm, Hm),
              hm = HU(Hm, Bm);
            if (Fm < wH || hm < wH) return Am;
            const bm = Math.sqrt(Fm),
              am = Math.sqrt(hm),
              km = (bm + am) / (Pm + Lm);
            for (let Rm = 0; Rm < 3; Rm++) {
              const mm = (Hm[Rm] - Dm[Rm]) / bm - (Bm[Rm] - Dm[Rm]) / (bm + am) + (Bm[Rm] - Hm[Rm]) / am;
              Am[Rm] = mm * km
            }
            return Am
          }(Um >= 0 ? this.nodes[Um].position : null, mm.position, dm >= 0 ? this.nodes[dm].position : null, this.prevGaps[Hm], this.nextGaps[Hm], [0, 0, 0])
        })), this.aim = new PU(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Hm)
      }
      sample(mm, Hm, Um, dm) {
        const xm = this.findSegment(this.pathTime(mm));
        this.samplePosition(xm, dm.position), this.aim.sample(xm, Hm, dm);
        const {
          beforeIndex: Am,
          afterIndex: Dm
        } = xm;
        dm.fov = DU(xm, Am >= 0 ? this.fovAt(Am, Um) : 0, this.fovAt(xm.index, Um), this.fovAt(xm.toIndex, Um), Dm >= 0 ? this.fovAt(Dm, Um) : 0, Am >= 0, Dm >= 0)
      }
      pathTime(mm) {
        const Hm = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || mm <= Hm) return mm;
        const Um = mm - Hm;
        return Hm + Um - this.loopMs * Math.floor(Um / this.loopMs)
      }
      findSegment(mm) {
        const Hm = this.nodes,
          Um = this.segment;
        let dm = Um.index;
        for (mm < Hm[dm].timeMs && (dm = 0); dm < Hm.length - 2 && Hm[dm + 1].timeMs <= mm;) dm++;
        const xm = Math.min(dm + 1, Hm.length - 1),
          Am = Hm[xm].timeMs - Hm[dm].timeMs;
        return Um.index = dm, Um.toIndex = xm, Um.segmentMs = Am, Um.u = Am > 0 ? (0, RH.n)((mm - Hm[dm].timeMs) / Am, Hm[dm].easing) : 1, Um.curved = this.smooth && Am > 0, Um.beforeIndex = this.prevNodes[dm], Um.afterIndex = this.nextNodes[xm], Um.beforeMs = this.prevGaps[dm], Um.afterMs = this.nextGaps[xm], Um
      }
      samplePosition(mm, Hm) {
        const {
          fromTangent: Um,
          toTangent: dm,
          curved: xm
        } = mm, Am = this.nodes[mm.index].position, Dm = this.nodes[mm.toIndex].position;
        UU(this.velocities[mm.index], Am, Dm, mm.segmentMs, xm, Um), UU(this.velocities[mm.toIndex], Am, Dm, mm.segmentMs, xm, dm);
        const Bm = mm.u;
        for (let Pm = 0; Pm < 3; Pm++) Hm[Pm] = xm ? iH(Am[Pm], Um[Pm], Dm[Pm], dm[Pm], Bm) : Am[Pm] + (Dm[Pm] - Am[Pm]) * Bm
      }
      fovAt(mm, Hm) {
        var Um;
        return null !== (Um = this.nodes[mm].keyframe.fov) && void 0 !== Um ? Um : Hm
      }
      neighbour(mm, Hm) {
        const Um = this.nodes.length - 1,
          dm = mm + Hm;
        return dm >= 0 && dm <= Um ? dm : this.loopMs <= 0 || Um < 2 ? -1 : dm < 0 ? Um - 1 : 1
      }
      gapMs(mm, Hm) {
        const Um = this.nodes.length - 1;
        if (1 === Hm) {
          const Hm = mm === Um ? 0 : mm;
          return this.nodes[Hm + 1].timeMs - this.nodes[Hm].timeMs
        }
        const dm = 0 === mm ? Um : mm;
        return this.nodes[dm].timeMs - this.nodes[dm - 1].timeMs
      }
    }

    function hU(mm, Hm, Um) {
      return null !== Um && Number.isFinite(Um) ? (mm.set(Hm, Um), Um) : mm.get(Hm)
    }
    class bU {
      constructor(mm) {
        this.Ib = mm, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Hm => mm.getEntityPosition(Hm), this.readAimPoint = Hm => mm.getEntityAimPoint(Hm)
      }
      aimPoint(mm) {
        return "string" !== typeof mm ? MH(mm, 3) ? mm : null : this.resolve(mm, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(mm) {
        const Hm = "string" === typeof mm ? this.Ib.getEntityAimPoint(mm) : mm;
        return Hm && MH(Hm, 3) ? Hm : null
      }
      feetPosition(mm) {
        return this.resolve(mm, this.readFeet, this.lastFeet)
      }
      heading(mm) {
        const Hm = hU(this.lastHeadings, mm, this.Ib.getEntityHeading(mm));
        return void 0 !== Hm ? Hm : mm === this.Ib.localPlayerId ? 0 : this.heading(this.Ib.localPlayerId)
      }
      pitch(mm) {
        var Hm;
        return null !== (Hm = hU(this.lastPitches, mm, this.Ib.getEntityPitch(mm))) && void 0 !== Hm ? Hm : 0
      }
      lookHeading(mm) {
        var Hm;
        return null !== (Hm = hU(this.lastLookHeadings, mm, this.Ib.getEntityLookHeading(mm))) && void 0 !== Hm ? Hm : this.heading(mm)
      }
      resolve(mm, Hm, Um) {
        const dm = Hm(mm);
        let xm = Um.get(mm);
        return dm && MH(dm, 3) ? (xm || (xm = [0, 0, 0], Um.set(mm, xm)), xm[0] = dm[0], xm[1] = dm[1], xm[2] = dm[2], xm) : xm || (mm === this.Ib.localPlayerId ? null : this.resolve(this.Ib.localPlayerId, Hm, Um))
      }
    }
    const aU = 20 * Math.PI / 180,
      kU = Math.cos(aU);
    class RU {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(mm, Hm, Um, dm) {
        this.advance(dm);
        const xm = this.slice;
        mm < Hm && (mm < this.nearest[xm] || !this.holdsAlong(xm, Um)) && (this.nearest[xm] = mm, this.nearestDir.set(Um, 3 * xm));
        let Am = Math.min(mm, Hm);
        for (let Pm = 0; Pm < 8; Pm++) this.nearest[Pm] < Am && this.holdsAlong(Pm, Um) && (Am = this.nearest[Pm]);
        const Dm = this.distance,
          Bm = Dm < 0 || Am <= Dm ? Am : Am + (Dm - Am) * Math.exp(-dm / 150);
        return Hm - Bm < .001 ? (this.reset(), Hm) : (this.distance = Bm, Bm)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      LHm(mm) {
        this.distance = mm.distance, this.nearest.set(mm.nearest), this.nearestDir.set(mm.nearestDir), this.slice = mm.slice, this.sliceLeftMs = mm.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(mm, Hm) {
        const Um = 3 * mm;
        return Hm[0] * this.nearestDir[Um] + Hm[1] * this.nearestDir[Um + 1] + Hm[2] * this.nearestDir[Um + 2] >= kU
      }
      advance(mm) {
        if (mm >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= mm; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function lU(mm) {
      return {
        heading: mm.heading,
        pitch: mm.pitch
      }
    }

    function IU(mm, Hm) {
      Number.isFinite(mm.heading) && Number.isFinite(mm.pitch) || (0, rm.m)(Hm, mm)
    }

    function NU(mm, Hm, Um, dm, xm) {
      if (Hm) return void(0, rm.q)(Hm, xm);
      const Am = dm.aimPoint(Um);
      Am && (0, rm.t)(mm, Am, xm)
    }
    class sU {
      constructor(mm, Hm, Um, dm) {
        this.settings = mm, this.Ib = Hm, this.targets = Um, this.base = void 0, this.base = lU(dm)
      }
      update(mm, Hm, Um) {
        var dm;
        const xm = this.settings;
        sH(xm.position, Um.position), NU(xm.position, xm.lookDirection, null !== (dm = xm.lookAt) && void 0 !== dm ? dm : this.Ib.localPlayerId, this.targets, this.base), Hm.apply(this.base, Um), Um.fov = WH(xm, this.Ib)
      }
      continueFrom(mm) {
        mm instanceof sU && (0, rm.m)(mm.base, this.base)
      }
      reset(mm) {
        IU(this.base, mm)
      }
    }
    class pU {
      constructor(mm, Hm, Um, dm) {
        this.settings = mm, this.Ib = Hm, this.targets = Um, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.wZ = [0, 0, 0], this.started = !1, this.pull = new RU, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new yH.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = lU(dm), this.goal = [...dm.position]
      }
      update(mm, Hm, Um, dm) {
        var xm, Am;
        const Dm = this.settings,
          Bm = null !== (xm = Dm.target) && void 0 !== xm ? xm : this.Ib.localPlayerId,
          Pm = this.targets.feetPosition(Bm),
          Lm = "eye" === Dm.anchor,
          Fm = Lm && !Dm.lookDirection && void 0 === Dm.lookAt;
        this.drag.update(dm);
        let hm = !1;
        var bm, am;
        Pm && (hm = this.foundFeet && HU(this.lastFeet, Pm) > 32 + .1 * mm, sH(Pm, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (bm = Lm ? this.targets.aimPoint(Bm) : null) && void 0 !== bm ? bm : Pm, Bm), Fm || this.drag.orbit(this.goal, null !== (am = this.targets.aimPoint(Bm)) && void 0 !== am ? am : Pm));
        const km = null !== (Am = Dm.smoothMs) && void 0 !== Am ? Am : 0;
        !this.started || km < 1 || hm ? (sH(this.goal, this.smoothed), this.wZ.fill(0), this.started = !0) : OH(this.smoothed, this.wZ, this.goal, km, mm), hm && this.pull.reset(), sH(this.smoothed, Um.position);
        const Rm = !0 === Dm.avoidTerrain ? this.pullIn(Bm, mm, Um) : 1;
        let lm = this.goal;
        if ("target" === Dm.offsetSpace) lm = Um.position;
        else if (Rm < 1) {
          lm = this.aimOrigin;
          for (let mm = 0; mm < 3; mm++) lm[mm] = Um.position[mm] + (this.goal[mm] - this.smoothed[mm]) * Rm
        }
        if (Fm) {
          const Hm = this.targets.lookHeading(Bm),
            Um = this.targets.pitch(Bm),
            dm = 1 - Math.exp(-mm / 50),
            xm = (0, rm.u)(this.eyeHeading + (0, rm.x)(this.eyeHeading, Hm) * dm),
            Am = this.eyePitch + (Um - this.eyePitch) * dm,
            Dm = Bm !== this.Ib.localPlayerId && Number.isFinite(xm) && Number.isFinite(Am) && !hm;
          this.eyeHeading = Dm ? xm : (0, rm.u)(Hm), this.eyePitch = Dm ? Am : Um, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var Im;
          this.eyeHeading = NaN, this.eyePitch = NaN, NU(lm, Dm.lookDirection, null !== (Im = Dm.lookAt) && void 0 !== Im ? Im : Bm, this.targets, this.base)
        }
        Hm.apply(Fm && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Um), Um.fov = WH(Dm, this.Ib)
      }
      continueFrom(mm) {
        mm instanceof pU && Wm(mm.settings.target, this.settings.target) && ((0, rm.m)(mm.base, this.base), sH(mm.goal, this.goal), sH(mm.lastFeet, this.lastFeet), this.foundFeet = mm.foundFeet, sH(mm.smoothed, this.smoothed), sH(mm.wZ, this.wZ), this.started = mm.started, this.eyeHeading = mm.eyeHeading, this.eyePitch = mm.eyePitch, mm.settings.anchor === this.settings.anchor && this.drag.LHm(mm.drag), !0 === mm.settings.avoidTerrain && this.pull.LHm(mm.pull))
      }
      reset(mm) {
        IU(this.base, mm), this.wZ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(mm, Hm, Um) {
        const dm = this.targets.aimPoint(mm),
          xm = Um.position,
          Am = dm ? HU(dm, xm) : NaN;
        if (!dm || !(Am > 0)) return this.pull.reset(), 1;
        const Dm = this.toCamera;
        for (let Pm = 0; Pm < 3; Pm++) Dm[Pm] = (xm[Pm] - dm[Pm]) / Am;
        const Bm = this.pull.update(function(mm, Hm, Um, dm) {
          const xm = mm.raycastTerrain(Hm, Um, dm);
          return null !== xm && Number.isFinite(xm) ? Math.min(dm, Math.max(0, xm - .2)) : dm
        }(this.Ib, dm, Dm, Am), Am, Dm, Hm);
        if (Bm >= Am) return 1;
        for (let Pm = 0; Pm < 3; Pm++) xm[Pm] = dm[Pm] + Dm[Pm] * Bm;
        return Bm / Am
      }
      placeGoal(mm, Hm) {
        const Um = this.settings.offset;
        let dm = Um[0],
          xm = Um[2];
        if ("target" === this.settings.offsetSpace) {
          const mm = this.targets.heading(Hm),
            Am = Math.cos(mm),
            Dm = Math.sin(mm);
          dm = Um[0] * Am + Um[2] * Dm, xm = -Um[0] * Dm + Um[2] * Am
        }
        this.goal[0] = mm[0] + dm, this.goal[1] = mm[1] + Um[1], this.goal[2] = mm[2] + xm
      }
    }
    class MU {
      constructor(mm, Hm, Um, dm) {
        var xm, Am;
        this.settings = mm, this.Ib = Hm, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = mm.keyframes.length > 0 ? new FU(mm.keyframes, null === (xm = mm.smooth) || void 0 === xm || xm, null !== (Am = mm.loop) && void 0 !== Am && Am) : null, this.base = pH(dm, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = mm => Um.aimPoint(mm)
      }
      update(mm, Hm, Um) {
        this.elapsedMs += mm;
        const dm = WH(this.settings, this.Ib);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, dm, this.base) : this.base.fov = dm, sH(this.base.position, Um.position), Um.fov = this.base.fov, Hm.apply(this.base, Um)
      }
      continueFrom(mm) {
        mm instanceof MU && Wm(mm.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = mm.elapsedMs, pH(mm.base, this.base))
      }
      reset(mm) {
        IU(this.base, mm), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function KU(mm, Hm) {
      return function(mm, Hm) {
        return Wm(mm, Hm, Vm)
      }(mm, Hm)
    }
    class QU {
      constructor(mm, Hm, Um) {
        var dm;
        this.settings = mm, this.Ib = Hm, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const xm = null !== Um && Um.settings.mode === mm.mode,
          Am = xm ? Um.pose : Hm.getDefaultPose();
        this.pose = pH(Am, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = pH(xm ? Um.lastGoodPose : Am, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new GH(mm.playerLook), this.targets = null !== (dm = null === Um || void 0 === Um ? void 0 : Um.targets) && void 0 !== dm ? dm : new bU(Hm);
        const Dm = pH(Am, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        xm && Um.look.unapply(Dm, Dm), this.mode = function(mm, Hm, Um, dm) {
          switch (mm.mode) {
            case "fixed":
              return new sU(mm, Hm, Um, dm);
            case "follow":
              return new pU(mm, Hm, Um, dm);
            case "path":
              return new MU(mm, Hm, Um, dm);
            case "frame":
              return new fH(mm, Hm, Um, dm)
          }
        }(mm, Hm, this.targets, Dm), xm && (this.look.continueFrom(Um.look), this.mode.continueFrom(Um.mode))
      }
      update(mm, Hm) {
        return this.look.update(mm, Hm), this.mode.update(mm, this.look, this.pose, Hm), KH(this.pose) ? pH(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), pH(this.lastGoodPose, this.pose), this.mode.reset(KH(this.lastGoodPose) ? this.lastGoodPose : this.Ib.getDefaultPose())), this.pose
      }
    }

    function qU(mm) {
      return [0, 0, mm[2], mm[3]]
    }
    class cU {
      constructor(mm) {
        this.Ib = mm, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new IH, this.shot = null, this.blend = null, this.mixed = {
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
        const Hm = function(mm) {
          if ("object" !== typeof mm || null === mm) return {
            mode: "default"
          };
          const Hm = {
              blendInMs: XH(mm.blendInMs, 0, Om),
              blendEasing: zH(mm.blendEasing),
              transition: TH(mm.transition),
              letterbox: eH(mm.letterbox),
              hideHud: eH(mm.hideHud)
            },
            Um = {
              mode: "default",
              ...Hm
            };
          if ("default" === mm.mode || "fixed" === mm.mode && !MH(mm.position, 3)) return Um;
          const dm = {
            ...Hm,
            fov: XH(mm.fov, fm, Gm),
            playerFacing: (xm = mm.playerFacing, qH.includes(xm) ? xm : void 0),
            playerLook: JH(mm.playerLook)
          };
          var xm, Am, Dm;
          switch (mm.mode) {
            case "fixed":
              return {
                ...mm, ...dm, position: tH(mm.position), lookAt: jH(mm.lookAt), lookDirection: oH(mm.lookDirection)
              };
            case "follow":
              return {
                ...mm, ...dm, target: "string" === typeof mm.target ? mm.target : void 0, anchor: (Dm = mm.anchor, cH.includes(Dm) ? Dm : void 0), lookAt: jH(mm.lookAt), offset: (Am = mm.offset, Array.isArray(Am) ? [vH(Am[0], -wm, wm, 0), vH(Am[1], -wm, wm, 0), vH(Am[2], -wm, wm, 0)] : [0, 0, 0]), lookDirection: oH(mm.lookDirection), smoothMs: XH(mm.smoothMs, 0, Ym)
              };
            case "path":
              return {
                ...mm, ...dm, keyframes: gH(mm.keyframes)
              };
            case "frame":
              return {
                ...mm, ...dm, targets: nH(mm.targets), viewHeading: XH(mm.viewHeading, -PH, PH), viewElevation: XH(mm.viewElevation, 0, LH), padding: XH(mm.padding, 0, BH), closestDistance: XH(mm.closestDistance, 0, BH), furthestDistance: XH(mm.furthestDistance, 0, BH), smoothMs: XH(mm.smoothMs, 0, Ym)
              };
            default:
              return Um
          }
        }(mm);
        if (Wm(Hm, this.pending ? this.pending.settings : this.settings)) return;
        const Um = KU(this.settings, Hm);
        if (void 0 !== Hm.transition && !Um) return this.pending = {
          settings: Hm,
          shot: "default" === Hm.mode ? null : new QU(Hm, this.Ib, null)
        }, void this.fade.fadeOut(Hm.transition);
        const dm = null !== this.pending;
        this.pending = null, !dm && Um || this.fade.fadeIn(HH), this.show(Hm, !1)
      }
      show(mm, Hm) {
        var Um, dm;
        if (Wm(mm, this.settings)) return;
        const xm = !Hm && KU(this.settings, mm);
        this.settings = mm;
        const Am = null !== this.blend && this.blend.elapsedMs > 0,
          Dm = pH(this.hasOutput ? this.output : this.Ib.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === mm.mode ? null : new QU(mm, this.Ib, Hm ? null : this.shot), xm) return;
        const Bm = Hm || !this.shot && !this.hasOutput ? 0 : null !== (Um = mm.blendInMs) && void 0 !== Um ? Um : 0;
        if (Bm <= 0) return void(this.blend = null);
        const Pm = (0, RH.p)(null !== (dm = mm.blendEasing) && void 0 !== dm ? dm : "easeInOut");
        this.blend = {
          from: Dm,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Bm,
          easing: Am ? qU(Pm) : Pm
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
      update(mm, Hm) {
        const Um = Number.isFinite(mm) && mm > 0 ? mm : 0;
        if (this.fade.advance(Um) && null !== this.pending) {
          const {
            settings: mm
          } = this.pending;
          this.pending = null, this.show(mm, !0)
        }
        this.loadingPositions.length = 0;
        const dm = this.pending;
        if (null !== dm && void 0 !== dm && dm.shot) {
          const mm = "path" === dm.settings.mode ? 0 : Um;
          this.noteLoadingPosition(dm.shot.update(mm, NH).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const xm = this.shot ? this.shot.update(Um, Hm) : this.Ib.getDefaultPose();
        this.shot && this.noteLoadingPosition(xm.position);
        const Am = this.blend;
        if (!Am) return this.writeOutput(xm);
        Am.elapsedMs += Um;
        const Dm = Math.min(1, Am.elapsedMs / Am.durationMs);
        if (Am.headingDelta = Number.isFinite(Am.headingDelta) ? (0, rm.B)(Am.headingDelta, xm.heading - Am.from.heading) : (0, rm.x)(Am.from.heading, xm.heading), function(mm, Hm, Um, dm, xm) {
            for (let Am = 0; Am < 3; Am++) xm.position[Am] = mm.position[Am] + (Hm.position[Am] - mm.position[Am]) * dm;
            xm.heading = (0, rm.u)(mm.heading + Um * dm), xm.pitch = mm.pitch + (Hm.pitch - mm.pitch) * dm, xm.fov = mm.fov + (Hm.fov - mm.fov) * dm
          }(Am.from, xm, Am.headingDelta, (0, RH.n)(Dm, Am.easing), this.mixed), Dm >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Am.fromScripted && this.noteLoadingPosition(Am.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(mm) {
        if (mm.every(Number.isFinite)) {
          const Hm = this.loadingPositions;
          Hm.push(sH(mm, this.loadingSlots[Hm.length]))
        }
      }
      writeOutput(mm) {
        const Hm = this.output;
        KH(mm) ? pH(mm, Hm) : this.hasOutput || pH(this.Ib.getDefaultPose(), Hm), Hm.pitch = (0, rm.j)(Hm.pitch);
        const Um = this.Ib.getDefaultFov(),
          dm = Number.isFinite(Um) && Um > 0 && Um < 180,
          xm = dm ? Math.min(fm, Um) : fm,
          Am = dm ? Math.max(Gm, Um) : Gm;
        return Hm.fov = Number.isFinite(Hm.fov) ? Math.min(Am, Math.max(xm, Hm.fov)) : Am, this.hasOutput = !0, Hm
      }
    }
    var vU = Um(44766),
      XU = Um(4943),
      tU = Um(483);

    function jU(mm, Hm) {
      switch (mm) {
        case tU.s.next:
          return 1;
        case tU.s.previous:
          return -1;
        case tU.s.view:
          return Hm.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class ZU {
      constructor(mm, Hm) {
        this.now = mm, this.core = Hm, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.predicted) || void 0 === Hm ? void 0 : Hm.settings) && void 0 !== mm ? mm : null
      }
      serverCamera(mm) {
        const Hm = this.afterReset || null === mm || void 0 === mm ? void 0 : mm.switchSeq;
        this.afterReset = !1;
        const Um = "number" === typeof Hm && Number.isInteger(Hm) && Hm >= 0 ? Hm : void 0,
          dm = this.serverSeq;
        if (this.serverSeq = Um, void 0 === Um || void 0 !== dm && Um < dm) return this.sent = null !== Um && void 0 !== Um ? Um : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, Um);
        const xm = this.predicted;
        return null === xm || ("follow" !== (null === mm || void 0 === mm ? void 0 : mm.mode) ? (this.drop(), !0) : !(Um < xm.seq) && (this.predicted = null, !0))
      }
      click(mm, Hm, Um, dm) {
        var xm, Am;
        if (!Hm || null === jU(mm, Hm) || void 0 === this.serverSeq) return null;
        const Dm = this.now();
        Dm - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = Dm;
        const Bm = ++this.sent,
          Pm = function(mm, Hm, Um, dm) {
            const xm = jU(mm, Hm),
              {
                order: Am
              } = Hm;
            if (null === xm || 0 === xm || "follow" !== Um.mode || void 0 === Um.target) return null;
            const Dm = (0, tU.Nc)(Am, Um.target, xm);
            if (null === Dm || Dm === Um.target) return null;
            const Bm = dm(Dm);
            if (null === Bm) return null;
            const [Pm, Lm, Fm] = Bm, hm = Am.includes(Um.target) ? dm(Um.target) : null, bm = null !== hm && Math.hypot(hm[0] - Pm, hm[1] - Lm, hm[2] - Fm) <= tU.w;
            return {
              ...Um,
              target: Dm,
              blendInMs: bm ? tU.y : 0
            }
          }(mm, Hm, null !== (xm = null === (Am = this.predicted) || void 0 === Am ? void 0 : Am.settings) && void 0 !== xm ? xm : Um, dm);
        if ("follow" !== (null === Pm || void 0 === Pm ? void 0 : Pm.mode) || void 0 === Pm.target) return null;
        this.predicted = {
          seq: Bm,
          settings: Pm
        };
        const Lm = Number(Pm.target);
        var Fm;
        Number.isInteger(Lm) && (null === (Fm = this.core) || void 0 === Fm || Fm.predict(Lm, Bm));
        return Pm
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

    function CU(mm) {
      if (!CH(mm)) return null;
      const Hm = Number(mm);
      return (0 | Hm) === Hm ? Hm : null
    }
    class nU {
      constructor(mm) {
        this.api = mm, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Kd = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Nm.Rc, this.localName = String(Nm.Rc)
      }
      readView() {
        this.defaultPoseRead = !1, this.Kd = null;
        const mm = this.api.queries.directorView() >= Nm.zb.BYTES ? this.api.scratchData(Nm.zb.BYTES, "the director's view") : null;
        null !== mm && (this.defaultFov = (0, Sm.v)(Nm.zb.fov(mm, 0)), this.baseFov = (0, Sm.v)(Nm.zb.baseFov(mm, 0)), this.aspect = Nm.zb.aspect(mm, 0), this.bodyHeading = Nm.zb.bodyHeading(mm, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(mm) {
        this.viewHeading = mm
      }
      get localPlayerId() {
        const mm = Nm.x.localId(this.api.apiView, 0);
        return mm !== this.localId && (this.localId = mm, this.localName = String(mm)), this.localName
      }
      getEntityPosition(mm) {
        return this.readEntity(mm) ? this.entityFeet : null
      }
      getEntityAimPoint(mm) {
        return this.readEntity(mm) ? this.entityAim : null
      }
      getEntityHeading(mm) {
        const Hm = CU(mm);
        if (null === Hm) return null;
        const Um = Nm.x.localId(this.api.apiView, 0);
        return Hm === Um && Um !== Nm.Rc ? this.viewHeading : this.readEntity(mm) ? this.entityHeading : null
      }
      getEntityPitch(mm) {
        return this.readEntity(mm) ? this.entityPitch : null
      }
      getEntityLookHeading(mm) {
        return this.readEntity(mm) ? this.entityLookHeading : null
      }
      raycastTerrain(mm, Hm, Um) {
        const dm = this.api.queries.cameraSweep(mm[0], mm[1], mm[2], Hm[0], Hm[1], Hm[2], Um);
        return dm < Um - 1e-6 ? dm : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const mm = this.defaultPose;
        mm.fov = this.defaultFov;
        const Hm = this.api.queries.directorDefaultPose() >= Nm.ub.BYTES ? this.api.scratchData(Nm.ub.BYTES, "the director's default pose") : null;
        if (null === Hm) return mm;
        for (let Um = 0; Um < 3; Um++) mm.position[Um] = Nm.ub.eye(Hm, 0, Um);
        return mm.heading = Nm.ub.heading(Hm, 0), mm.pitch = Nm.ub.pitch(Hm, 0), mm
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
        const Hm = CU(mm);
        if (null === Hm) return !1;
        if (Hm === this.Kd) return this.entityLive;
        this.Kd = Hm;
        const Um = this.api.queries.directorEntity(Hm) >= Nm.wb.BYTES ? this.api.scratchData(Nm.wb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Um, null === Um) return !1;
        for (let Am = 0; Am < 3; Am++) this.entityFeet[Am] = Nm.wb.feet(Um, 0, Am), this.entityAim[Am] = this.entityFeet[Am];
        this.entityAim[1] += Nm.wb.eyeHeight(Um, 0), this.entityHeading = Nm.wb.heading(Um, 0);
        const dm = Nm.wb.pitch(Um, 0);
        this.entityPitch = Number.isNaN(dm) ? null : dm;
        const xm = Nm.wb.lookHeading(Um, 0);
        return this.entityLookHeading = Number.isNaN(xm) ? null : xm, !0
      }
    }
    const oU = {
        mode: "default"
      },
      zU = {
        show: () => {},
        clear: () => {}
      };

    function JU() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class uU {
      constructor(mm) {
        this.options = mm, this.Ib = void 0, this.director = void 0, this.latest = oU, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          RJ: 0,
          QJ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Nm.tb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.zC = new Int32Array(3 * Nm.Bd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Nm.Bd), this.switchPrediction = void 0, this.Ib = new nU(mm.api), this.director = new cU(this.Ib), this.switchPrediction = new ZU((() => this.now()), mm.watched)
      }
      settingsChanged(mm) {
        let Hm = oU;
        if (mm.length > 0) try {
          Hm = (0, vU.d)(mm)
        } catch {}
        this.latest = Hm, this.switchPrediction.serverCamera(Hm) && (this.pending = Hm)
      }
      predictSpectatorSwitch(mm, Hm) {
        const Um = this.switchPrediction.click(mm, Hm, this.latest, (mm => this.Ib.getEntityPosition(mm)));
        null !== Um && (this.pending = Um)
      }
      call(mm, Hm, Um, dm, xm, Am) {
        var Dm, Bm;
        this.holding = !1;
        const Pm = this.answeredPose && 0 === (dm & Nm.xb.Held);
        let Lm;
        try {
          Lm = this.answer(mm, Hm, Um, dm, xm, Am), this.threw = !1
        } catch (Fm) {
          this.options.reportError(Fm);
          Lm = !this.threw && this.answeredPose && !Pm ? this.sendLastPose() : Nm.tb.None, this.threw = !0
        }
        return this.answeredPose = Lm !== Nm.tb.None, this.holding = this.answeredPose && !Pm, null === (Dm = (Bm = this.options).showFacing) || void 0 === Dm || Dm.call(Bm, this.holding ? this.facing : null), Lm
      }
      holdsView() {
        return this.holding
      }
      answer(mm, Hm, Um, dm, xm, Am) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Ib: Dm
        } = this;
        Dm.readView();
        if (0 !== (dm & Nm.xb.Held) || Dm.setViewHeading((0, rm.u)(Dm.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const mm = this.pending;
          this.pending = void 0, this.director.setSettings(mm), this.syncShownSettings()
        }
        this.readLook((0, XU.c)(Hm), (0, XU.c)(Um), dm, (0, XU.c)(xm), (0, XU.c)(Am));
        const Bm = this.director.update(mm / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Bm) return Nm.tb.None;
        const Pm = this.lastPose;
        return sH(Bm.position, Pm.position), Pm.heading = (0, rm.u)(Bm.heading), Pm.pitch = (0, rm.j)(Bm.pitch), Pm.fovRadians = (0, Sm.i)(Bm.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Nm.tb.Pose;
        switch (this.facing) {
          case "camera":
            return Nm.tb.FaceCamera;
          case "cursor":
            return Nm.tb.FaceCursor;
          default:
            return Nm.tb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: mm,
          heading: Hm,
          pitch: Um,
          fovRadians: dm
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(mm[0], mm[1], mm[2], Hm, Um, dm) ? Nm.tb.None : this.lastAnswer
      }
      afterFrame(mm) {
        mm ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = oU, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const mm = this.holding;
        this.idle(), this.holding = mm
      }
      idle() {
        var mm, Hm, Um;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new cU(this.Ib), this.pending = null !== (mm = this.switchPrediction.shown()) && void 0 !== mm ? mm : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (Hm = (Um = this.options).showFacing) || void 0 === Hm || Hm.call(Um, null), this.setCentres(0)
      }
      syncShownSettings() {
        const mm = this.director.getSettings();
        if (mm === this.shownSettings) return;
        this.shownSettings = mm;
        const Hm = function(mm) {
          var Hm;
          const Um = "default" === mm.mode ? "movement" : null !== (Hm = mm.playerFacing) && void 0 !== Hm ? Hm : "movement";
          return "cursor" === Um ? {
            facing: Um,
            mouseTurns: null
          } : {
            facing: Um,
            mouseTurns: "default" !== mm.mode && void 0 !== mm.playerLook ? "look" : "view"
          }
        }(mm);
        this.facing = Hm.facing, this.mouseTurns = Hm.mouseTurns
      }
      readLook(mm, Hm, Um, dm, xm) {
        const Am = this.look;
        (0, yH.k)(Am);
        const Dm = 0 !== (Um & Nm.xb.LookPointed);
        if (null === this.mouseTurns && !Dm) return Am.RJ = 0, Am.QJ = 0, void(Am.pointedAt = void 0);
        let Bm;
        Dm && (this.pointedAt.heading = dm, this.pointedAt.pitch = xm, Bm = this.pointedAt);
        const {
          Ib: Pm
        } = this;
        Pm.setViewHeading(function(mm, Hm, Um, dm, xm, Am) {
          return Am.RJ = 0, Am.QJ = 0, Am.pointedAt = void 0, void 0 !== dm ? xm ? (Am.pointedAt = dm, mm) : (0, rm.u)(dm.heading) : xm ? (Am.RJ = Hm, Am.QJ = Um, mm) : (0, rm.u)(mm + Hm)
        }(Pm.getViewHeading(), mm, Hm, Bm, "look" === this.mouseTurns, Am))
      }
      writeCentres(mm) {
        const Hm = this.next,
          Um = Math.min(mm.length, Nm.Bd);
        for (let dm = 0; dm < Um; dm++)
          for (let Um = 0; Um < 3; Um++) Hm[3 * dm + Um] = Math.floor(mm[dm][Um] / Nm.L);
        this.setCentres(Um)
      }
      setCentres(mm) {
        const {
          zC: Hm,
          next: Um
        } = this;
        let dm = mm === this.centresLen;
        for (let xm = 0; dm && xm < 3 * mm; xm++) dm = Hm[xm] === Um[xm];
        dm || (Hm.fill(0), Hm.set(Um.subarray(0, 3 * mm)), this.centresLen = mm, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const mm = this.options.cmd();
        null !== mm && (0, Nm.Ff)(mm, 0, this.zC, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var mm, Hm, Um;
        return null !== (mm = null === (Hm = (Um = this.options).screen) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : zU
      }
      hidden() {
        var mm;
        return (null !== (mm = this.options.isPageHidden) && void 0 !== mm ? mm : JU)()
      }
      now() {
        var mm, Hm, Um;
        return null !== (mm = null === (Hm = (Um = this.options).now) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : performance.now()
      }
    }
    var TU = Um(911);
    var eU = Um(42685);
    const SU = Nm.L * Nm.L * Nm.L,
      rU = Math.log2(Nm.L),
      gU = Nm.L - 1,
      yU = 65535,
      EU = Nm.V.BYTES / 4,
      VU = new Uint16Array(SU);

    function WU(mm, Hm, Um) {
      return mm * Nm.L * Nm.L + Hm * Nm.L + Um
    }
    class OU {
      constructor(mm) {
        this.chunk = mm
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(mm, Hm, Um) {
        return WU(mm, Hm, Um)
      }
    }
    class fU {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class GU {
      constructor(mm, Hm, Um, dm) {
        this.table = mm, this.slot = Hm, this.generation = Um, this.epoch = dm, this.Ea = new OU(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = VU, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get bHm() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get FHm() {
        const mm = this.gameVoxels(),
          Hm = this.layers ??= new Uint16Array(Nm.L);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Um = 0; 0 !== this.staleLayers; Um++) {
          const dm = 1 << Um;
          0 !== (this.staleLayers & dm) && (this.staleLayers &= ~dm, Hm[Um] = wU(mm, Um))
        }
        return Hm
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const mm = this.voxelData(),
          Hm = this.writes;
        if (null === Hm || 0 === Hm.ids.size) return mm;
        if (Hm.from !== mm) {
          const Um = Hm.patched ??= new Uint16Array(SU);
          Um.set(mm);
          for (const [mm, dm] of Hm.ids) Um[mm] = dm;
          Hm.from = mm
        }
        return Hm.patched
      }
      written(mm) {
        var Hm;
        return null === (Hm = this.writes) || void 0 === Hm ? void 0 : Hm.ids.get(mm)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(mm, Hm, Um) {
        const dm = this.writes ??= new fU;
        dm.ids.set(mm, Hm), Um && dm.cleared.add(mm), null !== dm.from && (dm.patched[mm] = Hm);
        const xm = 1 << (mm >> rU & gU);
        dm.layers |= xm, this.staleLayers |= xm, this.writeCount++
      }
      clearWrites() {
        const mm = this.writes;
        null !== mm && (this.staleLayers |= mm.layers, mm.ids.clear(), mm.cleared.clear(), mm.layers = 0, mm.from = null)
      }
      dataCleared(mm) {
        var Hm;
        return !0 === (null === (Hm = this.writes) || void 0 === Hm ? void 0 : Hm.cleared.has(mm))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const mm = this.table.slotWords(),
          Hm = this.slot * EU;
        if (this.epoch !== this.table.epoch || Hm + EU > mm.length || 0 === mm[Hm + 3] || mm[Hm + 2] !== this.generation) return this.data = VU, this.dataPtr = 0, VU;
        this.version = mm[Hm + 1];
        const Um = mm[Hm + 0],
          dm = mm.buffer;
        return Um === this.dataPtr && dm === this.dataBuffer || (this.dataPtr = Um, this.dataBuffer = dm, this.data = this.table.voxelsAt(dm, Um)), this.data
      }
    }

    function wU(mm, Hm) {
      const Um = mm[Hm * Nm.L];
      for (let dm = 0; dm < Nm.L; dm++) {
        const xm = WU(dm, Hm, 0);
        for (let Hm = 0; Hm < Nm.L; Hm++)
          if (mm[xm + Hm] !== Um) return yU
      }
      return Um
    }
    const YU = new Uint32Array(0);

    function iU(mm, Hm, Um) {
      return WU(mm & gU, Hm & gU, Um & gU)
    }
    class md {
      constructor(mm, Hm) {
        this.memory = mm, this.apiView = Hm, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = YU, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = YU, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(mm, Hm, Um, dm, xm, Am) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Am === Nm.W.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (Am !== Nm.W.Stored && Am !== Nm.W.Unloaded) throw new Im.b(`ChunkSlot flags ${Am}`);
        const Dm = (0, eU.d)(mm, Hm, Um);
        if (Dm < 0) return null;
        if (Am === Nm.W.Unloaded) return this.chunks.delete(Dm), null;
        const Bm = this.chunks.get(Dm);
        return (null === Bm || void 0 === Bm ? void 0 : Bm.slot) === dm && Bm.generation === xm || this.chunks.set(Dm, new GU(this, dm, xm, this.epoch)), void 0 === Bm ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const mm = this.apiView(),
          Hm = Nm.x.chunkSlotsPtr(mm, 0),
          Um = Nm.x.chunkSlotsLen(mm, 0);
        Hm === this.slotsPtr && Um === this.slotsLen || (this.slotsPtr = Hm, this.slotsLen = Um, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const mm = this.apiView(),
          Hm = Nm.x.walkThroughPtr(mm, 0),
          Um = Nm.x.walkThroughLen(mm, 0);
        Hm === this.walkPtr && Um === this.walkLen || (this.walkPtr = Hm, this.walkLen = Um, this.walkBuffer = null, this.walkWords())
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
        var Hm;
        mm !== this.slotsBuffer && (this.slotsBuffer = mm, this.slots = null !== (Hm = (0, Im.m)(Uint32Array, mm, this.slotsPtr, this.slotsLen * EU, "the chunk directory")) && void 0 !== Hm ? Hm : YU);
        return this.slots
      }
      voxelsAt(mm, Hm) {
        try {
          var Um;
          return null !== (Um = (0, Im.m)(Uint16Array, mm, Hm, SU, "a chunk's voxels")) && void 0 !== Um ? Um : VU
        } catch (dm) {
          if (!(dm instanceof Im.b)) throw dm;
          return this.corruption ??= dm, VU
        }
      }
      chunk(mm, Hm, Um) {
        var dm;
        return null !== (dm = this.chunks.get((0, eU.d)(mm, Hm, Um))) && void 0 !== dm ? dm : null
      }
      isLoaded(mm, Hm, Um) {
        return void 0 !== this.chunkAt(Math.floor(mm), Math.floor(Hm), Math.floor(Um))
      }
      XP(mm, Hm, Um) {
        var dm;
        const xm = Math.floor(mm),
          Am = Math.floor(Hm),
          Dm = Math.floor(Um),
          Bm = this.chunkAt(xm, Am, Dm);
        if (!Bm) return 0;
        const Pm = iU(xm, Am, Dm);
        return null !== (dm = Bm.written(Pm)) && void 0 !== dm ? dm : Bm.voxelData()[Pm]
      }
      setOverlay(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Am = this.chunkAt(mm, Hm, Um);
        return !!Am && (Am.hasWrites() || this.written.push(Am), Am.write(iU(mm, Hm, Um), dm, xm), !0)
      }
      version(mm, Hm, Um) {
        var dm, xm;
        return null !== (dm = null === (xm = this.chunks.get((0, eU.d)(mm, Hm, Um))) || void 0 === xm ? void 0 : xm.bHm) && void 0 !== dm ? dm : null
      }
      scan(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        const Pm = Nm.L;
        let Lm = 0;
        for (let Fm = Math.floor(Hm / Pm); Fm * Pm < xm; Fm++) {
          const hm = Fm * Pm,
            bm = Math.min(xm - hm, Pm);
          for (let xm = Math.floor(mm / Pm); xm * Pm < dm; xm++) {
            const am = xm * Pm,
              km = Math.min(dm - am, Pm);
            for (let dm = Math.floor(Um / Pm); dm * Pm < Am; dm++) {
              const Rm = this.chunks.get((0, eU.d)(xm, Fm, dm));
              if (!Rm) continue;
              const lm = dm * Pm,
                Im = Math.max(Um - lm, 0),
                Nm = Math.min(Am - lm, Pm),
                sm = Rm.FHm,
                pm = Rm.gameVoxels();
              for (let Um = Math.max(Hm - hm, 0); Um < bm; Um++) {
                const Hm = sm[Um];
                if (Hm === yU || 0 !== Dm[Hm]) {
                  Lm++;
                  for (let Hm = Math.max(mm - am, 0); Hm < km; Hm++) {
                    const mm = WU(Hm, Um, 0);
                    for (let dm = Im; dm < Nm; dm++) {
                      const xm = pm[mm + dm];
                      0 !== Dm[xm] && Bm.push(am + Hm, hm + Um, lm + dm, xm)
                    }
                  }
                }
              }
            }
          }
        }
        return Lm
      }
      columnTops(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        ! function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm) {
          const hm = TU.h.Bb,
            bm = xm - Um;
          let am = bm * (Am - dm);
          Lm.fill(0, 0, am);
          for (let km = Math.floor((Bm - 1) / hm);
            (km + 1) * hm > Dm; km--) {
            const Rm = km * hm;
            for (let lm = Math.floor(Um / hm); lm * hm < xm; lm++) {
              const Im = lm * hm,
                Nm = Math.max(Um - Im, 0),
                sm = Math.min(xm - Im, hm);
              for (let xm = Math.floor(dm / hm); xm * hm < Am; xm++) {
                const pm = mm(lm, km, xm);
                if (!pm) continue;
                const Mm = xm * hm,
                  Km = Math.max(dm - Mm, 0),
                  Qm = Math.min(Am - Mm, hm),
                  qm = pm.FHm,
                  cm = pm.Ea,
                  Xm = cm.data;
                for (let mm = Math.min(Bm - 1 - Rm, hm - 1); mm >= Math.max(Dm - Rm, 0); mm--) {
                  const xm = qm[mm],
                    Am = xm === Hm;
                  if (Am || 0 !== Pm[xm]) {
                    for (let Hm = Nm; Hm < sm; Hm++)
                      for (let Dm = Km; Dm < Qm; Dm++) {
                        const Bm = (Mm + Dm - dm) * bm + Im + Hm - Um;
                        if (0 !== Lm[Bm]) continue;
                        const hm = Am ? Xm[cm.index(Hm, mm, Dm)] : xm;
                        0 !== Pm[hm] && (Lm[Bm] = hm, Fm[Bm] = Rm + mm, am--)
                      }
                    if (0 === am) return
                  }
                }
              }
            }
          }
        }(((mm, Hm, Um) => {
          var dm;
          return null !== (dm = this.chunks.get((0, eU.d)(mm, Hm, Um))) && void 0 !== dm ? dm : null
        }), yU, mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm)
      }
      dataCleared(mm, Hm, Um) {
        var dm;
        const xm = Math.floor(mm),
          Am = Math.floor(Hm),
          Dm = Math.floor(Um);
        return !0 === (null === (dm = this.chunkAt(xm, Am, Dm)) || void 0 === dm ? void 0 : dm.dataCleared(iU(xm, Am, Dm)))
      }
      isWalkThrough(mm) {
        if (!Number.isInteger(mm) || mm < 0 || mm > 65535) return !1;
        const Hm = this.walkWords(),
          Um = mm >>> 5;
        return Um < Hm.length && 1 === (Hm[Um] >>> (31 & mm) & 1)
      }
      walkWords() {
        const mm = this.memory().buffer;
        var Hm;
        mm !== this.walkBuffer && (this.walkBuffer = mm, this.walk = null !== (Hm = (0, Im.m)(Uint32Array, mm, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Hm ? Hm : YU);
        return this.walk
      }
      chunkAt(mm, Hm, Um) {
        if ((0 | mm) !== mm || (0 | Hm) !== Hm || (0 | Um) !== Um) return;
        const dm = (0, eU.d)(mm >> rU, Hm >> rU, Um >> rU);
        return dm !== this.lastKey && (this.lastKey = dm, this.lastChunk = this.chunks.get(dm)), this.lastChunk
      }
    }
    var Hd = Um(46124),
      Ud = Um(54899),
      dd = Um(10466),
      xd = Um(10559);
    const Ad = (0, xd.n)("Placed Water", 1),
      Dd = (dd.k.Water.id, dd.k.Ice.id, dd.k["River Water"].id, dd.k[Ad].id, new Set(xd.o.filter((mm => {
        let {
          family: Hm
        } = mm;
        return "water" === Hm
      })).flatMap((mm => {
        let {
          source: Hm,
          reach: Um
        } = mm;
        return [Hm, ...(0, xd.j)(Hm, Um), (0, xd.i)(Hm)]
      })).map((mm => dd.k[mm].id))), [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0]
      ]);
    var Bd = Um(54902);
    const Pd = {
        cL: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(Dm.dc.map((mm => [mm, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(Dm.dc.map((mm => [mm, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      Ld = {
        [Cm.f.WOOD]: {},
        [Cm.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [Cm.f.SPEED]: {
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
      Fd = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      hd = {
        cL: 2.5,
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
        steering: Fd
      },
      bd = {
        ...Fd,
        gripStrength: 5,
        turnRate: 2.2
      },
      kd = {
        cL: 3,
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
        steering: bd,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function Rd(mm, Hm) {
      return {
        ...kd,
        speedMultiplier: Hm,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: mm
        },
        horizontalBounciness: 0,
        steering: {
          ...bd,
          turnRate: 1.65
        }
      }
    }
    const ld = {
      [Cm.h.KART]: {},
      [Cm.h.OFF_ROADER]: kd,
      [Cm.h.CAR]: {
        cL: 2.75,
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
          ...Fd,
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
      [Cm.h.GOLD_MINING_DRILL]: Rd("Gold Mining Drill", 5),
      [Cm.h.IRON_MINING_DRILL]: Rd("Iron Mining Drill", 4),
      [Cm.h.DIAMOND_MINING_DRILL]: Rd("Diamond Mining Drill", 6),
      [Cm.h.MOONSTONE_MINING_DRILL]: Rd("Moonstone Mining Drill", 7),
      [Cm.h.ARMORED_CAR]: {
        cL: 4.5,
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
          ...Fd,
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

    function Id(mm) {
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
    const Nd = {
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
          activeMovementType: Cm.n.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Id(13)
      },
      sd = {
        [Cm.j.WOOD]: {},
        [Cm.j.IRON]: {
          airborneMovement: Id(17)
        },
        [Cm.j.GOLD]: {
          airborneMovement: Id(21)
        },
        [Cm.j.DIAMOND]: {
          airborneMovement: Id(25)
        }
      },
      pd = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...Kd("Red"),
        airborneMode: {
          activeMovementType: Cm.n.FLOATING,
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
      Md = {
        [Cm.d.YELLOW]: Kd("Yellow"),
        [Cm.d.WHITE]: Kd("White"),
        [Cm.d.RED]: Kd("Red"),
        [Cm.d.PURPLE]: Kd("Purple"),
        [Cm.d.PINK]: Kd("Pink"),
        [Cm.d.ORANGE]: Kd("Orange"),
        [Cm.d.MAGENTA]: Kd("Magenta"),
        [Cm.d.LIME]: Kd("Lime"),
        [Cm.d.LIGHT_GRAY]: Kd("Light Gray"),
        [Cm.d.LIGHT_BLUE]: Kd("Light Blue"),
        [Cm.d.GREEN]: Kd("Green"),
        [Cm.d.GRAY]: Kd("Gray"),
        [Cm.d.CYAN]: Kd("Cyan"),
        [Cm.d.BROWN]: Kd("Brown"),
        [Cm.d.BLUE]: Kd("Blue"),
        [Cm.d.BLACK]: Kd("Black")
      };

    function Kd(mm) {
      return {
        effect: {
          name: "Floating",
          icon: `${mm} Balloon`,
          duration: 16e3
        }
      }
    }
    const Qd = {
      [Cm.u.ROTATION_1]: {
        fixedHeading: 0
      },
      [Cm.u.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [Cm.u.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [Cm.u.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var qd = function(mm) {
      return mm[mm.Unset = 0] = "Unset", mm[mm.Off = 1] = "Off", mm[mm.On = 2] = "On", mm
    }(qd || {});
    class cd {
      constructor(mm, Hm) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...Bd.e,
          ...mm
        };
        const Um = {};
        for (const Pm in Hm) {
          const mm = Number(Pm);
          Um[mm] = {
            ...this.baseSettings,
            ...Hm[mm]
          }
        }
        this.tierSettings = {
          ...Um
        };
        const dm = {},
          xm = {};
        for (const Pm in this.baseSettings) {
          const mm = this.baseSettings[Pm];
          if ("number" !== typeof mm) continue;
          let Hm = mm,
            Um = mm;
          for (const dm in this.tierSettings) {
            const mm = this.tierSettings[dm][Pm];
            "number" === typeof mm && (mm > Um && (Um = mm), mm < Hm && (Hm = mm))
          }
          dm[Pm] = Hm, xm[Pm] = Um
        }
        this.minSettings = {
          ...dm
        }, this.maxSettings = {
          ...xm
        };
        const Am = this.buildTierLookups((mm => mm.speedMultiplierByBlock), vd),
          Dm = this.buildTierLookups((mm => mm.canAutoStepByBlock), Xd);
        this.baseBlockLookups = {
          speedMultiplier: Am.base,
          canAutoStep: Dm.base
        };
        const Bm = {};
        for (const Pm in this.tierSettings) {
          const mm = Number(Pm);
          Bm[mm] = {
            speedMultiplier: Am.tiers[mm],
            canAutoStep: Dm.tiers[mm]
          }
        }
        this.tierBlockLookups = Bm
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
      buildTierLookups(mm, Hm) {
        const Um = mm(this.baseSettings),
          dm = Hm(Um),
          xm = {};
        for (const Am in this.tierSettings) {
          const Dm = Number(Am),
            Bm = mm(this.tierSettings[Dm]);
          xm[Dm] = Bm === Um ? dm : Hm(Bm)
        }
        return {
          base: dm,
          tiers: xm
        }
      }
    }

    function vd(mm) {
      return (0, Dm.ic)(mm) ? null : (0, Dm.J)(dd.q, (Hm => {
        var Um;
        return null !== (Um = mm[(0, dd.i)(Hm)]) && void 0 !== Um ? Um : 1
      }), Float64Array)
    }

    function Xd(mm) {
      return (0, Dm.ic)(mm) ? null : (0, Dm.J)(dd.q, (Hm => {
        const Um = mm[(0, dd.i)(Hm)];
        return void 0 === Um ? qd.Unset : Um ? qd.On : qd.Off
      }), Uint8Array)
    }
    const td = {
      [Cm.r.DEFAULT]: new cd(Bd.e, {}),
      [Cm.r.BOAT]: new cd(Pd, Ld),
      [Cm.r.GLIDER]: new cd(Nd, sd),
      [Cm.r.BALLOON]: new cd(pd, Md),
      [Cm.r.SLEEPING]: new cd({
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
      }, Qd),
      [Cm.r.RIDING_MOB]: new cd({
        cL: 1,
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
      [Cm.r.CAR]: new cd(hd, ld),
      [Cm.r.HOVERCRAFT]: new cd({
        cL: .5,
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
    const jd = (0, dd.m)("Water"),
      Zd = (0, dd.m)("Lava"),
      Cd = ((0, dd.m)("Air"), (0, dd.m)("River Water"), (0, dd.m)(Ad), {
        physicsState: {
          type: Cm.r.CAR,
          tier: Cm.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      nd = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function od(mm, Hm, Um) {
      return {
        meshItemName: `INTERNAL_MESH_${mm}`,
        physicsState: {
          type: Cm.r.CAR,
          tier: Hm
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
          ...Um
        }
      }
    }
    const zd = (Jd = Cm.r.CAR, ud = Cm.h.OFF_ROADER, td[Jd].getAllSettingsForTier(ud));
    var Jd, ud;
    const Td = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: Cm.r.BOAT,
          tier: Cm.f.WOOD
        },
        validBlockIds: [jd, Zd],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: Cm.r.BOAT,
          tier: Cm.f.OBSIDIAN
        },
        validBlockIds: [jd, Zd],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: Cm.r.BOAT,
          tier: Cm.f.SPEED
        },
        validBlockIds: [jd],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: Cm.r.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...Cd,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: Cm.r.CAR,
          tier: Cm.h.OFF_ROADER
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
        ...nd,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: Cm.r.CAR,
          tier: Cm.h.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...nd,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: Cm.r.CAR,
          tier: Cm.h.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...nd,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: Cm.r.CAR,
          tier: Cm.h.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...nd,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: Cm.r.CAR,
          tier: Cm.h.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: Cm.r.CAR,
          tier: Cm.h.ARMORED_CAR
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
          type: Cm.r.CAR,
          tier: Cm.h.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": od("City Mini", Cm.h.CAR),
      "Muscle Car": od("Muscle Car", Cm.h.CAR),
      "Police Car": od("Police Car", Cm.h.CAR),
      "F1 Racer": od("F1 Racer", Cm.h.KART),
      Truck: od("Truck", Cm.h.ARMORED_CAR),
      "Monster Truck": od("Monster Truck", Cm.h.OFF_ROADER),
      "Amphibious Buggy": {
        ...od("Amphibious Buggy", Cm.h.OFF_ROADER, {
          cL: .5,
          jumpMultiplier: .5 * zd.jumpMultiplier / zd.cL,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...zd.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: od("Motorcycle", Cm.h.KART)
    };
    Object.values(Td).map((mm => mm.meshItemName));
    const ed = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Sd = {
        "Yellow Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.YELLOW
          }
        },
        "White Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.WHITE
          }
        },
        "Red Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.RED
          }
        },
        "Purple Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.PURPLE
          }
        },
        "Pink Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.PINK
          }
        },
        "Orange Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.ORANGE
          }
        },
        "Magenta Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.MAGENTA
          }
        },
        "Lime Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.LIME
          }
        },
        "Light Gray Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.GREEN
          }
        },
        "Gray Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.GRAY
          }
        },
        "Cyan Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.CYAN
          }
        },
        "Brown Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.BROWN
          }
        },
        "Blue Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.BLUE
          }
        },
        "Black Balloon": {
          ...ed,
          physicsState: {
            type: Cm.r.BALLOON,
            tier: Cm.d.BLACK
          }
        }
      };
    const rd = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      gd = {
        "Wood Hang Glider": {
          ...rd,
          physicsState: {
            type: Cm.r.GLIDER,
            tier: Cm.j.WOOD
          }
        },
        "Iron Hang Glider": {
          ...rd,
          physicsState: {
            type: Cm.r.GLIDER,
            tier: Cm.j.IRON
          }
        },
        "Gold Hang Glider": {
          ...rd,
          physicsState: {
            type: Cm.r.GLIDER,
            tier: Cm.j.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...rd,
          physicsState: {
            type: Cm.r.GLIDER,
            tier: Cm.j.DIAMOND
          }
        }
      };
    const yd = new Set(Object.values(Sd).map((mm => mm.physicsState.type))),
      Ed = new Set(Object.values(gd).map((mm => mm.physicsState.type)));

    function Vd(mm) {
      return mm === Cm.r.DEFAULT || function(mm) {
        return yd.has(mm) || Ed.has(mm)
      }(mm)
    }
    var Wd = Um(14),
      Od = Um(46127),
      fd = Um(43176),
      Gd = Um(39951),
      wd = Um(46133);
    const Yd = {
        now: () => performance.now(),
        after: (mm, Hm) => {
          const Um = setTimeout(Hm, mm);
          return () => {
            clearTimeout(Um)
          }
        }
      },
      mx = wd.h / wd.l * 1e3 + 200;
    class Hx {
      constructor(mm, Hm, Um) {
        this.send = mm, this.isSuspended = Hm, this.clock = Um, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(mm, Hm) {
        const Um = (0, wd.o)(mm, Hm);
        null !== Um && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(mm)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Um,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Um))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < wd.h || this.clock.now() - this.sentAt[0] >= mx
      }
      sendNow(mm) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > wd.h && this.sentAt.shift(), this.send(mm)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= wd.k) return;
        const mm = this.held.map((mm => {
          let {
            message: Hm
          } = mm;
          return Hm.aB
        }));
        this.held.length = 0, console.warn(`Dropping ${mm.length} game messages, the oldest held over ${wd.k} ms: ${JSON.stringify(mm)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const mm = this.isSuspended() ? 250 : this.sentAt[0] + mx - this.clock.now();
        this.cancelFlush = this.clock.after(mm, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const mm = this.held[0];
            this.held.shift(), this.sendNow(mm.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var Ux = Um(5036),
      dx = Um.n(Ux);
    const xx = [1, 1, 1];

    function Ax(mm) {
      if (!mm) return [...xx];
      try {
        const [Hm, Um, dm] = dx()(mm).rgb().array();
        return [Hm / 255, Um / 255, dm / 255]
      } catch (Hm) {
        return console.warn(`Invalid groundArrowPath colour "${mm}":`, Hm), [...xx]
      }
    }
    var Dx = Um(8652),
      Bx = Um(930);
    const Px = {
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
      Lx = new Map,
      Fx = new WeakMap;

    function hx(mm, Hm) {
      let {
        howl: Um,
        id: dm,
        restore: xm,
        input: Am,
        masterGain: Dm
      } = Hm;
      Um.off("stop", xm, dm), Um.off("end", xm, dm), Fx.delete(mm), mm.disconnect(Am), mm.connect(Dm)
    }

    function bx(mm, Hm, Um) {
      const dm = Lx.get(Um);
      if ((null === dm || void 0 === dm ? void 0 : dm.context) === mm) return dm;
      const {
        hz: xm,
        dry: Am,
        wet: Dm
      } = Px[Um], Bm = mm.createBiquadFilter();
      Bm.type = "lowpass", Bm.frequency.value = xm;
      const Pm = mm.createGain();
      if (Pm.gain.value = Am, Bm.connect(Pm).connect(Hm), Dm > 0) {
        const Um = mm.createConvolver();
        Um.buffer = function(mm) {
          const Hm = Math.round(2.2 * mm.sampleRate),
            Um = mm.createBuffer(2, Hm, mm.sampleRate);
          for (let dm = 0; dm < 2; dm++) {
            const mm = Um.getChannelData(dm);
            for (let Um = 0; Um < Hm; Um++) mm[Um] = (2 * Math.random() - 1) * (1 - Um / Hm) ** 3
          }
          return Um
        }(mm);
        const dm = mm.createGain();
        dm.gain.value = Dm, Bm.connect(Um).connect(dm).connect(Hm)
      }
      return Lx.set(Um, Bm), Bm
    }
    var ax = Um(39778);
    const kx = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Rx = [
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
      lx = Rx.map((mm => {
        let [Hm] = mm;
        return Hm
      })),
      Ix = Uint8Array.from(Rx, (mm => {
        let [, Hm] = mm;
        return Hm
      })),
      Nx = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      sx = 8,
      px = [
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
    var Mx = Um(14212),
      Kx = Um(39775),
      Qx = Um(2342),
      qx = Um(43195);
    const cx = "waterEnter",
      vx = "waterDive",
      Xx = "waterSwim",
      tx = "waterUnder",
      jx = "waterMove",
      Zx = "waterBubble",
      Cx = [tx, jx],
      nx = [cx, vx, Xx, Zx, ...Cx];

    function ox(mm, Hm) {
      const Um = mm.getDurationMs();
      return Um > 0 ? mm.loudness * Math.max(0, 1 - (Hm - mm.startMs) / Um) : 0
    }
    class zx {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = mm, this.maxPerGroup = Hm, this.voices = []
      }
      admit(mm) {
        if (this.voices = this.voices.filter((mm => mm.isAlive())), null !== mm.group) {
          const Hm = this.voices.filter((Hm => Hm.group === mm.group));
          if (Hm.length >= this.maxPerGroup && !this.dropLeastWorth(Hm, mm)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, mm)) && (this.voices.push(mm), !0)
      }
      dropLeastWorth(mm, Hm) {
        let Um = null,
          dm = 1 / 0;
        for (const xm of mm) {
          if (!xm.canStop()) continue;
          const mm = ox(xm, Hm.startMs);
          mm < dm && (Um = xm, dm = mm)
        }
        return !(!Um || Hm.loudness < dm) && (this.voices.splice(this.voices.indexOf(Um), 1), Um.stop(), !0)
      }
    }
    class Jx {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bx.e;
        this.sound = mm, this.onError = Hm, this.idle = Um, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = mm => {
          this.cancelIdle = null;
          try {
            if (mm.timeRemaining() >= 1) {
              let mm = this.queue.shift();
              for (; void 0 !== mm && !this.load(mm);) mm = this.queue.shift()
            }
          } catch (Hm) {
            this.onError(Hm)
          } finally {
            this.schedule()
          }
        }
      }
      preload(mm) {
        const Hm = [...mm].sort(((mm, Hm) => mm - Hm));
        for (const Um of Hm) this.asked.has(Um) || (this.asked.add(Um), this.queue.push(Um));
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
        const Hm = this.sound(mm, !1),
          Um = this.sound(mm, !0),
          [dm, xm] = "unloaded" === Hm.state() && "unloaded" !== Um.state() ? [Um, Hm] : [Hm, Um],
          Am = this.gen,
          Dm = () => {
            try {
              Am === this.gen && "unloaded" === xm.state() && xm.load()
            } catch (mm) {
              this.onError(mm)
            }
          },
          Bm = dm.state();
        return "unloaded" === Bm ? (dm.once("load", Dm), dm.load(), !0) : "unloaded" === xm.state() && ("loading" === Bm ? (dm.once("load", Dm), !1) : (xm.load(), !0))
      }
    }
    var ux = Um(44940);

    function Tx(mm) {
      var Hm;
      const Um = function(mm) {
        let Hm = 0,
          Um = lx.length;
        for (; Hm < Um;) {
          const dm = Hm + Um >>> 1;
          lx[dm] < mm ? Hm = dm + 1 : Um = dm
        }
        return Hm
      }(mm);
      if ("" === mm || null === (Hm = lx[Um]) || void 0 === Hm || !Hm.startsWith(mm)) return null;
      if (lx[Um] === mm) return [Um, 1];
      let dm = Um + 1;
      for (; dm < lx.length && lx[dm].startsWith(mm);) dm++;
      return [Um, dm - Um]
    }

    function ex(mm) {
      let [Hm, Um] = mm, dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Um ? Hm : Hm + Math.floor(dm() * Um)
    }

    function Sx(mm) {
      for (const Hm of px)
        if (Hm[0] <= mm && mm < Hm[0] + Hm[1]) return Hm;
      return null
    }

    function rx(mm) {
      const Hm = [];
      for (const Um of mm) {
        const mm = Tx(Um);
        if (null !== mm)
          for (let Um = mm[0]; Um < mm[0] + mm[1]; Um++) Hm.push(Um)
      }
      return Hm
    }

    function gx(mm) {
      const Hm = [];
      for (let Um = 0; Um < Ix.length; Um++) Ix[Um] === mm && Hm.push(Um);
      return Hm
    }
    const yx = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Ex = TU.h.Rk * TU.h.playerEyeToHeightRatio,
      Vx = [0, 0, -1, 0, 1, 0],
      Wx = kx.indexOf("note");

    function Ox(mm) {
      return mm >= 0 ? Math.min(1, mm) : 0
    }
    class fx {
      constructor(mm, Hm, Um, dm, xm) {
        this.group = mm, this.loudness = Hm, this.startMs = Um, this.howl = dm, this.host = xm, this.id = 0, this.direct = !1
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
    class Gx {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dm = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = mm, this.listener = Hm, this.now = Um, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new zx, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: mm => this.aliveVoice(mm),
          started: mm => this.started.has(mm),
          drop: mm => {
            var Hm;
            null === (Hm = this.live.get(mm)) || void 0 === Hm || Hm.howl.stop(mm), this.forget(mm)
          }
        }, this.handlers = {
          playSound: (mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) => {
            if (dm >= lx.length) return;
            const Lm = 0 !== (xm & Nm.Od.Loop);
            (0, Qx.q)("audio") && lx[dm].startsWith("water") && (0, Qx.j)("audio", `water: play ${lx[dm]} volume ${Dm.toFixed(2)}${Lm?" loop":""}${xm&Nm.Od.TwoD?"":" spatial (not the local player's)"}`), xm & Nm.Od.TwoD ? this.start(dm, !1, Dm, Am, Bm, Lm, Sx(dm)) : this.startSpatial(dm, Dm, Am, Bm, Lm, mm, Hm, Um, Pm, this.earDistSq(mm, Hm, Um), Sx(dm))
          },
          soundPos: (mm, Hm, Um, dm) => {
            const xm = this.core.get(dm);
            var Am;
            void 0 !== xm && (null === (Am = this.live.get(xm)) || void 0 === Am || Am.howl.pos(Um, Hm, mm, xm))
          },
          soundSet: (mm, Hm, Um, dm) => {
            const xm = this.core.get(mm),
              Am = void 0 === xm ? void 0 : this.live.get(xm);
            void 0 !== xm && Am && (this.setRel(xm, Hm), Am.rate = Um, Am.howl.rate(Um, xm), Am.spatial && Am.howl.pannerAttr({
              refDistance: dm
            }, xm))
          },
          soundFade: (mm, Hm, Um, dm) => {
            const xm = this.core.get(mm);
            void 0 !== xm && this.fade(xm, Hm, Um, 0 !== (dm & Nm.Md.StopAfter))
          },
          soundStop: mm => {
            const Hm = this.core.get(mm);
            void 0 !== Hm && (this.stopSound(Hm), this.forget(Hm))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Jx(((mm, Hm) => this.howl(mm, Hm)), (mm => {
          this.errors++, console.error("Audio preload failed", mm)
        }), dm)
      }
      preload(mm) {
        this.loader.preload(mm)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let mm = 0; mm < lx.length; mm++) {
          if (Kx.c.has(kx[Ix[mm]])) continue;
          const Hm = [];
          for (const Um of [!1, !0]) {
            const dm = wx(mm, Um),
              xm = this.howls.get(dm);
            void 0 !== xm && "loading" !== xm.state() && Hm.push({
              key: dm,
              howl: xm
            })
          }
          if (Hm.some((mm => {
              let {
                howl: Hm
              } = mm;
              return "loaded" === Hm.state()
            })))
            for (const {
                key: mm,
                howl: Um
              }
              of Hm) this.howls.delete(mm), "loaded" === Um.state() ? (0, Mx.k)(Um) : Um.unload()
        }
      }
      onAudioEvent(mm, Hm, Um, dm) {
        if (mm < Nm.s.PlaySound || mm > Nm.s.SoundReset) return !1;
        try {
          return (0, Nm.Xd)(mm, Hm, Um, dm, this.handlers)
        } catch (xm) {
          return this.errors++, console.error("Audio event failed", xm), !0
        }
      }
      applyListener(mm) {
        const Hm = 0 !== Nm.B.underwater(mm, 0);
        Hm !== this.underwater && (this.underwater = Hm, this.listener.muffle(Hm));
        const Um = 0 !== Nm.B.waterNear(mm, 0);
        if (Um !== this.waterNear && (this.waterNear = Um, Um)) try {
          for (const mm of rx(Cx)) {
            const Hm = this.howl(mm, !1);
            "unloaded" === Hm.state() && Hm.load()
          }
        } catch (Am) {
          this.errors++, console.error("Audio preload failed", Am)
        }
        const dm = this.nextPose;
        for (let Dm = 0; Dm < 3; Dm++) dm[2 - Dm] = Nm.B.listener(mm, 0, Dm), dm[5 - Dm] = Nm.B.forward(mm, 0, Dm), dm[8 - Dm] = Nm.B.up(mm, 0, Dm);
        0 === dm[3] && 0 === dm[4] && 0 === dm[5] && dm.set(this.posed ? this.pose.subarray(3) : Vx, 3);
        for (let Dm = 0; Dm < 9; Dm++)
          if (!Number.isFinite(dm[Dm])) return;
        const xm = this.pose;
        if (this.posed) {
          let mm = !0;
          for (let Hm = 0; Hm < 9 && mm; Hm++) mm = dm[Hm] === xm[Hm];
          if (mm) return
        }
        this.listener.apply(dm) && (xm.set(dm), this.posed = !0)
      }
      playGame(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = Tx(mm);
        if (null === Bm) return ux.e;
        const Pm = ex(Bm),
          Lm = Bm[1] > 1 ? Bm : null;
        if (!Um) {
          const {
            howl: mm,
            id: Um
          } = this.start(Pm, !1, Hm, 0, 1, Dm, Lm);
          return this.gameSound(mm, Um, !1)
        }
        const Fm = Um[0],
          hm = Um[1] + Ex,
          bm = Um[2];
        if (!Number.isFinite(Fm) || !Number.isFinite(hm) || !Number.isFinite(bm)) return ux.e;
        let am;
        if (dm) {
          const mm = Fm - dm[0],
            Hm = hm - dm[1],
            Um = bm - dm[2];
          if (am = mm * mm + Hm * Hm + Um * Um, am > xm * xm) return ux.e
        } else am = this.earDistSq(Fm, hm, bm);
        const km = this.startSpatial(Pm, Hm, 0, 1, Dm, Fm, hm, bm, Am, am, Lm);
        return km ? this.gameSound(km.howl, km.id, !0) : ux.e
      }
      setMaster(mm, Hm) {
        this.level = Ox(mm);
        const Um = Hm ? this.level : 0;
        if (Um !== this.master) {
          this.master = Um;
          for (const [mm, Hm] of this.live) Yx(Hm), Hm.gain = Hm.rel * this.master, (0, Mx.i)(Hm.howl, Hm.gain, mm)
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
      gameSound(mm, Hm, Um) {
        const dm = {
          stop: () => (this.stopSound(Hm), dm),
          fade: (mm, Um, xm) => {
            var Am, Dm;
            const Bm = this.level > 0 ? Um / this.level : Um > 0 && null !== (Am = null === (Dm = this.live.get(Hm)) || void 0 === Dm ? void 0 : Dm.rel) && void 0 !== Am ? Am : 0;
            return this.fade(Hm, Bm, xm, !1), dm
          },
          rate: Um => {
            const xm = this.live.get(Hm);
            return xm && (xm.rate = function(mm) {
              return mm > 0 && mm < 1 / 0 ? mm : 1
            }(Um), mm.rate(xm.rate, Hm)), dm
          },
          getVolume: () => {
            var mm, Um;
            return (null !== (mm = null === (Um = this.live.get(Hm)) || void 0 === Um ? void 0 : Um.rel) && void 0 !== mm ? mm : 0) * this.level
          },
          getRelativeVolume: () => {
            var mm, Um;
            return null !== (mm = null === (Um = this.live.get(Hm)) || void 0 === Um ? void 0 : Um.rel) && void 0 !== mm ? mm : 0
          },
          setRelativeVolume: mm => (this.setRel(Hm, mm), dm),
          fadeRelativeVolume: (mm, Um) => (this.fade(Hm, mm, Um, !1), dm),
          setPannerAttr: xm => {
            if (Um && this.live.has(Hm)) {
              const Um = {
                ...yx,
                refDistance: 3
              };
              for (const [mm, Hm] of Object.entries(xm)) "number" !== typeof Hm && "string" !== typeof Hm || (Um[mm] = Hm);
              mm.pannerAttr({
                coneOuterAngle: Um.coneOuterAngle
              }, Hm), mm.pannerAttr(Um, Hm)
            }
            return dm
          },
          setPosition: xm => (Um && this.live.has(Hm) && Number.isFinite(xm[0] + xm[1] + xm[2]) && mm.pos(xm[2], xm[1], xm[0], Hm), dm),
          setMuffle: Um => (this.live.has(Hm) && this.listener.muffleSound(mm, Hm, Um), dm)
        };
        return dm
      }
      startSpatial(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm) {
        const hm = this.howl(mm, !0);
        let bm = null;
        if (!xm) {
          if (this.failed.has(hm)) return null;
          const Um = Ix[mm] === Wx ? null : (am = lx[mm]).replace(/[_\-\s]*\d+$/, "") || am,
            dm = function(mm, Hm, Um) {
              return Um <= 0 ? 0 : mm * Um / Math.max(Hm, Um)
            }(Ox(Hm), Math.sqrt(Lm), Pm);
          if (bm = new fx(Um, dm, this.now(), hm, this.voiceHost), !this.voices.admit(bm)) return null
        }
        var am;
        this.loadOnFirstPlay(hm, Fm, !0);
        const km = function(mm, Hm, Um, dm, xm) {
          if ("loaded" !== mm.state() || 0 !== mm._queue.length || !Number.isFinite(Hm + Um + dm)) return xm();
          mm._pos = [dm, Um, Hm];
          try {
            return xm()
          } finally {
            mm._pos = null
          }
        }(hm, Am, Dm, Bm, (() => this.start(mm, !0, Hm, Um, dm, xm, Fm)));
        return bm && (bm.id = km.id, bm.direct = "loaded" === hm.state() && !hm._playLock), hm.pannerAttr({
          coneOuterAngle: 360
        }, km.id), hm.pannerAttr({
          ...yx,
          refDistance: Pm
        }, km.id), hm.pos(Bm, Dm, Am, km.id), !xm && this.posed && (0, qx.e)() && (0, qx.d)(kx[Ix[mm]], lx[mm], Am - this.pose[2], Bm - this.pose[0]), km
      }
      aliveVoice(mm) {
        const Hm = this.live.get(mm);
        if (!Hm) return;
        const Um = Hm.howl._soundById(mm);
        if (Um && !Um._ended) return Hm;
        this.forget(mm)
      }
      earDistSq(mm, Hm, Um) {
        if (!this.posed) return 0;
        const dm = mm - this.pose[2],
          xm = Hm - this.pose[1],
          Am = Um - this.pose[0];
        return dm * dm + xm * xm + Am * Am
      }
      start(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = Ox(Um),
          Pm = this.howl(mm, Hm);
        this.loadOnFirstPlay(Pm, Dm, Hm);
        const Lm = Pm.play(Mx.e),
          Fm = Bm * this.master;
        return (0, Mx.i)(Pm, Fm, Lm), this.live.set(Lm, {
          howl: Pm,
          rel: Bm,
          gain: Fm,
          fadeFrom: Fm,
          fadeAt: 0,
          fadeMs: 0,
          waitingFadeMs: 0,
          rate: xm,
          handle: dm,
          spatial: Hm,
          stopTimer: void 0
        }), 0 !== dm && this.core.set(dm, Lm), 1 !== xm && Pm.rate(xm, Lm), Am && Pm.loop(!0, Lm), {
          howl: Pm,
          id: Lm
        }
      }
      loadOnFirstPlay(mm, Hm, Um) {
        "unloaded" === mm.state() && (mm.load(), null !== Hm && this.loadPick(Hm, Um))
      }
      loadPick(mm, Hm) {
        let [Um, dm] = mm;
        for (let Am = Um; Am < Um + dm; Am++) {
          var xm;
          const mm = this.howl(Am, Hm);
          "unloaded" === mm.state() && "loading" !== (null === (xm = this.howls.get(wx(Am, !Hm))) || void 0 === xm ? void 0 : xm.state()) && mm.load()
        }
      }
      howl(mm, Hm) {
        const Um = wx(mm, Hm);
        let dm = this.howls.get(Um);
        if (!dm) {
          const xm = this.createHowl(lx[mm], Hm);
          xm.on("end", (mm => {
            xm.loop(mm) || this.forget(mm)
          })), xm.on("stop", (mm => {
            this.forget(mm)
          })), xm.on("play", (mm => {
            const Hm = this.live.get(mm);
            Hm && (this.started.add(mm), Hm.waitingFadeMs > 0 && this.runFade(Hm, mm, Hm.fadeFrom, Hm.waitingFadeMs))
          })), xm.on("loaderror", (mm => {
            if ("loaded" !== xm.state()) {
              this.failed.add(xm);
              for (const [mm, Hm] of this.live) Hm.howl === xm && this.forget(mm)
            } else "number" === typeof mm && this.forget(mm)
          })), this.howls.set(Um, xm), dm = xm
        }
        return dm
      }
      setRel(mm, Hm) {
        const Um = this.live.get(mm);
        Um && (ix(Um), Yx(Um), Um.rel = Ox(Hm), Um.gain = Um.rel * this.master, (0, Mx.i)(Um.howl, Um.gain, mm))
      }
      fade(mm, Hm, Um, dm) {
        const xm = this.live.get(mm);
        if (!xm) return;
        ix(xm);
        const {
          howl: Am
        } = xm, Dm = xm.waitingFadeMs > 0 ? xm.fadeFrom : this.gainNow(xm);
        xm.rel = Ox(Hm), xm.gain = xm.rel * this.master;
        const Bm = Um > 0 ? Math.min(Um, 65535) : 0,
          Pm = "loaded" !== Am.state() || Am._playLock,
          Lm = !this.started.has(mm) && (Pm || Am._queue.length > 0),
          Fm = 0 === Bm || Dm === xm.gain || Pm && !Lm && Am._queue.some((mm => "fade" === mm.event));
        Yx(xm), Fm ? (0, Mx.i)(Am, xm.gain, mm) : Lm ? (xm.fadeFrom = Dm, xm.waitingFadeMs = Bm) : this.runFade(xm, mm, Dm, Bm), dm && (Fm ? this.stopSound(mm) : xm.stopTimer = setTimeout((() => {
          xm.stopTimer = void 0, this.stopSound(mm)
        }), Bm))
      }
      stopSound(mm) {
        const Hm = this.live.get(mm);
        Hm && (Hm.waitingFadeMs > 0 && (Hm.waitingFadeMs = 0, (0, Mx.i)(Hm.howl, 0, mm)), Hm.howl.stop(mm))
      }
      runFade(mm, Hm, Um, dm) {
        mm.waitingFadeMs = 0, mm.fadeFrom = Um, mm.fadeAt = this.now(), mm.fadeMs = dm, mm.howl.fade(Um, mm.gain, dm, Hm)
      }
      gainNow(mm) {
        if (mm.fadeMs > 0) {
          const Hm = (this.now() - mm.fadeAt) / mm.fadeMs;
          if (Hm < 1) return mm.fadeFrom + (mm.gain - mm.fadeFrom) * Math.max(0, Hm);
          mm.fadeMs = 0
        }
        return mm.gain
      }
      forget(mm) {
        this.started.delete(mm);
        const Hm = this.live.get(mm);
        Hm && (ix(Hm), this.live.delete(mm), 0 !== Hm.handle && this.core.get(Hm.handle) === mm && this.core.delete(Hm.handle))
      }
    }

    function wx(mm, Hm) {
      return 2 * mm + (Hm ? 1 : 0)
    }

    function Yx(mm) {
      mm.fadeMs = 0, mm.waitingFadeMs = 0
    }

    function ix(mm) {
      void 0 !== mm.stopTimer && (clearTimeout(mm.stopTimer), mm.stopTimer = void 0)
    }
    var mA = Um(44747);

    function HA(mm, Hm) {
      return Hm.set(mm), Hm
    }
    class UA {
      constructor(mm, Hm, Um, dm) {
        this.key = mm, this.model = Hm, this.host = dm, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.eT = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.pk = !1, this.capacity = Math.max(1, Math.ceil(Um)), this.records = new Float32Array(this.capacity * Hd.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Nm.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(dm.cmd())
      }
      setOrigin(mm, Hm, Um) {
        this.origin[0] = mm, this.origin[1] = Hm, this.origin[2] = Um
      }
      markDirty(mm) {
        !this.pk && mm >= 0 && mm < this.capacity && mm < Nm.qc.Max && this.rC(mm, mm + 1)
      }
      commit(mm) {
        if (this.pk) return;
        (mm = Math.min(Math.max(Math.floor(mm), 0), this.capacity, Nm.qc.Max)) > this.count && this.rC(this.count, mm), this.count = mm;
        const {
          origin: Hm,
          sentOrigin: Um,
          dirtyList: dm
        } = this, xm = this.eT !== mm, Am = Um[0] !== Hm[0] || Um[1] !== Hm[1] || Um[2] !== Hm[2];
        if (0 === dm.length && !xm && !Am) return;
        const Dm = this.host.cmd();
        if (!Dm || !this.make(Dm)) return;
        const Bm = dm.length,
          {
            records: Pm,
            tailView: Lm
          } = this;
        for (let Fm = 0; Fm < Bm; Fm++) {
          const mm = dm[Fm],
            Hm = mm * Hd.c,
            Um = Fm * Nm.qc.Bytes,
            xm = 0 !== Pm[Hm + Hd.g] ? Nm.qc.Hidden : 0;
          Lm.setUint32(Um, (mm | xm) >>> 0, !0), Lm.setFloat32(Um + 4, Pm[Hm], !0), Lm.setFloat32(Um + 8, Pm[Hm + 1], !0), Lm.setFloat32(Um + 12, Pm[Hm + 2], !0)
        }
        if ((0, Nm.Ce)(Dm, 0, this.key, mm, Hm, Bm, this.tailOf(Bm))) {
          for (let mm = 0; mm < Bm; mm++) this.isDirty[dm[mm]] = 0;
          dm.length = 0, this.eT = mm, Um[0] = Hm[0], Um[1] = Hm[1], Um[2] = Hm[2]
        }
      }
      grow(mm) {
        (mm = Math.ceil(mm)) <= this.capacity || this.pk || (this.records = HA(this.records, new Float32Array(mm * Hd.c)), this.isDirty = HA(this.isDirty, new Uint8Array(mm)), this.tail = new Uint8Array(mm * Nm.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = mm)
      }
      dispose() {
        this.pk || (this.pk = !0, this.host.pk(this, this.made ? this.key : null))
      }
      make(mm) {
        if (!this.made && mm) {
          const {
            item: Hm,
            scale: Um,
            yaw: dm
          } = this.model;
          this.made = (0, Nm.Ie)(mm, 0, this.key, Hm, Um, dm)
        }
        return this.made
      }
      tailOf(mm) {
        const Hm = mm * Nm.qc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Hm || (this.tailCut = this.tail.subarray(0, Hm)), this.tailCut
      }
      rC(mm, Hm) {
        const {
          dirtyList: Um,
          isDirty: dm
        } = this;
        for (let xm = mm; xm < Hm; xm++) 0 === dm[xm] && (dm[xm] = 1, Um.push(xm))
      }
    }
    var dA = Um(46135);
    const xA = new TextEncoder,
      AA = new Uint8Array(0),
      DA = [0, 0, 0];
    class BA {
      constructor(mm, Hm) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: mm,
          serverId: Hm,
          owes: mm => {
            this.owing.add(mm)
          },
          settled: (mm, Hm) => {
            this.owing.delete(mm), Hm && this.live.delete(mm)
          }
        }
      }
      create(mm, Hm) {
        return function(mm) {
          return km.n.includes(mm)
        }(mm) ? this.add({
          lifeform: bm.j.indexOf(mm)
        }, Hm) : null
      }
      createCosmetic(mm, Hm) {
        const Um = dA.COSMETIC_MODEL_KEYS.get(mm);
        return void 0 === Um ? null : this.add({
          attachment: Um
        }, Hm)
      }
      add(mm, Hm) {
        const Um = new PA(++this.keys, mm, Hm, this.host);
        return this.live.add(Um), Um
      }
      disposeAll() {
        for (const mm of [...this.live]) mm.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const mm = this.host.cmd();
        for (const Hm of this.owing)
          if (!Hm.sync(mm)) return
      }
    }
    class PA {
      constructor(mm, Hm, Um, dm) {
        this.key = mm, this.source = Hm, this.scale = Um, this.host = dm, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = AA, this.perch = null, this.opacity = 1, this.owed = 1, this.pk = !1, this.sync()
      }
      setPose(mm, Hm) {
        this.pk || (this.feet[0] = mm[0], this.feet[1] = mm[1], this.feet[2] = mm[2], this.yaw = Hm, this.owed |= 2, this.sync())
      }
      setVisible(mm) {
        this.pk || mm === this.visible || (this.visible = mm, this.owed |= 4, this.sync())
      }
      setClip(mm) {
        this.pk || mm === this.clip || (this.clip = mm, this.clipBytes = null === mm ? AA : xA.encode(mm), this.owed |= 16, this.sync())
      }
      setPerch(mm) {
        this.pk || (this.perch = mm, this.owed |= 32, this.sync())
      }
      setOpacity(mm) {
        !this.pk && mm !== this.opacity && Number.isFinite(mm) && (this.opacity = mm, this.owed |= 64, this.sync())
      }
      dispose() {
        this.pk || (this.pk = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(mm) ? (this.host.settled(this, this.pk), !0) : (this.host.owes(this), !1)
      }
      write(mm) {
        if (!mm) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Nm.Se)(mm, 0, this.key, this.source.lifeform, this.scale) : (0, Nm.je)(mm, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Hm,
          perch: Um
        } = this, dm = (2 & Hm ? Nm.Lc.Pose : 0) | (4 & Hm ? Nm.Lc.Visible : 0) | (16 & Hm ? Nm.Lc.Clip : 0) | (32 & Hm ? Nm.Lc.Perch : 0) | (64 & Hm ? Nm.Lc.Opacity : 0);
        if (0 !== dm) {
          var xm, Am;
          if (!(0, Nm.Oe)(mm, 0, this.key, dm, this.visible ? 1 : 0, Um ? 1 : 0, this.feet, this.yaw, Um ? this.host.serverId(Um.Kd) : 0, null !== (xm = null === Um || void 0 === Um ? void 0 : Um.offset) && void 0 !== xm ? xm : DA, null !== (Am = null === Um || void 0 === Um ? void 0 : Um.yaw) && void 0 !== Am ? Am : 0, this.opacity, 16 & Hm ? this.clipBytes : AA)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, Nm.Ke)(mm, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var LA = Um(45122);

    function FA(mm, Hm, Um, dm) {
      return (0, LA.b)(), (0, Nm.Hf)(mm, Hm, Um, dm)
    }
    var hA = Um(44736),
      bA = Um(45128);
    const aA = [0, 0, 0],
      kA = [0, 0, 0],
      RA = [0, 0, 0],
      lA = [0, 0, 0],
      IA = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      NA = [0, 0, 0],
      sA = [0, 0],
      pA = [1, 1, 1],
      MA = 1 / 3;
    const KA = Ud.g;

    function QA(mm) {
      const Hm = Ud.c[mm],
        Um = Hm && Ud.g[Hm.mainMultiblock];
      return Um && {
        main: Um,
        x: Hm.compX,
        y: Hm.compY,
        z: Hm.compZ
      }
    }

    function qA(mm) {
      if (null === mm || void 0 === mm) return Nm.Rc;
      const Hm = +mm;
      return Number.isInteger(Hm) && Hm >= -2147483648 && Hm <= 2147483647 && String(Hm) === String(mm) ? Hm : Nm.Rc
    }

    function cA(mm, Hm, Um) {
      return (0, Nm.Mf)(mm, 0, Hm, null !== Um && void 0 !== Um ? Um : Number.NaN)
    }
    class vA {
      constructor(mm) {
        this.deps = mm, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new BA((() => this.deps.cmd()), qA), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * Hd.i), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Hx((mm => {
          const Hm = this.deps.sendCmd();
          null !== Hm && FA(Hm, 0, hA.c.GameCodeMessage, (0, vU.e)((0, hA.y)(mm)))
        }), (() => this.deps.connectionSuspended()), Yd), this.poolHost = {
          cmd: () => this.deps.cmd(),
          pk: (mm, Hm) => {
            this.livePools.delete(mm), null !== Hm && (this.owedFrees.push(Hm), this.flushOwed())
          }
        }, this.api = mm.api, this.live = mm.live, this.chunks = mm.chunks, this.items = mm.items, this.tables = mm.tables
      }
      isLocal(mm) {
        return null !== mm && void 0 !== mm && +mm === this.api.localId
      }
      assertLocal(mm, Hm) {
        if (!this.isLocal(mm)) throw new Error(`Attempted to ${Hm} for a player that is not the local player`)
      }
      zN(mm) {
        const Hm = this.api.zN(mm);
        if (!Hm) throw new Error(`Entity ${mm} has no replicated position`);
        return Hm
      }
      checkValid(mm) {
        return !!this.deps.isSessionLive() && (null === mm || void 0 === mm || this.api.checkValid(mm))
      }
      isAlive(mm) {
        return !1 !== this.api.isAlive(mm)
      }
      getItemStat(mm, Hm, Um) {
        return this.isLocal(mm) || null !== mm && "Player" === this.api.getEntityType(mm) ? this.tables.getItemStat(Hm, Um) : this.tables.getDefaultItemStat(Hm, Um)
      }
      getClientOption(mm, Hm) {
        return this.assertLocal(mm, "get a client option"), this.tables.getClientOption(Hm)
      }
      openShop(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(mm, "open shop"), Pm.l.Oh("showShopFromServer", {
          toggle: Hm,
          hm: Um
        }, !0)
      }
      sendMessage(mm, Hm, Um) {
        this.assertLocal(mm, "send a message");
        const dm = "string" === typeof Hm ? [{
          str: Hm,
          style: Um
        }] : Hm;
        Pm.l.Oh("chat", {
          content: dm
        }, !0)
      }
      getEntityType(mm) {
        return this.api.getEntityType(mm)
      }
      getEntityName(mm) {
        const Hm = qA(mm);
        return Hm === Nm.Rc ? void 0 : (0, mA.g)(this.api, Hm)
      }
      hasEffect(mm, Hm) {
        const Um = qA(mm);
        return Um !== Nm.Rc && (0, mA.f)(this.api, Um, Hm)
      }
      getMetaInfo(mm) {
        return this.tables.getMetaInfo(mm)
      }
      getPlayerDbId(mm) {
        return this.assertLocal(mm, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(mm, Hm, Um) {
        if (!this.chunks.dataCleared(mm, Hm, Um)) return (0, mA.d)(this.api, mm, Hm, Um)
      }
      rb(mm, Hm, Um, dm) {
        this.setBlockId(mm, Hm, Um, this.tables.getItemId(dm))
      }
      setOtherEntitySetting(mm, Hm, Um, dm) {
        if (!this.isLocal(mm)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Nm.$c, Um)) throw new Error(`Unknown other-entity setting ${Um}`);
        const xm = Nm.$c[Um],
          Am = qA(Hm);
        if (Am === Nm.Rc || !this.deps.beforeWrite()) return;
        const Dm = (0, vU.e)(dm);
        if (Dm.length > 16384) throw new Error(`The other-entity setting ${Um}'s value is over 16384 bytes`);
        const Bm = this.api.memoryView(Uint8Array, this.api.scratch(), Dm.length, "set_other_entity_setting's value");
        Bm && (Bm.set(Dm), this.api.queries.setOtherEntitySetting(Am, xm, Dm.length))
      }
      getPositionView(mm) {
        return this.live.position(+mm)
      }
      readDrawnPosition(mm, Hm) {
        return this.api.readDrawnPosition(qA(mm), Hm)
      }
      getDrawnHeading(mm) {
        const Hm = this.drawnEntity(mm);
        if (!Hm) return null;
        if (1 === Nm.wb.headingIsDrawn(Hm, 0)) return Nm.wb.heading(Hm, 0);
        const Um = this.api.apiView;
        return this.isLocal(mm) && 0 === (Nm.x.playerFlags(Um, 0) & Nm.sd.FreeCam) ? Nm.x.heading(Um, 0) : null
      }
      getDrawnEyeHeight(mm) {
        const Hm = this.drawnEntity(mm),
          Um = Hm ? Nm.wb.eyeHeight(Hm, 0) : 0;
        return Um > 0 ? Um : null
      }
      getServerOpacity(mm) {
        const Hm = this.drawnEntity(mm);
        return Hm ? Nm.wb.opacity(Hm, 0) : 1
      }
      isArmourPartWorn(mm, Hm) {
        const Um = this.drawnEntity(mm);
        return null !== Um && 0 !== (Nm.wb.armourWorn(Um, 0) & 1 << bm.c.indexOf(Hm))
      }
      drawnEntity(mm) {
        const Hm = qA(mm);
        return Hm === Nm.Rc || this.api.queries.directorEntity(Hm) < Nm.wb.BYTES ? null : this.api.scratchData(Nm.wb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(mm) {
        const Hm = qA(mm);
        return Hm !== Nm.Rc && 1 === this.api.queries.entityDrawn(Hm)
      }
      getPlayerIds() {
        return bA.d.ids()
      }
      getPlayerCosmetics(mm) {
        var Hm;
        return null !== (Hm = (0, bA.h)(mm)) && void 0 !== Hm ? Hm : null
      }
      getLocalPlayerMovement() {
        const mm = Nm.x.playerFlags(this.api.apiView, 0);
        return 0 === (mm & Nm.sd.Replay) && this.api.readDrawnPosition(this.api.localId, RA) ? {
          onGround: 0 !== (mm & Nm.sd.OnGround),
          jumpHeld: 0 !== (mm & Nm.sd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !Vd(mm = this.deps.localPhysicsType()) && mm !== Cm.r.SLEEPING;
        var mm
      }
      uE(mm) {
        return this.isLocal(mm) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var mm, Hm;
        return "Gun" === (null === (mm = this.aliveHeld()) || void 0 === mm || null === (Hm = mm.typeObj) || void 0 === Hm ? void 0 : Hm.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var mm, Hm;
        const Um = (0, fd.c)(Wd.d.get("crosshairGameView"), Wd.d.get("crosshairShownOverride"));
        if (null !== Um) return Um;
        const dm = null === (mm = this.aliveHeld()) || void 0 === mm ? void 0 : mm.typeObj,
          xm = "Gun" === (null === dm || void 0 === dm ? void 0 : dm.type),
          Am = xm || !0 === (null === dm || void 0 === dm ? void 0 : dm.showsAimingUi),
          Dm = 0 === (Nm.x.playerFlags(this.api.apiView, 0) & Nm.sd.ZoomFirstPerson),
          Bm = null !== (Hm = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Hm ? Hm : null;
        return (0, fd.j)({
          gun: xm,
          aimable: Am
        }, Dm, (0, Gd.c)(), Bm)
      }
      setCrosshairShown(mm) {
        Wd.d.set({
          crosshairShownOverride: mm
        })
      }
      getInventoryFreeSlotCount(mm) {
        return this.isLocal(mm) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(mm) {
        return this.isLocal(mm) ? this.items.selectedSlot : null
      }
      getItemSlot(mm, Hm) {
        return this.isLocal(mm) ? this.items.slot(Hm) : null
      }
      swapInventorySlots(mm, Hm) {
        return this.items.swap(mm, Hm)
      }
      isPlayerCrouching(mm) {
        if (this.isLocal(mm)) return 0 !== (Nm.x.playerFlags(this.api.apiView, 0) & Nm.sd.Crouching);
        const Hm = qA(mm);
        return Hm !== Nm.Rc && 1 === this.api.queries.entityCrouching(Hm)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Nm.x.playerFlags(this.api.apiView, 0) & Nm.sd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.WE()
      }
      getActionRay() {
        const mm = this.api.apiView;
        for (let Hm = 0; Hm < 3; Hm++) IA.origin[Hm] = Nm.x.aHm(mm, 0, Hm), IA.direction[Hm] = Nm.x.actionDir(mm, 0, Hm);
        return IA
      }
      canModifyBlockAt(mm, Hm, Um) {
        return 1 === this.api.queries.canModify(mm, Hm, Um)
      }
      isSolidToPlayerBlockId(mm) {
        return this.tables.isSolidBlockId(mm) && !this.chunks.isWalkThrough(mm)
      }
      blockNameToBlockId(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(mm, Hm)
      }
      blockIdToBlockName(mm) {
        return this.tables.nameOfId(mm)
      }
      kHm(mm, Hm, Um, dm, xm) {
        return 1 === this.api.queries.terrainBlocked(dm, mm, Hm, Um, qA(null !== xm && void 0 !== xm ? xm : null))
      }
      getChunkVersion(mm, Hm, Um) {
        return this.chunks.version(mm, Hm, Um)
      }
      scanBlocks(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        return this.chunks.scan(mm, Hm, Um, dm, xm, Am, Dm, Bm)
      }
      readColumnTops(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        this.chunks.columnTops(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(mm, Hm, Um) {
        return this.chunks.isLoaded(mm, Hm, Um)
      }
      getBlockId(mm, Hm, Um) {
        return this.chunks.XP(mm, Hm, Um)
      }
      playSound(mm, Hm, Um, dm, xm) {
        let Am = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(mm)) return null;
        const Dm = this.playSoundFrom(Hm, Um, xm, Am);
        return 1 === dm ? Dm : Dm.rate(dm)
      }
      preloadSounds(mm) {
        var Hm, Um;
        null === (Hm = (Um = this.deps).preloadSounds) || void 0 === Hm || Hm.call(Um, mm)
      }
      prepareSoundMuffle(mm) {
        ! function(mm) {
          (0, Dx.whenAudioOutput)((() => {
            (0, Bx.e)((() => {
              const {
                ctx: Hm,
                masterGain: Um
              } = Dx.howlerOutput;
              Hm && Um && bx(Hm, Um, mm)
            }))
          }))
        }(mm)
      }
      setLavaMuffle(mm) {
        (0, ax.e)(mm)
      }
      playSoundFrom(mm, Hm, Um, dm) {
        var xm, Am;
        const Dm = this.deps.playSound;
        if (!Dm) return ux.e;
        const Bm = null === Um || void 0 === Um ? void 0 : Um.OU,
          Pm = null !== (xm = null === Um || void 0 === Um ? void 0 : Um.maxHearDist) && void 0 !== xm ? xm : 15,
          Lm = null !== (Am = null === Um || void 0 === Um ? void 0 : Um.refDistance) && void 0 !== Am ? Am : 3;
        let Fm = null;
        if (Array.isArray(Bm)) aA[0] = Bm[0], aA[1] = Bm[1], aA[2] = Bm[2], Fm = aA;
        else if (void 0 !== Bm && null !== Bm) {
          const mm = qA(Bm);
          if (!this.api.isLocal(mm)) {
            if (!this.api.readPosition(mm, aA)) return ux.e;
            Fm = aA
          }
        }
        return Dm(mm, Hm, Fm, Fm && this.ear(), Pm, Lm, dm)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, kA)) kA[1] += Ex;
        else {
          const mm = this.api.apiView;
          if (0 === Nm.x.viewProj(mm, 0, 3) && 0 === Nm.x.viewProj(mm, 0, 7) && 0 === Nm.x.viewProj(mm, 0, 11)) return null;
          for (let Hm = 0; Hm < 3; Hm++) kA[Hm] = Nm.x.eye(mm, 0, Hm)
        }
        return Number.isFinite(kA[0] + kA[1] + kA[2]) ? kA : null
      }
      setBlockId(mm, Hm, Um, dm) {
        if (!Number.isInteger(dm) || dm < 0 || dm > 65535) throw new Error(`Invalid block id ${dm}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(mm, Hm, Um)) return;
        const xm = Math.floor(mm),
          Am = Math.floor(Hm),
          Dm = Math.floor(Um),
          Bm = this.predictedCells(xm, Am, Dm, dm);
        if (1 === this.api.queries.rb(xm, Am, Dm, dm)) {
          for (let mm = 0; mm < Bm.length; mm += 5) this.chunks.setOverlay(Bm[mm], Bm[mm + 1], Bm[mm + 2], Bm[mm + 3], 1 === Bm[mm + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(mm) {
        return (0, Od.e)(Wd.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, mm)
      }
      createParticles(mm, Hm) {
        return this.deps.particles.create(mm, Hm)
      }
      playParticleEffect(mm) {
        this.deps.particles.playEffect(mm)
      }
      burstParticlePreset(mm, Hm, Um) {
        this.deps.particles.burstPreset(mm, Hm, Um)
      }
      createGameMesh(mm, Hm, Um) {
        const dm = ++this.meshKeys,
          xm = this.deps.cmd();
        if (!xm) return dm;
        const {
          look: Am,
          colour: Dm
        } = function(mm) {
          switch (mm.kind) {
            case void 0:
            case "flatEmissive":
              return mm.onTop ? {
                look: Nm.Zb.FlatOnTop,
                colour: [...mm.rgb, mm.alpha]
              } : mm.opaque ? {
                look: Nm.Zb.FlatOpaque,
                colour: [...mm.rgb, 1]
              } : {
                look: Nm.Zb.Flat,
                colour: [...mm.rgb, mm.alpha]
              };
            case "chevronPath":
              return {
                look: Nm.Zb.Chevrons, colour: [...Ax(mm.colour), mm.alpha]
              };
            case "furnaceFire":
              return {
                look: Nm.Zb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Hm), Bm = Math.floor(mm.positions.length / 3), Pm = function(mm, Hm) {
          const Um = Math.floor(mm.positions.length / 3),
            dm = mm.indices.length,
            xm = Um * (Hm ? 5 : 3),
            Am = new Uint8Array(4 * (xm + dm)),
            Dm = new DataView(Am.buffer);
          for (let Lm = 0; Lm < 3 * Um; Lm++) Dm.setFloat32(4 * Lm, mm.positions[Lm], !0);
          if (Hm) {
            var Bm;
            const Hm = null !== (Bm = mm.uvs) && void 0 !== Bm ? Bm : [];
            for (let mm = 0; mm < 2 * Um; mm++) {
              var Pm;
              Dm.setFloat32(4 * (3 * Um + mm), null !== (Pm = Hm[mm]) && void 0 !== Pm ? Pm : 0, !0)
            }
          }
          for (let Lm = 0; Lm < dm; Lm++) Dm.setUint32(4 * (xm + Lm), mm.indices[Lm], !0);
          return Am
        }(mm, (0, Hd.k)(Hm));
        return (0, Nm.se)(xm, 0, dm, Am, Dm, Um, Bm, mm.indices.length, Pm) && this.liveMeshes.add(dm), dm
      }
      setGameMesh(mm, Hm) {
        var Um;
        const dm = this.deps.cmd();
        if (!dm) return;
        let xm = 0;
        Hm.anchor && (xm |= Nm.ac.Anchor, NA[0] = Hm.anchor[0], NA[1] = Hm.anchor[1], NA[2] = Hm.anchor[2]), void 0 !== Hm.visible && (xm |= Nm.ac.Visible), Hm.uvOffset && (xm |= Nm.ac.UvOffset, sA[0] = Hm.uvOffset[0], sA[1] = Hm.uvOffset[1]);
        const Am = null !== (Um = Hm.visibility) && void 0 !== Um ? Um : 1;
        void 0 !== Hm.visibility && (xm |= Nm.ac.Visibility), Hm.scale && (xm |= Nm.ac.Scale, pA[0] = Hm.scale[0], pA[1] = Hm.scale[1], pA[2] = Hm.scale[2]), 0 !== xm && (0, Nm.xe)(dm, 0, mm, xm, Hm.visible ? 1 : 0, NA, sA, Am, pA)
      }
      disposeGameMesh(mm) {
        const Hm = this.deps.cmd();
        Hm && !(0, Nm.ve)(Hm, 0, mm) || this.liveMeshes.delete(mm)
      }
      hasPackModel(mm) {
        var Hm, Um, dm;
        return null !== (Hm = null === (Um = (dm = this.deps).hasPackModel) || void 0 === Um ? void 0 : Um.call(dm, mm)) && void 0 !== Hm && Hm
      }
      disposeGameOutput() {
        const mm = mm => {
          try {
            mm()
          } catch (Hm) {
            console.error("Error freeing client game output", Hm)
          }
        };
        for (const Hm of [...this.liveMeshes]) mm((() => {
          this.disposeGameMesh(Hm)
        }));
        for (const Hm of [...this.livePools]) mm((() => {
          Hm.dispose()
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
      createInstancePool(mm, Hm) {
        const Um = this.tables.idOf(mm.item);
        if (void 0 === Um) return null;
        const dm = new UA(++this.poolKeys, {
          item: Um,
          scale: mm.scale,
          yaw: mm.yaw
        }, Hm, this.poolHost);
        return this.livePools.add(dm), dm
      }
      createMobModel(mm, Hm) {
        return this.mobModels.create(mm, Hm)
      }
      createCosmeticModel(mm, Hm) {
        return this.mobModels.createCosmetic(mm, Hm)
      }
      setRouteChevrons(mm) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !mm || 0 === mm.cells.length) return;
        const Hm = `${mm.colour} ${mm.alpha}`;
        Hm !== this.routeLook && (this.routeLook = Hm, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(mm) {
          const [Hm, Um, dm] = mm[0].pos, xm = [], Am = [], Dm = [];
          return mm.forEach(((mm, Bm) => {
            let {
              pos: Pm,
              way: [Lm, Fm]
            } = mm;
            const hm = Pm[0] - Hm + .5,
              bm = Pm[1] - Um + .04,
              am = Pm[2] - dm + .5,
              [km, Rm] = [.35 * -Fm, .35 * Lm],
              [lm, Im] = [Bm * MA, (Bm + 1) * MA],
              Nm = xm.length / 3;
            xm.push(hm - .5 * Lm + km, bm, am - .5 * Fm + Rm), xm.push(hm - .5 * Lm - km, bm, am - .5 * Fm - Rm), xm.push(hm + .5 * Lm + km, bm, am + .5 * Fm + Rm), xm.push(hm + .5 * Lm - km, bm, am + .5 * Fm - Rm), Am.push(0, lm, 1, lm, 0, Im, 1, Im), Dm.push(Nm, Nm + 1, Nm + 2, Nm + 1, Nm + 3, Nm + 2)
          })), {
            positions: xm,
            uvs: Am,
            indices: Dm
          }
        }(mm.cells), {
          kind: "chevronPath",
          colour: mm.colour,
          alpha: mm.alpha
        }, mm.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(mm) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(mm, 250) / 1e3 * 1.2 * MA) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(mm) {
        this.pendingStyle = mm, this.flushOwed()
      }
      setLavaLights(mm, Hm) {
        const Um = 4 * Math.max(0, Math.min(Hm, Hd.i));
        for (let dm = 0; dm < this.pendingLava.length; dm++) this.pendingLava[dm] = dm < Um ? mm[dm] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const mm = this.owedFrees;
        if (0 === mm.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const Hm = this.deps.cmd();
        if (!Hm) return mm.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Um = 0;
        for (; Um < mm.length && (0, Nm.Fe)(Hm, 0, mm[Um]);) Um++;
        mm.splice(0, Um);
        const dm = this.pendingStyle;
        if (void 0 !== dm) {
          (dm ? (0, Nm.Of)(Hm, 0, dm.width, dm.alpha, 1, dm.endAtSolidFace ? 1 : 0) : (0, Nm.Of)(Hm, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const xm = this.pendingFar;
        void 0 !== xm && (0, Nm.Lf)(Hm, 0, null !== xm && void 0 !== xm ? xm : 0, null === xm ? 1 : 0) && (this.pendingFar = void 0);
        const Am = this.pendingTurn;
        void 0 !== Am && (0, Nm.de)(Hm, 0, Am.direction, Am.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Nm.Vf)(Hm, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(mm, Hm) {
        const Um = this.deps.cmd(),
          dm = qA(mm);
        Um && dm !== Nm.Rc && (0, Nm._f)(Um, 0, dm, Hm)
      }
      setFacingTolerance(mm, Hm) {
        const Um = this.deps.cmd(),
          dm = qA(mm);
        Um && dm !== Nm.Rc && cA(Um, dm, Hm)
      }
      forEachEntity(mm) {
        const {
          api: Hm
        } = this;
        for (let Um = 0; Um < Hm.idStr.length; Um++) {
          const dm = Hm.idStr[Um];
          null === dm || cm(Hm.kinds[Um]) || mm(dm)
        }
      }
      getEntityInfo(mm) {
        return this.deps.entityInfo.get(mm)
      }
      isEntityInteractable(mm) {
        const Hm = qA(mm);
        return Hm !== Nm.Rc && 1 === this.api.queries.entityInteractable(Hm)
      }
      isLocalPlayer(mm) {
        return this.isLocal(mm)
      }
      getLineOwner(mm) {
        var Hm;
        const Um = null === (Hm = this.deps.entityInfo.get(mm)) || void 0 === Hm ? void 0 : Hm.meshOpts;
        if (!Um) return null;
        try {
          const {
            lineToEId: mm
          } = JSON.parse(Um);
          return null !== mm && void 0 !== mm ? mm : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const mm = this.api.apiView;
        return lA[0] = Nm.x.eye(mm, 0, 0), lA[1] = Nm.x.eye(mm, 0, 1), lA[2] = Nm.x.eye(mm, 0, 2), lA
      }
      getCameraFar() {
        return Nm.x.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(mm) {
        null !== mm && (this.farSet = !0), this.pendingFar = mm, this.flushOwed()
      }
      turnCamera(mm, Hm) {
        this.writeTurn({
          direction: [mm[0], mm[1], mm[2]],
          ms: Hm
        })
      }
      writeTurn(mm) {
        const Hm = this.deps.cmd();
        this.pendingTurn = Hm && !(0, Nm.de)(Hm, 0, mm.direction, mm.ms) ? mm : void 0
      }
      clearPickupDelay(mm) {
        const Hm = this.deps.cmd(),
          Um = qA(mm);
        Hm && Um !== Nm.Rc && (0, Nm.fe)(Hm, 0, Um)
      }
      sendChat(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Um = this.deps.sendCmd();
        return null !== Um && FA(Um, 0, hA.c.Chat, (0, vU.e)((0, hA.l)({
          BB: mm,
          PB: Hm
        })))
      }
      sendMessageToServer(mm, Hm) {
        this.gameMessages.push(mm, Hm)
      }
      predictedCells(mm, Hm, Um, dm) {
        const xm = this.chunks,
          Am = [],
          Dm = (mm, Hm, Um, dm, xm) => {
            Am.push(mm, Hm, Um, dm, this.tables.blockRootId(xm) === this.tables.blockRootId(dm) ? 0 : 1)
          },
          Bm = xm.XP(mm, Hm, Um),
          Pm = QA(Bm);
        if (Pm) {
          const [dm, Am, Lm] = [mm - Pm.x, Hm - Pm.y, Um - Pm.z], Fm = KA[xm.XP(dm, Am, Lm)], hm = null === Fm || void 0 === Fm ? void 0 : Fm.positions.some((mm => mm.id === Bm && mm.x === Pm.x && mm.y === Pm.y && mm.z === Pm.z));
          for (const mm of (hm && Fm ? Fm : Pm.main).positions) xm.XP(dm + mm.x, Am + mm.y, Lm + mm.z) === mm.id && Dm(dm + mm.x, Am + mm.y, Lm + mm.z, 0, mm.id)
        }
        const Lm = QA(dm);
        if (Lm)
          for (const hm of Lm.main.positions) {
            const [dm, Am, Bm] = [mm + hm.x - Lm.x, Hm + hm.y - Lm.y, Um + hm.z - Lm.z];
            Dm(dm, Am, Bm, hm.id, xm.XP(dm, Am, Bm))
          } else Dm(mm, Hm, Um, dm, Bm);
        const Fm = this.tables;
        if ((0 !== Fm.attachedTopOf(Bm) || 0 !== Fm.attachedTopOf(dm)) && xm.isLoaded(mm, Hm + 1, Um)) {
          let Pm = xm.XP(mm, Hm + 1, Um);
          for (let dm = 0; dm < Am.length; dm += 5) Am[dm] === mm && Am[dm + 1] === Hm + 1 && Am[dm + 2] === Um && (Pm = Am[dm + 3]);
          const Lm = this.attachedTopWrite(Bm, dm, Pm);
          void 0 !== Lm && Dm(mm, Hm + 1, Um, Lm, Pm)
        }
        return Am
      }
      attachedTopWrite(mm, Hm, Um) {
        const dm = this.tables,
          xm = dm.attachedTopOf(mm),
          Am = dm.attachedTopOf(Hm),
          Dm = 0 !== xm && 0 !== Um && dm.blockRootId(Um) === dm.blockRootId(xm);
        return 0 !== xm && 0 !== Am && dm.blockRootId(mm) === dm.blockRootId(Hm) ? Dm && Um !== Am ? Am : void 0 : 0 === Am || !Dm && 0 !== Um ? Dm ? 0 : void 0 : Am
      }
    }
    const XA = Nm.oc + Nm.pc * Nm.sc.BYTES,
      tA = 2147483647,
      jA = new TextDecoder,
      ZA = new TextEncoder,
      CA = Object.freeze({
        gP: 0,
        ZP: null,
        amountAddedToSlot: 0
      }),
      nA = new Proxy({}, {
        get: () => () => Nm._c
      });

    function oA(mm) {
      return Number.isInteger(mm) && mm >= 0 && mm <= 65535
    }

    function zA(mm) {
      return Number.isInteger(mm) && mm >= 0 && mm <= 4294967295
    }
    class JA {
      constructor(mm) {
        this.deps = mm, this.VA = [0, 0, 0], this.inaccuracy = 0, this.blockScreen = null, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Nm.pc), this.ids = new Uint16Array(Nm.pc), this.amounts = new Uint16Array(Nm.pc), this.attrRead = new Float64Array(Nm.pc).fill(-1), this.stale = new Uint16Array(Nm.pc), this.staleVersion = new Uint32Array(Nm.pc), this.instances = new Uint32Array(Nm.pc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var Hm;
        return Number.isInteger(mm) && mm >= 0 && mm < this.len && 0 !== this.ids[mm] && null !== (Hm = this.facades[mm]) && void 0 !== Hm ? Hm : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const mm = [];
        for (let Hm = 0; Hm < Math.min(Nm.hd, this.len); Hm++) mm.push(this.slot(Hm));
        return mm
      }
      freeSlots() {
        let mm = 0;
        for (let Hm = 0; Hm < Math.min(Nm.hd - Nm.j, this.len); Hm++) 0 === this.ids[Hm] && mm++;
        return mm
      }
      amountOf(mm) {
        let Hm = 0;
        for (let dm = 0; dm < Math.min(Nm.hd, this.len); dm++) {
          const xm = this.slot(dm);
          var Um;
          if ((null === xm || void 0 === xm ? void 0 : xm.name) === mm) Hm += null !== (Um = xm.amount) && void 0 !== Um ? Um : 1
        }
        return Hm
      }
      instance(mm) {
        var Hm;
        return null !== (Hm = this.instances[mm]) && void 0 !== Hm ? Hm : 0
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
          for (const Um of [...this.listeners]) try {
            Um()
          } catch (Hm) {
            mm(Hm)
          }
        }
      }
      chestOpened(mm, Hm, Um) {
        this.VA[0] = mm, this.VA[1] = Hm, this.VA[2] = Um, this.version++
      }
      refresh() {
        const mm = this.deps.api.apiView,
          Hm = Nm.x.inventoryViewPtr(mm, 0),
          Um = Nm.x.inventoryVersion(mm, 0),
          dm = Nm.x.selectedSlot(mm, 0);
        dm !== this.selected && (this.selected = dm, this.version++);
        const xm = Nm.x.slotIcon(mm, 0);
        if (xm !== this.slotIconId && (this.slotIconId = xm, this.iconChanged = !0), Hm === this.viewPtr && Um === this.viewVersion) return;
        this.viewPtr = Hm, this.viewVersion = Um;
        const Am = this.deps.api.memoryData(Hm, XA, 4, "the inventory view"),
          Dm = Am ? Math.min(Am.getUint32(0, !0), Nm.pc) : 0;
        Dm !== this.len && (this.len = Dm, this.version++);
        let Bm = 0;
        for (let Pm = 0; Pm < Nm.pc; Pm++) {
          const mm = Nm.oc + Pm * Nm.sc.BYTES,
            Hm = null !== Am && Pm < Dm ? Nm.sc.item(Am, mm) : 0;
          if (0 === Hm || null === Am) {
            0 !== this.ids[Pm] && (this.ids[Pm] = 0, this.attrRead[Pm] = -1, this.instances[Pm]++, this.version++);
            continue
          }
          const Um = Nm.sc.amount(Am, mm),
            dm = Nm.sc.attrVersion(Am, mm);
          Hm === this.ids[Pm] && Um === this.amounts[Pm] || this.fill(Pm, Hm, Um), dm !== this.attrRead[Pm] && (this.stale[Bm] = Pm, this.staleVersion[Bm] = dm, Bm++)
        }
        Bm > 0 && this.fetchAttributes(Bm)
      }
      fill(mm, Hm, Um) {
        const {
          tables: dm
        } = this.deps, xm = Hm !== this.ids[mm];
        let Am = this.facades[mm];
        Am || (Am = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[mm] = Am), xm && (Am.name = dm.nameOfId(Hm), Am.typeObj = dm.itemType(Hm), Am.attributes = {
          customAttributes: {}
        }, this.attrRead[mm] = -1, this.instances[mm]++), Am.amount = 0 === Um ? null : Um, this.ids[mm] = Hm, this.amounts[mm] = Um, this.version++
      }
      fetchAttributes(mm) {
        const {
          api: Hm,
          onError: Um
        } = this.deps, dm = Hm.memoryView(Uint16Array, Hm.scratch(), mm, "item_attributes_batch's slots");
        if (!dm) return void this.markRead(mm);
        dm.set(this.stale.subarray(0, mm));
        const xm = Hm.queries.itemAttributesBatch(mm),
          Am = 4294967295 === xm ? null : Hm.memoryData(Hm.scratch(), xm, 4, "item_attributes_batch's answer");
        if (!Am) return void this.markRead(mm);
        const Dm = new Uint8Array(Am.buffer, Am.byteOffset, xm);
        for (let Pm = 0; Pm + 8 <= xm;) {
          const mm = Am.getUint16(Pm, !0),
            Hm = Am.getUint32(Pm + 4, !0),
            dm = Dm.subarray(Pm + 8, Pm + 8 + Hm);
          Pm += 8 + (0, lm.Pe)(Hm);
          const xm = this.facades[mm];
          if (xm && 0 !== this.ids[mm] && 0 !== Hm) {
            try {
              xm.attributes = JSON.parse(jA.decode(dm))
            } catch (Bm) {
              Um(Bm)
            }
            this.version++
          }
        }
        this.markRead(mm)
      }
      markRead(mm) {
        for (let Hm = 0; Hm < mm; Hm++) this.attrRead[this.stale[Hm]] = this.staleVersion[Hm]
      }
      swap(mm, Hm) {
        return oA(mm) && oA(Hm) && this.settle(this.queries().invSwap(mm, Hm))
      }
      move(mm, Hm, Um) {
        return oA(mm) && oA(Hm) && zA(Um) && this.settle(this.queries().invMove(mm, Hm, Um))
      }
      quickMove(mm, Hm, Um, dm) {
        var xm, Am;
        if (!oA(mm) || !oA(Hm) || !oA(Um) || null !== dm && !zA(dm)) return null;
        const Dm = this.queries().invQuickMove(mm, Hm, Um, null === dm ? -1 : Math.min(dm, tA)),
          Bm = Dm === Nm._c ? Nm.Nb : null !== (xm = null === (Am = this.extras()) || void 0 === Am ? void 0 : Am[1]) && void 0 !== xm ? xm : Nm.Nb;
        return this.settle(Dm), Bm === Nm.Nb ? null : Bm
      }
      remove(mm, Hm, Um) {
        return oA(mm) && zA(Hm) && this.settle(this.queries().invRemove(mm, Hm, Um ? 1 : 0))
      }
      selectSlot(mm) {
        return oA(mm) && this.settle(this.queries().selectSlot(mm))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(mm, Hm, Um) {
        if (!oA(mm) || !Number.isInteger(Hm)) return !1;
        const [dm, xm, Am] = Um;
        return this.settle(this.queries().invEnchant(mm, Hm, Math.floor(dm), Math.floor(xm), Math.floor(Am)))
      }
      craft(mm, Hm, Um) {
        let dm;
        try {
          dm = this.deps.tables.getItemId(mm)
        } catch {
          return CA
        }
        if (!oA(Hm) || null !== Um && (Number.isNaN(Um) || Um < 0)) return CA;
        const xm = null === Um || Um > tA ? -1 : Math.floor(Um),
          Am = this.queries().craft(dm, Hm, xm);
        let Dm = CA;
        const Bm = Am === Nm._c ? null : this.extras();
        if (Bm) {
          const [mm, Hm, Um] = Bm;
          Dm = {
            gP: mm,
            ZP: Hm === Nm.Nb ? null : Hm,
            amountAddedToSlot: Um
          }
        }
        return this.settle(Am), Dm
      }
      salvage(mm, Hm, Um) {
        let dm;
        try {
          dm = this.deps.tables.getItemId(Hm)
        } catch {
          return !1
        }
        return oA(mm) && Number.isInteger(Um) && this.settle(this.queries().salvage(mm, dm, Math.max(Math.min(Um, tA), -tA)))
      }
      craftingView(mm, Hm, Um) {
        var dm;
        if (this.stopped) return null;
        const {
          api: xm,
          onError: Am
        } = this.deps, Dm = mm ? ZA.encode(mm) : null;
        if (null !== Dm) {
          if (Dm.length > 1024) return Am(new Error(`The crafting station ${mm}'s name is over 1024 bytes`)), null;
          const Hm = xm.memoryView(Uint8Array, xm.scratch(), Dm.length, "crafting_view's station");
          if (!Hm) return null;
          Hm.set(Dm)
        }
        const Bm = oA(Hm) && oA(Um),
          Pm = xm.queries.craftingView(null !== (dm = null === Dm || void 0 === Dm ? void 0 : Dm.length) && void 0 !== dm ? dm : 0, Bm ? Hm : 0, Bm ? Um : 0);
        return Pm < Nm.sb.BYTES ? (xm.reportCorruption(`crafting_view's answer of ${Pm} bytes`), null) : xm.memoryData(xm.scratch(), Pm, 1, "crafting_view's answer")
      }
      queries() {
        var mm, Hm;
        return !1 === (null === (mm = (Hm = this.deps).beforeOp) || void 0 === mm ? void 0 : mm.call(Hm)) ? (this.stopped = !0, nA) : this.deps.api.queries
      }
      extras() {
        const {
          api: mm
        } = this.deps;
        return mm.memoryView(Uint32Array, mm.scratch(), 3, "a sync query's extra words")
      }
      settle(mm) {
        if (mm === Nm.Xc)(0, LA.b)();
        else if (mm !== Nm._c) {
          const Hm = this.deps.cmd();
          Hm && function(mm, Hm, Um) {
            return (0, LA.b)(), (0, Nm.ig)(mm, Hm, Um)
          }(Hm, 0, mm) || this.deps.onError(new Error(`Sync op ${mm}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), mm !== Nm._c
      }
    }
    const uA = 1 / .6,
      TA = [0, 1, 0],
      eA = [0, 0, 0],
      SA = new Uint8Array(0),
      rA = 1.2 * TU.h.kk,
      gA = new TextEncoder,
      yA = [0, 0, 0],
      EA = [0, 0, 0],
      VA = new Map;

    function WA(mm) {
      let Hm = VA.get(mm);
      return Hm || (VA.size >= 64 && VA.clear(), Hm = gA.encode(`{"emitRate":${mm}}`), VA.set(mm, Hm)), Hm
    }

    function OA(mm) {
      return Number.isFinite(mm) && mm > 0 ? mm : 0
    }

    function fA(mm, Hm) {
      for (let Um = 0; Um < 3; Um++) {
        const dm = Math.abs(Hm[Um]);
        yA[Um] = mm[Um] - dm, EA[Um] = 2 * dm
      }
      return Number.isFinite(yA[0] + yA[1] + yA[2] + EA[0] + EA[1] + EA[2])
    }

    function GA(mm, Hm) {
      return "pos1" === mm || "pos2" === mm ? void 0 : Hm
    }

    function wA(mm, Hm, Um) {
      return mm.length > Nm.rd.MaxOpts ? (Um(new Error(`${Hm}'s particle opts are over ${Nm.rd.MaxOpts} bytes of JSON`)), null) : mm
    }
    const YA = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class iA {
      constructor(mm) {
        this.deps = mm, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(mm, Hm) {
        var Um;
        const dm = this.sink(),
          xm = null !== (Um = Hm.half) && void 0 !== Um ? Um : eA;
        if (!dm || this.live >= Nm.rd.MaxLiveKeys || this.nextKey > Nm.rd.MaxKey || !fA(Hm.pos, xm)) return YA;
        const Am = this.nextKey,
          Dm = wA(function(mm) {
            var Hm, Um, dm;
            const xm = JSON.stringify({
              texture: "string" === typeof mm.texture ? mm.texture : "smokePuff",
              capacity: mm.capacity,
              minLifeTime: mm.minLifeTime,
              maxLifeTime: mm.maxLifeTime,
              minSize: mm.minSize,
              maxSize: mm.maxSize,
              minEmitPower: mm.minEmitPower,
              maxEmitPower: mm.maxEmitPower,
              emitRate: OA(mm.emitRate),
              gravity: null !== (Hm = mm.gravity) && void 0 !== Hm ? Hm : eA,
              dir1: null !== (Um = mm.dir1) && void 0 !== Um ? Um : TA,
              dir2: null !== (dm = mm.dir2) && void 0 !== dm ? dm : TA,
              colorGradients: mm.colorGradients,
              blendMode: mm.blendMode,
              shrinkFrom: mm.shrinkFrom
            });
            return gA.encode(xm)
          }(mm), "createParticles", this.deps.onError),
          Bm = mm.isLocal ? Nm.rd.Local : 0;
        return Dm && (0, Nm.df)(dm, 0, Am, 0, Nm.rd.PresetNone, Bm, yA, EA, Dm) ? (this.nextKey++, this.live++, this.started = !0, new mD(this, this.session, Am, mm, xm)) : YA
      }
      playEffect(mm) {
        const Hm = this.sink(),
          {
            pos1: Um,
            pos2: dm
          } = mm;
        if (!Hm || !Um || !dm) return;
        for (let Am = 0; Am < 3; Am++) yA[Am] = Math.min(Um[Am], dm[Am]), EA[Am] = Math.abs(dm[Am] - Um[Am]);
        if (!Number.isFinite(yA[0] + yA[1] + yA[2] + EA[0] + EA[1] + EA[2])) return;
        const xm = wA(gA.encode(JSON.stringify(mm, GA)), "playParticleEffect", this.deps.onError);
        xm && (0, Nm.Xe)(Hm, 0, 0, Nm.rd.PresetNone, Nm.rd.HasBox, 0, yA, EA, xm)
      }
      burstPreset(mm, Hm, Um) {
        const dm = this.sink(),
          xm = Math.min(Math.floor(Um), Nm.rd.MaxBurst);
        if (!dm || !Object.hasOwn(Nm.ec, mm) || !(xm > 0)) return;
        const Am = rA;
        for (let Dm = 0; Dm < 3; Dm++) yA[Dm] = Hm[Dm] - Am / 2, EA[Dm] = Am;
        Number.isFinite(yA[0] + yA[1] + yA[2]) && (0, Nm.Xe)(dm, 0, 0, Nm.ec[mm], Nm.rd.HasBox, xm, yA, EA, SA)
      }
      sessionEnded() {
        this.session++;
        const mm = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !mm || (0, Nm.ef)(mm, 0)
      }
      isSession(mm) {
        return mm === this.session
      }
      sinkFor(mm) {
        return this.isSession(mm) ? this.deps.cmd() : null
      }
      stop(mm, Hm) {
        const Um = this.sinkFor(mm);
        Um && (0, Nm.if)(Um, 0, Hm) && this.live--
      }
    }
    class mD {
      constructor(mm, Hm, Um, dm, xm) {
        this.owner = mm, this.session = Hm, this.key = Um, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(xm[0]), Math.abs(xm[1]), Math.abs(xm[2])], this.rate = OA(dm.emitRate), this.emitted = this.rate > 0;
        const Am = dm.maxLifeTime * uA * 1e3 + 250;
        this.stopDelayMs = Am >= 0 ? Math.min(Am, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(mm, Hm) {
        const Um = this.sink();
        if (Um) {
          if (Hm)
            for (let mm = 0; mm < 3; mm++) this.half[mm] = Math.abs(Hm[mm]);
          fA(mm, this.half) && (0, Nm.lf)(Um, 0, this.key, Nm.rd.HasBox, yA, EA, SA)
        }
      }
      setEmitRate(mm) {
        const Hm = this.sink(),
          Um = OA(mm);
        Hm && Um !== this.rate && (0, Nm.lf)(Hm, 0, this.key, 0, eA, eA, WA(Um)) && (this.rate = Um, this.emitted ||= Um > 0)
      }
      emit(mm) {
        const Hm = this.sink(),
          Um = Math.min(Math.floor(mm), Nm.rd.MaxBurst);
        Hm && Um > 0 && (0, Nm.Xe)(Hm, 0, this.key, Nm.rd.PresetNone, 0, Um, eA, eA, SA) && (this.emitted = !0)
      }
      emitPoints(mm, Hm, Um) {
        const dm = this.sink(),
          xm = Math.min(Math.floor(Um), Nm.rd.MaxPoints, Math.floor(Hm.length / 4));
        if (!dm || !(xm > 0) || !Number.isFinite(mm[0] + mm[1] + mm[2])) return;
        const Am = new Uint8Array(Hm.buffer, Hm.byteOffset, xm * Nm.rd.PointBytes);
        (0, Nm.$e)(dm, 0, this.key, xm, mm, Am) && (this.emitted = !0)
      }
      setDirections(mm, Hm) {
        const Um = this.sink();
        if (!Um || !Number.isFinite(mm[0] + mm[1] + mm[2] + Hm[0] + Hm[1] + Hm[2])) return;
        const dm = gA.encode(JSON.stringify({
          dir1: [mm[0], mm[1], mm[2]],
          dir2: [Hm[0], Hm[1], Hm[2]]
        }));
        (0, Nm.lf)(Um, 0, this.key, 0, eA, eA, dm)
      }
      stop() {
        const mm = this.sink();
        this.stopped = !0, mm && (this.emitted ? (this.rate > 0 && (0, Nm.lf)(mm, 0, this.key, 0, eA, eA, WA(0)), setTimeout((() => {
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
    const HD = km.p,
      UD = new TextDecoder;

    function dD(mm, Hm) {
      const {
        serverIds: Um,
        kinds: dm
      } = mm;
      let xm = 0;
      for (let Am = 0; Am < Um.length; Am++) {
        const mm = Um[Am];
        if (mm !== Nm.Rc && !cm(dm[Am])) {
          if (xm === Hm.length) {
            const mm = new Int32Array(Math.max(64, 2 * xm));
            mm.set(Hm), Hm = mm
          }
          Hm[xm++] = mm
        }
      }
      return {
        ids: Hm,
        count: xm
      }
    }

    function xD(mm, Hm) {
      return mm.length >= Hm ? mm : new Int32Array(Math.max(Hm, 2 * mm.length))
    }

    function AD(mm, Hm, Um, dm) {
      for (let xm = 0; xm < Um; xm += 4096) {
        const Am = Math.min(4096, Um - xm),
          Dm = mm.memoryView(Int32Array, mm.scratch(), Am, "entity_info_batch's ids");
        if (!Dm) return !1;
        Dm.set(Hm.subarray(xm, xm + Am));
        const Bm = mm.queries.entityInfoBatch(Am),
          Pm = 4294967295 === Bm ? null : mm.memoryData(mm.scratch(), Bm, 4, "entity_info_batch's records");
        if (!Pm) return !1;
        for (let mm = 0; mm + Nm.Ub.BYTES <= Bm;) {
          const Hm = Nm.Ub.len(Pm, mm);
          dm(Nm.Ub.serverId(Pm, mm), DD(Pm, mm, Hm)), mm += Nm.Ub.BYTES + (0, lm.Pe)(Hm)
        }
      }
      return !0
    }

    function DD(mm, Hm, Um) {
      var dm, xm, Am;
      const Dm = Nm.Ub.kind(mm, Hm),
        Bm = 0 === Dm ? null : Xm(Dm);
      if (null === Bm) return null;
      const Pm = Nm.Ub.variation(mm, Hm),
        Lm = Nm.Ub.pose(mm, Hm),
        Fm = Nm.Ub.meta(mm, Hm),
        hm = Nm.Ub.mesh(mm, Hm),
        bm = 0 !== (Nm.Ub.flags(mm, Hm) & Nm.Tb.HasOpts),
        am = HD[Bm];
      return Object.freeze({
        type: Bm,
        variation: Pm === Nm.Wc ? void 0 : null !== (dm = null !== (xm = null === am || void 0 === am ? void 0 : am[Pm]) && void 0 !== xm ? xm : null === am || void 0 === am ? void 0 : am[0]) && void 0 !== dm ? dm : "default",
        pose: Lm === Nm.mc ? void 0 : null !== (Am = Nm.Ib[Lm]) && void 0 !== Am ? Am : Nm.Ib[0],
        metaInfo: Fm === Nm.mc ? void 0 : Nm.Hc[Fm],
        meshKind: hm === Nm.mc ? void 0 : Nm.Ec[hm],
        meshOpts: bm ? UD.decode(new Uint8Array(mm.buffer, mm.byteOffset + Hm + Nm.Ub.BYTES, Um)) : void 0
      })
    }
    const BD = 1,
      PD = 2;
    class LD {
      constructor(mm) {
        this.deps = mm, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(mm, Hm) {
        this.wanted = Hm ? this.wanted | mm : this.wanted & ~mm;
        const Um = 0 !== this.wanted;
        if (Um === this.held) return;
        const dm = this.deps.cmd();
        null !== dm ? (0, Nm.mg)(dm, 0, Um ? 1 : 0) ? (this.held = Um, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class FD {
      constructor(mm) {
        this.deps = mm, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(mm) {
        var Hm;
        return this.complete || this.fill(), null !== (Hm = this.entries.get("string" === typeof mm ? mm : String(mm))) && void 0 !== Hm ? Hm : null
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
            api: Hm
          } = this.deps;
          let Um = 0;
          const dm = this.ids = xD(this.ids, mm);
          for (let xm = 0; xm < mm; xm++) {
            const mm = this.pending[xm],
              Am = Hm.indexById.get(mm);
            void 0 === Am || cm(Hm.kinds[Am]) ? this.entries.delete(String(mm)) : dm[Um++] = mm
          }
          Um > 0 && !this.batch(dm, Um) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(BD, !1)
      }
      fill() {
        const {
          api: mm
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: mm
          } = this.deps, Hm = mm.on;
          mm.want(BD, !0), !Hm && mm.on && (this.refill = this.midFrame)
        }
        const {
          ids: Hm,
          count: Um
        } = dD(mm, this.ids);
        this.ids = Hm, Um > 0 && !this.batch(Hm, Um) && (this.refill = !0)
      }
      batch(mm, Hm) {
        return AD(this.deps.api, mm, Hm, ((mm, Hm) => {
          null === Hm ? this.entries.delete(String(mm)) : this.entries.set(String(mm), Hm)
        }))
      }
    }
    var hD = Um(8576);

    function bD(mm) {
      if ("message" !== mm.type || mm.BB !== hD.Nc.NewClientOptions || mm.payloadKind !== lm.xc.Msgpack) return null;
      const Hm = (0, vU.d)(mm.payload);
      if (null === Hm || "object" !== typeof Hm || Array.isArray(Hm)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Hm
    }
    var aD = Um(793),
      kD = Um(1764),
      RD = Um(43182);

    function lD(mm, Hm, Um, dm, Am, Dm, Bm) {
      var Lm, Fm, hm;
      switch (mm) {
        case Nm.Qd.ToggleMenu: {
          var bm;
          const mm = null !== (bm = Nm.R[Hm]) && void 0 !== bm ? bm : null;
          Am.blockScreen = null === mm ? null : {
            pos: Um,
            menu: "inventory",
            opt: mm
          }, xm.d.toggleDialog("inventory", mm);
          break
        }
        case Nm.Qd.EditBoard:
          Pm.l.Oh("EditBoard", {
            pos: 0 === Hm ? null : Um
          });
          break;
        case Nm.Qd.EditCodeBlock:
        case Nm.Qd.ViewCodeBlock:
          Pm.l.Oh("EditCodeBlock", {
            pos: Um,
            canChangePos: mm === Nm.Qd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Nm.Qd.EditCustomLobbyBlock:
          Pm.l.Oh("EditCustomLobbyBlock", {
            pos: Um
          });
          break;
        case Nm.Qd.OpenIronChest:
          Am.blockScreen = {
            pos: Um,
            menu: "ironChestPasskeyInput",
            opt: null
          }, Pm.l.Oh("OpenIronChest", {
            pos: Um
          });
          break;
        case Nm.Qd.EditNameTag:
          Pm.l.Oh("EditNameTag", null !== (Lm = null === (Fm = Am.held()) || void 0 === Fm || null === (hm = Fm.attributes.customAttributes) || void 0 === hm ? void 0 : hm.text) && void 0 !== Lm ? Lm : "");
          break;
        case Nm.Qd.EditBook: {
          var am, km, Rm;
          const mm = null === (am = Am.held()) || void 0 === am ? void 0 : am.attributes;
          Pm.l.Oh("EditBook", {
            pages: (0, aD.Y)(null === mm || void 0 === mm || null === (km = mm.customAttributes) || void 0 === km ? void 0 : km.pages),
            title: null !== (Rm = null === mm || void 0 === mm ? void 0 : mm.customDisplayName) && void 0 !== Rm ? Rm : "Title",
            isPublished: !(null === mm || void 0 === mm || !mm.customDescription)
          });
          break
        }
        case Nm.Qd.CantChangeBlock:
          0 === Hm && (0, kD.f)(),
            function(mm, Hm) {
              const Um = Hm.getClientOption("cantChangeError"),
                dm = Hm.getClientOption(mm ? "cantBuildError" : "cantBreakError"),
                xm = mm ? Um : dm;
              (Hm.getClientOption("canChange") || xm || "You cannot modify this block" !== Um) && Pm.l.Oh("showBottomMessage", {
                message: dm || Um,
                type: "Error"
              })
            }(1 === Hm, Dm);
          break;
        case Nm.Qd.MiddleBarStart:
          Pm.l.Oh("middleScreenBarInitiate", {
            duration: dm,
            zD: 1 === Um[0],
            horizBarRemOffset: Hm
          });
          break;
        case Nm.Qd.MiddleBarStop:
          Pm.l.Oh("middleScreenBarRemove");
          break;
        case Nm.Qd.Hitmarker:
          Pm.l.Oh("localGunHitmarker", {
            SA: 1 === Hm
          });
          break;
        case Nm.Qd.ShotsLeft:
          Pm.l.Oh("localPlayerNewShotsLeft", dm);
          break;
        case Nm.Qd.AimingOverlay:
          Pm.l.Oh("aimingOverlay", 3 === (3 & Hm) ? "sniper" : "none");
          break;
        case Nm.Qd.BottomMessage:
          Pm.l.Oh("showBottomMessage", JSON.parse(Bm()));
          break;
        case Nm.Qd.Crosshair:
          Am.inaccuracy = (0, XU.c)(dm), (0, RD.b)().crosshairAccuracy(Am.inaccuracy);
          break;
        case Nm.Qd.ChargeStage:
          break;
        case Nm.Qd.EmoteWheelClose:
          Pm.l.Oh("requestEmoteWheelClose");
          break;
        case Nm.Qd.BlockMined:
          Pm.l.Oh("localBlockMined");
          break;
        default:
          throw new Im.b(`UiEvent of no kind: what ${mm}`)
      }
    }

    function ID(mm, Hm) {
      var Um;
      Hm || (Hm = {});
      const dm = null !== (Um = Hm.customAttributes) && void 0 !== Um ? Um : {};
      var xm, Am, Dm;
      "Gun" === (null === mm || void 0 === mm ? void 0 : mm.type) && (dm.shotsLeft = null !== (xm = null !== (Am = dm.shotsLeft) && void 0 !== Am ? Am : null === (Dm = dm.gunStats) || void 0 === Dm ? void 0 : Dm.clipSize) && void 0 !== xm ? xm : mm.clipSize);
      if (dm.enchantmentTier && (dm.enchantmentTier = dm.enchantmentTier.toString()), dm.enchantments)
        for (const hm in dm.enchantments) {
          const mm = dm.enchantments[hm];
          if ("number" !== typeof mm) {
            const Hm = parseInt(mm);
            isNaN(Hm) || Hm < 0 ? dm.enchantments[hm] = void 0 : dm.enchantments[hm] = Hm > 1e9 ? 1e9 : Hm
          }
        }
      if (dm.enchantmentData)
        for (const hm in dm.enchantmentData) {
          const mm = dm.enchantmentData[hm];
          if (!mm) continue;
          if ("object" !== typeof mm) {
            dm.enchantmentData[hm] = void 0;
            continue
          }
          const Hm = mm.icon,
            Um = mm.description;
          var Bm, Pm, Lm, Fm;
          if ("string" !== typeof Hm) dm.enchantmentData[hm].icon = null !== (Bm = null === Hm || void 0 === Hm || null === (Pm = Hm.toString) || void 0 === Pm ? void 0 : Pm.call(Hm)) && void 0 !== Bm ? Bm : void 0;
          if ("string" !== typeof Um) dm.enchantmentData[hm].description = null !== (Lm = null === Um || void 0 === Um || null === (Fm = Um.toString) || void 0 === Fm ? void 0 : Fm.call(Um)) && void 0 !== Lm ? Lm : void 0
        }
      return Hm.customAttributes = dm, Hm
    }
    var ND = Um(40021),
      sD = Um(2739),
      pD = Um(43242),
      MD = Um(40051),
      KD = Um(8555);
    const QD = 10,
      qD = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      cD = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      vD = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function XD(mm, Hm) {
      let Um, dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Am = () => (Um = (0, sD.n)(Um, Hm()), Um);
      return {
        current: Am,
        watch(Hm) {
          const Um = () => {
              Hm(Am())
            },
            Dm = [mm.watch(Um)];
          return null !== dm && Dm.push((0, sD.r)((mm => {
            mm.some(dm) && Um()
          }))), null !== xm && Dm.push(xm(Um)), () => {
            for (const mm of Dm) mm()
          }
        }
      }
    }

    function tD(mm) {
      return mm && {
        name: mm.name,
        amount: mm.amount,
        attributes: mm.attributes
      }
    }
    const jD = new WeakMap;

    function ZD(mm) {
      let Hm = jD.get(mm);
      return void 0 === Hm && (Hm = (0, MD.creativeItemIds)().map((Hm => ({
        name: mm.nameOfId(Hm),
        amount: mm.isStackableId(Hm) ? 1 : null,
        attributes: ID("Gun" === (0, MD.itemTypeOf)(Hm) ? {
          type: "Gun",
          clipSize: (0, MD.clipSizeOf)(Hm)
        } : void 0)
      }))), jD.set(mm, Hm)), Hm
    }

    function CD(mm, Hm, Um, dm) {
      const xm = Hm => (mm.flush(dm), Hm),
        Am = Um => {
          var dm, xm, Am, Dm, Bm, Pm, Lm;
          const Fm = mm.slot(Um);
          if (!Fm) return null;
          const {
            rootName: hm,
            metaStr: bm
          } = Hm.getMetaInfo(Fm.name);
          return {
            name: Fm.name,
            amount: Fm.amount,
            attributes: Fm.attributes,
            instance: mm.instance(Um),
            displayName: null !== (dm = Fm.attributes.customDisplayName) && void 0 !== dm ? dm : Hm.getDisplayName(hm),
            requiresAmmo: "RequiresAmmo" === bm,
            clipSize: null !== (xm = null !== (Am = null === (Dm = Fm.attributes.customAttributes) || void 0 === Dm || null === (Bm = Dm.gunStats) || void 0 === Bm ? void 0 : Bm.clipSize) && void 0 !== Am ? Am : null === (Pm = Hm.getGunStats(hm)) || void 0 === Pm ? void 0 : Pm.clipSize) && void 0 !== xm ? xm : null === (Lm = Fm.typeObj) || void 0 === Lm ? void 0 : Lm.clipSize
          }
        },
        Dm = function(mm, Hm) {
          let Um = null,
            dm = {
              focus: null,
              recipes: [],
              detail: null
            },
            xm = -1,
            Am = !1;
          const Dm = new Set;
          return {
            read() {
              var Dm, Bm, Pm;
              if (null === Um) return null !== dm.focus && (dm = {
                ...dm,
                focus: null
              }), dm;
              const Lm = xm === mm.changes;
              if (dm.focus === Um && Lm) return dm;
              const Fm = Lm && Am && (null === (Dm = dm.focus) || void 0 === Dm ? void 0 : Dm.station) === Um.station ? dm.recipes : null;
              if (xm = mm.changes, 0 === mm.length) return dm = {
                focus: Um,
                recipes: [],
                detail: null
              }, dm;
              let hm = 0;
              if (null !== Um.recipe) try {
                hm = Hm.getItemId(Um.recipe.name)
              } catch {}
              const bm = mm.craftingView(Um.station, hm, null !== (Bm = null === (Pm = Um.recipe) || void 0 === Pm ? void 0 : Pm.rP) && void 0 !== Bm ? Bm : 0);
              return Am = null !== bm, dm = null === bm ? {
                focus: Um,
                recipes: [],
                detail: null
              } : function(mm, Hm, Um, dm) {
                const xm = null === dm ? function(mm, Hm) {
                    let Um = Nm.sb.BYTES;
                    const dm = [];
                    for (let xm = Nm.sb.recipes(mm, 0); xm > 0; xm--) {
                      const xm = Nm.lb.flags(mm, Um),
                        Am = {
                          name: Hm.nameOfId(Nm.lb.item(mm, Um)),
                          rP: Nm.lb.recipe(mm, Um),
                          requires: [],
                          produces: Nm.lb.produces(mm, Um),
                          haveIngredients: 0 !== (xm & Nm.hb.HaveIngredients),
                          listed: 0 !== (xm & Nm.hb.Listed)
                        };
                      Um = uD(mm, Um, ((Um, dm, xm) => {
                        Am.requires.push({
                          items: zD(mm, dm, Um, Hm),
                          amt: xm
                        })
                      })), dm.push(Am)
                    }
                    return {
                      recipes: dm,
                      at: Um
                    }
                  }(mm, Hm) : {
                    recipes: dm,
                    at: JD(mm)
                  },
                  {
                    recipes: Am
                  } = xm;
                let {
                  at: Dm
                } = xm;
                const Bm = Nm.sb.flags(mm, 0);
                if (null === Um.recipe || 0 === (Bm & Nm.pb.Detail)) return {
                  focus: Um,
                  recipes: Am,
                  detail: null
                };
                const Pm = {},
                  Lm = {};
                for (let bm = Nm.sb.ingredients(mm, 0); bm > 0; bm--) {
                  const Um = Nm.db.item(mm, Dm),
                    dm = Nm.db.from(mm, Dm),
                    xm = Nm.db.amount(mm, Dm);
                  Dm += Nm.db.BYTES;
                  const Am = dm === Nm.O ? null : zD(mm, Dm, dm, Hm);
                  if (null !== Am && (Dm += 2 * dm), 0 === Um) continue;
                  const Bm = Hm.nameOfId(Um);
                  Pm[Bm] = xm, null !== Am && (Lm[Bm] = Am)
                }
                const {
                  name: Fm,
                  rP: hm
                } = Um.recipe;
                return {
                  focus: Um,
                  recipes: Am,
                  detail: {
                    name: Fm,
                    rP: hm,
                    craftAllTimes: Nm.sb.craftAllTimes(mm, 0),
                    roomForOne: 0 !== (Bm & Nm.pb.RoomForOne),
                    resultStackable: Boolean(Hm.getItemStat(Fm, "stackable")),
                    amounts: Pm,
                    ingredientsCraftedFrom: Lm
                  }
                }
              }(bm, Hm, Um, Fm), dm
            },
            setFocus(mm) {
              Um = mm;
              for (const Hm of [...Dm]) Hm()
            },
            watchFocus: mm => (Dm.add(mm), () => {
              Dm.delete(mm)
            })
          }
        }(mm, Hm);
      return {
        states: {
          inventory: XD(mm, (() => {
            const Um = mm.length;
            if (0 === Um) return qD;
            const dm = [];
            for (let Hm = 0; Hm < Nm.hd; Hm++) dm.push(tD(mm.slot(Hm)));
            const xm = mm.slotIcon,
              Am = dm[mm.selectedSlot];
            0 !== xm && Am && (dm[mm.selectedSlot] = {
              ...Am,
              icon: Hm.nameOfId(xm)
            });
            const Dm = (0, om.f)((mm => Hm.getClientOption(mm)));
            let Bm = [],
              Pm = null;
            if (Um > Nm.hd) {
              for (let Hm = Nm.hd; Hm < Um; Hm++) Bm.push(tD(mm.slot(Hm)));
              Pm = {
                type: null,
                pos: [...mm.VA],
                numSlots: Um - Nm.hd,
                ironChest: null
              }
            } else Dm && (Bm = ZD(Hm));
            return {
              player: dm,
              chestOrCreative: Bm,
              chest: Pm,
              creative: Dm,
              selectedSlot: mm.selectedSlot,
              freeSlots: mm.freeSlots()
            }
          }), (0, sD.k)(...om.b)),
          hotbar: XD(mm, (() => {
            if (0 === mm.length) return cD;
            const Hm = [];
            for (let mm = 0; mm < QD; mm++) Hm.push(Am(mm));
            return {
              items: Hm,
              ammo: mm.amountOf("Ammo"),
              selectedSlot: mm.selectedSlot
            }
          }), (0, sD.g)("DisplayName", "GunStats")),
          crafting: XD(mm, Dm.read, null, Dm.watchFocus),
          heldItemAim: XD(mm, (() => {
            var dm;
            if (!Um()) return vD;
            const xm = null === (dm = mm.held()) || void 0 === dm ? void 0 : dm.typeObj,
              Am = "Gun" === (null === xm || void 0 === xm ? void 0 : xm.type),
              Dm = void 0 !== xm && void 0 !== Hm.getItemStat(xm.name, "dashImpulse");
            return {
              gun: Am,
              aimable: Am || !0 === (null === xm || void 0 === xm ? void 0 : xm.showsAimingUi),
              chargeName: "Chargeable" === (null === xm || void 0 === xm ? void 0 : xm.type) ? xm.name : null,
              dashName: Dm ? xm.name : null
            }
          }), null, (mm => function(mm, Hm) {
            let Um = mm();
            return (0, KD.z)((() => {
              const dm = mm();
              dm !== Um && (Um = dm, Hm(dm))
            }))
          }(Um, mm)))
        },
        events: {
          hotbarSlotRequested: (0, sD.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, sD.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, sD.c)("numkeyPressed"),
          inventoryDropRequested: (0, sD.c)("DropInvenItem"),
          chestToggled: (0, sD.c)("chestToggleFromServer"),
          chestRefreshed: (0, sD.c)("chestRefreshedFromServer", oD),
          inventorySynced: (0, sD.c)("syncedInvenFromServer", oD),
          enchantingTableOpened: (0, sD.c)("enchantingTable", (mm => {
            let {
              position: Um,
              XP: dm
            } = mm;
            return {
              position: [...Um],
              blockName: Hm.getMetaInfo(dm).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Hm) {
            mm.selectSlot(Hm), mm.flush(dm)
          },
          removeInventoryItem(Hm) {
            let {
              slot: Um,
              amount: dm,
              drop: Am
            } = Hm;
            return xm(mm.remove(Um, dm, Am))
          },
          swapInventorySlots(Hm) {
            let {
              a: Um,
              b: dm
            } = Hm;
            return xm(mm.swap(Um, dm))
          },
          moveInventoryItem(Hm) {
            let {
              from: Um,
              to: dm,
              amount: Am
            } = Hm;
            return xm(mm.move(Um, dm, Am))
          },
          quickMoveInventoryItem(Hm) {
            let {
              slot: Um,
              start: dm,
              end: Am,
              amount: Dm
            } = Hm;
            return xm(mm.quickMove(Um, dm, Am, Dm))
          },
          closeChest() {
            mm.closeChest(), mm.flush(dm), Pm.l.Oh("chestClosedByPlayer")
          },
          focusCrafting(mm) {
            Dm.setFocus(mm)
          },
          craftRecipe(Hm) {
            let {
              name: Um,
              rP: dm,
              times: Am
            } = Hm;
            return xm(mm.craft(Um, dm, Am))
          },
          salvageItem(Hm) {
            let {
              slot: Um,
              name: dm,
              amount: Am
            } = Hm;
            return xm(mm.salvage(Um, dm, Am))
          },
          enchantItem(Hm) {
            let {
              slot: Um,
              level: dm,
              tablePos: xm
            } = Hm;
            mm.enchant(Um, dm, xm)
          }
        },
        queries: {
          enchantingOffer(Um) {
            let {
              slot: dm,
              blockName: xm
            } = Um;
            return function(mm, Hm, Um, dm) {
              const xm = mm.slot(Um);
              if (!xm || !Hm.getClientOption("canCraft") || !(0, ND.r)(dm) || (0, ND.n)(xm.attributes)) return nD;
              const Am = (0, MD.enchantmentPerksOf)(Hm.getItemId(xm.name));
              if (0 === Am.length) return nD;
              const Dm = [];
              for (let Bm = 0; Bm < pD.g; Bm++) {
                const {
                  commonProb: mm,
                  uncommonProb: Hm,
                  rareProb: Um,
                  epicProb: xm,
                  legendaryProb: Am,
                  level: Pm
                } = (0, ND.d)(dm, Bm);
                Dm.push({
                  level: Pm,
                  odds: [mm, Hm, Um, xm, Am].map((mm => 100 * mm))
                })
              }
              return {
                perks: [...Am],
                options: Dm
              }
            }(mm, Hm, dm, xm)
          }
        }
      }
    }
    const nD = Object.freeze({
      perks: [],
      options: []
    });

    function oD() {
      return null
    }

    function zD(mm, Hm, Um, dm) {
      const xm = [];
      for (let Am = 0; Am < Um; Am++) {
        const Um = mm.getUint16(Hm + 2 * Am, !0);
        0 !== Um && xm.push(dm.nameOfId(Um))
      }
      return xm
    }

    function JD(mm) {
      let Hm = Nm.sb.BYTES;
      for (let Um = Nm.sb.recipes(mm, 0); Um > 0; Um--) Hm = uD(mm, Hm);
      return Hm
    }

    function uD(mm, Hm, Um) {
      let dm = Nm.lb.requires(mm, Hm);
      for (Hm += Nm.lb.BYTES; dm > 0; dm--) {
        const dm = Nm.nb.items(mm, Hm);
        null === Um || void 0 === Um || Um(dm, Hm + Nm.nb.BYTES, Nm.nb.amount(mm, Hm)), Hm += Nm.nb.BYTES + 2 * dm
      }
      return Hm
    }
    class TD {
      constructor(mm) {
        this.api = mm, this.positions = new Map, this.targeted = {
          QV: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          bC: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(mm) {
        let Hm = this.positions.get(mm);
        return Hm || (this.api.checkValid(mm) || this.api.isLocal(mm) ? (Hm = [NaN, NaN, NaN], this.api.readPosition(mm, Hm), this.positions.set(mm, Hm), Hm) : null)
      }
      WE() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Hm, Um] of this.positions) this.api.readPosition(Hm, Um) || this.api.checkValid(Hm) || this.api.isLocal(Hm) || this.positions.delete(Hm);
        const mm = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Nm.x.playerFlags(mm, 0) & Nm.sd.Breaking) && Nm.x.breakingProgress(mm, 0) >= 0, this.isBreaking)
          for (let Hm = 0; Hm < 3; Hm++) this.breaking[Hm] = Nm.x.breakingPos(mm, 0, Hm)
      }
      refreshTarget() {
        const mm = this.api.apiView,
          Hm = Nm.x.targetBlockId(mm, 0);
        if (this.hasTarget = Hm !== Nm.Sc, this.hasTarget) {
          const Um = this.targeted;
          Um.QV = Hm;
          for (let Hm = 0; Hm < 3; Hm++) Um.position[Hm] = Nm.x.targetBlock(mm, 0, Hm), Um.normal[Hm] = Nm.x.targetNormal(mm, 0, Hm), Um.bC[Hm] = Nm.x.targetAdjacent(mm, 0, Hm)
        }
      }
      despawned(mm) {
        const Hm = this.positions.get(mm);
        Hm && !this.api.isLocal(mm) && (Hm.fill(NaN), this.positions.delete(mm))
      }
    }
    var eD = Um(44771),
      SD = Um(44753),
      rD = Um(42915),
      gD = Um(39786);
    const yD = 1,
      ED = 2;
    class VD {
      constructor() {
        this.game = new gD.d, this.client = new gD.d, this.held = 0, this.movesFly = null
      }
      setGame(mm) {
        if (null === mm || "object" !== typeof mm) return !1;
        const {
          key: Hm,
          value: Um
        } = mm;
        return "string" === typeof Hm && (this.game.setBooleanType(Hm, Boolean(Um)), !0)
      }
      setClient(mm, Hm) {
        this.client.setBooleanType(mm, Hm)
      }
      clearGame() {
        this.game = new gD.d, this.movesFly = null
      }
      setMovesFly(mm) {
        this.movesFly = mm
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? yD : 0) | (this.client._getTotalBooleanVal() ? ED : 0)
      }
      write(mm) {
        const Hm = this.perms(),
          {
            movesFly: Um
          } = this;
        if (Hm === this.held && null === Um) return !0;
        let dm = Nm.Vb.Keep;
        return null !== Um && (dm = Um ? Nm.Vb.On : Nm.Vb.Off), !(!mm || !(0, Nm.oe)(mm, 0, dm, Hm, Um ? 1 : 0)) && (this.held = Hm, this.movesFly = null, !0)
      }
    }
    var WD = Um(44985);
    class OD {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = mm, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Lm.c,
          get y() {
            return Hm()
          }
        }
      }
      get hasView() {
        const mm = this.api.apiView,
          Hm = Nm.x.viewProj;
        return 0 !== Hm(mm, 0, 3) || 0 !== Hm(mm, 0, 7) || 0 !== Hm(mm, 0, 11) || 0 !== Hm(mm, 0, 15)
      }
      get cameraPosition() {
        const mm = this.api.apiView,
          {
            eye: Hm
          } = this;
        for (let Um = 0; Um < 3; Um++) Hm[Um] = Nm.x.eye(mm, 0, Um);
        return Hm
      }
      get cameraDirection() {
        const mm = this.api.apiView,
          Hm = Nm.x.viewProj,
          Um = Hm(mm, 0, 3),
          dm = Hm(mm, 0, 7),
          xm = Hm(mm, 0, 11),
          Am = Math.hypot(Um, dm, xm),
          {
            forward: Dm
          } = this;
        return Am > 0 && (Dm[0] = Um / Am, Dm[1] = dm / Am, Dm[2] = xm / Am), Dm
      }
      get cameraHeading() {
        return Nm.x.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Nm.x.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Nm.x.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Nm.x.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(mm) {
        return this.screenPos(mm, !0)
      }
      screenPos(mm, Hm) {
        this.clip(mm, Hm);
        const {
          clipX: Um,
          clipY: dm,
          clipW: xm
        } = this;
        if (xm > 0) {
          const mm = Um / xm * 50,
            Hm = -dm / xm * 50;
          return Math.abs(mm) <= this.screenBandPct.x && Math.abs(Hm) <= this.screenBandPct.y ? {
            x: 50 + mm,
            y: 50 + Hm
          } : this.clampToBand(mm, Hm)
        }
        const Am = this.cameraPosition,
          Dm = Math.hypot(mm[0] - Am[0], mm[1] - Am[1], mm[2] - Am[2]),
          Bm = this.api.apiView,
          Pm = Nm.x.viewProj,
          Lm = Dm > 0 ? Um / Dm : 0,
          Fm = Dm > 0 ? -dm / Dm : 0,
          hm = Math.hypot(Pm(Bm, 0, 1), Pm(Bm, 0, 5), Pm(Bm, 0, 9)),
          bm = Lm / Math.hypot(Pm(Bm, 0, 0), Pm(Bm, 0, 4), Pm(Bm, 0, 8)),
          am = Fm / hm,
          km = !(Math.abs(bm) >= .001 || Math.abs(am) >= .001);
        return this.clampToBand(Lm, km ? -(hm || 1) : Fm)
      }
      projectDirectionToScreenPos(mm) {
        if (!this.hasView) return;
        const Hm = this.cameraPosition,
          Um = this.along;
        for (let dm = 0; dm < 3; dm++) Um[dm] = Hm[dm] + 10 * mm[dm];
        return this.screenPos(Um, !1)
      }
      projectWorldPosToViewport(mm) {
        this.clip(mm, !0);
        const {
          clipX: Hm,
          clipY: Um,
          clipW: dm
        } = this;
        return dm > 0 ? {
          x: 50 + Hm / dm * 50,
          y: 50 - Um / dm * 50
        } : null
      }
      clip(mm, Hm) {
        Hm && (0, WD.e)();
        const Um = this.api.apiView,
          dm = mm[0] - Nm.x.origin(Um, 0, 0),
          xm = mm[1] - Nm.x.origin(Um, 0, 1),
          Am = mm[2] - Nm.x.origin(Um, 0, 2),
          Dm = Nm.x.viewProj;
        this.clipX = Dm(Um, 0, 0) * dm + Dm(Um, 0, 4) * xm + Dm(Um, 0, 8) * Am + Dm(Um, 0, 12), this.clipY = Dm(Um, 0, 1) * dm + Dm(Um, 0, 5) * xm + Dm(Um, 0, 9) * Am + Dm(Um, 0, 13), this.clipW = Dm(Um, 0, 3) * dm + Dm(Um, 0, 7) * xm + Dm(Um, 0, 11) * Am + Dm(Um, 0, 15)
      }
      clampToBand(mm, Hm) {
        return (0, Lm.f)(mm, Hm, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var fD = Um(8588);
    const GD = new TextEncoder,
      wD = new Uint8Array(Nm.U * Nm.S);
    class YD {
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
        const Hm = new Uint8Array(Nm.U),
          Um = new Uint8Array(Nm.U);
        let dm = 0,
          xm = 0;
        for (const {
            id: Am,
            keycode: Dm
          }
          of this.buttons) {
          if (dm === Nm.U) break;
          const {
            read: mm,
            written: Bm
          } = GD.encodeInto(Am, wD.subarray(xm, xm + Nm.S));
          if (mm < Am.length) continue;
          const Pm = fD.k[Dm];
          Hm[dm] = "number" === typeof Pm ? Pm : 0, Um[dm] = Bm, dm++, xm += Bm
        }
        this.held = (0, Nm.$d)(mm, 0, dm, Hm, Um, wD.subarray(0, xm))
      }
    }

    function iD(mm, Hm, Um) {
      const dm = GD.encode(Hm);
      return dm.length <= Nm.S && function(mm, Hm, Um, dm) {
        return (0, LA.b)(), (0, Nm.rf)(mm, Hm, Um, dm)
      }(mm, 0, Um ? 1 : 0, dm)
    }
    const mB = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      HB = new TextDecoder,
      UB = new TextEncoder,
      dB = new Uint8Array(0),
      xB = [0, 0, 0],
      AB = {
        off: Nm.vd.Off,
        key: Nm.vd.Key,
        touch: Nm.vd.Touch
      };
    class DB {
      constructor(mm) {
        var Hm;
        this.options = mm, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new YD, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Cm.r.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new VD, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = mm => {
          if ((0, Im.g)(mm)) throw mm;
          this.onError(mm)
        }, this.api = mm.api, this.tables = mm.tables, this.onError = null !== (Hm = mm.onError) && void 0 !== Hm ? Hm : mm => {
          console.error("Error in client game callback", mm)
        };
        const Um = mm.batchUpdates;
        this.netBatch = Um ? function(mm, Hm) {
          return {
            joins: mm => "message" === mm.type && mm.BB === hD.Nc.NewClientOptions,
            run: Um => {
              const dm = {};
              try {
                mm((() => {
                  try {
                    Um()
                  } catch (mm) {
                    dm.threw = !0, dm.error = mm
                  }
                }))
              } catch (xm) {
                Hm(xm)
              }
              if (dm.threw) throw dm.error
            }
          }
        }(Um, this.onError) : void 0, this.renderFrame = new OD(this.api, mm.screenBandY), this.live = new TD(this.api), this.chunks = new md(this.api.memory, (() => this.api.apiView)), this.items = new JA({
          api: this.api,
          tables: mm.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: mm.beforeOp
        });
        const dm = () => this.stopped() ? null : this.cmd,
          xm = () => this.sessionLive;
        this.entityInfoWatch = new LD({
          cmd: dm,
          onError: this.onError
        }), this.entityInfo = new FD({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: xm
        }), this.particles = new iA({
          cmd: dm,
          isSessionLive: xm,
          onError: this.onError
        }), this.clientApi = new vA({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: mm.tables,
          cmd: dm,
          sendCmd: () => this.sendCmd(),
          isSessionLive: xm,
          beforeWrite: () => {
            var Hm;
            if (this.stopped()) return !1;
            const Um = this.generation;
            return !1 !== (null === (Hm = mm.beforeWrite) || void 0 === Hm ? void 0 : Hm.call(mm)) && Um === this.generation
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
        }), this.scriptedCamera = new uU({
          api: this.api,
          reportError: Hm => {
            var Um;
            this.report(Hm), null === (Um = mm.reportCameraFault) || void 0 === Um || Um.call(mm, Hm)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: mm.cameraScreen,
          showFacing: mm.showCameraFacing,
          watched: {
            predict: (mm, Hm) => {
              this.predictFollowTarget(mm, Hm)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= CD(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
        const Hm = this.sessionLive ? this.sendCmd() : null;
        return null !== Hm && (Um = Hm, dm = 0, xm = mm[0], Am = mm[1], Dm = mm[2], (0, LA.b)(), (0, Nm.ie)(Um, dm, xm, Am, Dm));
        var Um, dm, xm, Am, Dm
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(mm) {
        const Hm = this.liveCmd();
        return null === Hm ? (this.pendingZoom = mm, !1) : (this.pendingZoom = null, (0, Nm.gg)(Hm, 0, mm, 1))
      }
      dJ(mm) {
        const Hm = this.stopped() ? null : this.cmd;
        return null !== Hm && (0, Nm.bg)(Hm, 0, mm ? 1 : 0)
      }
      respawn() {
        const mm = this.sessionLive ? this.sendCmd() : null;
        return null !== mm && (Hm = mm, Um = 0, (0, LA.b)(), (0, Nm.Ef)(Hm, Um));
        var Hm, Um
      }
      bindCustomButtonKeys(mm) {
        this.customButtons.set(mm)
      }
      pressCustomButton(mm, Hm) {
        const Um = this.sessionLive ? this.sendCmd() : null;
        return null !== Um && iD(Um, mm, Hm)
      }
      predictSpectatorSwitch(mm, Hm) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(mm, Hm)
      }
      padMove(mm, Hm, Um, dm, xm, Am) {
        const Dm = this.liveCmd();
        return null !== Dm && (0, Nm.Ue)(Dm, 0, mm, Hm, Um, dm, xm, Am)
      }
      thirdPersonFor(mm) {
        const Hm = this.liveCmd();
        return null !== Hm && (0, Nm.lg)(Hm, 0, null !== mm && void 0 !== mm ? mm : 1 / 0)
      }
      predictFollowTarget(mm, Hm) {
        const Um = this.liveCmd();
        return null !== Um && (0, Nm.pf)(Um, 0, mm, Hm, 0)
      }
      clearFollowPrediction() {
        const mm = this.liveCmd();
        return null !== mm && (0, Nm.pf)(mm, 0, 0, 0, 1)
      }
      send(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dm = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== dm && FA(dm, Um ? lm.Fd : 0, mm, (0, vU.e)(Hm))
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
        const Hm = () => mm.isStopped;
        this.stopped = Hm, this.cmd = mm.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Um = this.api.apiView;
        this.overflowGen = Nm.x.eventOverflowGen(Um, 0), this.resyncOwed = 0 !== Nm.x.eventOverflowMask(Um, 0), mm.setGameHost(this), mm.setEventWalker((mm => {
          this.api.walk(mm, this, Hm)
        }))
      }
      watchPromptPick(mm) {
        this.promptWatch = mm, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : BB(Nm.x.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Nm.rc.None : Nm.x.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Nm.x.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === mm || mm >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, mm, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(mm) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(mm)
      }
      netEvent(mm) {
        "connection" === mm.type ? mm.phase === lm.I.Activated && mm.conn !== this.activeConn && mm.conn > this.closedThrough ? (this.endSession(), this.activeConn = mm.conn, this.endGameGrants(), this.dropGameCamera()) : mm.phase !== lm.I.Left && mm.phase !== lm.I.Closed || mm.conn !== this.activeConn ? mm.phase === lm.I.Resumed && 0 !== this.activeConn && mm.conn > this.closedThrough && (this.activeConn = mm.conn) : this.closeGame() : mm.conn === this.activeConn && 0 !== mm.conn && (mm.BB === SD.x ? this.gunHit(mm.payload) : mm.BB === hD.Nc.EditItemCraftingRecipes || mm.BB === SD.T ? this.items.touch() : (this.serverOptions(mm), this.gameMessage(mm)));
        const Hm = this.options.onNetEvent;
        Hm && this.guard((() => {
          Hm(mm)
        }))
      }
      serverOptions(mm) {
        const Hm = this.options.serverOptions,
          Um = Hm ? this.decoded(bD, mm) : null;
        if (Hm && Um) {
          this.guard((() => {
            Hm.applyNewClientOptions(Um)
          }));
          const mm = Um.holdThirdPerson;
          void 0 !== mm && (this.thirdPersonWanted = mm, this.writeOwedThirdPerson())
        }
      }
      gameMessage(mm) {
        let Hm = null;
        try {
          Hm = function(mm) {
            if ("message" !== mm.type || mm.BB !== hD.Nc.GameCodeMessage || mm.payloadKind !== lm.xc.Msgpack) return null;
            const Hm = (0, vU.d)(mm.payload);
            if (null === Hm || "object" !== typeof Hm || "string" !== typeof Hm.messageType) throw new Error("GameCodeMessage without a messageType");
            return Hm
          }(mm)
        } catch (Um) {
          this.sessionLive && this.onError(Um)
        }
        if (Hm) {
          const {
            messageType: mm,
            data: Um
          } = Hm;
          if ((0, Jm.f)(mm)) return void this.guard((() => {
            (0, Jm.e)(mm, Um)
          }));
          "freeCamPerms" === mm && this.freeCam.setGame(Um) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Hm => {
            Hm.onReceivedMessageFromServer(mm, Um)
          }))
        }
      }
      decoded(mm, Hm) {
        try {
          return mm(Hm)
        } catch (Um) {
          return this.onError(Um), null
        }
      }
      setClientFreeCameraGrant(mm, Hm) {
        this.freeCam.setClient(mm, Hm), this.writeFreeCam()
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
        const Hm = this.highlight;
        this.highlightOwed = null === Hm ? !(0, Nm.Be)(mm, 0, xB, xB, 0) : !(0, Nm.Be)(mm, 0, Hm.pos, Hm.normal, 1)
      }
      localPlayerBound(mm) {
        var Hm, Um;
        if (0 === this.activeConn || this.sessionLive && mm === this.boundId) return;
        const dm = this.sessionLive;
        let xm, Am, Bm, Pm;
        this.endSession(), dm && this.restartGameCamera();
        try {
          var Lm;
          this.session = null;
          const mm = this.options.sessionInfo(this.activeConn);
          if (this.session = mm, !mm) return;
          xm = mm.gameNameWithVariation, Am = null !== (Lm = (0, Dm.xb)(xm)) && void 0 !== Lm ? Lm : void 0, Bm = (0, nm.o)(mm.lobbyName), Pm = (0, nm.C)(mm.lobbyName)
        } catch (sm) {
          return void this.onError(sm)
        }
        const Fm = {
          localPlayerId: String(mm)
        };
        let hm = {},
          bm = [];
        try {
          var am, km;
          hm = null !== (am = null === (km = this.options.gameFactory((0, Dm.Db)(xm))) || void 0 === km ? void 0 : km(Pm, Bm, Am, Fm)) && void 0 !== am ? am : {}
        } catch (sm) {
          this.report(sm)
        }
        try {
          var Rm, lm;
          bm = function(mm, Hm) {
            return Object.values({
              ...mm,
              ...Hm
            }).filter((mm => null !== mm))
          }(null === (Rm = (lm = this.options).defaultPlugins) || void 0 === Rm ? void 0 : Rm.call(lm, Pm, Bm, Am, Fm), hm.plugins)
        } catch (sm) {
          this.report(sm)
        }
        const Im = [hm, ...bm];
        this.owners = Im, this.tickers = Im.filter((mm => void 0 !== mm.Rb)), this.renderers = Im.filter((mm => void 0 !== mm.onAfterRender)), this.receivers = Im.filter((mm => void 0 !== mm.onReceivedMessageFromServer)), this.writeAltVeto(Im), this.writeHooks(Im), this.writePublicLobby(Pm), this.writeLocalDbId(null !== (Hm = null === (Um = this.session) || void 0 === Um ? void 0 : Um.playerDbId) && void 0 !== Hm ? Hm : null), this.boundId = mm, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Im, (mm => {
          var Hm;
          null === (Hm = mm.onCreate) || void 0 === Hm || Hm.call(mm, this.clientApi)
        }));
        const Nm = this.generation;
        setTimeout((() => {
          if (Nm !== this.generation) return;
          (0, om.f)((mm => this.tables.getClientOption(mm))) && ZD(this.tables)
        }), 0)
      }
      chunkSlot(mm, Hm, Um, dm, xm, Am) {
        const Dm = this.chunks.apply(mm, Hm, Um, dm, xm, Am);
        "arrived" === Dm ? (0, zm.e)() : "reset" === Dm && (0, zm.d)()
      }
      entityAdded(mm) {
        var Hm;
        this.entityInfo.stale(mm), null === (Hm = this.options.replayEntities) || void 0 === Hm || Hm.entityAdded(mm)
      }
      entityInfoChanged(mm) {
        var Hm;
        this.entityInfo.stale(mm), null === (Hm = this.options.replayEntities) || void 0 === Hm || Hm.entityInfoChanged(mm)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const mm = performance.now();
          this.round(this.tickers, PB), (0, KD.c)(performance.now() - mm)
        }
      }
      afterWalk(mm) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Hm = this.options.replayEntities;
        Hm && this.guard((() => {
          this.entityInfoWatch.want(PD, Hm.wantsWatch), Hm.flush(this.entityInfoWatch.on)
        }));
        const Um = this.api.apiView,
          dm = Nm.x.frameMs(Um, 0);
        rD.m.frame(dm, Nm.x.heading(Um, 0), Nm.x.pitch(Um, 0), rD.e[mm]);
        const xm = (0, KD.k)(mm, dm);
        if (null !== xm) {
          const mm = this.renderFrame;
          this.guard((() => {
            (0, RD.b)().turnDamageIndicators(mm.cameraHeading), (0, RD.b)().turnSoundCues(mm.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(xm)
          })), this.round(this.renderers, (Hm => {
            Hm.onAfterRender(xm, mm)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== xm)
        } catch (Dm) {
          this.report(Dm)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const Am = this.ticks;
        this.ticks = 0, (0, KD.g)(Am, mm, xm, this.report)
      }
      entityRemoved(mm) {
        this.live.despawned(mm), this.entityInfo.removed(mm)
      }
      ackEventOverflow() {
        const mm = this.api.apiView,
          Hm = Nm.x.eventOverflowGen(mm, 0),
          Um = Hm - this.overflowGen >>> 0;
        if (0 === Um && !this.resyncOwed) return;
        this.overflowGen = Hm;
        const dm = Nm.x.eventOverflowMask(mm, 0),
          xm = this.cmd;
        0 === dm || null === xm || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Nm.le)(xm, 0, dm);
        const Am = this.options.onEventOverflow;
        0 !== Um && Am && this.guard((() => {
          Am(dm, Um)
        }))
      }
      gameCall(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        if (mm === Nm.jc.Director) try {
          return this.scriptedCamera.call(Hm, Um, dm, xm, Am, Dm)
        } catch (Lm) {
          return this.report(Lm), Nm.tb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return mm === Nm.jc.AltVeto ? Nm.n.Allow : 0;
        try {
          return this.callGames(mm, Hm, Um, dm, xm, Am, Dm, Bm)
        } catch (Lm) {
          throw (0, Im.g)(Lm) && (this.fault = Lm), Lm
        }
      }
      takeFault() {
        const mm = this.fault;
        return this.fault = void 0, mm
      }
      callGames(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Pm
        } = this.options, Lm = String(this.boundId);
        switch (mm) {
          case Nm.jc.AltVeto:
          case Nm.jc.AltAction: {
            const Bm = 0 !== Dm,
              [Fm, hm, bm] = Bm ? [Hm, Um, dm] : [void 0, void 0, void 0],
              am = Bm ? Pm.nameOfId(xm) : "Air",
              km = BB(Am);
            if (mm === Nm.jc.AltAction) return this.first((mm => {
              var Hm;
              return null === (Hm = mm.onPlayerAltAction) || void 0 === Hm ? void 0 : Hm.call(mm, Lm, Fm, hm, bm, am, km)
            })), 0;
            const Rm = this.first((mm => {
              var Hm;
              return null === (Hm = mm.onPlayerAttemptAltAction) || void 0 === Hm ? void 0 : Hm.call(mm, Lm, Fm, hm, bm, am, km)
            }));
            return "preventAction" === Rm ? Nm.n.Prevent : "preventPlacement" === Rm ? Nm.n.PreventPlacement : Nm.n.Allow
          }
          case Nm.jc.Click: {
            const mm = Bm,
              Fm = 0 !== (mm & Nm.Y.Alt),
              hm = 0 !== (mm & Nm.Y.HasPos),
              bm = hm ? Pm.nameOfId(xm) : "Air",
              [am, km, Rm] = hm ? [Hm, Um, dm] : [null, null, null],
              lm = BB(Am),
              Im = 0 !== (mm & Nm.Y.Up),
              sm = BB(Dm);
            if (0 === (mm & Nm.Y.AttackOnly) && this.first((mm => {
                var Hm, Um;
                return Im ? null === (Hm = mm.onPlayerClickUp) || void 0 === Hm ? void 0 : Hm.call(mm, Lm, Fm, am, km, Rm, bm, lm) : null === (Um = mm.onPlayerClick) || void 0 === Um ? void 0 : Um.call(mm, Lm, Fm, am, km, Rm, bm, lm)
              })), !Im && !Fm && null !== sm) {
              const mm = this.clientApi.getPositionView(sm),
                Hm = mm ? [mm[0], mm[1], mm[2]] : [0, 0, 0];
              this.first((mm => {
                var Um;
                return null === (Um = mm.onPlayerAttackEntity) || void 0 === Um ? void 0 : Um.call(mm, Lm, sm, Hm)
              }))
            }
            return 0
          }
          case Nm.jc.ChangeBlock: {
            const mm = Pm.nameOfId(xm),
              Dm = Pm.nameOfId(Am);
            return this.first((xm => {
              var Am;
              return null === (Am = xm.onPlayerChangeBlock) || void 0 === Am ? void 0 : Am.call(xm, Lm, Hm, Um, dm, mm, Dm)
            })), 0
          }
          case Nm.jc.DropItem: {
            const mm = Pm.nameOfId(Hm);
            return this.first((Hm => {
              var xm;
              return null === (xm = Hm.onPlayerDropItem) || void 0 === xm ? void 0 : xm.call(Hm, Lm, mm, Um, dm)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${mm}`)), 0
        }
      }
      changeBlockFail(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = xm === Nm.Nc ? null : HB.decode(this.api.eventBytes(Am, Math.min(xm, Dm)));
        this.failures.push({
          gm: [mm, Hm, Um],
          ym: dm,
          Em: Bm
        })
      }
      changeBlockFailEnd() {
        const mm = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Hm => {
          var Um;
          null === (Um = Hm.onChangeBlockFail) || void 0 === Um || Um.call(Hm, mm)
        })), this.Oh("blockChangeRefused", null), this.Oh("EditBoard", {
          pos: null
        }), this.Oh("EditCodeBlock", {
          pos: null,
          canChangePos: null
        }), this.guard((() => {
          ! function(mm, Hm) {
            const {
              blockScreen: Um
            } = Hm;
            if (null === Um) return;
            const [dm, Am, Dm] = Um.pos;
            if (!mm.some((mm => {
                let {
                  gm: Hm
                } = mm;
                return Hm[0] === dm && Hm[1] === Am && Hm[2] === Dm
              }))) return;
            Hm.blockScreen = null;
            const Bm = xm.d.topDialog();
            (null === Bm || void 0 === Bm ? void 0 : Bm.menu) === Um.menu && Bm.opt === Um.opt && xm.d.closeDialog()
          }(mm, this.items)
        }))
      }
      inventoryEvent(mm, Hm, Um, dm, xm, Am) {
        mm === Nm.tc.ChestOpened ? this.items.chestOpened(Um, dm, xm) : mm !== Nm.tc.Synced && mm !== Nm.tc.ChestClosed && mm !== Nm.tc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(mm, Hm, Um, dm) {
            switch (mm) {
              case Nm.tc.Synced:
                Pm.l.Oh("syncedInvenFromServer");
                break;
              case Nm.tc.ChestOpened:
              case Nm.tc.ChestClosed:
                Pm.l.Oh("chestToggleFromServer", mm === Nm.tc.ChestOpened, !0);
                break;
              case Nm.tc.ChestRefreshed:
                Pm.l.Oh("chestRefreshedFromServer");
                break;
              case Nm.tc.EnchantingTable:
                Pm.l.Oh("enchantingTable", {
                  XP: dm,
                  position: Um
                });
                break;
              case Nm.tc.HotbarRequest:
                Pm.l.Oh("setSelectedInventorySlotI", Hm, !0);
                break;
              case Nm.tc.Scrolled:
                Pm.l.Oh("ScrollInventorySlot", Hm);
                break;
              case Nm.tc.NumberKey:
                Pm.l.Oh("numkeyPressed", Hm + 1);
                break;
              case Nm.tc.DropRequested:
                Pm.l.Oh("DropInvenItem", 0 !== Hm);
                break;
              default:
                throw new Im.b(`InventoryEvent of no kind: what ${mm}`)
            }
          }(mm, Hm, [Um, dm, xm], Am)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(mm, Hm, Um, dm) {
        this.Oh("shotPlayer", {
          playerId: String(mm),
          damage: Hm,
          wasCrit: 0 !== dm,
          distance: Um
        })
      }
      localHurt(mm, Hm, Um) {
        if (0 === (Um & lm.Ub.Watched)) this.Oh("closeShopOnDamaged", null);
        else if (!(0, Tm.k)()) return;
        this.guard((() => {
          Pm.l.Oh("damagedByOtherPlayer", {
            PD: null,
            direction: Number.isNaN(Hm) ? null : Hm,
            XD: mm
          })
        }))
      }
      attackHit(mm, Hm, Um, dm, xm) {
        this.guard((() => {
          Pm.l.Oh("yourAttackHit", {
            SA: dm,
            screenPos: this.renderFrame.projectDirectionToScreenPos([mm, Hm, Um]),
            hitSelf: xm
          })
        }))
      }
      physicsType(mm) {
        this.localPhysicsType = mm, this.Oh("PlayerPhysicsTypeUpdate", mm)
      }
      vehicleEffect(mm, Hm, Um, dm, xm) {
        this.guard((() => {
          mm === lm.Ud.UPDATE ? (0, em.f)(Hm, {
            icon: Um,
            level: dm,
            displayName: null,
            durationMs: xm
          }) : um.d.remove(Hm)
        }))
      }
      zoomChanged(mm) {
        this.zoom = mm, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Oh("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Oh("showBottomMessage", mB)
      }
      showZoom() {
        const mm = this.scriptedCamera.holdsView();
        !this.zoomUnshown || mm && this.zoomHeld || (this.zoomUnshown = !1, this.Oh("cameraZoomSet", this.zoom)), this.zoomHeld = mm
      }
      gunHit(mm) {
        this.guard((() => {
          const {
            PD: Hm,
            LD: Um
          } = (0, eD.e)(SD.x, mm);
          Pm.l.Oh("damagedByOtherPlayer", {
            PD: Hm,
            direction: Um
          })
        }))
      }
      uiEvent(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        this.guard((() => {
          lD(mm, Hm, [Um, dm, xm], Am, this.items, this.options.tables, (() => HB.decode(this.api.eventBytes(Dm, Bm))))
        }))
      }
      writeAltVeto(mm) {
        const Hm = this.cmd;
        if (!Hm) return;
        let Um;
        try {
          Um = function(mm, Hm) {
            const Um = new Set;
            let dm = !1;
            for (const xm of mm)
              if (xm.onPlayerAttemptAltAction) {
                if (dm = !0, !xm.altVetoBlocks) return {
                  mode: Nm.Rd.All,
                  roots: []
                };
                for (const mm of xm.altVetoBlocks) Um.add(Hm.getMetaInfo(mm).rootId)
              } return dm ? Um.size > Nm.Cc ? {
              mode: Nm.Rd.All,
              roots: []
            } : {
              mode: Nm.Rd.Filter,
              roots: [...Um]
            } : {
              mode: Nm.Rd.Off,
              roots: []
            }
          }(mm, this.options.tables)
        } catch (xm) {
          this.onError(xm), Um = {
            mode: Nm.Rd.All,
            roots: []
          }
        }
        if (Um.mode === Nm.Rd.Off && !this.vetoSet) return;
        const dm = new Uint8Array(new Uint32Array(Um.roots).buffer);
        (0, Nm.Jf)(Hm, 0, Um.mode, Um.roots.length, dm) ? this.vetoSet = Um.mode !== Nm.Rd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(mm) {
        const Hm = this.cmd;
        if (!Hm) return;
        const Um = function(mm) {
          let Hm = 0;
          for (const Um of mm) Um.onPlayerAltAction && (Hm |= 1 << Nm.jc.AltAction), (Um.onPlayerClick || Um.onPlayerClickUp || Um.onPlayerAttackEntity) && (Hm |= 1 << Nm.jc.Click), Um.onPlayerChangeBlock && (Hm |= 1 << Nm.jc.ChangeBlock), Um.onPlayerDropItem && (Hm |= 1 << Nm.jc.DropItem);
          return Hm
        }(mm);
        (0 !== Um || this.hooksSet) && ((0, Nm.Sf)(Hm, 0, Um) ? this.hooksSet = 0 !== Um : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const mm = this.cmd;
        mm && !this.stopped() && this.customButtons.write(mm)
      }
      writePromptWatch() {
        const mm = this.cmd,
          Hm = this.promptWatch;
        Hm !== this.promptWatchSent && mm && !this.stopped() && (0, Nm.ng)(mm, 0, AB[Hm]) && (this.promptWatchSent = Hm)
      }
      writePublicLobby(mm) {
        const Hm = this.cmd;
        Hm && mm !== this.writtenPublicLobby && ((0, Nm.fg)(Hm, 0, mm ? 1 : 0) ? this.writtenPublicLobby = mm : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(mm) {
        const Hm = this.cmd;
        Hm && ((0, Nm.Yf)(Hm, 0, null === mm ? 0 : 1, null === mm ? dB : UB.encode(mm)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(mm) {
        const Hm = this.generation;
        for (const dm of this.owners) {
          if (Hm !== this.generation) break;
          try {
            const Hm = mm(dm);
            if (void 0 !== Hm) return Hm
          } catch (Um) {
            this.report(Um)
          }
        }
      }
      Oh(mm, Hm) {
        this.guard((() => {
          Pm.l.Oh(mm, Hm)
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
        this.sessionLive = !1, this.localPhysicsType = Cm.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const mm = this.owners;
        let Hm;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (dm) {
          Hm = dm
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (dm) {
          Hm ??= dm
        }
        this.round(mm, LB, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (dm) {
          Hm ??= dm
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (dm) {
          Hm ??= dm
        }
        const Um = this.options.onSessionEnd;
        if (Um) try {
          Um()
        } catch (dm) {
          this.onError(dm)
        }
        void 0 !== Hm && this.report(Hm)
      }
      round(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dm = this.generation;
        for (const Am of mm) {
          if (dm !== this.generation) break;
          try {
            Hm(Am)
          } catch (xm) {
            Um ? this.onError(xm) : this.report(xm)
          }
        }
      }
      guard(mm) {
        try {
          mm()
        } catch (Hm) {
          this.report(Hm)
        }
      }
    }

    function BB(mm) {
      return mm === Nm.Oc ? null : String(mm)
    }

    function PB(mm) {
      mm.Rb(lm.Nd)
    }

    function LB(mm) {
      var Hm;
      null === (Hm = mm.onClose) || void 0 === Hm || Hm.call(mm)
    }

    function FB(mm, Hm) {
      mm.watch((() => {
        const Um = function(mm) {
          const Hm = [],
            Um = Math.min(QD, mm.length);
          for (let xm = 0; xm < Um; xm++) {
            var dm;
            const Um = null === (dm = mm.slot(xm)) || void 0 === dm ? void 0 : dm.typeObj,
              Am = Um ? (0, MD.gunTypeOf)(Um.id) : void 0;
            void 0 !== Am && Hm.push(Nx[Am])
          }
          return Hm
        }(mm);
        Um.length > 0 && (Hm.preload(Um.flatMap((mm => gx(mm)))), Hm.preload(gx(sx)))
      }))
    }
    const hB = "lavaEnter",
      bB = "lavaExit",
      aB = "lavaPop",
      kB = [hB, bB, aB];
    const RB = [...kB, ...nx];
    var lB = Um(14233),
      IB = Um(39766),
      NB = Um(14223),
      sB = Um(14215);

    function pB(mm) {
      const Hm = (0, IB.countDecodesAs)(new Dx.Howl({
          src: [...(0, NB.u)(mm).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Um = Hm.load.bind(Hm);
      return Hm.load = () => (Hm._preload = !0, (0, sB.i)(mm), Um()), Hm
    }

    function MB(mm, Hm, Um) {
      const dm = mm.listener;
      if (dm.positionX) KB(dm.positionX, Hm, Um, 0), KB(dm.positionY, Hm, Um, 1), KB(dm.positionZ, Hm, Um, 2), KB(dm.forwardX, Hm, Um, 3), KB(dm.forwardY, Hm, Um, 4), KB(dm.forwardZ, Hm, Um, 5), KB(dm.upX, Hm, Um, 6), KB(dm.upY, Hm, Um, 7), KB(dm.upZ, Hm, Um, 8);
      else {
        let mm = !1;
        for (let dm = 0; dm < 9; dm++) mm ||= Hm[dm] !== Um[dm];
        mm && (dm.setPosition(Hm[0], Hm[1], Hm[2]), dm.setOrientation(Hm[3], Hm[4], Hm[5], Hm[6], Hm[7], Hm[8]), Um.set(Hm))
      }
    }

    function KB(mm, Hm, Um, dm) {
      Hm[dm] !== Um[dm] && (mm.value = Hm[dm], Um[dm] = Hm[dm])
    }
    class QB {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(mm) {
        this.pose.set(mm);
        const Hm = Dx.Howler.ctx;
        return !!Hm && (Hm !== this.watchedCtx && (this.watchedCtx = Hm, this.written.fill(Number.NaN), Hm.addEventListener("statechange", (() => {
          "running" === Hm.state && MB(Hm, this.pose, this.written)
        }))), "running" === Hm.state && MB(Hm, mm, this.written), !0)
      }
      muffle(mm) {
        (0, ax.h)(mm)
      }
      muffleSound(mm, Hm, Um) {
        ! function(mm, Hm, Um) {
          var dm;
          const xm = mm,
            Am = xm._webAudio ? null === (dm = xm._soundById(Hm)) || void 0 === dm ? void 0 : dm._node : void 0,
            {
              ctx: Dm,
              masterGain: Bm
            } = Dx.howlerOutput;
          if (!Am || !Dm || !Bm) return;
          const Pm = Fx.get(Am);
          if ((null === Pm || void 0 === Pm ? void 0 : Pm.id) === Hm && Pm.muffle === Um) return;
          if (Pm && hx(Am, Pm), null === Um) return;
          const Lm = bx(Dm, Bm, Um);
          Am.disconnect(Bm), Am.connect(Lm);
          const Fm = () => {
            const mm = Fx.get(Am);
            (null === mm || void 0 === mm ? void 0 : mm.id) === Hm && hx(Am, mm)
          };
          Fx.set(Am, {
            howl: xm,
            id: Hm,
            muffle: Um,
            restore: Fm,
            input: Lm,
            masterGain: Bm
          }), xm.once("stop", Fm, Hm), xm.loop(Hm) || xm.once("end", Fm, Hm)
        }(mm, Hm, Um)
      }
    }
    var qB = Um(4756);
    class cB {
      constructor(mm) {
        this.screen = mm, this.hidesHud = !1
      }
      show(mm, Hm) {
        this.screen.setFade(mm.colour, mm.alpha), this.screen.setLetterbox(!0 === Hm.letterbox, mm.alpha < 1), this.setHudHidden(!0 === Hm.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(mm) {
        this.hidesHud !== mm && (this.hidesHud = mm, Wd.d.set({
          isUiHiddenByCamera: mm
        }))
      }
    }
    let vB = null,
      XB = null;

    function tB() {
      return null === vB && (vB = document.createElement("div"), vB.className = "WasmCameraLayer", vB.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(vB)), vB
    }

    function jB() {
      return XB ??= new cB(new qB.d(tB)), XB
    }

    function ZB() {
      var mm;
      null === (mm = XB) || void 0 === mm || mm.clear(), CB(null)
    }

    function CB(mm) {
      Wd.d.get("scriptedCameraFacing") !== mm && Wd.d.set({
        scriptedCameraFacing: mm
      })
    }
    var nB = Um(10594),
      oB = Um(10508),
      zB = Um(44803),
      JB = Um(45175),
      uB = Um(6897);
    const TB = Object.entries(Nm.fc).reduce(((mm, Hm) => {
      let [Um, dm] = Hm;
      return mm[dm] = Um, mm
    }), []);

    function eB(mm, Hm) {
      var Um;
      return 0 !== ((null !== (Um = mm.itemFlags[Hm]) && void 0 !== Um ? Um : 0) & Nm.uc.Stackable)
    }
    const SB = /^(0|[1-9][0-9]*)$/,
      rB = {
        displayName: (mm, Hm) => (0, MD.displayNameOf)(Hm),
        description: (mm, Hm) => (0, MD.descriptionOf)(Hm),
        type: (mm, Hm) => (0, MD.itemTypeOf)(Hm),
        clipSize: (mm, Hm) => (0, MD.clipSizeOf)(Hm),
        armourReduction: (mm, Hm) => (0, MD.armourReductionOf)(Hm),
        dashImpulse: (mm, Hm) => (0, MD.dashImpulseOf)(Hm),
        scopeType: (mm, Hm) => (0, MD.scopeTypeOf)(Hm),
        stackable: eB,
        harvestType: (mm, Hm) => TB[mm.blockHarvestTypes[Hm]],
        harvestLevel: (mm, Hm) => {
          const Um = mm.blockHarvestLevels[Hm];
          return Um === Nm.zc ? void 0 : Um
        },
        harvests: (mm, Hm) => {
          var Um;
          const dm = null !== (Um = mm.itemHarvests[Hm]) && void 0 !== Um ? Um : 0;
          return 0 !== dm ? TB[dm] : void 0 === (0, MD.harvestsNullLevelOf)(Hm) ? void 0 : null
        },
        level: (mm, Hm) => {
          var Um, dm;
          const xm = null !== (Um = mm.itemLevels[Hm]) && void 0 !== Um ? Um : Nm.zc;
          return xm !== Nm.zc ? xm : null !== (dm = (0, MD.harvestsNullLevelOf)(Hm)) && void 0 !== dm ? dm : void 0
        }
      };

    function gB(mm, Hm, Um) {
      return EB(new Uint8Array(Math.floor(mm.length / Hm)), mm, Hm, Um)
    }

    function yB(mm, Hm, Um) {
      return EB(new Uint16Array(Math.floor(mm.length / Hm)), mm, Hm, Um)
    }

    function EB(mm, Hm, Um, dm) {
      const xm = new DataView(Hm.buffer, Hm.byteOffset, Hm.byteLength);
      for (let Am = 0; Am < mm.length; Am++) mm[Am] = dm(xm, Am * Um);
      return mm
    }
    class VB {
      constructor(mm, Hm) {
        this.options = Hm, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = mm => {
          const Hm = this.idOf(mm);
          if (void 0 === Hm) throw new Error(`No item is named ${mm}, an item's root`);
          return Hm
        };
        const Um = Hm => {
            const Um = Hm();
            return new Uint8Array(mm.memory().buffer, mm.scratch(), Um).slice()
          },
          dm = (new TextDecoder).decode(Um((() => mm.queries.itemNames()))).split("\n"),
          xm = Um((() => mm.queries.blockProps())),
          Am = Um((() => mm.queries.itemProps()));
        this.props = {
          blockFlags: gB(xm, Nm.J.BYTES, Nm.J.flags),
          blockHarvestTypes: gB(xm, Nm.J.BYTES, Nm.J.harvestType),
          blockHarvestLevels: gB(xm, Nm.J.BYTES, Nm.J.harvestLevel),
          blockAttachedTops: yB(xm, Nm.J.BYTES, Nm.J.attachedTop),
          itemFlags: gB(Am, Nm.yc.BYTES, Nm.yc.flags),
          itemHarvests: gB(Am, Nm.yc.BYTES, Nm.yc.harvests),
          itemLevels: gB(Am, Nm.yc.BYTES, Nm.yc.level)
        }, (0, uB.m)(Object.freeze(dm)), (0, JB.f)()
      }
      idOf(mm) {
        if ("number" === typeof mm) return void 0 === (0, uB.i)(mm) ? void 0 : mm;
        const Hm = (0, uB.e)(mm);
        return void 0 === Hm && SB.test(mm) ? void 0 === (0, uB.i)(+mm) ? void 0 : +mm : Hm
      }
      getMetaInfo(mm) {
        if (!mm || mm === nB.c) return nB.e;
        const Hm = this.idOf(mm);
        if (void 0 === Hm) throw new Error(`Item ${mm} not found in registry`);
        return this.metaOf(Hm)
      }
      blockRootId(mm) {
        return 0 !== mm && void 0 !== (0, uB.i)(mm) ? this.metaOf(mm).rootId : mm
      }
      metaOf(mm) {
        return this.metas[mm] ??= (0, oB.n)((0, uB.i)(mm), mm, this.rootIdOf, (0, MD.rootMetaDescOf)(mm))
      }
      getItemId(mm) {
        if (!mm || mm === nB.c) return 0;
        const Hm = this.idOf(mm);
        if (void 0 === Hm) throw new Error(`Invalid block name. You sent ${mm}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Hm
      }
      getItemName(mm) {
        if (!mm || mm === nB.c) return nB.c;
        const Hm = this.idOf(mm);
        if (void 0 === Hm) throw new Error(`Item ${mm} not found in registry`);
        return (0, uB.i)(Hm)
      }
      blockNameToBlockId(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (mm === nB.c) return 0;
        let Um = this.idOf(mm);
        if (void 0 === Um || !this.isBlockId(Um)) {
          const Hm = mm.indexOf("|"),
            dm = Hm > 0 ? (0, uB.e)(mm.slice(0, Hm)) : void 0;
          Um = void 0 !== dm && this.isBlockId(dm) && (0, MD.rootMetaDescOf)(dm) === mm ? dm : void 0
        }
        if (void 0 !== Um) return Um;
        if (!Hm) throw new Error(`Invalid block name. You sent ${mm}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(mm) {
        return mm > 0 && mm < this.props.blockFlags.length
      }
      nameOfId(mm) {
        return 0 !== mm && (0, uB.i)(mm) || nB.c
      }
      itemType(mm) {
        const Hm = mm ? this.idOf(mm) : void 0;
        if (!Hm) return null;
        let Um = this.types.get(Hm);
        return void 0 === Um && (Um = Object.freeze({
          id: Hm,
          name: (0, uB.i)(Hm),
          meta: this.getMetaInfo(Hm),
          stackable: eB(this.props, Hm),
          type: (0, MD.itemTypeNameOf)(Hm),
          clipSize: (0, MD.clipSizeOf)(Hm),
          scopeType: (0, MD.scopeTypeOf)(Hm),
          showsAimingUi: (0, MD.showsAimingUi)(Hm)
        }), this.types.set(Hm, Um)), Um
      }
      getItemStat(mm, Hm) {
        if (zB.c.has(Hm)) {
          const Um = "minChargeStateToUse" === Hm ? this.getMetaInfo(mm).rootName : this.getItemName(mm),
            dm = this.options.get((0, zB.g)(Um, Hm));
          if (null !== dm && void 0 !== dm) return dm
        }
        return this.defaultStat(mm, Hm, this.statOf(Hm))
      }
      getDisplayName(mm) {
        return this.getItemStat(mm, "displayName")
      }
      getDefaultItemStat(mm, Hm) {
        return this.defaultStat(mm, Hm, this.statOf(Hm))
      }
      statOf(mm) {
        const Hm = rB[mm];
        return void 0 === Hm && function(mm, Hm) {
          throw new Error(`ClientApi.${mm} is not available yet in the wasm client (${Hm})`)
        }(`getItemStat("${mm}")`, `a table of the stat: the wasm client answers ${Object.keys(rB).join(", ")}`), Hm
      }
      defaultStat(mm, Hm, Um) {
        const dm = this.idOf(mm),
          xm = void 0 === dm ? void 0 : Um(this.props, dm);
        return null !== xm && void 0 !== xm || "displayName" !== Hm ? xm : this.getItemName(mm)
      }
      getClientOption(mm) {
        return this.options.get(mm)
      }
      getGunStats(mm) {
        return this.getClientOption(`${mm}GunStats`)
      }
      watchClientOption(mm, Hm) {
        return this.options.subscribe(mm, Hm)
      }
      isSolidBlockId(mm) {
        var Hm;
        return 0 !== ((null !== (Hm = this.props.blockFlags[mm]) && void 0 !== Hm ? Hm : 0) & Nm.F.Solid)
      }
      isStackableId(mm) {
        return eB(this.props, mm)
      }
      isFluidBlockId(mm) {
        var Hm;
        return 0 !== ((null !== (Hm = this.props.blockFlags[mm]) && void 0 !== Hm ? Hm : 0) & Nm.F.Fluid)
      }
      canPlaceOverBlockId(mm) {
        var Hm;
        return 0 !== ((null !== (Hm = this.props.blockFlags[mm]) && void 0 !== Hm ? Hm : 0) & Nm.F.PlaceOver)
      }
      attachedTopOf(mm) {
        var Hm;
        return null !== (Hm = this.props.blockAttachedTops[mm]) && void 0 !== Hm ? Hm : 0
      }
      isDroplessBlockId(mm) {
        return (0, MD.dropsNothing)(mm)
      }
    }

    function WB(mm, Hm) {
      const Um = new Map;
      return (dm, xm) => {
        const Am = Hm.idOf(dm),
          Dm = void 0 === Am ? null : (dm => {
            let xm = Um.get(dm);
            if (void 0 === xm) {
              const Am = mm.queries.salvageRecipe(dm),
                Dm = new DataView(mm.memory().buffer, mm.scratch(), Am),
                Bm = [];
              for (let mm = 0; mm + Nm.Gd.BYTES <= Am; mm += Nm.Gd.BYTES) Bm.push(Object.freeze({
                item: Hm.nameOfId(Nm.Gd.item(Dm, mm)),
                amt: Nm.Gd.amount(Dm, mm)
              }));
              xm = 0 === Bm.length ? null : Object.freeze(Bm), Um.set(dm, xm)
            }
            return xm
          })(Am);
        if (null === Dm || void 0 === xm) return Dm;
        const Bm = xm <= 0 ? 1 : xm;
        return Dm.map((mm => {
          let {
            item: Hm,
            amt: Um
          } = mm;
          return {
            item: Hm,
            amt: Um * Bm
          }
        }))
      }
    }
    var OB = Um(42671),
      fB = Um(1603),
      GB = Um(39986),
      wB = Um(10905),
      YB = Um(10885),
      iB = Um(43050),
      mP = Um(1191),
      HP = Um(6592),
      UP = Um(43633),
      dP = Um(54911);
    const xP = -1,
      AP = new Uint8Array(0),
      DP = new TextEncoder;

    function BP(mm) {
      if (null === mm) return null;
      const Hm = DP.encode(mm);
      return Hm.byteLength < lm.Yc ? Hm : Hm.subarray(0, lm.Yc - 1)
    }
    class PP {
      constructor(mm) {
        this.deps = mm, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = xP, this.keyframesSettled = !1, this.reloadFrom = xP
      }
      reloadKeyframes() {
        var mm, Hm;
        this.keyframesVersion = xP, this.reloadFrom = null !== (mm = null === (Hm = this.view()) || void 0 === Hm ? void 0 : Hm.version) && void 0 !== mm ? mm : xP
      }
      setPlayback(mm) {
        const Hm = 1 === this.deps.core.bmm(mm);
        return Hm && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = xP, this.reloadFrom = xP), Hm
      }
      async open(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const dm = await this.deps.replay.open(mm, Hm, Um);
        return "opening" === dm && (this.reloadKeyframes(), this.deps.recorder.prefetch()), dm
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
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(mm)), Hm)
      }
      setSpeed(mm) {
        this.deps.replay.setSpeed(mm)
      }
      setCameraMode(mm) {
        this.deps.replay.setCameraMode(dP.d.indexOf(mm))
      }
      view() {
        var mm;
        const Hm = Nm.x.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Hm) return this.lastView = null, null;
        const Um = new DataView(this.deps.buffer(), Hm, Nm.zd.BYTES),
          dm = Nm.zd.version(Um, 0),
          xm = this.lastView;
        if (null !== xm && xm.version === dm) return xm;
        const Am = Nm.zd.markIn(Um, 0),
          Dm = {
            version: dm,
            state: Nm.zd.state(Um, 0),
            cameraMode: null !== (mm = dP.d[Nm.zd.cameraMode(Um, 0)]) && void 0 !== mm ? mm : "recording",
            Rb: Nm.zd.Rb(Um, 0),
            totalTicks: Nm.zd.totalTicks(Um, 0),
            speed: Nm.zd.speed(Um, 0),
            mark: Am === Nm.yd ? null : {
              inTick: Am,
              outTick: Nm.zd.markOut(Um, 0)
            },
            editVersion: Nm.zd.editVersion(Um, 0)
          };
        return this.lastView = Dm, Dm
      }
      keyframes() {
        const mm = this.view();
        if (null === mm) return [];
        mm.version !== this.reloadFrom && (this.reloadFrom = xP);
        const Hm = this.reloadFrom === xP && mm.state !== lm.yd.Cropping && mm.state !== lm.yd.None,
          Um = Hm ? mm.editVersion : mm.version;
        if (Um === this.keyframesVersion && Hm === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: dm
        } = this.deps, xm = dm.E_(), Am = dm.Bk(), Dm = [];
        if (0 !== Am && xm > 0) {
          const mm = new DataView(this.deps.buffer(), Am, xm * lm.Ic);
          for (let Hm = 0; Hm < xm; Hm++) {
            const Um = Hm * lm.Ic,
              dm = Hm => mm.getFloat64(Um + Hm, !0);
            Dm.push({
              Rb: mm.getUint32(Um + lm.Uc, !0),
              position: [dm(lm.Qc), dm(lm.Qc + 8), dm(lm.Qc + 16)],
              direction: [dm(lm.Lc), dm(lm.Lc + 8), dm(lm.Lc + 16)],
              easing: [dm(lm.Pc), dm(lm.Pc + 8), dm(lm.Pc + 16), dm(lm.Pc + 24)]
            })
          }
        }
        return this.keyframesVersion = Um, this.keyframesSettled = Hm, this.lastKeyframes = Dm, Dm
      }
      addKeyframe() {
        const mm = this.deps.apiView(),
          Hm = [Nm.x.eye(mm, 0, 0), Nm.x.eye(mm, 0, 1), Nm.x.eye(mm, 0, 2)];
        return this.deps.replay.addKeyframe(Hm, function(mm, Hm) {
          const Um = Math.cos(Hm);
          return [Um * Math.sin(mm), -Math.sin(Hm), Um * Math.cos(mm)]
        }(Nm.x.heading(mm, 0), Nm.x.pitch(mm, 0)))
      }
      setKeyframe(mm) {
        return this.deps.replay.setKeyframe(mm.Rb, Float64Array.from([...mm.position, ...mm.direction, ...mm.easing]))
      }
      moveKeyframe(mm, Hm) {
        return this.deps.replay.moveKeyframe(mm, Hm)
      }
      deleteKeyframes(mm, Hm) {
        return this.deps.replay.deleteKeyframes(mm, Hm)
      }
      setMark(mm) {
        var Hm, Um;
        return this.deps.replay.setMark(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.inTick) && void 0 !== Hm ? Hm : -1, null !== (Um = null === mm || void 0 === mm ? void 0 : mm.outTick) && void 0 !== Um ? Um : -1)
      }
      crop(mm, Hm) {
        const Um = this.deps.replay.crop(mm, Hm);
        return Um && this.reloadKeyframes(), Um
      }
      save(mm) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(mm)
      }
      recorderControl(mm) {
        this.deps.recorder.control(mm)
      }
      recorderPrefs(mm, Hm) {
        this.deps.recorder.prefs(mm, Hm)
      }
      recorderOption(mm, Hm) {
        const Um = this.deps.cmd();
        return null !== Um && (0, Nm.yf)(Um, 0, mm, null === Hm ? AP : DP.encode(Hm))
      }
      recordFlyingText(mm, Hm, Um, dm) {
        const xm = this.deps.cmd(),
          Am = Math.max(0, Math.min(4294967295, Math.round(dm)));
        return null !== xm && (0, Nm.vf)(xm, 0, Hm, Um, Am, DP.encode(mm))
      }
      recordPlayerKilled(mm, Hm, Um, dm) {
        const xm = this.deps.cmd();
        return null !== xm && (0, Nm.Cf)(xm, 0, mm, Hm, Math.max(0, Um), DP.encode(dm))
      }
      recordKillfeed(mm, Hm, Um) {
        var dm, xm;
        const Am = this.deps.cmd(),
          Dm = function(mm) {
            const Hm = mm.reduce(((mm, Hm) => {
                var Um;
                return mm + hD.Zb + (null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.byteLength) && void 0 !== Um ? Um : 0)
              }), 0),
              Um = new Uint8Array(Hm),
              dm = new DataView(Um.buffer);
            let xm = 0;
            for (const Dm of mm) {
              var Am;
              dm.setUint16(xm, null !== (Am = null === Dm || void 0 === Dm ? void 0 : Dm.byteLength) && void 0 !== Am ? Am : lm.Yc, !0), xm += hD.Zb, null !== Dm && (Um.set(Dm, xm), xm += Dm.byteLength)
            }
            return Um
          }([BP(mm.name), BP(mm.colour), BP(Hm.name), BP(Hm.colour), BP(Um)]);
        return null !== Am && (0, Nm.xf)(Am, 0, null !== (dm = mm.id) && void 0 !== dm ? dm : Nm.Rc, null !== (xm = Hm.id) && void 0 !== xm ? xm : Nm.Rc, Dm)
      }
      recorderSession(mm, Hm) {
        this.deps.recorder.session({
          session: Hm,
          lobbyType: mm.lobbyType,
          game: mm.gameNameWithVariation,
          lobby: mm.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.e_()
      }
      filePartDone(mm, Hm) {
        this.deps.recorder.filePartDone(mm, Hm)
      }
      fileDone(mm) {
        this.deps.recorder.fileDone(mm)
      }
    }
    const LP = -2147483648;
    class FP {
      constructor(mm) {
        var Hm;
        this.deps = mm, this.state = pD.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Hm = mm.now) && void 0 !== Hm ? Hm : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var mm, Hm, Um;
        return null === (mm = null === (Hm = (Um = this.deps).live) || void 0 === Hm ? void 0 : Hm.call(Um)) || void 0 === mm || mm
      }
      activated(mm) {
        var Hm, Um;
        this.live && (this.viewerShown(!0 === (null === (Hm = (Um = this.deps).viewerOpen) || void 0 === Hm ? void 0 : Hm.call(Um))), this.deps.client.recorderSession(mm, (0, dP.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var mm, Hm;
        this.live && (this.state.recording || !0 !== (null === (mm = (Hm = this.deps).viewerOpen) || void 0 === mm ? void 0 : mm.call(Hm))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(lm.fd.ToggleRecording)) : this.deps.notify(YB.c.appCantSave) : this.deps.notify(YB.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(lm.fd.SaveClip) : this.deps.notify(YB.c.appCantSave) : this.deps.notify(YB.c.clippingNotOn)
      }
      viewerShown(mm) {
        this.live && this.deps.client.recorderControl(mm ? lm.fd.ViewerOpened : lm.fd.ViewerClosed)
      }
      setPrefs(mm, Hm) {
        if (this.live) {
          const Um = mm && this.deps.canDownload();
          Um && this.releaseOptions(), this.deps.client.recorderPrefs(Um, Hm)
        }
      }
      setAllOptions(mm) {
        var Hm;
        this.live && (null === (Hm = this.heldOptions) || void 0 === Hm || Hm.clear(), mm.forEach(((mm, Hm) => {
          this.sendOption(Hm, mm)
        })))
      }
      setOption(mm, Hm) {
        this.live && (this.heldOptions ? this.heldOptions.set(mm, Hm) : this.sendOption(mm, Hm))
      }
      releaseOptions() {
        const mm = this.heldOptions;
        if (mm) {
          this.heldOptions = null;
          for (const [Hm, Um] of mm) this.sendOption(Hm, Um)
        }
      }
      sendOption(mm, Hm) {
        var Um;
        this.deps.client.recorderOption(mm, void 0 === Hm || null === Hm ? null : null !== (Um = JSON.stringify(Hm)) && void 0 !== Um ? Um : null)
      }
      recordFlyingText(mm, Hm, Um, dm) {
        this.live && this.deps.client.recordFlyingText(mm, Hm, Um, dm)
      }
      recordPlayerKilled(mm, Hm, Um, dm) {
        this.live && this.deps.client.recordPlayerKilled(mm, Hm, Um, dm)
      }
      recordKillfeed(mm, Hm, Um) {
        this.live && this.deps.client.recordKillfeed(mm, Hm, Um)
      }
      Rb() {
        let mm = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, mm = {
            ...mm,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Hm = Math.floor((this.now() - this.recordingSince) / 1e3);
          Hm !== mm.seconds && (mm = {
            ...mm,
            seconds: Hm
          })
        }
        this.set(mm)
      }
      onEvent(mm) {
        var Hm, Um;
        const {
          notify: dm
        } = this.deps, xm = YB.c;
        switch (mm.what) {
          case lm.ed.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), dm(xm.recordingStarted);
            break;
          case lm.ed.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && dm(xm.recordingStopped), this.saveState(lm.qd.Recording, "saving");
            break;
          case lm.ed.RecordingDiscarded:
            this.stopRecording(), dm(xm.recordingDiscarded);
            break;
          case lm.ed.RecordingTurnedOff:
            this.stopRecording(), dm(xm.recordingTurnedOff);
            break;
          case lm.ed.LimitReached:
            this.deps.canDownload() && dm(xm.limitReached);
            break;
          case lm.ed.ClipSaved:
            this.saveState(lm.qd.Clip, "saving");
            break;
          case lm.ed.ClipEmpty:
            dm(xm.clipEmpty);
            break;
          case lm.ed.ClippingNotOn:
            dm(xm.clippingNotOn);
            break;
          case lm.ed.Disallowed:
            dm(xm.disallowed);
            break;
          case lm.ed.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case lm.ed.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case lm.ed.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case lm.ed.SaveBusy:
            null === (Hm = (Um = this.deps).onSaveState) || void 0 === Hm || Hm.call(Um, mm.kind, "busy"), dm(xm.saveBusy);
            break;
          case lm.ed.CloseViewerFirst:
            dm(xm.closeViewerFirst)
        }
      }
      fileReady(mm, Hm) {
        if (!this.deps.canDownload()) return this.saveState(mm, "failed"), void this.deps.notify(YB.c.appCantSave);
        this.deps.download(Hm), this.saveState(mm, "done"), this.deps.notify(mm === lm.qd.Clip ? YB.c.clipSaved : YB.c.recordingSaved)
      }
      failed(mm) {
        this.saveState(mm, "failed"), this.deps.notify(mm === lm.qd.Clip ? YB.c.clipFailed : YB.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(pD.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(mm, Hm) {
        var Um, dm;
        null === (Um = (dm = this.deps).onSaveState) || void 0 === Um || Um.call(dm, mm, Hm)
      }
      set(mm) {
        mm !== this.state && (this.state = mm, this.deps.onState(mm))
      }
    }
    const hP = new TextDecoder;

    function bP(mm, Hm, Um, dm) {
      const xm = [];
      for (let Am = 0; Am < dm; Am++) {
        if (Hm + hD.Zb > Um) return null;
        const dm = mm.getUint16(Hm, !0);
        if (Hm += hD.Zb, dm !== lm.Yc) {
          if (Hm + dm > Um) return null;
          xm.push(hP.decode(new Uint8Array(mm.buffer, mm.byteOffset + Hm, dm))), Hm += dm
        } else xm.push(null)
      }
      return Hm === Um ? xm : null
    }

    function aP(mm, Hm) {
      let Um = new DataView(new ArrayBuffer(0)),
        dm = !0;
      const xm = {
        replayFailed: (Hm, Um, dm) => {
          mm.replayFailed({
            reason: Hm,
            code: Um,
            version: dm
          })
        },
        replayOption: (Hm, xm, Am, Dm) => {
          const Bm = function(mm, Hm, Um, dm) {
            switch (Hm) {
              case lm.sd.Cleared:
                return 0 === dm ? null : void 0;
              case lm.sd.Text:
                return hP.decode(new Uint8Array(mm.buffer, mm.byteOffset + Um, dm));
              case lm.sd.Int:
                return dm === Int32Array.BYTES_PER_ELEMENT ? mm.getInt32(Um, !0) : void 0;
              case lm.sd.Double:
                return dm === Float64Array.BYTES_PER_ELEMENT ? mm.getFloat64(Um, !0) : void 0;
              default:
                return
            }
          }(Um, xm, Am, Dm);
          void 0 !== Bm ? mm.replayOption({
            key: Hm,
            value: Bm
          }) : dm = !1
        },
        replayUiEvent: (Hm, xm, Am, Dm, Bm, Pm) => {
          const Lm = function(mm, Hm, Um, dm, xm, Am, Dm) {
            const Bm = Am + Dm;
            switch (Hm) {
              case lm.vd.FlyingText: {
                const Dm = bP(mm, Am, Bm, 1);
                return null !== Dm && null !== Dm[0] ? {
                  what: Hm,
                  Ud: Um,
                  Hd: dm,
                  angle: xm,
                  contentJson: Dm[0]
                } : null
              }
              case lm.vd.PlayerKilled: {
                const dm = bP(mm, Am, Bm, 3);
                return dm ? {
                  what: Hm,
                  killstreak: Um,
                  dead: dm[0],
                  killer: dm[1],
                  withItem: dm[2]
                } : null
              }
              case lm.vd.Killfeed: {
                const Um = bP(mm, Am, Bm, 7);
                return Um ? {
                  what: Hm,
                  killerId: Um[0],
                  killerName: Um[1],
                  killerColour: Um[2],
                  victimId: Um[3],
                  victimName: Um[4],
                  victimColour: Um[5],
                  withItem: Um[6]
                } : null
              }
              default:
                return null
            }
          }(Um, Hm, xm, Am, Dm, Bm, Pm);
          null !== Lm ? mm.replayUiEvent(Lm) : dm = !1
        },
        replayFilePart: (Um, xm, Am, Dm) => {
          const Bm = Hm();
          Am + Dm > Bm.byteLength ? dm = !1 : mm.filePart(Um, xm, new Uint8Array(Bm, Am, Dm).slice())
        },
        replayFileReady: (Hm, Um, dm, xm) => {
          mm.fileReady({
            save: Hm,
            kind: Um,
            parts: dm,
            bytes: xm
          })
        },
        recorderEvent: (Hm, Um, dm) => {
          mm.recorderEvent({
            what: Hm,
            kind: Um,
            save: dm
          })
        },
        replayOpened: (Hm, dm, xm) => {
          mm.replayOpened(hP.decode(new Uint8Array(Um.buffer, Um.byteOffset + dm, xm)))
        }
      };
      return (mm, Hm, Am, Dm) => !(mm < lm.gb.ReplayFailed || mm > lm.gb.RecorderEvent) && (Um = Hm, dm = !0, (0, Nm.Xd)(mm, Hm, Am, Dm, xm) && dm)
    }

    function kP(mm) {
      let Hm = null;
      const Um = aP(mm, (() => {
        if (null === Hm) throw new Error("a recorder event read outside recorderEventReader's call");
        return Hm.buffer
      }));
      return (mm, dm) => {
        Hm = dm;
        try {
          ! function(mm, Hm) {
            const Um = mm.slice(),
              dm = new DataView(Um.buffer);
            for (let xm = 0; xm < Um.byteLength;) {
              if (xm + lm.cb > Um.byteLength) throw new Error(`the recorder module's events end mid-head at ${xm}`);
              const mm = dm.getUint32(xm, !0),
                Am = 65535 & mm,
                Dm = mm >>> 16,
                Bm = xm + lm.cb;
              if (Bm + Dm > Um.byteLength || !Hm(Am, dm, Bm, Dm)) throw new Error(`the recorder module wrote a malformed event ${Am} (${Dm} bytes) at ${xm}`);
              xm = Bm + (0, lm.Pe)(Dm)
            }
          }(mm, Um)
        } finally {
          Hm = null
        }
      }
    }
    class RP {
      constructor(mm, Hm) {
        this.acks = mm, this.handlers = Hm, this.parts = new Map
      }
      onPart(mm, Hm, Um) {
        let dm = this.parts.get(mm);
        dm || (dm = [], this.parts.set(mm, dm)), dm[Hm] = Um, this.acks.filePartDone(mm, Hm)
      }
      onReady(mm) {
        var Hm;
        const Um = null !== (Hm = this.parts.get(mm.save)) && void 0 !== Hm ? Hm : [];
        this.parts.delete(mm.save);
        const dm = function(mm, Hm, Um) {
          if (mm.length !== Hm) return null;
          let dm = 0;
          for (let Dm = 0; Dm < Hm; Dm++) {
            if (void 0 === mm[Dm]) return null;
            dm += mm[Dm].byteLength
          }
          if (dm !== Um) return null;
          if (1 === Hm) return mm[0];
          const xm = new Uint8Array(Um);
          let Am = 0;
          for (const Dm of mm) xm.set(Dm, Am), Am += Dm.byteLength;
          return xm
        }(Um, mm.parts, mm.bytes);
        this.acks.fileDone(mm.save), null === dm ? this.handlers.fileIncomplete(mm.save, mm.kind) : this.handlers.fileReady(mm.save, mm.kind, dm)
      }
      onDiscarded(mm) {
        this.parts.delete(mm)
      }
    }

    function lP() {
      return Um.e(86).then((() => Um(66005)))
    }
    class IP {
      constructor(mm) {
        var Hm;
        this.deps = mm, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Um
        } = mm;
        this.recorder = new FP({
          client: Um,
          live: () => {
            var mm;
            return !0 !== (null === (mm = this.viewer) || void 0 === mm ? void 0 : mm.inPlayback)
          },
          viewerOpen: mm.viewerOpen,
          notify: mm.notify,
          download: Hm => {
            var Um;
            null === (Um = mm.download) || void 0 === Um || Um.call(mm, Hm)
          },
          canDownload: null !== (Hm = mm.canDownload) && void 0 !== Hm ? Hm : () => !0,
          onState: mm.onRecorderState,
          onSaveState: mm.onSaveState
        }), this.parts = new RP(Um, {
          fileReady: (mm, Hm, Um) => {
            var dm;
            Hm === lm.qd.Edited ? null === (dm = this.viewer) || void 0 === dm || dm.saveDone(Um) : this.recorder.fileReady(Hm, Um)
          },
          fileIncomplete: (mm, Hm) => {
            this.saveFailed(Hm)
          }
        });
        const dm = {
          replayFailed: mm => {
            var Hm;
            null === (Hm = this.viewer) || void 0 === Hm || Hm.onFailed(mm)
          },
          replayOption: Hm => {
            var Um;
            null === (Um = mm.onReplayOption) || void 0 === Um || Um.call(mm, Hm)
          },
          replayUiEvent: Hm => {
            var Um;
            null === (Um = mm.onReplayUiEvent) || void 0 === Um || Um.call(mm, Hm)
          },
          filePart: (mm, Hm, Um) => {
            this.parts.onPart(mm, Hm, Um)
          },
          fileReady: mm => {
            this.parts.onReady(mm)
          },
          replayOpened: Hm => {
            var Um;
            null === (Um = mm.onReplayOpened) || void 0 === Um || Um.call(mm, Hm)
          },
          recorderEvent: mm => {
            var Hm;
            switch (mm.what) {
              case lm.ed.FileDiscarded:
                this.parts.onDiscarded(mm.save);
                break;
              case lm.ed.SaveFailed:
                this.saveFailed(mm.kind);
                break;
              case lm.ed.SaveBusy:
                if (null !== (Hm = this.viewer) && void 0 !== Hm && Hm.savePending) {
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
        this.sink = function(mm, Hm) {
          return {
            onReplayEvent: aP(mm, Hm)
          }
        }(dm, mm.buffer), this.recorderEvents = kP(dm)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var mm;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (mm = this.deps.loadViewer) && void 0 !== mm ? mm : lP)().catch((mm => {
          throw this.viewerChunk = null, mm
        })), this.viewerChunk.then((mm => (this.viewer ??= new mm.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var mm, Hm;
            null === (mm = (Hm = this.deps).onViewerChange) || void 0 === mm || mm.call(Hm)
          }
        }), this.viewer))))
      }
      activated(mm) {
        this.recorder.activated(mm)
      }
      afterFrame(mm) {
        try {
          mm > 0 && this.recorder.Rb()
        } finally {
          var Hm;
          null === (Hm = this.viewer) || void 0 === Hm || Hm.afterFrame()
        }
      }
      end() {
        var mm;
        null === (mm = this.viewer) || void 0 === mm || mm.end()
      }
      saveFailed(mm) {
        var Hm;
        mm === lm.qd.Edited ? null === (Hm = this.viewer) || void 0 === Hm || Hm.saveFailed(!1) : this.recorder.failed(mm)
      }
    }
    var NP = Um(44758),
      sP = Um(44779),
      pP = Um(8582),
      MP = Um(44994);
    class KP {
      constructor(mm) {
        this.deps = mm, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(mm, Hm) {
        if (!this.deps.live() || 0 === mm && 0 === Hm) return;
        const Um = (0, XU.j)(0, performance.now()),
          dm = this.deps.dragScale();
        (0, MP.h)((() => {
          (0, XU.m)(lm.Db.MouseDown, 0, 0, 0, Um), (0, XU.m)(lm.Db.MouseMove, 0, mm * dm, Hm * dm, 0), (0, XU.m)(lm.Db.MouseUp, 0, 0, 0, Um)
        }))
      }
      move(mm) {
        var Hm, Um;
        this.analogue[0] = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.x) && void 0 !== Hm ? Hm : 0, this.analogue[1] = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.y) && void 0 !== Um ? Um : 0, this.send()
      }
      holdVertical(mm, Hm) {
        const Um = "freeCamUp" === mm ? Nm.Yb.Up : Nm.Yb.Down;
        this.keys = Hm ? this.keys | Um : this.keys & ~Um, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const mm = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== mm && !(0, Nm.re)(mm, 0, this.analogue, this.keys)
      }
    }
    var QP = Um(7173),
      qP = Um(1131),
      cP = Um(92),
      vP = Um(13878),
      XP = Um(39938),
      tP = Um(13795),
      jP = Um(6484);

    function ZP() {
      const mm = Wd.d.get("clientEscMenuOptions"),
        Hm = (0, qP.v)(mm);
      return {
        mouse: (0, cP.isMobile)() ? Hm : mm.mouseSensitivity,
        touch: Hm,
        fovPercent: (0, qP.m)(mm)
      }
    }

    function CP() {
      const mm = (0, vP.e)(),
        Hm = ZP().mouse;
      return Hm > 0 ? mm / Hm : 1
    }

    function nP(mm) {
      const Hm = () => {
        mm.setSoundPrefs(Wd.d.get("soundVolume"), Wd.d.get("soundOnFromAd"))
      };
      let Um = null;
      const dm = () => {
        const {
          showFog: Hm,
          enableLighting: dm,
          fogChunkDistance: xm,
          chunkFadeIn: Am
        } = Wd.d.get("clientEscMenuOptions"), Dm = {
          showFog: Hm,
          lighting: dm,
          fogChunks: xm,
          chunkFade: Am,
          cellLight: (0, QP.k)("cellLight") ? (0, QP.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Um && (0, lm.ye)(Um) === (0, lm.ye)(Dm) && Um.fogChunks === xm || (Um = Dm, mm.setEnvPrefs(Um))
      };
      let xm = null;
      const Am = () => {
        const Hm = function() {
          const mm = Wd.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: Wd.d.get("areNametagsHidden"),
            crouchToggle: mm.crouchIsToggle,
            bhopDisabled: mm.disableBunnyHopping,
            disableBobbing: mm.disableBobbing,
            ezTowering: mm.ezTowering,
            ezBridging: mm.ezBridging,
            showChunkBorders: mm.showChunkBorders,
            touchWalk: !(0, tP.d)(),
            edgeGuard: mm.touchEdgeGuard,
            nametagCutDistance: (0, XP.f)(),
            plainOthers: (0, jP.l)()
          }
        }();
        (0, Dm.Vc)(xm, Hm) || (xm = Hm, mm.setUiPrefs(Hm))
      };
      let Bm = null;
      const Lm = () => {
        const Hm = ZP();
        (0, Dm.Vc)(Bm, Hm) || (Bm = Hm, mm.setLookPrefs(Hm))
      };
      Hm(), dm(), Am(), Lm();
      const Fm = [(0, Pm.p)("appManagerUpdated|soundVolume", Hm), (0, Pm.p)("appManagerUpdated|soundOnFromAd", Hm), (0, Pm.p)("appManagerUpdated|clientEscMenuOptions", (() => {
        dm(), Am(), Lm()
      })), (0, Pm.p)(tP.b, Am), (0, Pm.p)("appManagerUpdated|enabledDebugFeatures", dm), (0, Pm.p)("appManagerUpdated|areNametagsHidden", Am), (0, Pm.p)("appManagerUpdated|showDistantNametags", Am), (0, qP.x)(Lm)];
      return () => {
        for (const mm of Fm) mm()
      }
    }
    var oP = Um(44949),
      zP = Um(44955);
    var JP = (0, zP.e)("lend"),
      uP = (0, zP.e)("starting"),
      TP = (0, zP.e)("generation"),
      eP = (0, zP.e)("end");
    class SP {
      constructor(mm) {
        this.deps = mm, Object.defineProperty(this, eP, {
          value: rP
        }), Object.defineProperty(this, JP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uP, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, TP, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, oP.c)(this, JP)[JP] || (0, oP.c)(this, uP)[uP]
      }
      async start(mm) {
        if (this.active) return "busy";
        const Hm = (0, oP.c)(this, TP)[TP];
        (0, oP.c)(this, uP)[uP] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, oP.c)(this, uP)[uP] = !1
        }
        if (Hm !== (0, oP.c)(this, TP)[TP]) return "refused";
        const Um = this.deps.beginSave();
        if (!Um) return "refused";
        const dm = Number(BigInt.asUintN(32, mm)),
          xm = Number(BigInt.asUintN(32, mm >> 32n));
        let Am = "refused";
        return this.deps.recorderCall(((mm, Hm) => {
          const Dm = Um.editState,
            Bm = mm.stage(Dm.length);
          0 !== Bm ? (new Uint8Array(Hm.buffer, Bm, Dm.length).set(Dm), mm.NHm(Um.headLen, dm, xm) && (Am = "sealing")) : Am = "tooLarge"
        }), !0), "sealing" !== Am ? (Um.end(), Am) : ((0, oP.c)(this, JP)[JP] = Um, "sealing")
      }
      beforeRecorderStep() {
        const mm = (0, oP.c)(this, JP)[JP];
        if (!mm) return null;
        let Hm = -1,
          Um = 0;
        if (!this.deps.recorderCall((mm => {
            Hm = mm.sHm(), Hm > 0 && (Um = mm.pHm())
          }))) return (0, oP.c)(this, eP)[eP](mm, "stopped");
        if (Hm < 0) return (0, oP.c)(this, eP)[eP](mm, "read");
        if (0 === Hm) return null;
        const dm = mm.head(Um, Hm);
        let xm = !1;
        if (dm && this.deps.recorderCall(((mm, Um) => {
            const Am = mm.stage(Hm);
            0 !== Am && (new Uint8Array(Um.buffer, Am, Hm).set(dm), xm = !0)
          }), !0), xm) return null;
        const Am = mm.givenUp();
        this.deps.recorderCall((mm => {
          mm.MHm()
        }));
        const Dm = (0, oP.c)(this, eP)[eP](mm, Am ? "givenUp" : "stopped");
        return Am && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Dm
      }
      stop() {
        (0, oP.c)(this, TP)[TP]++;
        const mm = (0, oP.c)(this, JP)[JP];
        mm && (this.deps.recorderCall((mm => {
          mm.MHm()
        })), (0, oP.c)(this, eP)[eP](mm, "stopped"))
      }
    }

    function rP(mm, Hm) {
      return (0, oP.c)(this, JP)[JP] = null, mm.end(), Hm
    }

    function gP(mm, Hm) {
      const Um = new Uint8Array(4),
        dm = new DataView(Um.buffer);
      return dm.setUint8(0, mm ? 1 : 0), dm.setUint16(2, Math.max(0, Math.min(65535, Math.round(Hm))), !0), Um
    }

    function yP(mm, Hm) {
      return mm > function(mm) {
        return 16777216 + 314572.8 * Math.max(0, mm)
      }(Hm) + 33554432
    }
    let EP = null;

    function VP(mm) {
      return EP ??= async function(mm) {
        const Hm = mm.loadInFlight();
        Hm && await Hm.catch((() => {}));
        if (mm.trapped()) return "trapped";
        if (mm.busy() || !yP(mm.memoryBytes(), mm.clipSeconds())) return "Gh";
        mm.unload();
        let Um = !1;
        try {
          Um = await mm.load()
        } catch {
          Um = !1
        }
        if (!Um) return mm.trapped() ? "trapped" : mm.pk() ? "pk" : "failed";
        return "recycled"
      }(mm).finally((() => {
        EP = null
      })), EP
    }
    const WP = "Replay recording couldn't load, so try again.",
      OP = "Replay recording stopped working, so reload the page to record replays again.",
      fP = new Set([lm.fd.ToggleRecording, lm.fd.SaveClip]);
    let GP = 0;
    const wP = new WeakSet;
    var YP = (0, zP.e)("bindings"),
      iP = (0, zP.e)("module"),
      mL = (0, zP.e)("memory"),
      HL = (0, zP.e)("trapped"),
      UL = (0, zP.e)("busyAtStep"),
      dL = (0, zP.e)("pk"),
      xL = (0, zP.e)("recycleDue"),
      AL = (0, zP.e)("loading"),
      DL = (0, zP.e)("generation"),
      BL = (0, zP.e)("viewDrawn"),
      PL = (0, zP.e)("refusedByGame"),
      LL = (0, zP.e)("loadedAhead"),
      FL = (0, zP.e)("clip"),
      hL = (0, zP.e)("session"),
      bL = (0, zP.e)("control"),
      aL = (0, zP.e)("deferred"),
      kL = (0, zP.e)("coreU8"),
      RL = (0, zP.e)("coreU32"),
      lL = (0, zP.e)("moduleU8"),
      IL = (0, zP.e)("edited"),
      NL = (0, zP.e)("sendSession"),
      sL = (0, zP.e)("checkNotInEvents"),
      pL = (0, zP.e)("clipping"),
      ML = (0, zP.e)("busy"),
      KL = (0, zP.e)("useHeldClipping"),
      QL = (0, zP.e)("loadAhead"),
      qL = (0, zP.e)("reportLoad"),
      cL = (0, zP.e)("unloadOvertaken"),
      vL = (0, zP.e)("dropLoadAhead"),
      XL = (0, zP.e)("use"),
      tL = (0, zP.e)("ensureLoaded"),
      jL = (0, zP.e)("loadOnce"),
      ZL = (0, zP.e)("recycleAfterStep"),
      CL = (0, zP.e)("settleRecycle"),
      nL = (0, zP.e)("load"),
      oL = (0, zP.e)("attach"),
      zL = (0, zP.e)("resendHeld"),
      JL = (0, zP.e)("recycle"),
      uL = (0, zP.e)("send"),
      TL = (0, zP.e)("unload"),
      eL = (0, zP.e)("moduleGone"),
      SL = (0, zP.e)("dropModule"),
      rL = (0, zP.e)("coreBytes"),
      gL = (0, zP.e)("coreWords"),
      yL = (0, zP.e)("moduleBytes"),
      EL = (0, zP.e)("loadFailed"),
      VL = (0, zP.e)("call"),
      WL = (0, zP.e)("guard"),
      OL = (0, zP.e)("trapOn");
    class fL {
      constructor(mm) {
        this.deps = mm, Object.defineProperty(this, OL, {
          value: qF
        }), Object.defineProperty(this, WL, {
          value: QF
        }), Object.defineProperty(this, VL, {
          value: KF
        }), Object.defineProperty(this, EL, {
          value: MF
        }), Object.defineProperty(this, yL, {
          value: pF
        }), Object.defineProperty(this, gL, {
          value: sF
        }), Object.defineProperty(this, rL, {
          value: NF
        }), Object.defineProperty(this, SL, {
          value: IF
        }), Object.defineProperty(this, eL, {
          value: lF
        }), Object.defineProperty(this, TL, {
          value: RF
        }), Object.defineProperty(this, uL, {
          value: kF
        }), Object.defineProperty(this, JL, {
          value: aF
        }), Object.defineProperty(this, zL, {
          value: bF
        }), Object.defineProperty(this, oL, {
          value: hF
        }), Object.defineProperty(this, nL, {
          value: FF
        }), Object.defineProperty(this, CL, {
          value: LF
        }), Object.defineProperty(this, ZL, {
          value: PF
        }), Object.defineProperty(this, jL, {
          value: BF
        }), Object.defineProperty(this, tL, {
          value: DF
        }), Object.defineProperty(this, XL, {
          value: AF
        }), Object.defineProperty(this, vL, {
          value: xF
        }), Object.defineProperty(this, cL, {
          value: dF
        }), Object.defineProperty(this, qL, {
          value: UF
        }), Object.defineProperty(this, QL, {
          value: HF
        }), Object.defineProperty(this, KL, {
          value: mF
        }), Object.defineProperty(this, ML, {
          value: iL
        }), Object.defineProperty(this, pL, {
          value: YL
        }), Object.defineProperty(this, sL, {
          value: wL
        }), Object.defineProperty(this, NL, {
          value: GL
        }), Object.defineProperty(this, YP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HL, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, UL, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, dL, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, xL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, AL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DL, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, BL, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, PL, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LL, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, FL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lL, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IL, {
          writable: !0,
          value: void 0
        }), (0, oP.c)(this, IL)[IL] = new SP({
          ensureLoaded: () => (0, oP.c)(this, tL)[tL]("edited"),
          recorderCall: (mm, Hm) => {
            Hm && (0, oP.c)(this, sL)[sL]("an edited save's stage");
            const Um = (0, oP.c)(this, VL)[VL](((Hm, Um) => (mm(Hm, Um), !0)));
            return null !== Um && void 0 !== Um && Um
          },
          beginSave: mm.beginSave,
          givenUp: mm.givenUp
        })
      }
      get active() {
        return null !== (0, oP.c)(this, iP)[iP]
      }
      get trapped() {
        return (0, oP.c)(this, HL)[HL]
      }
      get busy() {
        return (0, oP.c)(this, UL)[UL]
      }
      get loading() {
        return null !== (0, oP.c)(this, AL)[AL]
      }
      prefetch() {
        (0, oP.c)(this, dL)[dL] || (0, oP.c)(this, HL)[HL] || (0, oP.c)(this, iP)[iP] || (0, oP.c)(this, AL)[AL] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, oP.c)(this, BL)[BL] = !0, (0, oP.c)(this, KL)[KL]("clip")
      }
      gateOpened() {
        (0, oP.c)(this, PL)[PL] && (0, oP.c)(this, KL)[KL]("gate")
      }
      gateClosed() {
        (0, oP.c)(this, vL)[vL]()
      }
      prefs(mm, Hm) {
        (0, oP.c)(this, FL)[FL] = {
          on: mm,
          seconds: Hm
        }, (0, oP.c)(this, uL)[uL](lm.dd.Prefs, gP(mm, Hm)), mm || (0, oP.c)(this, vL)[vL](), (0, oP.c)(this, KL)[KL]("clip")
      }
      control(mm) {
        const Hm = function(mm) {
          return new Uint8Array([mm, 0, 0, 0])
        }(mm);
        if (fP.has(mm)) {
          if (!(0, oP.c)(this, HL)[HL]) return (0, oP.c)(this, iP)[iP] ? void(0, oP.c)(this, uL)[uL](lm.dd.Control, Hm) : ((0, oP.c)(this, bL)[bL] = Hm, void(0, oP.c)(this, XL)[XL]("press"));
          this.deps.failed(OP)
        } else(0, oP.c)(this, dL)[dL] || this.deps.coreCommand(lm.dd.Control, Hm)
      }
      session(mm) {
        (0, oP.c)(this, hL)[hL] = mm, (0, oP.c)(this, NL)[NL](mm)
      }
      filePartDone(mm, Hm) {
        (0, oP.c)(this, uL)[uL](lm.dd.FilePartDone, function(mm, Hm) {
          const Um = new Uint8Array(8),
            dm = new DataView(Um.buffer);
          return dm.setUint32(0, mm, !0), dm.setUint32(4, Hm, !0), Um
        }(mm, Hm))
      }
      fileDone(mm) {
        return (0, oP.c)(this, uL)[uL](lm.dd.FileDone, function(mm) {
          const Hm = new Uint8Array(4);
          return new DataView(Hm.buffer).setUint32(0, mm, !0), Hm
        }(mm)), (0, oP.c)(this, ZL)[ZL]()
      }
      saveEdited(mm) {
        return (0, oP.c)(this, sL)[sL]("saveEdited"), (0, oP.c)(this, IL)[IL].start(mm)
      }
      afterFrame() {
        if (!(0, oP.c)(this, iP)[iP]) return;
        "read" === (0, oP.c)(this, IL)[IL].beforeRecorderStep() && (0, oP.c)(this, ZL)[ZL]();
        const mm = (0, oP.c)(this, xL)[xL];
        (0, oP.c)(this, xL)[xL] = null;
        const Hm = (0, oP.c)(this, iP)[iP],
          Um = (0, oP.c)(this, mL)[mL];
        if (!Hm || !Um) return void(null === mm || void 0 === mm || mm.resolve((0, oP.c)(this, HL)[HL] ? "trapped" : "Gh"));
        const {
          core: dm
        } = this.deps, xm = dm.J_(2);
        let Am, Dm, Bm, Pm, Lm = 0,
          Fm = 0;
        if (0 !== xm) {
          var hm, bm;
          const mm = (0, oP.c)(this, gL)[gL]();
          Lm = null !== (hm = mm[xm >>> 2]) && void 0 !== hm ? hm : 0, Fm = null !== (bm = mm[1 + (xm >>> 2)]) && void 0 !== bm ? bm : 0
        }
        try {
          if (Fm > 0) {
            const mm = Hm.feed(Fm);
            0 !== mm && (0, oP.c)(this, yL)[yL](Um).set((0, oP.c)(this, rL)[rL]().subarray(Lm, Lm + Fm), mm)
          }
          Am = Hm.step(), Dm = Hm.cHm(), Bm = Hm.vHm(), Pm = Hm.XHm()
        } catch (km) {
          if (!(0, oP.c)(this, OL)[OL](km)) throw null === mm || void 0 === mm || mm.resolve("Gh"), km;
          return void(null === mm || void 0 === mm || mm.resolve("trapped"))
        }
        if (Am > 0) {
          const mm = dm.n_(2, Am);
          0 !== mm && (0, oP.c)(this, rL)[rL]().set((0, oP.c)(this, yL)[yL](Um).subarray(Dm, Dm + Am), mm)
        }
        if (Bm > 0) {
          (0, oP.c)(this, aL)[aL] = [];
          try {
            this.deps.events(new Uint8Array(Um.buffer, Pm, Bm), Um)
          } catch (km) {
            throw null === mm || void 0 === mm || mm.resolve("Gh"), km
          } finally {
            const mm = (0, oP.c)(this, aL)[aL];
            (0, oP.c)(this, aL)[aL] = null;
            for (const [Hm, Um] of mm)(0, oP.c)(this, uL)[uL](Hm, Um)
          }
        }
        const am = (0, oP.c)(this, ML)[ML]();
        if (!(0, oP.c)(this, pL)[pL]() && !am) return (0, oP.c)(this, TL)[TL](), void(null === mm || void 0 === mm || mm.resolve("Gh"));
        am !== (0, oP.c)(this, UL)[UL] && null !== (0, oP.c)(this, iP)[iP] && ((0, oP.c)(this, UL)[UL] = am, this.deps.busyOrModuleChanged()), null === mm || void 0 === mm || mm.resolve((0, oP.c)(this, JL)[JL]())
      }
      dispose() {
        (0, oP.c)(this, dL)[dL] = !0, (0, oP.c)(this, TL)[TL]()
      }
    }

    function GL(mm) {
      (0, oP.c)(this, uL)[uL](lm.dd.Session, function(mm) {
        const Hm = new TextEncoder,
          Um = Hm.encode(mm.game).subarray(0, 65535),
          dm = Hm.encode(mm.lobby).subarray(0, 65535),
          xm = new Uint8Array(22 + Um.length + 2 + dm.length),
          Am = new DataView(xm.buffer);
        Am.setFloat64(0, mm.unixMs, !0), Am.setBigUint64(8, BigInt.asUintN(64, mm.session), !0), Am.setUint8(16, mm.lobbyType);
        let Dm = 20;
        for (const Bm of [Um, dm]) Am.setUint16(Dm, Bm.length, !0), xm.set(Bm, Dm + 2), Dm += 2 + Bm.length;
        return xm
      }({
        ...mm,
        unixMs: this.deps.unixNow()
      }))
    }

    function wL(mm) {
      false
    }

    function YL() {
      var mm, Hm;
      return null !== (mm = null === (Hm = (0, oP.c)(this, FL)[FL]) || void 0 === Hm ? void 0 : Hm.on) && void 0 !== mm && mm
    }

    function iL() {
      const mm = (0, oP.c)(this, iP)[iP];
      let Hm = !0;
      if (mm) try {
        Hm = mm.busy()
      } catch (Um) {
        if (!(0, oP.c)(this, OL)[OL](Um)) throw Um
      }
      return Hm || (0, oP.c)(this, IL)[IL].active
    }

    function mF(mm) {
      (0, oP.c)(this, pL)[pL]() && ((0, oP.c)(this, BL)[BL] ? (0, oP.c)(this, XL)[XL](mm) : (0, oP.c)(this, QL)[QL]())
    }

    function HF() {
      if ((0, oP.c)(this, LL)[LL] || (0, oP.c)(this, dL)[dL] || (0, oP.c)(this, HL)[HL] || (0, oP.c)(this, iP)[iP] || (0, oP.c)(this, AL)[AL] || !this.deps.loadsAhead()) return;
      (0, oP.c)(this, LL)[LL] = !0;
      const mm = (0, oP.c)(this, DL)[DL],
        Hm = ++GP,
        Um = performance.now();
      this.deps.load().then((dm => {
        (0, oP.c)(this, qL)[qL](dm, "clip", "loading", Um), mm !== (0, oP.c)(this, DL)[DL] && (0, oP.c)(this, cL)[cL](Hm)
      }), (mm => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", mm)
      }))
    }

    function UF(mm, Hm, Um, dm) {
      try {
        const xm = mm.KHm();
        if ("object" !== typeof xm || null === xm || wP.has(xm)) return;
        wP.add(xm), this.deps.loaded(Hm, Um, performance.now() - dm)
      } catch (xm) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", xm)
      }
    }

    function dF(mm) {
      mm === GP && this.deps.unload()
    }

    function xF() {
      !(0, oP.c)(this, LL)[LL] || (0, oP.c)(this, iP)[iP] || (0, oP.c)(this, AL)[AL] || (0, oP.c)(this, TL)[TL]()
    }
    async function AF(mm) {
      if (!(0, oP.c)(this, dL)[dL]) return this.deps.allowed() ? void await (0, oP.c)(this, tL)[tL](mm) : ((0, oP.c)(this, bL)[bL] = null, void((0, oP.c)(this, PL)[PL] = !0));
      (0, oP.c)(this, bL)[bL] = null
    }

    function DF(mm) {
      return (0, oP.c)(this, HL)[HL] || (0, oP.c)(this, dL)[dL] ? Promise.resolve(!1) : (0, oP.c)(this, iP)[iP] ? Promise.resolve(!0) : ((0, oP.c)(this, PL)[PL] = !1, (0, oP.c)(this, AL)[AL] ??= (0, oP.c)(this, jL)[jL](mm), (0, oP.c)(this, AL)[AL])
    }
    async function BF(mm) {
      let Hm = !1;
      try {
        return Hm = await (0, oP.c)(this, nL)[nL](mm), Hm
      } finally {
        Hm || ((0, oP.c)(this, bL)[bL] = null), (0, oP.c)(this, AL)[AL] = null
      }
    }

    function PF() {
      if (!(0, oP.c)(this, iP)[iP]) return Promise.resolve((0, oP.c)(this, HL)[HL] ? "trapped" : "Gh");
      if (!(0, oP.c)(this, xL)[xL]) {
        let mm = () => {};
        const Hm = new Promise((Hm => {
          mm = Hm
        }));
        (0, oP.c)(this, xL)[xL] = {
          promise: Hm,
          resolve: mm
        }
      }
      return (0, oP.c)(this, xL)[xL].promise
    }

    function LF(mm) {
      const Hm = (0, oP.c)(this, xL)[xL];
      (0, oP.c)(this, xL)[xL] = null, null === Hm || void 0 === Hm || Hm.resolve(mm)
    }
    async function FF(mm) {
      let Hm = (0, oP.c)(this, YP)[YP];
      if (!Hm) {
        const Um = (0, oP.c)(this, DL)[DL],
          xm = ++GP,
          Am = (0, oP.c)(this, BL)[BL] ? "in_game" : "loading",
          Dm = performance.now();
        try {
          Hm = await this.deps.load()
        } catch (dm) {
          return Um === (0, oP.c)(this, DL)[DL] && await (0, oP.c)(this, EL)[EL](dm), !1
        }
        if ((0, oP.c)(this, qL)[qL](Hm, mm, Am, Dm), Um !== (0, oP.c)(this, DL)[DL]) return (0, oP.c)(this, cL)[cL](xm), !1;
        const Bm = Hm,
          Pm = (0, oP.c)(this, WL)[WL]((() => Bm.f_()));
        if (void 0 === Pm) return !1;
        const Lm = this.deps.core.Y_();
        if (Pm !== Lm) return await (0, oP.c)(this, EL)[EL](new Error(`recorder port version ${Pm}, the core's ${Lm}`)), !1;
        (0, oP.c)(this, YP)[YP] = Hm
      }
      const Um = Hm;
      try {
        if (!(0, oP.c)(this, WL)[WL]((() => ((0, oP.c)(this, iP)[iP] = new Um.qHm, (0, oP.c)(this, mL)[mL] = Um.KHm(), !0)))) return !1;
        (0, oP.c)(this, zL)[zL]();
        const mm = (0, oP.c)(this, bL)[bL];
        return (0, oP.c)(this, bL)[bL] = null, mm && (0, oP.c)(this, uL)[uL](lm.dd.Control, mm), (0, oP.c)(this, oL)[oL]()
      } catch (dm) {
        return (0, oP.c)(this, TL)[TL](), await (0, oP.c)(this, EL)[EL](dm), !1
      }
    }

    function hF() {
      return this.deps.core.o_(0), 1 === this.deps.core.o_(1) || ((0, oP.c)(this, TL)[TL](), this.deps.failed(WP), !1)
    }

    function bF() {
      (0, oP.c)(this, FL)[FL] && (0, oP.c)(this, uL)[uL](lm.dd.Prefs, gP((0, oP.c)(this, FL)[FL].on, (0, oP.c)(this, FL)[FL].seconds)), (0, oP.c)(this, hL)[hL] && (0, oP.c)(this, NL)[NL]((0, oP.c)(this, hL)[hL])
    }

    function aF() {
      return VP({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var mm, Hm;
          return null !== (mm = null === (Hm = (0, oP.c)(this, FL)[FL]) || void 0 === Hm ? void 0 : Hm.seconds) && void 0 !== mm ? mm : 0
        },
        trapped: () => (0, oP.c)(this, HL)[HL],
        busy: () => (0, oP.c)(this, ML)[ML](),
        loadInFlight: () => (0, oP.c)(this, AL)[AL],
        pk: () => (0, oP.c)(this, dL)[dL],
        unload: () => {
          (0, oP.c)(this, TL)[TL]()
        },
        load: () => (0, oP.c)(this, tL)[tL]("recycle")
      })
    }

    function kF(mm, Hm) {
      (0, oP.c)(this, aL)[aL] ? (0, oP.c)(this, aL)[aL].push([mm, Hm]): (0, oP.c)(this, VL)[VL](((Um, dm) => {
        const xm = Um.QHm(Hm.length);
        0 !== xm && (new Uint8Array(dm.buffer, xm, Hm.length).set(Hm), Um.command(mm, Hm.length))
      }))
    }

    function RF() {
      (0, oP.c)(this, DL)[DL]++, (0, oP.c)(this, LL)[LL] = !1, (0, oP.c)(this, CL)[CL]("Gh"), (0, oP.c)(this, IL)[IL].stop(), this.deps.core.o_(0), (0, oP.c)(this, SL)[SL](), (0, oP.c)(this, HL)[HL] || ((0, oP.c)(this, YP)[YP] = null, this.deps.unload()), (0, oP.c)(this, eL)[eL]()
    }

    function lF() {
      (0, oP.c)(this, UL)[UL] = !1, this.deps.busyOrModuleChanged()
    }

    function IF() {
      (0, oP.c)(this, VL)[VL]((mm => {
        mm.free()
      })), (0, oP.c)(this, iP)[iP] = null, (0, oP.c)(this, mL)[mL] = null, (0, oP.c)(this, lL)[lL] = null
    }

    function NF() {
      var mm;
      const Hm = this.deps.coreBuffer();
      return (null === (mm = (0, oP.c)(this, kL)[kL]) || void 0 === mm ? void 0 : mm.buffer) !== Hm && ((0, oP.c)(this, kL)[kL] = new Uint8Array(Hm)), (0, oP.c)(this, kL)[kL]
    }

    function sF() {
      var mm;
      const Hm = this.deps.coreBuffer();
      return (null === (mm = (0, oP.c)(this, RL)[RL]) || void 0 === mm ? void 0 : mm.buffer) !== Hm && ((0, oP.c)(this, RL)[RL] = new Uint32Array(Hm, 0, Hm.byteLength >>> 2)), (0, oP.c)(this, RL)[RL]
    }

    function pF(mm) {
      var Hm;
      const Um = mm.buffer;
      return (null === (Hm = (0, oP.c)(this, lL)[lL]) || void 0 === Hm ? void 0 : Hm.buffer) !== Um && ((0, oP.c)(this, lL)[lL] = new Uint8Array(Um)), (0, oP.c)(this, lL)[lL]
    }
    async function MF(mm) {
      await this.deps.staleOr(mm, (() => {
        this.deps.failed(WP)
      }))
    }

    function KF(mm) {
      const Hm = (0, oP.c)(this, iP)[iP],
        Um = (0, oP.c)(this, mL)[mL];
      if (Hm && Um) return (0, oP.c)(this, WL)[WL]((() => mm(Hm, Um)))
    }

    function QF(mm) {
      if (!(0, oP.c)(this, HL)[HL]) try {
        return mm()
      } catch (Hm) {
        if (!(0, oP.c)(this, OL)[OL](Hm)) throw Hm;
        return
      }
    }

    function qF(mm) {
      return mm instanceof WebAssembly.RuntimeError && ((0, oP.c)(this, HL)[HL] = !0, (0, oP.c)(this, iP)[iP] = null, (0, oP.c)(this, mL)[mL] = null, (0, oP.c)(this, lL)[lL] = null, (0, oP.c)(this, YP)[YP] = null, (0, oP.c)(this, bL)[bL] = null, (0, oP.c)(this, eL)[eL](), (0, oP.c)(this, CL)[CL]("trapped"), this.deps.core.o_(0), (0, oP.c)(this, IL)[IL].stop(), this.deps.crash(this.deps.markTrapped(mm)), this.deps.failed(OP), !0)
    }
    var cF = Um(54914);
    const vF = new Map([
      ["skyblock", () => Um.e(70).then((() => Um(66094)))]
    ]);

    function XF(mm) {
      const Hm = vF.get(mm);
      return Hm ? Hm().then((() => {
        const Hm = (0, cF.e)(mm);
        if (!Hm) throw new Error(`${mm}'s replay hook module registered no hook`);
        return Hm
      })) : null
    }
    class tF {
      constructor(mm) {
        this.deps = mm, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(mm) {
        if (this.pending.clear(), mm === this.game && null !== this.hook) return void(this.all = !0);
        const Hm = ++this.generation;
        this.game = mm, this.hook = null, this.all = !1;
        const Um = this.deps.loadHook(mm);
        null === Um || void 0 === Um || Um.then((mm => {
          Hm === this.generation && (this.hook = mm, this.all = !0)
        }), (mm => {
          Hm === this.generation && this.deps.onError(mm)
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
          hook: Hm
        } = this;
        if (null === Hm || !mm || !this.all && 0 === this.pending.size) return;
        const Um = this.deps.cmd();
        if (null === Um) return;
        const {
          api: dm
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: mm,
            count: Hm
          } = dD(dm, this.ids);
          this.ids = mm;
          for (let Um = 0; Um < Hm; Um++) this.pending.set(mm[Um], !0)
        }
        const xm = this.ids = xD(this.ids, this.pending.size);
        let Am = 0;
        for (const Lm of this.pending.keys()) xm[Am++] = Lm;
        const Dm = [],
          Bm = AD(dm, xm, Am, ((mm, Hm) => {
            null !== Hm && Dm.push({
              serverId: mm,
              info: Hm,
              spawned: !0 === this.pending.get(mm)
            })
          }));
        if (Bm) {
          this.pending.clear();
          for (const {
              serverId: mm,
              info: dm,
              spawned: xm
            }
            of Dm) try {
            Hm(dm, {
              setFacingTolerance: Hm => {
                null === Hm && xm || cA(Um, mm, Hm) || this.pending.set(mm, xm)
              }
            })
          } catch (Pm) {
            this.deps.onError(Pm)
          }
        }
      }
    }
    var jF = (0, zP.e)("bindings"),
      ZF = (0, zP.e)("module"),
      CF = (0, zP.e)("memory"),
      nF = (0, zP.e)("trapped"),
      oF = (0, zP.e)("generation"),
      zF = (0, zP.e)("loading"),
      JF = (0, zP.e)("lend"),
      uF = (0, zP.e)("givenUp"),
      TF = (0, zP.e)("afterSave"),
      eF = (0, zP.e)("opens"),
      SF = (0, zP.e)("saveAskedAt"),
      rF = (0, zP.e)("unload"),
      gF = (0, zP.e)("dropModule"),
      yF = (0, zP.e)("loadFailed"),
      EF = (0, zP.e)("saveReadsBody"),
      VF = (0, zP.e)("command"),
      WF = (0, zP.e)("call"),
      OF = (0, zP.e)("guard"),
      fF = (0, zP.e)("trapOn");
    class GF {
      constructor(mm) {
        this.deps = mm, Object.defineProperty(this, fF, {
          value: xh
        }), Object.defineProperty(this, OF, {
          value: dh
        }), Object.defineProperty(this, WF, {
          value: Uh
        }), Object.defineProperty(this, VF, {
          value: Hh
        }), Object.defineProperty(this, EF, {
          get: mh,
          set: void 0
        }), Object.defineProperty(this, yF, {
          value: iF
        }), Object.defineProperty(this, gF, {
          value: YF
        }), Object.defineProperty(this, rF, {
          value: wF
        }), Object.defineProperty(this, jF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nF, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, oF, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, zF, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, JF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eF, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, SF, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, oP.c)(this, ZF)[ZF] && null === (0, oP.c)(this, TF)[TF]
      }
      async open(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, oP.c)(this, nF)[nF]) return lm.od.ModuleTrap;
        let dm = (0, oP.c)(this, jF)[jF];
        if (!dm) {
          const mm = (0, oP.c)(this, oF)[oF];
          (0, oP.c)(this, zF)[zF]++;
          try {
            dm = await this.deps.load()
          } catch (Am) {
            return (0, oP.c)(this, zF)[zF]--, mm !== (0, oP.c)(this, oF)[oF] ? "stopped" : (0, oP.c)(this, yF)[yF](Am, Hm)
          }
          if ((0, oP.c)(this, zF)[zF]--, mm !== (0, oP.c)(this, oF)[oF]) return (0, oP.c)(this, jF)[jF] || 0 !== (0, oP.c)(this, zF)[zF] || (0, oP.c)(this, nF)[nF] || this.deps.unload(), "stopped";
          if ((0, oP.c)(this, nF)[nF]) return lm.od.ModuleTrap;
          const Um = dm.f_(),
            xm = this.deps.core.Y_();
          if (Um !== xm) return (0, oP.c)(this, yF)[yF](new Error(`replay port version ${Um}, the core's ${xm}`), Hm);
          (0, oP.c)(this, jF)[jF] = dm
        }
        if (!(0, oP.c)(this, ZF)[ZF]) {
          const mm = dm;
          if (!(0, oP.c)(this, OF)[OF]((() => {
              (0, oP.c)(this, ZF)[ZF] = new mm.tHm, (0, oP.c)(this, CF)[CF] = mm.jHm()
            }))) return lm.od.ModuleTrap
        }
        let xm = !1;
        return (0, oP.c)(this, WF)[WF](((Hm, dm) => {
          null !== (0, oP.c)(this, TF)[TF] && Hm.step(0, 0);
          const Am = Hm.stage(mm.length);
          0 !== Am && (new Uint8Array(dm.buffer, Am, mm.length).set(mm), Hm.open(), null !== Um && Hm.ZHm(Um), (0, oP.c)(this, uF)[uF] = (0, oP.c)(this, JF)[JF], (0, oP.c)(this, TF)[TF] = null, (0, oP.c)(this, eF)[eF]++, xm = !0)
        })) ? xm ? "opening" : lm.od.TooLarge : lm.od.ModuleTrap
      }
      beforeFrame(mm) {
        const Hm = (0, oP.c)(this, ZF)[ZF],
          Um = (0, oP.c)(this, CF)[CF];
        if (!Hm || !Um || null !== (0, oP.c)(this, TF)[TF]) return;
        const {
          core: dm
        } = this.deps, xm = dm.y_(mm);
        if (xm < 0) return;
        const Am = Math.floor(xm);
        let Dm, Bm;
        try {
          Dm = Hm.step(Am, xm - Am), Bm = Hm.cHm()
        } catch (Lm) {
          return void(0, oP.c)(this, fF)[fF](Lm)
        }
        const Pm = dm.n_(1, Dm);
        if (0 === Pm) {
          const mm = (0, oP.c)(this, WF)[WF]((mm => {
            mm.close()
          }));
          if (!mm) return;
          return (0, oP.c)(this, EF)[EF] ? (0, oP.c)(this, TF)[TF] = "drop" : (0, oP.c)(this, gF)[gF](), void dm.r_(lm.od.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Pm, Dm).set(new Uint8Array(Um.buffer, Bm, Dm))
      }
      follow(mm) {
        (0, oP.c)(this, VF)[VF]((Hm => {
          Hm.ZHm(mm)
        }))
      }
      play() {
        (0, oP.c)(this, VF)[VF]((mm => {
          mm.play()
        }))
      }
      pause() {
        (0, oP.c)(this, VF)[VF]((mm => {
          mm.pause()
        }))
      }
      seek(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, oP.c)(this, VF)[VF]((Um => {
          Um.seek(mm, Hm)
        }))
      }
      setMark(mm, Hm) {
        return (0, oP.c)(this, VF)[VF]((Um => {
          Um.CHm(mm, Hm)
        }))
      }
      addKeyframe(mm, Hm) {
        return (0, oP.c)(this, VF)[VF]((Um => {
          Um.nHm(mm[0], mm[1], mm[2], Hm[0], Hm[1], Hm[2])
        }))
      }
      setKeyframe(mm, Hm) {
        return (0, oP.c)(this, VF)[VF]((Um => {
          Um.oHm(mm, Hm)
        }))
      }
      moveKeyframe(mm, Hm) {
        return (0, oP.c)(this, VF)[VF]((Um => {
          Um.zHm(mm, Hm)
        }))
      }
      deleteKeyframes(mm, Hm) {
        return (0, oP.c)(this, VF)[VF]((Um => {
          Um.JHm(mm, Hm)
        }))
      }
      crop(mm, Hm) {
        return null === (0, oP.c)(this, JF)[JF] && (0, oP.c)(this, VF)[VF]((Um => {
          Um.crop(mm, Hm)
        }))
      }
      beginSave() {
        const mm = (0, oP.c)(this, SF)[SF];
        if ((0, oP.c)(this, SF)[SF] = null, null !== mm && mm !== (0, oP.c)(this, eF)[eF]) return null;
        let Hm = 0,
          Um = null;
        if ((0, oP.c)(this, WF)[WF](((mm, dm) => {
            Hm = mm.save(), 0 !== Hm && (Um = new Uint8Array(dm.buffer, mm.uHm(), mm.THm()).slice())
          })), 0 === Hm || !Um) return null;
        const dm = {
          headLen: Hm,
          editState: Um,
          givenUp: () => (0, oP.c)(this, uF)[uF] === dm,
          head: (mm, Hm) => {
            if ((0, oP.c)(this, JF)[JF] !== dm || !(0, oP.c)(this, EF)[EF]) return null;
            let Um = null;
            return (0, oP.c)(this, WF)[WF](((dm, xm) => {
              const Am = dm.eHm();
              0 !== Am && mm >= 0 && Hm >= 0 && mm + Hm <= Am && (Um = new Uint8Array(xm.buffer, dm.SHm() + mm, Hm))
            })), Um
          },
          end: () => {
            if ((0, oP.c)(this, JF)[JF] !== dm) return;
            (0, oP.c)(this, JF)[JF] = null, (0, oP.c)(this, uF)[uF] = null, (0, oP.c)(this, WF)[WF]((mm => {
              mm.rHm()
            }));
            const mm = (0, oP.c)(this, TF)[TF];
            (0, oP.c)(this, TF)[TF] = null, "unload" === mm ? (0, oP.c)(this, rF)[rF]() : "drop" === mm && (0, oP.c)(this, gF)[gF]()
          }
        };
        return (0, oP.c)(this, JF)[JF] = dm, dm
      }
      askSave() {
        (0, oP.c)(this, SF)[SF] = (0, oP.c)(this, eF)[eF]
      }
      setSpeed(mm) {
        (0, oP.c)(this, VF)[VF]((Hm => {
          Hm.gHm(mm)
        }))
      }
      setCameraMode(mm) {
        (0, oP.c)(this, VF)[VF]((Hm => {
          Hm.yHm(mm)
        }))
      }
      close() {
        (0, oP.c)(this, VF)[VF]((mm => {
          mm.close()
        }))
      }
      stop() {
        (0, oP.c)(this, oF)[oF]++, (0, oP.c)(this, EF)[EF] && ((0, oP.c)(this, WF)[WF]((mm => {
          mm.close()
        })), (0, oP.c)(this, ZF)[ZF]) ? (0, oP.c)(this, TF)[TF] = "unload" : (0, oP.c)(this, rF)[rF]()
      }
    }

    function wF() {
      (0, oP.c)(this, gF)[gF](), (0, oP.c)(this, nF)[nF] || ((0, oP.c)(this, jF)[jF] = null, this.deps.unload())
    }

    function YF() {
      (0, oP.c)(this, WF)[WF]((mm => {
        mm.free()
      })), (0, oP.c)(this, ZF)[ZF] = null, (0, oP.c)(this, CF)[CF] = null
    }
    async function iF(mm, Hm) {
      return await this.deps.staleOr(mm, (() => {}), {
        beforeReload: Hm
      }) ? "reloading" : lm.od.ModuleLoad
    }

    function mh() {
      return null !== (0, oP.c)(this, JF)[JF] && (0, oP.c)(this, uF)[uF] !== (0, oP.c)(this, JF)[JF]
    }

    function Hh(mm) {
      return null === (0, oP.c)(this, TF)[TF] && (0, oP.c)(this, WF)[WF](mm)
    }

    function Uh(mm) {
      const Hm = (0, oP.c)(this, ZF)[ZF],
        Um = (0, oP.c)(this, CF)[CF];
      return !(!Hm || !Um) && (0, oP.c)(this, OF)[OF]((() => {
        mm(Hm, Um)
      }))
    }

    function dh(mm) {
      if ((0, oP.c)(this, nF)[nF]) return !1;
      try {
        return mm(), !0
      } catch (Hm) {
        return (0, oP.c)(this, fF)[fF](Hm), !1
      }
    }

    function xh(mm) {
      if (!(mm instanceof WebAssembly.RuntimeError)) throw mm;
      (0, oP.c)(this, nF)[nF] = !0, (0, oP.c)(this, ZF)[ZF] = null, (0, oP.c)(this, CF)[CF] = null, (0, oP.c)(this, jF)[jF] = null, this.deps.crash(this.deps.markTrapped(mm)), this.deps.core.r_(lm.od.ModuleTrap)
    }
    var Ah = Um(10250),
      Dh = Um(45164);
    const Bh = "[bloxd-wasm-client]";
    const Ph = String(LP);

    function Lh(mm) {
      return null === mm || mm === Ph ? void 0 : mm
    }

    function Fh(mm) {
      var Hm, Um, dm, xm, Am, Dm, Bm;
      switch (mm.what) {
        case lm.vd.FlyingText: {
          let Hm;
          try {
            Hm = JSON.parse(mm.contentJson)
          } catch (Lm) {
            return void console.warn(`${Bh} a replay's flying text isn't JSON`, Lm)
          }
          Pm.l.Oh("forceFlyingMiddleMessage", {
            content: Hm,
            Hd: mm.Hd,
            angle: mm.angle,
            Ud: mm.Ud
          });
          break
        }
        case lm.vd.PlayerKilled:
          (0, Dh.f)({
            kind: "killed",
            body: {
              deadEId: null !== (Hm = Lh(mm.dead)) && void 0 !== Hm ? Hm : "",
              killerEId: Lh(mm.killer),
              withItem: null !== (Um = mm.withItem) && void 0 !== Um ? Um : "",
              killstreak: mm.killstreak
            }
          });
          break;
        case lm.vd.Killfeed:
          (0, Dh.f)({
            kind: "custom",
            body: {
              killer: {
                eId: Lh(mm.killerId),
                name: null !== (dm = mm.killerName) && void 0 !== dm ? dm : void 0,
                colour: null !== (xm = mm.killerColour) && void 0 !== xm ? xm : void 0
              },
              victim: {
                eId: Lh(mm.victimId),
                name: null !== (Am = mm.victimName) && void 0 !== Am ? Am : void 0,
                colour: null !== (Dm = mm.victimColour) && void 0 !== Dm ? Dm : void 0
              },
              withItem: null !== (Bm = mm.withItem) && void 0 !== Bm ? Bm : ""
            }
          })
      }
    }
    const hh = "[bloxd-wasm-client]";

    function bh(mm) {
      if (void 0 === mm || null === mm || "" === mm) return null;
      const Hm = Number(mm);
      return Number.isInteger(Hm) && Hm > LP && Hm <= 2147483647 ? Hm : null
    }

    function ah(mm) {
      return {
        id: bh(mm.eId),
        name: "string" === typeof mm.name ? mm.name : null,
        colour: "string" === typeof mm.colour ? mm.colour : null
      }
    }

    function kh(mm) {
      const Hm = (0, sP.h)(hD.Nc.PlayerKilled, (Hm => {
          var Um, dm;
          const xm = (0, NP.m)(Hm);
          if (!(0, NP.e)(xm)) return;
          const {
            deadEId: Am,
            killerEId: Dm,
            withItem: Bm,
            killstreak: Pm
          } = xm;
          mm.recordPlayerKilled(null !== (Um = bh(Am)) && void 0 !== Um ? Um : LP, null !== (dm = bh(Dm)) && void 0 !== dm ? dm : LP, "number" === typeof Pm ? Pm : 0, "string" === typeof Bm ? Bm : "")
        })),
        Um = (0, sP.h)(hD.Nc.CustomKillfeed, (Hm => {
          const Um = (0, NP.m)(Hm);
          if (!(0, NP.e)(Um) || !(0, NP.e)(Um.killer) || !(0, NP.e)(Um.victim)) return;
          const {
            killer: dm,
            victim: xm,
            withItem: Am
          } = Um;
          mm.recordKillfeed(ah(dm), ah(xm), "string" === typeof Am ? Am : null)
        }));
      return () => {
        Hm(), Um()
      }
    }

    function Rh(mm) {
      let Hm = null;
      const Um = () => {
        const {
          enableClipping: Um,
          clipDurationSeconds: dm
        } = Wd.d.get("clientEscMenuOptions"), xm = `${Um}:${dm}`;
        xm !== Hm && (Hm = xm, mm.recorder.setPrefs(Um, dm))
      };
      return Um(), (0, Pm.p)("appManagerUpdated|clientEscMenuOptions", Um)
    }

    function lh(mm) {
      return !0 === mm.get("canRecordReplays")
    }

    function Ih(mm) {
      return !1 === mm.get("canRecordReplays")
    }
    const Nh = "replayModule",
      sh = "recorderModule",
      ph = 64 << 20;

    function Mh(mm, Hm, Um) {
      return function() {
        return mm.isStopped ? Um : Hm(...arguments)
      }
    }
    const Kh = {
      open: () => Promise.reject(new Error(YB.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Qh() {
      return Um.e(92).then((() => Um(66077)))
    }

    function qh(mm) {
      (0, YB.j)({
        text: mm,
        type: "Error"
      })
    }
    class ch {
      constructor(mm) {
        this.deps = mm, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Hm,
          api: dm,
          core: xm
        } = mm, Am = () => mm.memory().buffer, Bm = () => Hm.isStopped ? null : Hm.rings.cmd, Pm = Mh(Hm, ((mm, Hm) => xm.n_(mm, Hm)), 0), Lm = () => xm.Y_();
        let Fm = null;
        this.replay = new GF({
          core: {
            y_: Mh(Hm, (mm => xm.y_(mm)), -1),
            n_: Pm,
            Y_: Lm,
            r_: Mh(Hm, (mm => {
              xm.r_(mm)
            }), void 0)
          },
          coreBuffer: Am,
          load: async () => (Fm = await Um.e(93).then((() => Um(66089))), Fm.loadReplayModule()),
          unload: () => {
            var mm;
            null === (mm = Fm) || void 0 === mm || mm.unloadReplayModule()
          },
          markTrapped: mm => Fm ? Fm.markReplayTrapped(mm) : new Error(String(mm)),
          staleOr: (Hm, Um, dm) => mm.staleOr(Nh, Hm, Um, dm),
          crash: Hm => {
            mm.reportFault(Nh, Hm)
          }
        });
        let hm = null;
        const bm = () => {
          var mm, Hm;
          return null !== (mm = null === (Hm = hm) || void 0 === Hm ? void 0 : Hm.recorderMemoryBytes()) && void 0 !== mm ? mm : 0
        };
        this.recorder = new fL({
          core: {
            o_: Mh(Hm, (mm => xm.o_(mm)), 0),
            J_: Mh(Hm, (mm => xm.J_(mm)), 0),
            n_: Pm,
            Y_: Lm
          },
          coreCommand: (mm, Hm) => {
            var Um, dm;
            return null !== (Um = null === (dm = Bm()) || void 0 === dm ? void 0 : dm.writeCmd(mm, 0, Hm)) && void 0 !== Um && Um
          },
          coreBuffer: Am,
          load: async () => (hm = await Qh(), hm.loadRecorderModule()),
          prefetch: () => {
            Qh().then((mm => mm.prefetchRecorderModule())).catch((mm => {
              console.warn(`${hh} the recorder module didn't prefetch, so a save loads it:`, mm)
            }))
          },
          unload: () => {
            var mm;
            null === (mm = hm) || void 0 === mm || mm.unloadRecorderModule()
          },
          markTrapped: mm => hm ? hm.markRecorderTrapped(mm) : new Error(String(mm)),
          memoryBytes: bm,
          staleOr: (Hm, Um) => mm.staleOr(sh, Hm, Um),
          crash: Hm => {
            mm.reportFault(sh, Hm)
          },
          allowed: () => lh(mm.options),
          loadsAhead: () => !Ih(mm.options) && (0, HP.b)(),
          loaded: (mm, Hm, Um) => {
            (0, fB.R)({
              cause: mm,
              phase: Hm,
              ms: Um
            })
          },
          failed: mm => {
            this.runtime.recorder.stopped(), qh(mm)
          },
          events: (mm, Hm) => {
            this.runtime.recorderEvents(mm, Hm)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: qh,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            Rm()
          }
        });
        const am = new PP({
          core: {
            bmm: Mh(Hm, (mm => xm.bmm(mm)), 0),
            e_: Mh(Hm, (() => {
              xm.e_()
            }), void 0),
            Bk: Mh(Hm, (() => xm.Bk()), 0),
            E_: Mh(Hm, (() => xm.E_()), 0)
          },
          buffer: Am,
          apiView: () => dm.apiView,
          cmd: Bm,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new tF({
          api: dm,
          cmd: Bm,
          loadHook: XF,
          onError: mm => {
            console.warn(`${hh} the recorded game's replay hooks:`, mm)
          }
        });
        let km = null;
        const Rm = () => {
            var mm;
            const Hm = (0, UP.g)(lm.recorder.current, this.recorder.busy, bm()),
              Um = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.recState) && void 0 !== mm ? mm : null;
            Um !== km && (km = Um, (0, mP.$)())
          },
          lm = new IP({
            client: am,
            buffer: Am,
            setHoldDraws: mm => {
              Hm.setHoldDraws(mm)
            },
            notify: YB.j,
            onRecorderState: () => {
              var mm;
              null === (mm = (0, UP.j)()) || void 0 === mm || mm.recorderChanged(), Rm()
            },
            onViewerChange: () => {
              var mm;
              null === (mm = (0, UP.j)()) || void 0 === mm || mm.viewerChanged()
            },
            onReplayOption: Hm => {
              ! function(mm, Hm) {
                var Um, dm;
                const xm = hD.Wb[Hm.key];
                if (void 0 === xm) return;
                let Am = null !== (Um = Hm.value) && void 0 !== Um ? Um : JSON.parse(JSON.stringify(null !== (dm = Ah.c[xm]) && void 0 !== dm ? dm : null));
                if (null !== Hm.value && Hm.key < hD.rc.Environment && "string" === typeof Am) try {
                  Am = JSON.parse(Am)
                } catch (Dm) {
                  return void console.warn(`${Bh} a replay's ${xm} isn't JSON`, Dm)
                }
                mm.applyNewClientOptions({
                  [xm]: Am
                })
              }(mm.options, Hm)
            },
            onReplayUiEvent: Fh,
            onReplayOpened: Hm => {
              this.entityHooks.opened((0, Dm.Db)(Hm)), mm.replayShaderPack(Hm)
            },
            meshPending: () => {
              var mm, Um;
              return null !== (mm = null === (Um = Hm.lastHeader) || void 0 === Um ? void 0 : Um.renderPending) && void 0 !== mm ? mm : 0
            },
            viewerOpen: iB.c,
            download: mm => {
              (0, GB.k)(mm)
            },
            canDownload: GB.i
          });
        this.runtime = lm, dm.replay = lm.sink, (0, UP.t)(lm, {
          memoryBytes: bm,
          busy: () => this.recorder.busy
        });
        const Im = new KP({
          live: () => {
            var mm;
            return !Hm.isStopped && !0 === (null === (mm = lm.currentViewer) || void 0 === mm ? void 0 : mm.inPlayback)
          },
          cmd: Bm,
          dragScale: CP
        });
        var Nm, sm, pm;
        this.freecam = Im, (0, UP.s)(Im), this.recordedOptions = function(mm, Hm) {
          const Um = hD.Wb,
            dm = Um.map(((Um, dm) => Hm.subscribe(Um, (Hm => {
              mm.setOption(dm, Hm)
            }))));
          return {
            sendAll() {
              mm.setAllOptions(Um.map((mm => Hm.get(mm))))
            },
            stop() {
              for (const mm of dm) mm()
            }
          }
        }(lm.recorder, mm.options), this.stops = [(0, KD.o)((mm => {
          Im.flush();
          try {
            this.replay.beforeFrame(mm)
          } catch (Hm) {
            this.deps.reportFault("replayFrame", Hm)
          }
        })), (0, KD.A)(((mm, Hm) => {
          try {
            this.recorder.afterFrame(), Hm && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Um) {
            this.deps.reportFault("recorderFrame", Um)
          }
          try {
            lm.afterFrame(mm)
          } catch (Um) {
            this.deps.reportFault("replayRuntime", Um)
          }
        })), Rh(lm), (Nm = mm.options, sm = () => {
          this.recorder.gateOpened()
        }, pm = () => {
          this.recorder.gateClosed()
        }, Nm.subscribe("canRecordReplays", (() => {
          lh(Nm) ? sm() : Ih(Nm) && pm()
        }))), () => {
          this.recordedOptions.stop()
        }, kh(lm.recorder), (0, pP.f)((mm => {
          let {
            action: Hm,
            down: Um
          } = mm;
          var dm;
          Um && (null === (dm = (0, UP.j)()) || void 0 === dm || dm.keyDown(Hm))
        }))];
        const Mm = () => {
          const mm = lm.currentViewer;
          return !0 === (null === mm || void 0 === mm ? void 0 : mm.isOpen) ? mm : null
        };
        (0, wB.d)({
          open: (mm, Hm) => this.open(mm, Hm),
          replayKey: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = Mm()) || void 0 === Hm ? void 0 : Hm.id) && void 0 !== mm ? mm : null
          },
          maxBytes: ph,
          saveRefusal: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = Mm()) || void 0 === Hm ? void 0 : Hm.saveRefusal) && void 0 !== mm ? mm : null
          },
          encode: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = Mm()) || void 0 === Hm ? void 0 : Hm.save()) && void 0 !== mm ? mm : Promise.resolve(null)
          },
          fileHandle: () => {
            var mm, Hm;
            return null !== (mm = null === (Hm = lm.currentViewer) || void 0 === Hm ? void 0 : Hm.fileHandle) && void 0 !== mm ? mm : null
          },
          markSaved: (mm, Hm) => {
            var Um;
            null === (Um = lm.currentViewer) || void 0 === Um || Um.markSaved(mm, Hm)
          }
        })
      }
      netEvent(mm) {
        if ("connection" === mm.type)
          if (mm.phase === lm.I.Activated) {
            this.activeConn = mm.conn;
            const Hm = this.deps.sessionInfo(mm.conn);
            null !== Hm && (this.runtime.activated({
              lobbyType: (0, nm.o)(Hm.lobbyName),
              gameNameWithVariation: Hm.gameNameWithVariation,
              lobbyName: Hm.lobbyName
            }), this.recordedOptions.sendAll())
          } else mm.phase !== lm.I.Left && mm.phase !== lm.I.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const mm of this.stops) mm();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, UP.p)() === this.runtime && (0, UP.t)(null), (0, UP.m)() === this.freecam && (0, UP.s)(null), (0, wB.d)(Kh), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(mm, Hm) {
        const {
          running: Um
        } = this.deps;
        if (Um.isStopped) throw new Error(YB.c.coreStopped.text);
        if (mm.byteLength > ph) throw new Error(YB.c.cantOpen.text);
        const dm = performance.now();
        let xm;
        try {
          xm = await async function(mm) {
            const Hm = await mm.loadViewer();
            return Hm.inPlayback || (0, KD.K)().leaveGame(null), Hm
          }(this.runtime)
        } catch (Am) {
          throw console.warn(`${hh} the replay viewer didn't load`, Am), new Error(YB.c.viewerLoadFailed.text)
        }
        if (Um.isStopped) throw new Error(YB.c.coreStopped.text);
        await xm.open(mm, Hm), (0, fB.T)(performance.now() - dm)
      }
    }
    var vh = Um(42394),
      Xh = Um(42476),
      th = Um(45013),
      jh = Um(45113),
      Zh = Um(4164),
      Ch = Um(45044);
    class nh extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class oh extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${th.b} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function zh(mm) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const Hm = URL.createObjectURL(new Blob([mm], {
        type: "text/javascript"
      }));
      let Um;
      try {
        Um = new Worker(Hm)
      } catch (dm) {
        throw URL.revokeObjectURL(Hm), dm
      }
      return {
        worker: Um,
        stop: () => {
          Um.terminate(), URL.revokeObjectURL(Hm)
        }
      }
    }
    const Jh = new class {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zh;
          this.start = mm, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(mm, Hm) {
          return new Promise(((Um, dm) => {
            let xm;
            try {
              var Am;
              xm = null !== (Am = this.running) && void 0 !== Am ? Am : this.started()
            } catch (Pm) {
              return void dm(Pm)
            }
            const Dm = this.nextJob++;
            this.jobs.set(Dm, {
              resolve: Um,
              reject: dm
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const Bm = mm.slice();
            xm.worker.postMessage({
              job: Dm,
              png: Bm.buffer,
              maxSide: Hm
            }, [Bm.buffer])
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
          const Hm = null !== mm && void 0 !== mm ? mm : {},
            Um = "number" === typeof Hm.job ? this.jobs.get(Hm.job) : void 0;
          if (void 0 === Um) return;
          this.jobs.delete(Hm.job);
          const {
            width: dm,
            height: xm,
            texels: Am
          } = Hm;
          "number" === typeof dm && "number" === typeof xm && Am instanceof Uint8Array && Am.length === dm * xm && dm > 0 ? Um.resolve({
            texels: Am,
            width: dm,
            height: xm
          }) : Um.reject(new Error("string" === typeof Hm.error ? Hm.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(mm) {
          const Hm = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Um = [...this.jobs.values()];
          this.jobs.clear();
          for (const dm of Um) dm.reject(null !== mm && void 0 !== mm ? mm : new Error("the R8 texels worker stopped"));
          null === Hm || void 0 === Hm || Hm.stop()
        }
      },
      uh = {
        takes: th.H,
        decode: (mm, Hm) => Jh.decode(mm, Hm),
        register: mm => {
          let {
            texels: Hm,
            width: Um,
            height: dm
          } = mm;
          return (0, th.x)(Hm, Um, dm)
        }
      },
      Th = new Set;

    function eh(mm, Hm) {
      const Um = Hm instanceof Error ? Hm.message : String(Hm);
      !Th.has(Um) && Th.size < 4 && (Th.add(Um), console.warn(`skyTexels: ${mm} didn't decode to R8 texels; the stars load as bitmaps`, Hm))
    }
    const Sh = [1e3, 3e3, 9e3];
    class rh {
      constructor(mm) {
        this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.pk = !1
      }
      onEvent(mm) {
        const Hm = function(mm) {
          if (mm.byteLength !== lm.Hd) return null;
          const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
          return {
            want: Hm.getUint16(0, !0),
            release: Hm.getUint16(2, !0)
          }
        }(mm);
        Hm && !this.pk && (Hm.release !== lm.Jd && this.release(Hm.release), Hm.want !== lm.Jd && this.want(Hm.want))
      }
      reset(mm) {
        if (!this.pk) {
          for (const [mm, Hm] of this.sets) "ready" === Hm.state && this.releaseAll(Hm.distinct), this.sets.delete(mm);
          this.table = mm, this.generation++
        }
      }
      dispose() {
        if (this.pk) return;
        this.pk = !0, this.generation++, this.table = [];
        const mm = [...this.sets.values()];
        this.sets.clear();
        let Hm = null;
        for (const dm of mm)
          for (const mm of "ready" === dm.state ? dm.distinct : []) try {
            this.host.WG(mm)
          } catch (Um) {
            Hm ??= {
              error: Um
            }
          }
        if (Hm) throw Hm.error
      }
      isReady(mm) {
        var Hm;
        return "ready" === (null === (Hm = this.sets.get(mm)) || void 0 === Hm ? void 0 : Hm.state)
      }
      want(mm) {
        const Hm = this.sets.get(mm);
        if ("loading" === (null === Hm || void 0 === Hm ? void 0 : Hm.state)) return Hm.wanted = !0, void this.capAnswer(mm, Hm);
        if ("ready" === (null === Hm || void 0 === Hm ? void 0 : Hm.state)) return void this.host.sendReady(yh(mm, Hm.images, Hm.size));
        const Um = this.table[mm];
        if (!Um || 1 !== Um.urls.length && Um.urls.length !== hD.Gc.CubeFaces) return this.host.sendReady(Eh(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
        const dm = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(mm, dm), this.load(mm, Um, dm, this.generation, 0), this.capAnswer(mm, dm)
      }
      capAnswer(mm, Hm) {
        this.host.wait(4e3, (() => {
          this.sets.get(mm) === Hm && Hm.wanted && this.host.sendReady(Eh(mm))
        }))
      }
      load(mm, Hm, Um, dm, xm) {
        const Am = [...new Set(Hm.urls)];
        Promise.allSettled(Am.map((mm => this.host.loadImage(mm, Hm)))).then((Dm => {
          const Bm = Dm.flatMap((mm => "fulfilled" === mm.status ? [mm.value] : [])),
            Pm = dm === this.generation && this.sets.get(mm) === Um,
            Lm = Dm.findIndex((mm => "rejected" === mm.status));
          if (!Pm || !Um.wanted) return this.pk ? void this.releaseAfterDispose(Bm.map(gh)) : (this.releaseAll(Bm.map(gh)), void(Pm && this.sets.delete(mm)));
          Lm < 0 ? this.loaded(mm, Hm, Am, Bm) : (this.releaseAll(Bm.map(gh)), this.host.sendReady(Eh(mm)), xm < Sh.length ? this.host.wait(Sh[xm], (() => {
            dm === this.generation && this.sets.get(mm) === Um && (Um.wanted ? this.load(mm, Hm, Um, dm, xm + 1) : this.sets.delete(mm))
          })) : (this.sets.delete(mm), this.host.onLoadFailed(mm, Am[Lm], Dm[Lm].reason)))
        }))
      }
      loaded(mm, Hm, Um, dm) {
        const [xm] = dm, Am = [xm.width, xm.height], Dm = dm.every((mm => mm.width === Am[0] && mm.height === Am[1])), Bm = Hm.urls.length === hD.Gc.CubeFaces;
        if (!Dm || Am[0] <= 0 || Am[1] <= 0 || Am[0] > 65535 || Am[1] > 65535 || Bm && Am[0] !== Am[1]) {
          this.releaseAll(dm.map(gh)), this.sets.delete(mm), this.host.sendReady(Eh(mm));
          const Um = dm.map((mm => `${mm.width}x${mm.height}`));
          return void this.host.onLoadFailed(mm, Hm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Um.join(", ")}`))
        }
        const Pm = Hm.urls.map((mm => dm[Um.indexOf(mm)].id)),
          Lm = dm.map(gh);
        this.sets.set(mm, {
          state: "ready",
          images: Pm,
          distinct: Lm,
          size: Am
        }), this.host.sendReady(yh(mm, Pm, Am))
      }
      release(mm) {
        const Hm = this.sets.get(mm);
        "loading" === (null === Hm || void 0 === Hm ? void 0 : Hm.state) ? Hm.wanted = !1: "ready" === (null === Hm || void 0 === Hm ? void 0 : Hm.state) && (this.releaseAll(Hm.distinct), this.sets.delete(mm))
      }
      releaseAll(mm) {
        for (const Hm of mm) this.host.WG(Hm)
      }
      releaseAfterDispose(mm) {
        for (const Hm of mm) try {
          this.host.WG(Hm)
        } catch {}
      }
    }

    function gh(mm) {
      return mm.id
    }

    function yh(mm, Hm, Um) {
      const dm = new Uint8Array(hD.Gc.SkyImagesReadyBytes),
        xm = new DataView(dm.buffer);
      return xm.setUint16(0, mm, !0), xm.setUint16(2, Hm.length, !0), xm.setUint16(4, Um[0], !0), xm.setUint16(6, Um[1], !0), Hm.slice(0, hD.Gc.CubeFaces).forEach(((mm, Hm) => {
        xm.setUint32(8 + 4 * Hm, mm, !0)
      })), dm
    }

    function Eh(mm) {
      const Hm = new Uint8Array(hD.Gc.SkyImagesReadyBytes),
        Um = new DataView(Hm.buffer);
      return Um.setUint16(0, mm, !0), Um.setUint16(2, hD.Gc.Failed, !0), Hm
    }
    const Vh = new class {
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
      request(mm, Hm) {
        let {
          downloads: Um = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((dm, xm) => {
          const Am = {
              resolve: dm,
              reject: xm
            },
            Dm = this.byKey.get(mm);
          if (void 0 !== Dm) {
            var Bm;
            const Hm = Dm.request,
              dm = Um && (null !== (Bm = this.olderByKey.get(mm)) && void 0 !== Bm ? Bm : 0) >= 1;
            if ("waiting" === Dm.state || "running" === Dm.state || dm) return Dm.request = Am, void(null === Hm || void 0 === Hm || Hm.reject(new nh));
            Dm.request = null, Dm.older = !0, this.countOlder(mm, 1), null === Hm || void 0 === Hm || Hm.reject(new nh)
          }
          const Pm = {
            key: mm,
            state: "waiting",
            make: Hm,
            request: Am,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(mm, Pm), this.waiting.push(Pm), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(mm) {
        let Hm;
        mm.state = "running", this.inSlots.add(mm), mm.slotTimer = setTimeout((() => {
          mm.slotTimer = null, mm.state = "overdue", this.freeOverdueSlots()
        }), Ch.e), mm.abandonTimer = setTimeout((() => {
          mm.abandonTimer = null, this.leave(mm), mm.state = "abandoned";
          const Hm = mm.request;
          mm.request = null, null === Hm || void 0 === Hm || Hm.reject(new oh), this.freeOverdueSlots()
        }), th.b);
        try {
          Hm = mm.make()
        } catch (Um) {
          Hm = Promise.reject(Um)
        }
        Hm.then((Hm => {
          this.settle(mm, Hm, null)
        }), (Hm => {
          this.settle(mm, null, Hm)
        }))
      }
      leave(mm) {
        this.inSlots.delete(mm), "hung" === mm.state && this.hung--
      }
      countOlder(mm, Hm) {
        var Um;
        const dm = (null !== (Um = this.olderByKey.get(mm)) && void 0 !== Um ? Um : 0) + Hm;
        dm > 0 ? this.olderByKey.set(mm, dm) : this.olderByKey.delete(mm)
      }
      freeOverdueSlots() {
        for (const mm of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === mm.state && (this.inSlots.delete(mm), mm.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(mm, Hm, Um) {
        for (const Am of [mm.slotTimer, mm.abandonTimer]) null !== Am && clearTimeout(Am);
        mm.slotTimer = null, mm.abandonTimer = null, this.leave(mm), mm.older && this.countOlder(mm.key, -1);
        const dm = this.byKey.get(mm.key);
        dm === mm && this.byKey.delete(mm.key);
        const xm = mm.request;
        if (mm.request = null, null === Hm) null === xm || void 0 === xm || xm.reject(Um);
        else if (null !== xm) xm.resolve(Hm);
        else if (void 0 !== dm && dm !== mm && null !== dm.request) {
          const Um = dm.request;
          dm.request = null, "waiting" === dm.state && (this.waiting.splice(this.waiting.indexOf(dm), 1), this.byKey.delete(mm.key)), Um.resolve(Hm)
        } else Hm.close();
        this.freeOverdueSlots()
      }
    };
    async function Wh(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uh;
      const {
        orientation: dm
      } = Hm;
      let xm, Am;
      try {
        xm = await (0, Zh.J)(mm)
      } catch (Bm) {
        throw new th.e("fetch", mm, {
          cause: Bm
        })
      }
      if (!0 === Hm.r8 && "none" === dm && Um.takes()) {
        const Hm = await async function(mm, Hm, Um, dm) {
          let xm;
          try {
            xm = await dm.decode(mm, Um)
          } catch (Dm) {
            return eh(Hm, Dm), null
          }
          const Am = dm.register(xm);
          return null === Am ? (eh(Hm, new Error("the renderer no longer takes R8 texels")), null) : {
            id: Am,
            width: xm.width,
            height: xm.height
          }
        }(xm, mm, 1024, Um);
        if (null !== Hm) return Hm
      }
      try {
        Am = await Vh.request({}, (() => fh(xm, dm)))
      } catch (Bm) {
        throw new th.e("decode", mm, {
          cause: Bm
        })
      }
      const Dm = xm.byteLength <= Am.width * Am.height * 4 ? xm : null;
      return {
        id: (0, th.u)(Am, null !== Dm && void 0 !== Dm ? Dm : new Uint8Array(0), Oh(Dm, mm, dm), mm),
        width: Am.width,
        height: Am.height
      }
    }

    function Oh(mm, Hm, Um) {
      const dm = {};
      return () => Vh.request(dm, (async () => fh(null !== mm && void 0 !== mm ? mm : await (0, Zh.J)(Hm), Um)), {
        downloads: null === mm
      })
    }
    async function fh(mm, Hm) {
      const Um = new Blob([mm.slice()]);
      let dm = await createImageBitmap(Um, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: Hm
      });
      const xm = 1024 / Math.max(dm.width, dm.height);
      if (xm < 1) {
        const mm = dm;
        try {
          dm = await createImageBitmap(mm, {
            resizeWidth: Math.max(1, Math.round(mm.width * xm)),
            resizeHeight: Math.max(1, Math.round(mm.height * xm)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          mm.close()
        }
      }
      return dm
    }
    var Gh = Um(3181),
      wh = Um(39667),
      Yh = (Um(950), Um(6606));
    const ih = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function mb(mm) {
      return mm.map((mm => mm.replace(ih, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Hb = Gh.f.length,
      Ub = new Set([...Gh.f, "earth"]);

    function db(mm) {
      const Hm = [],
        Um = [],
        dm = (mm, dm) => {
          if ("custom" === dm.type) {
            Um.push({
              id: mm,
              kind: hD.Gc.KindCustom,
              set: Hm.length,
              earth: null
            });
            const xm = [dm.px, dm.py, dm.pz, dm.nx, dm.ny, dm.nz];
            Hm.push({
              urls: mb(xm),
              orientation: "none"
            })
          } else Um.push({
            id: mm,
            kind: hD.Gc.KindEarth,
            set: 0,
            earth: dm
          })
        };
      Gh.f.forEach(((Hm, Um) => {
        var xm;
        dm(Um, null !== (xm = xb(mm[Hm])) && void 0 !== xm ? xm : wh.p[Hm])
      }));
      const xm = xb(mm.earth);
      "earth" === (null === xm || void 0 === xm ? void 0 : xm.type) && dm(Hb, xm);
      const Am = new TextEncoder,
        Dm = [],
        Bm = [];
      for (const [am, km] of Object.entries(mm)) {
        const mm = Ub.has(am) ? null : xb(km);
        if (null === mm) continue;
        const Hm = Am.encode(am);
        Hm.length > 255 ? Bm.push(`Ignoring texture pack skybox ${am}, whose name is over 255 bytes`) : Dm.length === hD.Gc.MaxAdded ? Bm.push(`Ignoring texture pack skybox ${am}, past the ${hD.Gc.MaxAdded} skies a pack can add`) : (Dm.push(Hm), dm(hD.Gc.AddedId, mm))
      }
      const Pm = Hm.length;
      Hm.push({
        urls: wh.i.map((mm => wh.m + mm)),
        orientation: "none",
        r8: !0
      }), Hm.push({
        urls: [wh.o],
        orientation: "flipY"
      }), Hm.push({
        urls: [wh.e],
        orientation: "flipY"
      });
      const Lm = hD.Gc.SkyTableHeaderBytes + Um.length * hD.Gc.SkyTableEntryBytes,
        Fm = new Uint8Array(Lm + Dm.reduce(((mm, Hm) => mm + 1 + Hm.length), 0)),
        hm = new DataView(Fm.buffer);
      hm.setUint16(0, Pm, !0), hm.setUint16(2, Pm + 1, !0), hm.setUint16(4, Pm + 2, !0), hm.setUint16(6, Um.length, !0), Um.forEach(((mm, Hm) => {
        const Um = hD.Gc.SkyTableHeaderBytes + Hm * hD.Gc.SkyTableEntryBytes;
        hm.setUint16(Um, mm.id, !0), hm.setUint8(Um + 2, mm.kind);
        const dm = Um + 4;
        mm.earth ? function(mm, Hm, Um) {
          const dm = mm;
          let xm = 0,
            Am = 0;
          for (const [Dm, Bm] of Ab) {
            const mm = dm[Dm];
            "number" === typeof mm && Number.isFinite(mm) && (Hm.setFloat32(Um + 4 * Bm, mm, !0), xm |= 1 << Bm)
          }
          for (const [Dm, Bm, Pm] of Db) {
            const mm = dm[Dm];
            Array.isArray(mm) && 3 === mm.length && mm.every((mm => "number" === typeof mm && Number.isFinite(mm))) && (mm.forEach(((mm, dm) => {
              Hm.setFloat32(Um + Pm + 4 * dm, mm, !0)
            })), xm |= Bm)
          }
          Bb.forEach(((mm, Am) => {
            let [Dm, Bm] = mm;
            const Pm = dm[Dm];
            "number" === typeof Pm && Number.isFinite(Pm) && (Hm.setFloat32(Um + hD.Q.CameraOffsetAt + 4 * Am, Pm, !0), xm |= Bm)
          }));
          for (const [Dm, Bm] of Pb) {
            const mm = dm[Dm];
            null !== mm && void 0 !== mm && (xm |= Bm, mm && (Am |= Bm >>> 14))
          }
          Hm.setUint32(Um + hD.Q.PresentAt, xm, !0), Hm.setUint8(Um + hD.Q.FlagsAt, Am)
        }(mm.earth, hm, dm) : hm.setUint16(dm, mm.set, !0)
      }));
      let bm = Lm;
      for (const am of Dm) Fm[bm] = am.length, Fm.set(am, bm + 1), bm += 1 + am.length;
      return {
        payload: Fm,
        sets: Hm,
        leftOut: Bm
      }
    }

    function xb(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const Hm = mm;
      if ("earth" === Hm.type) return mm;
      return "custom" === Hm.type && ["px", "py", "pz", "nx", "ny", "nz"].every((mm => {
        const Um = Hm[mm];
        return "string" === typeof Um && Um.length > 0
      })) ? mm : null
    }
    const Ab = [
        ["inclination", hD.Q.Inclination],
        ["turbidity", hD.Q.Turbidity],
        ["luminance", hD.Q.Luminance],
        ["rayleigh", hD.Q.Rayleigh],
        ["mieCoefficient", hD.Q.MieCoefficient],
        ["mieDirectionalG", hD.Q.MieDirectionalG],
        ["distance", hD.Q.Distance],
        ["azimuth", hD.Q.Azimuth]
      ],
      Db = [
        ["sunPosition", hD.Q.SunPosition, hD.Q.SunPositionAt],
        ["up", hD.Q.Up, hD.Q.UpAt],
        ["vertexTint", hD.Q.VertexTint, hD.Q.VertexTintAt]
      ],
      Bb = [
        ["xCameraOffset", hD.Q.CameraOffsetX],
        ["yCameraOffset", hD.Q.CameraOffsetY],
        ["zCameraOffset", hD.Q.CameraOffsetZ]
      ],
      Pb = [
        ["useSunPosition", hD.Q.UseSunPosition],
        ["dithering", hD.Q.Dithering],
        ["infiniteDistance", hD.Q.InfiniteDistance]
      ];

    function Lb(mm, Hm, Um) {
      const dm = new hb({
        writeCmd: mm,
        warn: Hm,
        followPack: Fb(Um, Hm)
      });
      return dm.start(), dm
    }

    function Fb(mm, Hm) {
      return Um => {
        let dm = () => {};
        const xm = mm((mm => {
          dm(), dm = () => {}, null !== mm ? dm = mm.subscribe((mm => {
            Um(function(mm, Hm, Um) {
              if ("object" !== typeof mm || null === mm) return null;
              const dm = mm.skyBoxes;
              if ("object" !== typeof dm || null === dm) return null;
              if ("player" === Hm) return dm;
              return Object.fromEntries(Object.entries(dm).filter((mm => {
                let [Hm, dm] = mm;
                return !! function(mm) {
                  if ("object" !== typeof mm || null === mm) return !1;
                  return "earth" === mm.type || Object.entries(mm).every((mm => {
                    let [Hm, Um] = mm;
                    return "type" === Hm || ("" === (dm = Um) || null !== function(mm) {
                      var Hm, Um, dm;
                      return "string" !== typeof mm ? null : null !== (Hm = null === (Um = bb.exec(mm)) || void 0 === Um || null === (dm = Um.groups) || void 0 === dm ? void 0 : dm.base64) && void 0 !== Hm ? Hm : null
                    }(dm));
                    var dm
                  }))
                }(dm) || (Um(`Ignoring texture pack skybox ${Hm}, whose faces are not all data URLs`, null), !1)
              })))
            }(mm.pack, null === mm.gameSource ? "player" : "customGame", Hm))
          })) : Um(null)
        }));
        return () => {
          xm(), dm()
        }
      }
    }
    class hb {
      constructor(mm) {
        var Hm, Um, dm;
        this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.pk = !1, this.wait = null !== (Hm = mm.wait) && void 0 !== Hm ? Hm : (mm, Hm) => {
          setTimeout(Hm, mm)
        }, this.loader = new rh({
          loadImage: null !== (Um = mm.loadImage) && void 0 !== Um ? Um : Wh,
          WG: null !== (dm = mm.WG) && void 0 !== dm ? dm : th.D,
          sendReady: mm => {
            this.queue.push({
              kind: hD.Gc.SkyImagesReady,
              payload: mm
            })
          },
          onLoadFailed: (Hm, Um, dm) => {
            mm.warn(`sky image set ${Hm} (${Um}) didn't load: the last sky stays`, dm)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(jh.b, (() => {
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
        this.pk = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(mm) {
        if (this.pk) return;
        const Hm = db(mm);
        if (!(this.written && (Um = this.written, dm = Hm, Um.payload.length === dm.payload.length && Um.payload.every(((mm, Hm) => mm === dm.payload[Hm])) && Um.sets.length === dm.sets.length && Um.sets.every(((mm, Hm) => {
            const Um = dm.sets[Hm];
            return mm.orientation === Um.orientation && mm.urls.length === Um.urls.length && mm.urls.every(((mm, Hm) => mm === Um.urls[Hm]))
          }))))) {
          var Um, dm;
          for (const mm of Hm.leftOut) this.host.warn(mm, null);
          this.written = Hm, this.loader.reset(Hm.sets), this.queue = this.queue.filter((mm => mm.kind !== hD.Gc.SkyImagesReady)), this.queue.push({
            kind: hD.Gc.SkyTable,
            payload: Hm.payload
          })
        }
      }
    }
    const bb = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var ab = Um(4687);

    function kb(mm, Hm) {
      return 1e3 / mm >= .85 * Hm
    }

    function Rb(mm) {
      return null !== mm && mm >= 48
    }

    function lb(mm) {
      return 1e3 / (Rb(mm) ? mm : 60)
    }
    const Ib = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function Nb(mm, Hm) {
      let {
        busyMs: Um,
        frameMs: dm
      } = mm;
      if (Um / Hm < .9) return null;
      const xm = dm - Um;
      return Um / dm >= .85 || xm < 3 ? "main_saturated" : xm < Hm + 2 ? "main_partial" : null
    }

    function sb(mm, Hm) {
      let {
        busyMs: Um,
        frameMs: dm
      } = mm;
      return Um / Hm <= .6 || dm - Um >= Hm + 6 ? "downstream" : "unclear"
    }

    function pb(mm) {
      let {
        frameMs: Hm,
        refreshHz: Um,
        windowRefreshHz: dm,
        slowFrames: xm
      } = mm;
      if (null === Hm) return "unknown";
      const Am = Rb(Um);
      if (Am && kb(Hm, Um)) return "cap";
      if (!Am && kb(Hm, 48)) return "unknown";
      const Dm = lb(Um);
      var Bm;
      if (Am && Um > 60 && kb(Hm, 60)) return null === xm ? Ib.unclear : Ib[null !== (Bm = Nb(xm, Dm)) && void 0 !== Bm ? Bm : sb(xm, Dm)];
      if (null === xm) return "unknown";
      const Pm = Nb(xm, Dm);
      if (null !== Pm) return Pm;
      const Lm = Am ? null : null !== Um && void 0 !== Um ? Um : dm;
      return null !== Lm && !Rb(dm) && kb(Hm, Lm) ? "throttled" : sb(xm, Dm)
    }
    var Mb = Um(1607),
      Kb = Um(1669);
    const Qb = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class qb {
      constructor() {
        var mm, Hm;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (mm = null === (Hm = PerformanceObserver.supportedEntryTypes) || void 0 === Hm ? void 0 : Hm.includes("long-animation-frame")) && void 0 !== mm && mm, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(mm) {
        this.supported && (this.worst = Mb.thisPageLoadSampled ? new Kb.f(mm, (mm => {
          let {
            values: Hm,
            context: Um
          } = mm;
          (0, Mb.logClientMeasurement)(Kb.c, Hm, Um)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((mm => {
          this.onEntries(mm.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const mm = performance.now();
          var Hm;
          document.hidden ? (this.closeVisibleSpan(mm), this.closeWorstFrameWindow(), null === (Hm = this.worst) || void 0 === Hm || Hm.flush()) : this.visibleSinceMs = mm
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
      snapshotAndReset() {
        const mm = performance.now();
        this.closeVisibleSpan(mm), this.closeWorstFrameWindow();
        const Hm = this.supported ? function(mm) {
          const {
            count: Hm,
            durationMs: Um,
            scriptMs: dm,
            foregroundMs: xm
          } = mm;
          return xm < 5e3 ? Qb : {
            perMin: 6e4 * Hm / xm,
            timeShare: Math.min(1, Um / xm),
            scriptShare: Math.min(1, dm / xm)
          }
        }(this.totals) : Qb;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : mm, Hm
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const mm = "inGame" === Wd.d.get("gameState");
        this.worst.closeWindow(mm && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = mm
      }
      onEntries(mm) {
        if (!document.hidden)
          for (const Um of mm) {
            var Hm;
            this.totals.count++, this.totals.durationMs += Um.duration, this.totals.scriptMs += (0, Kb.n)(Um), null === (Hm = this.worst) || void 0 === Hm || Hm.onEntry(Um), Um.startTime + Um.duration > this.blockingFromMs && (this.blockingMs += Um.blockingDuration)
          }
      }
      closeVisibleSpan(mm) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += mm - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    var cb = Um(2528);
    const vb = 5e3;
    class Xb {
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
            return cb.b.indexOf(mm[mm.length - 1]) % 4 === 0
          }(mm) && !(0, jP.k)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var Hm;
          null === (Hm = this.stopWorker) || void 0 === Hm || Hm.call(this)
        }
      }
      startWorker() {
        let mm;
        const Hm = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          mm = new Worker(Hm)
        } catch (xm) {
          return URL.revokeObjectURL(Hm), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", xm)
        }
        const Um = () => {
            mm.postMessage(!document.hidden)
          },
          dm = () => {
            document.removeEventListener("visibilitychange", Um), mm.terminate(), URL.revokeObjectURL(Hm), this.stopWorker === dm && (this.stopWorker = null)
          };
        this.stopWorker = dm, mm.onerror = mm => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", mm.message), dm()
        }, mm.onmessage = Um => {
          if ("number" === typeof Um.data) return URL.revokeObjectURL(Hm), void(this.workerClockOffsetMs = Um.data - performance.timeOrigin);
          const [dm, xm] = Um.data;
          mm.postMessage(dm);
          for (let mm = 0; mm < xm.length; mm += 2) {
            const Hm = xm[mm + 1];
            this.onProbe(xm[mm] + this.workerClockOffsetMs, Hm - this.baselineRoundTripMs(Hm))
          }
        }, document.addEventListener("visibilitychange", Um), Um()
      }
      baselineRoundTripMs(mm) {
        const Hm = performance.now();
        if (Hm >= this.bucketEndsAtMs) {
          const mm = 6,
            Um = Math.min(mm, Math.floor((Hm - this.bucketEndsAtMs) / vb) + 1);
          for (let Hm = 0; Hm < Um; Hm++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - mm), this.bucketEndsAtMs = Hm + vb
        }
        const Um = this.recentFastestMs.length - 1;
        return this.recentFastestMs[Um] = Math.min(this.recentFastestMs[Um], mm), Math.min(...this.recentFastestMs)
      }
    }
    const tb = 4096;
    class jb {
      constructor() {
        this.spanEndMs = new Float64Array(tb), this.spanCounted = new Uint8Array(tb), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(mm, Hm) {
        this.spanCount === tb && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const Um = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[Um] = mm, this.spanCounted[Um] = Hm ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < mm - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const dm = this.pending;
        this.pending = this.spare, this.spare = dm;
        for (let xm = 0; xm < dm.length; xm += 2) this.onProbe(dm[xm], dm[xm + 1]);
        dm.length = 0
      }
      onProbe(mm, Hm) {
        const Um = this.spanCount;
        if (0 === Um || mm > this.spanEnd(Um - 1)) return this.pending.push(mm, Hm), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let dm = Um - 1;
        for (; dm > 0 && this.spanEnd(dm - 1) >= mm;) dm--;
        0 !== dm && 0 !== this.spanCounted[this.spanHead + dm & 4095] && (this.probes.push([this.spanEnd(dm) - this.spanEnd(dm - 1), Hm > 1]), this.delaySumMs += Hm)
      }
      spanEnd(mm) {
        return this.spanEndMs[this.spanHead + mm & 4095]
      }
      snapshotAndReset(mm, Hm) {
        const {
          probes: Um
        } = this, dm = mm && Um.length >= 50, xm = {
          busyShare: dm ? Zb(Um) : null,
          meanDelayMs: dm ? this.delaySumMs / Um.length : null,
          slowFrames: dm ? Cb(Um, Hm) : null
        };
        return Um.length = 0, this.delaySumMs = 0, xm
      }
    }

    function Zb(mm) {
      return mm.filter((mm => {
        let [, Hm] = mm;
        return Hm
      })).length / mm.length
    }

    function Cb(mm, Hm) {
      const Um = mm.filter((mm => {
          let [Um] = mm;
          return Um >= 1.5 * Hm
        })),
        dm = Um.length >= 20 ? Um : mm;
      let xm = 0;
      for (const [Dm] of dm) xm += 1 / Dm;
      const Am = dm.length / xm;
      return {
        busyMs: Zb(dm) * Am,
        frameMs: Am
      }
    }
    class nb {
      constructor() {
        this.channel = null, this.onRendered = null, this.lastVerdict = "frame_unknown", this.periodMs = 0, this.prevStartMs = -1, this.animated = !1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = -1, this.missed = 0, this.missedMainIdle = 0
      }
      measure(mm) {
        var Hm;
        mm !== (null !== this.channel) && (null === (Hm = this.channel) || void 0 === Hm || Hm.port1.close(), this.channel = null, this.reset(), this.periodMs = 0, mm && (this.channel = new MessageChannel, this.channel.port1.onmessage = () => {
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
        var Hm;
        this.closeSpan(mm), null === (Hm = this.onRendered) || void 0 === Hm || Hm.call(this, mm)
      }
      onUndrawnFrame(mm, Hm) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, mm), this.addBusy(mm, Hm)
      }
      onFrameStart(mm, Hm) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, mm), this.lastVerdict = this.verdictOf(mm), this.prevStartMs = mm, this.animated = !1, this.taskUnended = !1, this.busyMs = 0, this.busyUntilMs = mm, !Hm || "frame_main" !== this.lastVerdict && "frame_main_idle" !== this.lastVerdict || (this.missed++, "frame_main_idle" === this.lastVerdict && this.missedMainIdle++)
      }
      reset() {
        this.prevStartMs = -1, this.busySinceMs = -1, this.inTask = !1, this.taskUnended = !1, this.lastVerdict = "frame_unknown"
      }
      snapshotAndReset(mm, Hm) {
        const {
          missed: Um,
          missedMainIdle: dm,
          periodMs: xm
        } = this;
        if (this.missed = 0, this.missedMainIdle = 0, null === mm) return null;
        const Am = mm < 48 || null !== Hm && Hm > 1.26 * mm;
        return this.periodMs = Am ? 0 : 1e3 / mm, null === this.channel || 0 === xm || 0 === this.periodMs ? null : Math.max(xm / this.periodMs, this.periodMs / xm) <= 1.26 ? {
          missed: Um,
          missedMainIdle: dm
        } : null
      }
      closeSpan(mm) {
        this.busySinceMs >= 0 && this.addBusy(this.busySinceMs, mm), this.busySinceMs = -1, this.inTask = !1
      }
      addBusy(mm, Hm) {
        const Um = Math.max(mm, this.busyUntilMs);
        Hm > Um && (this.busyMs += Hm - Um, this.busyUntilMs = Hm)
      }
      verdictOf(mm) {
        const {
          periodMs: Hm,
          prevStartMs: Um
        } = this;
        if (null === this.channel || 0 === Hm || Um < 0 || !this.animated) return "frame_unknown";
        const dm = mm - Um;
        return dm < 1.5 * Hm ? "frame_on_time" : dm - this.busyMs >= Hm ? "frame_main_idle" : this.taskUnended ? "frame_unknown" : "frame_main"
      }
    }
    var ob = Um(1197);
    const zb = {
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
    class Jb {
      constructor(mm) {
        this.minFrameIntervals = mm, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.missedFrames = new nb, this.judgesEveryVisit = !1, this.longAnimationFrameTracker = new qb, this.busyShare = new jb, this.busyProbe = new Xb(((mm, Hm) => {
          this.busyShare.onProbe(mm, Hm)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(mm, Hm) {
        this.gpuSource = mm, this.longAnimationFrameTracker.start(Hm), this.followVisit((0, ob.t)()), this.stopFollowingVisits = (0, ob.p)((mm => {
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
      qN(mm) {
        this.tickMsSum += mm
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(mm, Hm, Um) {
        const dm = null !== Hm && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(mm, dm), this.missedFrames.onFrameStart(mm, dm), dm && (this.frameTimeSumMs += Hm, this.frameTimeCount++, Hm > 50 && (this.framesOver50ms++, Hm > 100 && this.framesOver100ms++)), Um && this.foregroundFrames++
      }
      reset() {
        var mm;
        null === (mm = this.gpuSource) || void 0 === mm || mm.reset(), this.missedFrames.reset()
      }
      snapshotAndReset(mm, Hm) {
        var Um, dm, xm;
        const Am = this.frameTimeCount >= this.minFrameIntervals,
          Dm = Am ? this.frameTimeSumMs / this.frameTimeCount : null,
          Bm = mm => Am && this.frameTimeSumMs >= 5e3 ? 6e4 * mm / this.frameTimeSumMs : null,
          Pm = this.longAnimationFrameTracker.snapshotAndReset(),
          Lm = this.busyShare.snapshotAndReset(this.busyProbe.running, lb(mm)),
          Fm = null === (Um = this.gpuSource) || void 0 === Um ? void 0 : Um.snapshotAndReset(),
          hm = this.missedFrames.snapshotAndReset(Hm, mm),
          bm = {
            frameMs: Dm,
            tickMs: Am ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? pb({
              frameMs: Dm,
              refreshHz: mm,
              windowRefreshHz: Hm,
              slowFrames: Lm.slowFrames
            }) : null,
            mainBusyShare: Lm.busyShare,
            mainProbeDelayMs: Lm.meanDelayMs,
            longAnimationFramesPerMin: Pm.perMin,
            longAnimationFrameTimeShare: Pm.timeShare,
            longAnimationFrameScriptShare: Pm.scriptShare,
            framesOver50msPerMin: Bm(this.framesOver50ms),
            framesOver100msPerMin: Bm(this.framesOver100ms),
            missedFramesPerMin: null === hm ? null : Bm(hm.missed),
            missedFramesMainIdlePerMin: null === hm ? null : Bm(hm.missedMainIdle),
            gpuPassMs: null !== (dm = null === Fm || void 0 === Fm ? void 0 : Fm.passMs) && void 0 !== dm ? dm : null,
            gpuSubmitToDoneMs: null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.submitToDoneMs) && void 0 !== xm ? xm : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, bm
      }
    }
    class ub {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tb;
        this.onChange = mm, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(mm, Hm) {
        -1 === this.firstFrameMs && (this.firstFrameMs = mm - Hm), this.framesMs += Hm
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(mm, Hm, Um, dm) {
        const {
          firstFrameMs: xm,
          framesMs: Am
        } = this, Dm = null === Um ? null : Um + .5 * (null !== dm && void 0 !== dm ? dm : 0);
        this.discardWindow(), null === mm || Am < 5e3 || !this.countsTowardChange(mm, Hm, Dm) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = xm), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(mm, Hm, Um) {
        return this.dropped ? mm >= 48 : 30 === mm && null !== Hm && Hm >= 48 && null !== Um && Um < 12.5
      }
    }

    function Tb(mm) {
      Pm.l.Oh("refreshRateChange", mm)
    }
    class eb {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new Jb(30), this.refreshDrops = new ub
      }
      get started() {
        return null !== this.paused
      }
      start(mm, Hm, Um) {
        this.paused = mm, this.limiterTelemetry.start(Hm, Um)
      }
      onAnimationFrame(mm) {
        if (this.limiterTelemetry.missedFrames.onAnimationFrame(mm), this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const Hm = mm - this.prevAnimationFrameMs;
            if (Hm < 1.5 || Hm > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(Hm, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(mm, Hm), this.prevAnimationFrameIntervalMs = Hm
          }
          this.prevAnimationFrameMs = mm
        } else this.discardRefreshWindow()
      }
      onFrameStart(mm) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(mm, null, !1), void this.resetRenderTickChain();
        const Hm = mm - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && Hm <= 400 ? Hm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const Hm = mm - this.prevRenderTickBeginMs;
          Hm >= 1.5 && Hm <= 400 && (this.frameIntervalSumMs += Hm, this.frameIntervalSumSqMs += Hm * Hm, this.frameIntervalCount++)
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
      qN(mm) {
        this.isSampling() && this.limiterTelemetry.qN(mm)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var mm;
        const Hm = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let Um = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Um = function(mm) {
          const Hm = Math.max(3, Math.floor(.1 * (mm.length - 1))),
            Um = Sb(1e3 / mm[Hm]),
            dm = function(mm) {
              const Hm = 3,
                Um = 1.1 * mm[Hm];
              let dm = Hm + 1;
              for (; dm < mm.length && mm[dm] <= Um;) dm++;
              return mm[Hm + Math.floor((dm - 1 - Hm) / 2)]
            }(mm),
            xm = Sb(1e3 / dm);
          if (xm <= Um) return Um;
          const Am = mm.every((mm => Number.isInteger(mm)));
          return function(mm, Hm) {
            const Um = Math.max(.1 * Hm, 1);
            let dm = 0;
            for (const xm of mm) {
              const mm = Math.max(1, Math.round(xm / Hm));
              Math.abs(xm - mm * Hm) <= Um && dm++
            }
            return dm / mm.length
          }(mm, Am ? 1e3 / xm : dm) >= .9 ? xm : Um
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let dm = null,
          xm = null;
        if (this.frameIntervalCount >= 30 && (dm = this.frameIntervalSumMs / this.frameIntervalCount, dm > 0)) {
          const mm = dm * dm,
            Hm = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - mm);
          xm = Math.sqrt(Hm) / dm
        }
        var Am;
        null !== Um && this.refreshRateVoteCounts.set(Um, (null !== (Am = this.refreshRateVoteCounts.get(Um)) && void 0 !== Am ? Am : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const Dm = null === Um ? null : this.latchedRefreshHz;
        let Bm = null;
        if (null !== Dm && null !== dm && null !== Hm) {
          1e3 / dm < .85 * Dm && (Bm = Math.min(1, Math.max(0, Hm / dm)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Pm = this.limiterTelemetry.snapshotAndReset(null !== (mm = this.latchedRefreshHz) && void 0 !== mm ? mm : this.provisionalRefreshHz(), Um);
        return this.refreshDrops.onWindow(Um, this.latchedRefreshHz, Hm, Pm.tickMs), {
          cpuFrameMs: Hm,
          refreshHz: Dm,
          cpuBottleneck: Bm,
          frameIntervalCv: xm,
          ...Pm
        }
      }
      provisionalRefreshHz() {
        let mm = null,
          Hm = 2;
        for (const [Um, dm] of this.refreshRateVoteCounts) dm > Hm && (mm = Um, Hm = dm);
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
        for (const Um of this.refreshRateVoteCounts.values()) mm += Um;
        if (mm < 20) return this.latchedRefreshHz;
        let Hm = this.latchedRefreshHz;
        for (const [Um, dm] of this.refreshRateVoteCounts) {
          dm >= 5 && dm >= .05 * mm && (null === Hm || Um > Hm) && (Hm = Um)
        }
        return Hm
      }
    }

    function Sb(mm) {
      let Hm = ab.d[0],
        Um = Math.abs(mm - Hm);
      for (const dm of ab.d) {
        const xm = Math.abs(mm - dm);
        xm < Um && (Hm = dm, Um = xm)
      }
      return Hm
    }
    var rb = Um(6350),
      gb = Um(6368);
    class yb {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, sP.h)(SD.L, (mm => {
          this.onReply((0, NP.i)(SD.L, mm), performance.now())
        }))
      }
      onFrame(mm, Hm) {
        null === this.id ? this.id = mm : mm !== this.id && (this.id = mm, this.sentMs = document.hidden ? null : Hm, document.hidden || (this.inFlight.push({
          id: mm,
          sentMs: Hm
        }), this.inFlight.length > 8 && this.inFlight.shift()))
      }
      onVisibilityChange() {
        this.sentMs = null, this.inFlight.length = 0
      }
      onReply(mm, Hm) {
        var Um, dm;
        if ("number" === typeof mm && mm > (null !== (Um = null === (dm = this.answered) || void 0 === dm ? void 0 : dm.id) && void 0 !== Um ? Um : 0)) {
          const Um = this.inFlight.find((Hm => {
            let {
              id: Um
            } = Hm;
            return Um === mm
          }));
          this.answered = {
            id: mm,
            roundTripMs: void 0 === Um ? null : Math.round(Hm - Um.sentMs)
          }, this.inFlight = this.inFlight.filter((Hm => {
            let {
              id: Um
            } = Hm;
            return Um > mm
          }))
        }
        mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Hm - this.sentMs), (0, kD.h)(this.roundTripMs, Hm), this.sentMs = null)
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
    var Eb = Um(39929);
    class Vb {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(mm, Hm, Um, dm) {
        const xm = mm - this.sampled >>> 0,
          Am = Hm - this.timed >>> 0,
          Dm = Um - this.frameUs >>> 0,
          Bm = this.primed;
        return this.sampled = mm, this.timed = Hm, this.frameUs = Um, this.primed = !0, !(!Bm || xm > Eb.g || Am > Eb.g) && (dm && Dm <= Am * Eb.f && (this.windowTimed += Am, this.windowUs += Dm), dm && xm > 0)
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
    const Wb = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Ob {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(mm, Hm) {
        const Um = Math.min(4096, this.count + Hm);
        this.samples.fill(mm, this.count, Um), this.count = Um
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
        const Hm = this.samples.subarray(0, mm).sort(),
          Um = Um => Hm[Math.min(mm - 1, Math.floor(Um * mm))];
        return {
          lagP50Ms: Um(.5),
          lagP90Ms: Um(.9)
        }
      }
    }
    class fb {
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
          Hm = mm >= 60 ? this.held / mm : null;
        return this.clear(), Hm
      }
    }
    class Gb {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Ob, this.frames = new fb
      }
      onFrame(mm, Hm, Um) {
        const dm = mm.headerWord(hD.eb.Pacing),
          xm = mm.headerWord(hD.eb.PacingLagUs),
          Am = (dm >>> hD.Bb.LagsShift) - (this.word >>> hD.Bb.LagsShift) & hD.Bb.CountMask,
          Dm = Am > 0 ? (xm - this.lagUs >>> 0) / Am / 1e3 : 0,
          Bm = this.primed && Am <= 64 && Dm <= 6e4;
        this.word = dm, this.lagUs = xm, this.primed = !0, Hm && this.atDefault() && (Bm && Am > 0 && this.lags.add(Dm, Am), "paced" === Um ? this.frames.add("held") : "drawn" === Um && this.frames.add("drawn"))
      }
      onPeekHeld(mm) {
        mm && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & hD.Bb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(mm) {
        return mm ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), Wb)
      }
    }
    var wb = Um(54923);
    const Yb = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class ib {
      constructor(mm) {
        this.source = mm, this.now = {
          results: 0,
          workerMs: 0,
          Gh: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          Gh: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(mm, Hm) {
        if (!this.source(this.now)) return this.beforeMs = -1, Yb;
        const {
          now: Um,
          before: dm
        } = this, xm = mm - this.beforeMs, Am = this.beforeMs < 0;
        if (this.before = Um, this.now = dm, this.beforeMs = mm, this.generated ||= Um.results > 0, Am || xm <= 0 || !Hm || !this.generated) return Yb;
        const Dm = mm => 6e4 * mm / xm,
          Bm = (0, wb.b)(Um.Gh, dm.Gh),
          Pm = (0, wb.b)(Um.replaced, dm.replaced),
          Lm = Bm + Pm > 0;
        return {
          busyness: Math.min(1, (0, wb.b)(Um.workerMs, dm.workerMs) / xm),
          tasksPerMin: Dm((0, wb.b)(Um.results, dm.results)),
          keptPerMin: Lm ? Dm(Bm) : null,
          replacedPerMin: Lm ? Dm(Pm) : null
        }
      }
    }
    var ma = Um(44945);
    class Ha {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = mm, this.stalled = Hm, this.lastBlockingLinkRead = Um, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new ma.d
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
      drawn(mm) {
        this.endGap(mm, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(mm) {
        this.lastDrawnMs >= 0 && this.endGap(mm, !0, !1), this.reset()
      }
      endGap(mm, Hm) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const Um = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          dm = this.lastDrawnMs < 0 ? 0 : mm - this.lastDrawnMs;
        this.lastDrawnMs = mm, Hm && this.firstDrawnMs < 0 && (this.firstDrawnMs = mm);
        const xm = !this.stallPending && dm > 5e3,
          Am = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= 3e4,
          Dm = xm ? this.gap.words(Hm, mm, this.lastBlockingLinkRead(mm), Am) : "",
          Bm = xm ? this.gap.seenTimers(mm) : null;
        this.gap.restart(mm), this.stallPending || (null !== Bm ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(dm, Um.blockingSinceMark(), Dm, Bm)
        }), 0)) : Um.markFrame(mm))
      }
      stop() {
        this.gap.stop()
      }
    }
    var Ua = Um(54927),
      da = Um(906),
      xa = Um(1974),
      Aa = Um(45144),
      Da = Um(44893);
    const Ba = 5e3;
    class Pa {
      constructor() {
        this.ms = 0, this.frames = 0, this.long = 0, this.stalls = 0
      }
      add(mm) {
        this.ms += mm, this.frames++, mm > da._ && this.long++, mm >= da.bb && this.stalls++
      }
      get isLongEnough() {
        return this.ms >= 1e3
      }
      send(mm, Hm) {
        this.isLongEnough && Hm((0, da.yc)(mm, {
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
    class La {
      constructor() {
        this.newer = new Pa, this.older = new Pa, this.newerEndedMs = -1
      }
      get ms() {
        return this.newer.ms + this.older.ms
      }
      add(mm, Hm) {
        this.newer.add(mm), this.newerEndedMs = Hm
      }
      release(mm, Hm) {
        if (this.newer.ms < 1e3 && Hm < this.newerEndedMs + 1e3) return;
        mm.take(this.older);
        const Um = this.older;
        this.older = this.newer, this.newer = Um
      }
      releaseAll(mm) {
        mm.take(this.older), mm.take(this.newer)
      }
      drop() {
        this.newer.reset(), this.older.reset()
      }
    }
    class Fa {
      constructor() {
        this.after = new Pa, this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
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
      msBefore(mm, Hm) {
        const Um = (mm + Hm) / 2;
        return mm - (this.firstSinceDrawnMs <= Um ? this.firstSinceDrawnMs : this.lastBeforeDrawnMs)
      }
      reset() {
        this.after.reset(), this.lastMs = -1 / 0, this.firstSinceDrawnMs = 1 / 0, this.lastBeforeDrawnMs = -1 / 0
      }
    }
    class ha {
      constructor() {
        this.hits = new Fa, this.kills = new Fa, this.clear = new Pa, this.before = new Pa, this.held = new La, this.fought = !1, this.firstStartMs = -1, this.clearFromMs = -1 / 0, this.lastStartMs = -1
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
      drawn(mm, Hm) {
        Hm && this.firstStartMs < 0 && (this.firstStartMs = mm), Hm && this.lastStartMs >= 0 && this.count(this.lastStartMs, mm), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = Hm ? mm : -1
      }
      cut() {
        this.lastStartMs = -1
      }
      get hasFight() {
        return this.hits.after.isLongEnough || this.kills.after.isLongEnough
      }
      take(mm) {
        const {
          hasFight: Hm
        } = this;
        return Hm && (this.hits.after.send("fight_after_hit", mm), this.kills.after.send("fight_after_kill", mm), this.held.releaseAll(this.clear), this.clear.send("fight_clear", mm), this.before.send("fight_before", mm), this.before.reset()), this.startOver(), Hm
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
      count(mm, Hm) {
        const Um = Hm - mm;
        if (Um > Ba) return;
        const dm = this.hits.msBefore(mm, Hm),
          xm = this.kills.msBefore(mm, Hm);
        dm < 1e3 && this.hits.after.add(Um), xm < 1e3 && this.kills.after.add(Um);
        this.hits.justCame || this.kills.justCame || Math.min(dm, xm) < 2e3 || mm < this.clearFromMs || (this.held.release(this.fought ? this.clear : this.before, Hm), (this.fought ? this.wantsClear() : this.wantsBefore(mm)) && this.held.add(Um, Hm))
      }
      wantsClear() {
        return this.clear.ms + this.held.ms < Math.max(this.hits.after.ms, this.kills.after.ms)
      }
      wantsBefore(mm) {
        return mm >= this.firstStartMs + 1e4 && this.before.ms + this.held.ms < 6e4
      }
    }
    const ba = Math.random() < .02,
      aa = {
        begun: 0
      };

    function ka(mm) {
      return ba ? function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aa;
        const Um = new ha;
        let dm = null,
          xm = null;
        const Am = Hm => {
            dm ??= (0, xa.c)(), Um[Hm](mm.frameNowMs())
          },
          Dm = (0, Tm.o)((() => {
            Am("hit")
          })),
          Bm = (0, sP.h)(hD.Nc.PlayerKilled, (mm => {
            const Hm = (0, NP.m)(mm);
            (0, NP.e)(Hm) && (0, Aa.b)(Hm.killerEId) && Am("killed")
          })),
          Pm = (0, sP.h)(hD.Nc.CustomKillfeed, (mm => {
            const Hm = (0, NP.m)(mm);
            if ((0, NP.e)(Hm) && (0, NP.e)(Hm.victim) && (0, NP.e)(Hm.killer)) {
              const {
                killer: mm,
                victim: Um
              } = Hm;
              void 0 !== Um.eId && null !== Um.eId && (0, Aa.b)(mm.eId) && Am("killed")
            }
          })),
          Lm = Da.c.events.localPlayerAliveSet.watch((Hm => {
            Hm ? Um.respawned(mm.frameNowMs()) : Am("died")
          })),
          Fm = () => {
            Um.take(((mm, Hm) => {
              null !== xm && (0, fB.X)({
                milestone: "fight_ms",
                ms: Hm,
                value: mm,
                location: xm
              })
            })) && (dm = null, xm = null)
          },
          hm = () => {
            Fm(), dm = null
          };
        return {
          drawn: Am => {
            Um.drawn(Am, mm.inGame() && !(0, Tm.d)()), Um.hasFight && null !== dm && null === xm && Hm.begun < 8 && (xm = dm, Hm.begun++, (0, fB.X)({
              milestone: "fight_ms",
              ms: 0,
              value: da.Y,
              location: dm
            }))
          },
          cut: () => {
            Um.cut()
          },
          newGame: () => {
            Um.newGame()
          },
          take: Fm,
          gameLeft: hm,
          stop: () => {
            hm(), Dm(), Bm(), Pm(), Lm()
          }
        }
      }(mm) : null
    }
    class Ra {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = mm => {
          this.cancel = null;
          const Hm = !0 === mm.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let Um = !1;
          for (; this.steps.length > 0 && (mm.timeRemaining() >= 4 || !Um && Hm) && (this.runStep(), Um = !0, (0, Bx.c)()););
          Um && (this.waitingSinceMs = performance.now()), this.schedule()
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
          Hm = mm.shift();
        if (void 0 !== Hm) try {
          Hm() || this.steps !== mm || mm.unshift(Hm)
        } catch (Um) {
          throw this.steps = [], Um
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let mm = !1;
          const Hm = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            Um = (0, Bx.e)((Hm => {
              mm = !0, this.onIdle(Hm)
            }), {
              timeoutMs: Hm
            });
          mm || (this.cancel = Um)
        }
      }
      unschedule() {
        var mm;
        null === (mm = this.cancel) || void 0 === mm || mm.call(this), this.cancel = null
      }
    }
    var la = Um(36),
      Ia = Um(2297),
      Na = Um(43124),
      sa = Um(1336),
      pa = Um(44914);

    function Ma(mm) {
      let Hm = (0, pa.D)(),
        Um = null;
      const dm = (0, pa.K)(((dm, xm) => {
        Hm = dm, Hm ? mm.opened("open_lock") : ((0, pa.h)() && document.hasFocus() && mm.pressed(xm), null !== Um && (mm.opened(Um), Um = null))
      }));
      let xm = Wd.d.get("menuStack");
      const Am = Pm.l.subscribe("appManagerUpdated|menuStack", (dm => {
        const Am = function(mm, Hm) {
          const Um = (0, sa.T)(Hm);
          return null === Um || mm.includes(Um) ? null : "dialog" === Um.kind ? "open_dialog" : "page" === Um.kind && Um.page === tU.q.SHOP ? "open_shop" : "open_menu"
        }(xm, dm);
        xm = dm, null !== Am && (!Hm || (0, pa.D)() ? mm.opened(Am) : Um = Am)
      }));
      return () => {
        dm(), Pm.l.unsubscribe(Am)
      }
    }
    var Ka = Um(13708),
      Qa = Um(1203);
    const qa = new Set(["open_emote_wheel_undrawn", "open_emote_wheel_recent", "open_emote_wheel_idle", "open_third_person"]);
    const ca = Math.random() < .02,
      va = 1e3,
      Xa = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => la.i[mm]))),
      ta = new Map;
    class ja {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ta;
        this.deps = mm, this.page = Hm, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = mm => {
          if ((0, Ia.r)(mm)) return;
          if (this.deps.taskBegan(), mm.target instanceof Element && null !== mm.target.closest(".JoystickZone")) return;
          const Hm = mm.target instanceof HTMLCanvasElement;
          "pointerdown" !== mm.type && Hm || (this.press = {
            atMs: mm.timeStamp,
            forLockOnly: Hm
          })
        }, this.onKeyDown = mm => {
          this.deps.taskBegan(), mm.repeat || (this.press = {
            atMs: mm.timeStamp,
            forLockOnly: Xa.has(mm.code)
          })
        }, this.onKeyUp = mm => {
          this.deps.taskBegan(), "Escape" === mm.key && (this.press = {
            atMs: mm.timeStamp,
            forLockOnly: !0
          })
        }
      }
      listen() {
        const mm = new AbortController,
          {
            signal: Hm
          } = mm,
          Um = [
            ["pointerdown", this.onPointer],
            ["pointerup", this.onPointer],
            ["click", this.onPointer],
            ["keydown", this.onKeyDown],
            ["keyup", this.onKeyUp]
          ];
        for (const [Dm, Bm] of Um) window.addEventListener(Dm, Bm, {
          capture: !0,
          passive: !0,
          signal: Hm
        });
        const dm = ["pointerlockchange", "fullscreenchange"];
        for (const Dm of dm) window.addEventListener(Dm, this.deps.taskBegan, {
          capture: !0,
          passive: !0,
          signal: Hm
        });
        for (const Dm of ["pointerdown", "pointerup", "click", "keydown", "keyup", ...dm]) window.addEventListener(Dm, this.deps.taskEnded, {
          passive: !0,
          signal: Hm
        });
        const xm = Ma({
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
          Am = (0, Na.j)((() => {
            (0, Na.e)() && this.opened("open_chat", performance.now())
          }));
        this.emoteWheelAndZoom = function(mm) {
          let Hm = -1 / 0,
            Um = -1 / 0,
            dm = !1,
            xm = 0;
          const Am = Um => {
              (dm || 0 !== (4 & Um.buttons) || Um.altKey) && Um.deltaY > 0 && Um.target instanceof HTMLCanvasElement && Um.timeStamp - Hm > mm.maxNotchAgeMs && (Hm = Um.timeStamp)
            },
            Dm = mm => {
              dm = 0 !== (4 & mm.buttons), "mouseup" !== mm.type && dm && 1 === mm.button && mm.target instanceof HTMLCanvasElement && (Um = mm.timeStamp)
            },
            Bm = (0, Qa.d)("pointermove", (mm => {
              1 === mm.button && Dm(mm)
            }));
          window.addEventListener("wheel", Am, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mousedown", Dm, {
            capture: !0,
            passive: !0
          }), window.addEventListener("mouseup", Dm, {
            capture: !0,
            passive: !0
          });
          const Lm = Pm.l.subscribe("cameraZoomSet", (Um => {
            const dm = xm,
              Am = Hm;
            xm = Um, Hm = -1 / 0, dm > 0 || Um <= 0 || mm.leftFirstPerson(Am)
          }));
          return (0, Ka.G)((Hm => {
            mm.emoteWheelOpened(function(mm) {
              return null === mm ? "open_emote_wheel_undrawn" : mm < 6e4 ? "open_emote_wheel_recent" : "open_emote_wheel_idle"
            }(Hm), Um)
          })), {
            forgetInput: () => {
              Hm = -1 / 0, Um = -1 / 0, dm = !1
            },
            stop: () => {
              Bm(), window.removeEventListener("wheel", Am, {
                capture: !0
              }), window.removeEventListener("mousedown", Dm, {
                capture: !0
              }), window.removeEventListener("mouseup", Dm, {
                capture: !0
              }), Pm.l.unsubscribe(Lm), (0, Ka.G)(null)
            }
          }
        }({
          maxNotchAgeMs: va,
          emoteWheelOpened: (mm, Hm) => {
            this.emoteWheelOpened(mm, Hm, performance.now())
          },
          leftFirstPerson: mm => {
            this.leftFirstPerson(mm, performance.now())
          }
        }), this.unlisten = () => {
          var Hm;
          mm.abort(), null === (Hm = this.emoteWheelAndZoom) || void 0 === Hm || Hm.stop(), xm(), Am()
        }
      }
      stop() {
        var mm;
        null === (mm = this.unlisten) || void 0 === mm || mm.call(this), this.unlisten = null, this.hidden()
      }
      drawn(mm, Hm) {
        const Um = mm - this.lastDrawnMs;
        this.lastDrawnMs = mm, this.drewLast = !0;
        const {
          open: dm,
          ending: xm
        } = this;
        if (null !== xm && (this.ending = null, Um <= Ba && this.deps.inGame() && (this.addFrame(xm, Um, Hm), this.reportWorst(xm))), null !== dm) {
          if (dm.firstFrameMs < 0) {
            if (dm.firstFrameMs = mm, Um > Ba || "open_third_person" === dm.moment) return
          } else if (Um > Ba || !this.deps.inGame()) return void(this.open = null);
          this.addFrame(dm, Um, Hm), mm - dm.firstFrameMs > 500 && (this.reportWorst(dm), this.open = null)
        }
      }
      addFrame(mm, Hm, Um) {
        Hm > mm.worstMs && (mm.worstMs = Hm, mm.worstVerdict = Um)
      }
      reportWorst(mm) {
        this.deps.report({
          milestone: "open_worst_frame",
          ms: mm.worstMs,
          value: `${mm.value}:${mm.worstVerdict}`
        })
      }
      undrawn() {
        this.drewLast = !1
      }
      rendered(mm) {
        this.drewLast = !1;
        const {
          open: Hm
        } = this;
        if (null === Hm || Hm.shown || Hm.firstFrameMs < 0) return;
        Hm.shown = !0;
        const Um = mm - Hm.pressMs;
        Um > 5e3 ? this.open = null : this.deps.report({
          milestone: "open_draw",
          ms: Um,
          value: Hm.value
        })
      }
      hidden() {
        var mm;
        this.open = null, this.ending = null, this.press = null, null === (mm = this.emoteWheelAndZoom) || void 0 === mm || mm.forgetInput(), this.lastDrawnMs = -1 / 0, this.drewLast = !1
      }
      opened(mm, Hm) {
        if (!this.deps.inGame()) return;
        const Um = this.countOpen(mm),
          {
            press: dm
          } = this;
        this.open = null, null === dm || Hm - dm.atMs > va || dm.forLockOnly && "open_lock" !== mm || this.watch(mm, Um, dm.atMs) && (this.press = null)
      }
      emoteWheelOpened(mm, Hm, Um) {
        var dm, xm;
        if (!this.deps.inGame()) return;
        const {
          open: Am
        } = this, Dm = Math.max(null !== (dm = null === (xm = this.press) || void 0 === xm ? void 0 : xm.atMs) && void 0 !== dm ? dm : -1 / 0, Hm);
        if (null !== Am && qa.has(Am.moment) && Am.pressMs === Dm) return;
        const Bm = this.countOpen(mm);
        (null === Am || qa.has(Am.moment)) && (this.open = null, Um - Dm <= va && this.watch(mm, Bm, Dm))
      }
      leftFirstPerson(mm, Hm) {
        if (!this.deps.inGame()) return;
        const {
          open: Um
        } = this;
        if (null !== Um && qa.has(Um.moment) && (this.ending = Um, this.open = null), Hm - mm > va) return;
        const dm = this.countOpen("open_third_person");
        null === this.open && this.watch("open_third_person", dm, mm)
      }
      countOpen(mm) {
        var Hm;
        const Um = null !== (Hm = this.page.get(mm)) && void 0 !== Hm ? Hm : {
          seen: 0,
          timed: 0
        };
        return this.page.set(mm, Um), {
          counts: Um,
          turn: 0 === Um.seen++ ? "turn_first" : "turn_later"
        }
      }
      watch(mm, Hm, Um) {
        let {
          counts: dm,
          turn: xm
        } = Hm;
        if (dm.timed >= 3) return !1;
        dm.timed++;
        const Am = this.drewLast && this.deps.inFrame() && "open_third_person" !== mm;
        return this.open = {
          moment: mm,
          value: `${mm}:${xm}`,
          pressMs: Um,
          firstFrameMs: Am ? this.lastDrawnMs : -1,
          shown: !1,
          worstMs: 0,
          worstVerdict: "frame_unknown"
        }, !0
      }
    }
    var Za = Um(2179),
      Ca = Um(977),
      na = Um(8564),
      oa = Um(45162);
    const za = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Ja {
      constructor(mm) {
        this.deps = mm, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = mm.startedHiddenAtMs, this.hiddenFromStart = mm.startedHiddenAtMs >= 0
      }
      visibilityChanged(mm, Hm) {
        if (mm) return this.end(Hm, !0), this.hiddenAtMs = Hm, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Um = Hm - this.hiddenAtMs,
          dm = this.hiddenFromStart,
          xm = dm ? oa.g : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(Hm);
        const Am = this.deps.menuOpen(),
          Dm = Am && !this.menuSeen;
        this.menuSeen ||= Am, !this.deps.sampled || Um < 1e3 || this.sent >= 5 || (this.show = {
          showMs: Hm,
          hiddenMs: Um,
          showIndex: this.shows,
          hideCause: xm,
          startedHidden: dm,
          menuOpen: Am,
          firstMenuShow: Dm,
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
        const Hm = this.show;
        if (null !== Hm) {
          if (Hm.firstRafMs < 0) Hm.firstRafMs = mm;
          else {
            const Um = mm - Hm.lastRafMs;
            Hm.firstGapMs < 0 && (Hm.firstGapMs = Um), Hm.longestGapMs = Math.max(Hm.longestGapMs, Um)
          }
          Hm.lastRafMs = mm, mm - Hm.showMs >= 2e3 && this.end(mm, !1)
        }
      }
      frameRan(mm, Hm) {
        const Um = this.show;
        null !== Um && ("skipped" === Hm ? Um.frameSkipped = !0 : (0, na.e)(Hm) && Um.coreRenderUs < 0 && (Um.coreRenderUs = mm.headerWord(hD.eb.RenderUs)))
      }
      stop() {
        var mm, Hm;
        null === (mm = this.show) || void 0 === mm || null === (Hm = mm.longFrames) || void 0 === Hm || Hm.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(mm, Hm) {
        const Um = this.show;
        if (null === Um) return;
        this.show = null, this.sent++;
        const dm = {
          hidden_ms: Math.round(Um.hiddenMs),
          window_ms: Math.round(mm - Um.showMs),
          show_index: Um.showIndex
        };
        Number.isNaN(Um.hideCause.blurToHideMs) || (dm.blur_to_hide_ms = Math.round(Um.hideCause.blurToHideMs)), Number.isNaN(Um.hideCause.lockLossToHideMs) || (dm.lock_loss_to_hide_ms = Math.round(Um.hideCause.lockLossToHideMs)), Um.firstRafMs >= 0 && (dm.show_to_first_raf_ms = Math.round(Math.max(0, Um.firstRafMs - Um.showMs))), Um.firstGapMs >= 0 && (dm.first_gap_ms = Math.round(Um.firstGapMs), dm.longest_gap_2s_ms = Math.round(Um.longestGapMs)), null !== Um.longFrames && (dm.loaf_blocking_2s_ms = Math.round(Um.longFrames.blockingBetween(Um.showMs, Math.min(mm, Um.showMs + 2e3))), Um.longFrames.stop()), Um.coreRenderUs >= 0 && (dm.core_render_us = Um.coreRenderUs), this.deps.send({
          values: dm,
          context: {
            client: "wasm",
            renderer: za[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Um.lossesAtShow),
            frame_skipped: String(Um.frameSkipped),
            menu_open_at_show: String(Um.menuOpen),
            first_menu_show_this_page: String(Um.firstMenuShow),
            in_game: String(Um.inGame),
            rehid: String(Hm),
            started_hidden: String(Um.startedHidden),
            hide_reason: Um.hideCause.reason
          }
        })
      }
    }

    function ua() {
      var mm, Hm;
      if ("undefined" === typeof PerformanceObserver || null === (mm = null === (Hm = PerformanceObserver.supportedEntryTypes) || void 0 === Hm ? void 0 : Hm.includes("long-animation-frame")) || void 0 === mm || !mm) return null;
      const Um = [],
        dm = mm => {
          Um.push(...mm)
        },
        xm = new PerformanceObserver((mm => {
          dm(mm.getEntries())
        }));
      return xm.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(mm, Hm) {
          dm(xm.takeRecords());
          let Am = 0;
          for (const dm of Um) dm.startTime + dm.duration > mm && dm.startTime < Hm && (Am += dm.blockingDuration);
          return Am
        },
        stop() {
          xm.disconnect()
        }
      }
    }
    var Ta = Um(39933),
      ea = Um(44935);
    var Sa = Um(6612),
      ra = Um(4680),
      ga = Um(831),
      ya = Um(903),
      Ea = Um(934),
      Va = Um(936),
      Wa = Um(7469),
      Oa = Um(7445),
      fa = Um(801),
      Ga = Um(6444),
      wa = Um(7944),
      Ya = Um(43023),
      ia = Um(6359),
      mk = Um(42829),
      Hk = Um(42764),
      Uk = Um(39925);
    const dk = {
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
    class xk {
      constructor(mm) {
        this.update = mm, this.data = {}, this.fields = (Ak ??= (0, ra.d)(), Ak), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Wa.d)({
          refreshHz: mm.frame.refreshHz,
          msaa: mm.shell.msaa(),
          autoMsaaOff: (0, Uk.c)()
        })
      }
      step(mm) {
        const Hm = Math.min(this.fields.length, this.next + mm);
        for (; this.next < Hm; this.next++) {
          const mm = this.fields[this.next].name;
          this.data[mm] = Dk(mm, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let Ak = null;

    function Dk(mm, Hm, Um) {
      var dm, xm, Am, Dm, Bm;
      const {
        shell: Pm,
        frame: Lm,
        pacing: Fm,
        fps: hm,
        initialFps: bm,
        lightFailures: am,
        colyseusPing: km,
        page: Rm,
        spotDrawn: lm,
        worn: Im,
        worldgen: Nm
      } = Hm, {
        canvas: sm
      } = Pm;
      let pm;
      if ((0, ga.Fb)(mm)) pm = (0, rb.c)(mm);
      else if ((0, rb.f)(mm)) pm = Rm[mm];
      else if ((0, Wa.e)(mm)) pm = Um[mm];
      else switch (mm) {
        case "fps":
          pm = hm;
          break;
        case "CL":
          pm = bm;
          break;
        case "uL":
          pm = (0, Yh.H)((0, ea.f)().n);
          break;
        case "TL":
          pm = Math.max(sm.width, sm.height);
          break;
        case "eL":
          pm = Math.min(sm.width, sm.height);
          break;
        case "rL":
          pm = navigator.hardwareConcurrency || null;
          break;
        case "gL":
          pm = (0, cP.getWebGpuSupported)();
          break;
        case "yL":
          pm = null === Pm.fallbackReason ? null : dk[Pm.fallbackReason];
          break;
        case "EL":
          pm = Lm.cpuFrameMs;
          break;
        case "VL":
          pm = Lm.refreshHz;
          break;
        case "WL":
          pm = Lm.cpuBottleneck;
          break;
        case "OL":
          pm = Lm.frameIntervalCv;
          break;
        case "fL":
          pm = Lm.frameMs;
          break;
        case "GL":
          pm = Lm.tickMs;
          break;
        case "xF":
          pm = Lm.mainBusyShare;
          break;
        case "AF":
          pm = Lm.mainProbeDelayMs;
          break;
        case "wL":
          pm = Lm.longAnimationFramesPerMin;
          break;
        case "YL":
          pm = Lm.longAnimationFrameTimeShare;
          break;
        case "iL":
          pm = Lm.longAnimationFrameScriptShare;
          break;
        case "mF":
          pm = Lm.framesOver50msPerMin;
          break;
        case "HF":
          pm = Lm.framesOver100msPerMin;
          break;
        case "UF":
          pm = Lm.missedFramesPerMin;
          break;
        case "dF":
          pm = Lm.missedFramesMainIdlePerMin;
          break;
        case "DF":
          pm = Lm.gpuPassMs;
          break;
        case "BF":
          pm = Lm.gpuSubmitToDoneMs;
          break;
        case "PF":
          pm = Fm.lagP50Ms;
          break;
        case "LF":
          pm = Fm.lagP90Ms;
          break;
        case "FF":
          pm = Fm.heldShare;
          break;
        case "KF":
          pm = (0, ab.k)(am);
          break;
        case "JL":
          pm = km;
          break;
        case "hF":
        case "bF":
        case "aF":
        case "kF":
        case "RF":
        case "lF":
        case "IF":
        case "NF":
        case "sF":
        case "pF":
        case "MF":
        case "XF":
        case "tF":
          pm = null;
          break;
        case "QF":
          pm = Nm.busyness;
          break;
        case "qF":
          pm = Nm.tasksPerMin;
          break;
        case "cF":
          pm = Nm.keptPerMin;
          break;
        case "vF":
          pm = Nm.replacedPerMin;
          break;
        case "jF":
          pm = Im.wearers;
          break;
        case "GF":
          pm = (0, cP.getPlatformType)();
          break;
        case "wF":
          pm = (0, cP.getGpuVendor)();
          break;
        case "YF":
          pm = mk.c[Pm.backend];
          break;
        case "iF":
          pm = (0, fa.c)();
          break;
        case "mh":
          pm = (0, cP.getOperatingSystem)();
          break;
        case "Hh":
          pm = (0, cP.getTrafficSource)();
          break;
        case "Uh":
          pm = null !== (dm = Wd.d.get("gameEntrySource")) && void 0 !== dm ? dm : ya.f;
          break;
        case "dh":
          pm = null !== (xm = Lm.frameLimiter) && void 0 !== xm ? xm : ya.f;
          break;
        case "xh":
          pm = (0, Ea.j)();
          break;
        case "Ah":
          pm = null !== (Am = (0, Va.g)()) && void 0 !== Am ? Am : ya.f;
          break;
        case "Dh":
          pm = (0, Ea.c)(sm.width, sm.height);
          break;
        case "Bh":
          pm = (0, ra.e)(-(new Date).getTimezoneOffset());
          break;
        case "Rh":
          pm = null !== (Dm = Pm.fallbackReason) && void 0 !== Dm ? Dm : ya.f;
          break;
        case "sh":
          pm = "ready";
          break;
        case "ph":
          pm = (0, cP.getSoftwareRenderer)();
          break;
        case "Lh":
          pm = (0, Ga.c)();
          break;
        case "Fh":
          pm = (0, wa.f)().replayState;
          break;
        case "hh":
          pm = (0, wa.f)().replaySelection;
          break;
        case "bh":
          pm = null !== Pm.shaderPackReach() ? "true" : "false";
          break;
        case "ah":
          pm = Ya.shaderPackPage.presetLabel(null !== Pm.shaderPackReach());
          break;
        case "kh": {
          const mm = Pm.shaderPackImpl();
          pm = null === mm ? "none" : (0, Hk.i)(mm, lm);
          break
        }
        case "Mh":
          pm = null !== (Bm = Pm.shaderPackReach()) && void 0 !== Bm && Bm.sceneDepth ? "true" : "false";
          break;
        case "Kh":
          pm = (0, Hk.l)(Pm.shaderPackReach());
          break;
        case "Qh":
          pm = (0, ia.c)();
          break;
        case "qh":
          pm = Ca.C;
          break;
        case "Jh":
          pm = (0, rb.g)();
          break;
        case "uh":
          pm = Oa.d;
          break;
        case "Th":
          pm = Im.shownBand;
          break;
        case "eh":
          pm = Im.nearBand;
          break;
        case "Ph": {
          const mm = Pm.mG();
          pm = null === mm ? ya.f : String(mm);
          break
        }
        case "Ih":
        case "Nh":
          pm = ya.f;
          break;
        default:
          throw new Error(`Unhandled field name: ${mm}`)
      }
      if (void 0 === pm) throw new Error(`Metric ${mm} has no value`);
      return pm
    }

    function Bk(mm) {
      return new Pk(mm)
    }
    class Pk {
      constructor(mm) {
        var Hm, dm, xm;
        this.shell = mm, this.tracker = new eb, this.gpu = new Vb, this.pacing = new Gb, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new Ra, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.joinedSinceNone = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new yb, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.gameJoinedMs = 0, this.mainStall = new Ha(this.tracker, ((mm, Hm, Um, dm) => {
          this.shell.mainStalled(mm, Hm, Um, dm)
        }), (mm => this.shell.xG(mm))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || this.flush(), this.stopFirstFlushPoll())
        }, this.onVisibility = mm => {
          var Hm, Um;
          (this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, mm.timeStamp), document.hidden) && (null === (Hm = this.opens) || void 0 === Hm || Hm.hidden(), null === (Um = this.fights) || void 0 === Um || Um.take(), this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          var mm;
          this.mainStall.unloading(), null === (mm = this.fights) || void 0 === mm || mm.cut()
        }, this.onPageHide = () => {
          var mm;
          null === (mm = this.fights) || void 0 === mm || mm.take(), this.sending.drain()
        }, this.showFrames = function(mm) {
          const Hm = Mb.thisPageLoadSampled;
          let Um = 0;
          Hm && "webgpu" !== mm.backend && mm.canvas.addEventListener("webglcontextlost", (() => {
            Um++
          }));
          const dm = new oa.d,
            xm = new Ja({
              sampled: Hm,
              backend: mm.backend,
              menuOpen: Za.o,
              inGame: () => mm.inGame(),
              renderLosses: () => Um + Ca.G.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: ua,
              hideCauses: dm,
              send: mm => {
                let {
                  values: Hm,
                  context: Um
                } = mm;
                (0, Mb.logClientMeasurement)("tab_show_frames", Hm, Um)
              }
            });
          return Hm && dm.listen(), xm
        }(mm), this.opens = function(mm, Hm) {
          if (!ca) return null;
          const Um = new ja({
            inGame: () => mm.inGame(),
            inFrame: () => mm.inFrame(),
            taskBegan: () => {
              Hm.missedFrames.onTask(performance.now())
            },
            taskEnded: () => {
              Hm.missedFrames.onTaskEnd(performance.now())
            },
            report: fB.X
          });
          return Um.listen(), Hm.judgeFrames((mm => {
            Um.rendered(mm)
          })), Um
        }(mm, this.tracker.limiterTelemetry), this.fights = ka(mm), this.worldgen = new ib(mm.readWorldgenCounts), (0, Ta.g)(mm.backend, mm.canvas, mm.adapterVendor), this.tracker.start((() => !mm.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), Hm = "wasm", dm = () => {
          const {
            n: Hm,
            sampleCount: Um
          } = (0, ea.f)();
          return `${mm.backend}, quality steps aim at up to ${Sa.d.target.maxFps} fps, pixel n ${Hm}, msaa ${Um}`
        }, xm = Hm => {
          Hm.setLoadCounts(mm.readLoadCounts), this.frameDebug = Hm, null !== this.game && Hm.joined(!0, this.gameJoinedMs)
        }, (0, Qx.q)("frame") && Um.e(44).then((() => Um(66097))).then((mm => {
          let {
            startFrameDebug: Um
          } = mm;
          xm(Um(Hm, dm()))
        }), (mm => {
          console.error("[debug:frame] the frame topic didn't load", mm)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(mm) {
        var Hm;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(mm), this.tracker.onAnimationFrame(mm), null === (Hm = this.frameDebug) || void 0 === Hm || Hm.animationFrame()
      }
      lastAnsweredPing() {
        return this.ping.lastAnswered()
      }
      sendsWent(mm, Hm, Um) {
        this.ping.onFrame(mm.headerWord(hD.eb.PingSent), Hm), this.sendsStartMs = Hm, this.sendsEndMs = Um
      }
      frameRan(mm, Hm, Um, dm) {
        var xm, Am, Dm;
        this.ping.onFrame(mm.headerWord(hD.eb.PingSent), Um);
        const Bm = this.tracker;
        this.pacing.onFrame(mm, Bm.isSampling(), dm);
        const Pm = mm.headerWord(hD.eb.TickUs) / 1e3 + (0, KD.O)();
        var Lm;
        (Bm.qN(Pm), this.showFrames.frameRan(mm, dm), null !== this.game) && (null === (Lm = this.frameDebug) || void 0 === Lm || Lm.inGame());
        const Fm = this.sendsStartMs >= Hm ? this.sendsEndMs - this.sendsStartMs : 0,
          hm = Math.max(0, Um - Hm - Pm - Fm);
        if ("drawn" !== dm) {
          var bm, am;
          if (null === (bm = this.frameDebug) || void 0 === bm || bm.wasmFrame(mm, Hm, Um, dm, Bm.isSampling(), Pm), Bm.limiterTelemetry.missedFrames.onUndrawnFrame(Hm, Um), null === (am = this.opens) || void 0 === am || am.undrawn(), "paced" === dm) this.pacedCpuMs += hm, this.mainStall.paced();
          else if ("skipped" === dm) {
            var km;
            this.mainStall.reset(), null === (km = this.fights) || void 0 === km || km.cut()
          }
          return
        }
        this.followGame(), null === (xm = this.frameDebug) || void 0 === xm || xm.wasmFrame(mm, Hm, Um, dm, Bm.isSampling(), Pm), this.mainStall.drawn(Hm), Bm.onFrameStart(Hm), null === (Am = this.opens) || void 0 === Am || Am.drawn(Hm, Bm.limiterTelemetry.missedFrames.verdict), null === (Dm = this.fights) || void 0 === Dm || Dm.drawn(Hm);
        this.gpu.onFrame(mm.headerWord(hD.eb.GpuSampled), mm.headerWord(hD.eb.GpuTimed), mm.headerWord(hD.eb.GpuFrameUs), Bm.isSampling()) && Bm.onGpuSampleStarted(), Bm.onFrameCpu(hm + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Hm)
      }
      framePaced() {
        var mm;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (mm = this.frameDebug) || void 0 === mm || mm.wasmPeekPaced(this.tracker.isSampling())
      }
      joinedGameChanging() {
        null === this.shell.joinedGame() && (this.joinedSinceNone = !0), this.shell.canSend() && this.sending.drain(), this.armFirstFlushPoll()
      }
      stop() {
        var mm, Hm, Um;
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), this.sending.drain(), null === (mm = this.frameDebug) || void 0 === mm || mm.left(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), this.mainStall.stop(), this.showFrames.stop(), null === (Hm = this.opens) || void 0 === Hm || Hm.stop(), null === (Um = this.fights) || void 0 === Um || Um.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const mm = this.shell.joinedGame();
        if (mm !== this.game) {
          var Hm;
          const Am = null === this.game;
          if (this.game = mm, null !== mm) {
            var Um;
            const mm = Am || this.joinedSinceNone;
            mm && (this.gameJoinedMs = performance.now()), null === (Um = this.frameDebug) || void 0 === Um || Um.joined(mm)
          } else {
            var dm;
            null === (dm = this.frameDebug) || void 0 === dm || dm.left()
          }
          var xm;
          if (this.joinedSinceNone = !1, this.tracker.snapshotAndReset(), null === (Hm = this.fights) || void 0 === Hm || Hm.gameLeft(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Am) this.mainStall.newGame(), null === (xm = this.fights) || void 0 === xm || xm.newGame();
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
        const Hm = mm - this.fpsSpanStartMs;
        if (!(Hm < gb.e)) {
          if (!document.hidden) {
            const Um = 1e3 * this.fpsFrames / Hm;
            this.firstSpanFps ??= Um, this.initialFps = this.firstSpanFps, this.fpsOverTime = Um, (0, kD.g)({
              fps: Um,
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
            cpuFrameMs: Hm,
            refreshHz: Um,
            cpuBottleneck: dm,
            frameIntervalCv: xm,
            ...Am
          } = this.tracker.snapshotAndReset(),
          Dm = this.shell.inGame(),
          Bm = Dm && this.inGameAtLastFlush,
          Pm = Bm ? Am : function(mm) {
            let {
              frameLimiter: Hm
            } = mm;
            return {
              ...zb,
              frameLimiter: null === Hm ? null : "unknown"
            }
          }(Am),
          Lm = this.pacing.snapshotAndReset(Bm),
          Fm = (0, Ua.k)();
        this.inGameAtLastFlush = Dm;
        const hm = this.shell.canSend(),
          bm = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && hm);
        this.ranSinceFlush = !document.hidden && hm, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const am = this.shell.shaderPackSpotFrames(),
          km = this.spotFramesAtLastFlush,
          Rm = null !== am && null !== km && am !== km && am > 0;
        if (this.spotFramesAtLastFlush = am, !mm || !hm) return;
        const lm = !this.hasFlushedSinceConnect;
        this.hasFlushedSinceConnect = !0;
        const Im = performance.now(),
          sm = (0, rb.p)((0, rb.o)(Im), this.unsentPage),
          pm = new xk({
            shell: this.shell,
            frame: {
              cpuFrameMs: Hm,
              refreshHz: Um,
              cpuBottleneck: dm,
              frameIntervalCv: xm,
              ...Pm
            },
            pacing: Lm,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: sm,
            spotDrawn: Rm,
            worn: Fm,
            worldgen: bm
          }),
          Mm = this.game;
        let Km = null,
          Qm = !1;
        this.sending.start([() => pm.step(40), () => (Km = function(mm) {
          const Hm = (0, vU.e)((0, hA.g)(mm)),
            Um = new Uint8Array(Nm.Jd.BYTES + Hm.length);
          return new DataView(Um.buffer).setUint16(0, hA.c.AnalyticsUpdate, !0), Um.set(Hm, Nm.Jd.BYTES), Um
        }(pm.data), !0), () => (Qm = null !== Km && this.send(Mm, sm, Km), !0), () => (Qm && (0, rb.k)(pm.data, "wasm", Im), !0)]), (document.hidden || lm) && this.sending.drain()
      }
      send(mm, Hm, Um) {
        return this.shell.joinedGame() === mm && this.shell.canSend() ? function(mm, Hm, Um) {
          return (0, LA.b)(), mm(Nm.q.Send, Hm, Um)
        }(this.shell.writeCmd, lm.Fd, Um) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, ab.h), !0) : (this.unsentPage = Hm, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = Hm, !1)
      }
    }
    var Lk = Um(1867),
      Fk = Um(1116),
      hk = Um(1207),
      bk = Um(843),
      ak = Um(43141),
      kk = Um(8343);
    const Rk = new Set(["forward", "backward", "left", "right"].flatMap((mm => la.i[mm]))),
      lk = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class Ik {
      constructor(mm) {
        this.deps = mm, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(mm, Hm, Um) {
        const dm = Nk(mm, Hm);
        !this.reported && null !== dm && this.deps.inTouchLayout() && (this.held.add(dm), this.keys.add(`${mm||"none"}/${Hm}`), this.since ??= Um)
      }
      keyUp(mm, Hm) {
        const Um = Nk(mm, Hm);
        null !== Um && this.held.delete(Um), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(mm) {
        if (this.reported || null === this.since) return;
        const Hm = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === Hm) return void this.releaseAll();
        if (mm - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, Hm)), this.padInHold ||= this.deps.padActive(), mm - this.since < 1500) return;
        const Um = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Um || this.stillHolds++, (Um || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: Um,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Um ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function Nk(mm, Hm) {
      if ("" !== mm) return Rk.has(mm) ? mm : null;
      const Um = Hm.toLowerCase();
      return lk.has(Um) ? Um : null
    }

    function sk() {
      const mm = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((mm => mm ? [mm.id.slice(0, 60)] : []));
      return mm.length > 0 ? mm.join(" | ") : "none"
    }

    function pk(mm) {
      const Hm = mm.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Mb.logClientLineFromEveryPage)(Hm, {
        ...(0, hk.d)(),
        client: "wasm",
        keys: mm.keys.slice(0, 120),
        holds: String(mm.holds),
        max_speed: mm.maxSpeed.toFixed(2),
        active_device: Wd.d.get("activeInputDevice"),
        pads: sk().slice(0, 160),
        pad_holds: String(mm.padHolds),
        focused: String(document.hasFocus()),
        site: bk.siteUsed,
        mobile: String((0, cP.isMobile)()),
        iF: (0, fa.c)(),
        android: String((0, Fk.c)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, Fk.h)(navigator.userAgent))
      })
    }

    function Mk(mm) {
      const Hm = new Ik({
        speed: () => function(mm) {
          if (null === mm || void 0 === mm || !mm.isCoreRunning || !mm.localPlayerAlive()) return null;
          const Hm = mm.api.apiView;
          return Math.hypot(Nm.x.localVel(Hm, 0, 0), Nm.x.localVel(Hm, 0, 2))
        }(mm()),
        inTouchLayout: () => Wd.d.get("isTouchScreen") && "inGame" === Wd.d.get("gameState") && !(0, Za.o)(),
        joystickPushed: ak.h,
        padActive: Lk.n,
        report: pk
      });
      let Um = 0;
      const dm = () => {
          window.clearInterval(Um), Um = 0
        },
        xm = mm => {
          mm.repeat || (0, kk.i)(mm.target) || (Hm.keyDown(mm.code, mm.key, performance.now()), Hm.timing && 0 === Um && (Um = window.setInterval((() => {
            Hm.sample(performance.now()), Hm.done ? Bm() : Hm.timing || dm()
          }), 100)))
        },
        Am = mm => {
          Hm.keyUp(mm.code, mm.key)
        },
        Dm = () => {
          Hm.releaseAll()
        };
      window.addEventListener("keydown", xm, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Am, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", Dm);
      const Bm = () => {
        dm(), window.removeEventListener("keydown", xm, {
          capture: !0
        }), window.removeEventListener("keyup", Am, {
          capture: !0
        }), window.removeEventListener("blur", Dm)
      };
      return Bm
    }
    var Kk = Um(10500);
    const Qk = (0, dd.m)("Noticeboard"),
      qk = (0, dd.m)("Standing Noticeboard|meta|rot4|lrud");

    function ck(mm) {
      return Qk <= mm && mm <= qk
    }
    const vk = new Uint8Array(qk - Qk + 1);
    for (let AR = Qk; AR <= qk; AR++) vk[AR - Qk] = (0, Kk.p)(dd.k[AR].meta.metaStr);
    const Xk = 64,
      tk = Xk * Xk,
      [jk, Zk, Ck, nk] = [0, 1, 2, 3];

    function zk(mm) {
      var Hm, Um;
      return "string" === typeof(null === mm || void 0 === mm || null === (Hm = mm.persisted) || void 0 === Hm || null === (Um = Hm.shared) || void 0 === Um ? void 0 : Um.text)
    }

    function Jk(mm, Hm) {
      let [Um, , dm] = Hm;
      const [xm, , Am] = Kk.t[mm][Zk];
      return Um * xm + dm * Am
    }

    function uk(mm, Hm, Um) {
      return Um[1] - Hm[1] || Jk(mm, Hm) - Jk(mm, Um)
    }

    function Tk(mm, Hm, Um, dm, xm) {
      var Am;
      let Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm(Hm[0], Hm[1], Hm[2]);
      if (!(vk[Dm - Qk] & 1 << Um)) return null;
      const [Bm, Pm, Lm] = Kk.t[xm][Um], Fm = [Hm[0] + Bm, Hm[1] + Pm, Hm[2] + Lm], hm = mm(Fm[0], Fm[1], Fm[2]), bm = null === (Am = dd.k[hm]) || void 0 === Am ? void 0 : Am.meta;
      return (null === bm || void 0 === bm ? void 0 : bm.rootId) === dm && bm.rot === xm && vk[hm - Qk] & 1 << (1 ^ Um) ? Fm : null
    }

    function ek(mm, Hm, Um, dm) {
      const xm = mm(Hm, Um, dm);
      if (!ck(xm)) return null;
      const {
        rootId: Am,
        rot: Dm
      } = dd.k[xm].meta, Bm = (Hm, Um) => {
        let dm = Hm,
          xm = 1;
        for (let Bm = Tk(mm, dm, Um, Am, Dm); Bm && xm < Xk; Bm = Tk(mm, dm, Um, Am, Dm)) dm = Bm, xm++;
        return {
          end: dm,
          cells: xm
        }
      }, Pm = Bm(Bm([Hm, Um, dm], jk).end, Ck).end, Lm = Bm(Pm, Zk).cells, [Fm, , hm] = Kk.t[Dm][Zk];
      let bm = 1;
      mm: for (; bm < Xk; bm++)
        for (let Hm = 0; Hm < Lm; Hm++)
          if (!Tk(mm, [Pm[0] + Fm * Hm, Pm[1] - bm + 1, Pm[2] + hm * Hm], nk, Am, Dm)) break mm;
      return {
        anchor: Pm,
        rootId: Am,
        rot: Dm,
        width: Lm,
        height: bm
      }
    }

    function Sk(mm, Hm) {
      for (const Um of function(mm) {
          let {
            anchor: Hm,
            rot: Um,
            width: dm,
            height: xm
          } = mm;
          const [Am, , Dm] = Kk.t[Um][Zk], Bm = [];
          for (let Pm = 0; Pm < xm; Pm++)
            for (let mm = 0; mm < dm; mm++) Bm.push([Hm[0] + Am * mm, Hm[1] - Pm, Hm[2] + Dm * mm]);
          return Bm
        }(mm))
        if (zk(Hm(Um[0], Um[1], Um[2]))) return Um;
      return null
    }

    function rk(mm, Hm, Um, dm, xm) {
      const Am = mm(Um, dm, xm);
      if (!ck(Am)) return null;
      const {
        rootId: Dm,
        rot: Bm
      } = dd.k[Am].meta, Pm = [
        [Um, dm, xm]
      ], Lm = new Set([Pm[0].join()]);
      let Fm = Pm[0],
        hm = null;
      for (let bm = 0; bm < Pm.length; bm++) {
        const Um = Pm[bm];
        if (uk(Bm, Um, Fm) < 0 && (Fm = Um), zk(Hm(Um[0], Um[1], Um[2]))) {
          const Hm = ek(mm, Um[0], Um[1], Um[2]);
          (!hm || uk(Bm, Hm.anchor, hm.anchor) < 0) && (hm = Hm)
        }
        for (let Hm = 0; Hm < 4 && Pm.length < tk; Hm++) {
          const dm = Tk(mm, Um, Hm, Dm, Bm);
          dm && !Lm.has(dm.join()) && (Lm.add(dm.join()), Pm.push(dm))
        }
      }
      return hm ??= ek(mm, Fm[0], Fm[1], Fm[2]), {
        cells: Pm,
        topLeft: Fm,
        rect: hm,
        textCell: Sk(hm, Hm)
      }
    }

    function gk(mm, Hm, Um) {
      const dm = new Map;
      return function(mm, Hm, Um) {
        var dm, xm, Am, Dm, Bm, Pm, Lm;
        const Fm = rk(mm, Hm, Um[0], Um[1], Um[2]),
          hm = Fm ? null !== (dm = Fm.textCell) && void 0 !== dm ? dm : Fm.rect.anchor : Um,
          bm = Hm(hm[0], hm[1], hm[2]);
        return {
          pos: [Um[0], Um[1], Um[2]],
          noticeboardSpan: Fm && {
            width: Fm.rect.width,
            height: Fm.rect.height
          },
          text: null !== (xm = null === bm || void 0 === bm || null === (Am = bm.persisted) || void 0 === Am || null === (Dm = Am.shared) || void 0 === Dm ? void 0 : Dm.text) && void 0 !== xm ? xm : "",
          textSize: null !== (Bm = null === bm || void 0 === bm || null === (Pm = bm.persisted) || void 0 === Pm || null === (Lm = Pm.shared) || void 0 === Lm ? void 0 : Lm.textSize) && void 0 !== Bm ? Bm : null
        }
      }(((mm, Um, dm) => Hm.XP(mm, Um, dm)), ((Hm, Um, xm) => {
        const Am = `${Hm},${Um},${xm}`;
        return dm.has(Am) || dm.set(Am, (0, mA.d)(mm, Hm, Um, xm)), dm.get(Am)
      }), Um)
    }

    function yk(mm) {
      if (mm === nB.c) return 0;
      const Hm = (0, uB.e)(mm);
      if (void 0 !== Hm && Hm <= MD.MAX_BLOCK_ID) return Hm;
      const Um = (0, uB.e)(mm.split("|")[0]);
      if (void 0 !== Um && Um <= MD.MAX_BLOCK_ID && (0, MD.rootMetaDescOf)(Um) === mm) return Um;
      throw new Error(`Invalid block name. You sent ${mm}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }

    function Ek(mm) {
      const Hm = null !== mm && 0 !== (Nm.x.playerFlags(mm.api.apiView, 0) & Nm.sd.CursorAim);
      Hm !== (0, pa.y)() && (0, pa.S)(Hm, null !== mm)
    }

    function Vk(mm) {
      return (0, eD.e)(SD.F, mm)
    }
    var Wk = Um(45170);
    const Ok = new class {
      constructor(mm) {
        this.importGame = mm, this.loads = new Map, this.loaded = new Map
      }
      load(mm) {
        const Hm = (0, Dm.Db)(mm);
        if (!Bm.has(Hm)) return Promise.resolve(void 0);
        let Um = this.loads.get(Hm);
        return Um || (Um = this.importGame(Hm).then((mm => {
          const Um = mm.default;
          if ("function" !== typeof Um) throw new Error(`${Hm}'s client code has no default-exported factory`);
          return this.loaded.set(Hm, Um), Um
        })).catch((mm => {
          throw this.loads.delete(Hm), mm
        })), this.loads.set(Hm, Um)), Um
      }
      loadedFactory(mm) {
        const Hm = (0, Dm.Db)(mm);
        if (!Bm.has(Hm)) return;
        const Um = this.loaded.get(Hm);
        if (!Um) throw new Error(`${Hm}'s client code started before it loaded`);
        return Um
      }
    }((mm => Um(54936)(`./${mm}/${mm}Client`)));
    let fk = null,
      Gk = null;
    async function wk(mm) {
      fk ??= Promise.all([Um.e(133), Um.e(36)]).then((() => Um(66037))).then((mm => {
        Gk = mm.createDefaultClientPlugins
      }), (mm => {
        throw fk = null, mm
      })), await Promise.all([Ok.load(mm), fk])
    }

    function Yk(mm) {
      mm.load(new Gx(pB, new QB, void 0, lB.h))
    }
    let ik = !1;
    const mR = new WeakMap;

    function HR(mm) {
      try {
        mm()
      } catch (Hm) {
        console.error("[bloxd-wasm-client] a session-end step failed", Hm)
      }
    }

    function UR(mm, Hm) {
      ! function() {
        var mm, Hm;
        Dx.Howler.volume();
        const Um = Dx.Howler;
        null === (mm = Um._autoResume) || void 0 === mm || mm.call(Um), null === (Hm = Um._autoSuspend) || void 0 === Hm || Hm.call(Um)
      }();
      const Um = new qm(Hm.core, Hm.memory, Hm.audio);
      let Dm;
      try {
        Dm = new VB(Um, Hm.options)
      } catch (am) {
        return mm.crash(OB.A, am), null
      }(0, Fm.d)(WB(Um, Dm));
      const Bm = new ch({
        running: mm,
        api: Um,
        core: Hm.core,
        memory: Hm.memory,
        staleOr: Hm.staleOr,
        reportFault: Hm.reportReplayFault,
        options: Hm.options,
        sessionInfo: Hm.sessionInfo,
        replayShaderPack: Hm.replayShaderPack
      });
      (0, KD.E)();
      const bm = new DB({
        api: Um,
        tables: Dm,
        sessionInfo: Hm.sessionInfo,
        gameFactory: mm => Ok.loadedFactory(mm),
        defaultPlugins: (mm, Hm, Um, dm) => {
          if (null === Gk) throw new Error("The default plugins started before they loaded");
          return Gk(mm, Hm, Um, dm)
        },
        serverOptions: Hm.options,
        onNetEvent: mm => {
          Bm.netEvent(mm), Hm.onNetEvent(mm)
        },
        playSound: (mm, Um, dm, xm, Am, Dm, Bm) => Hm.audio.playGame(mm, Um, dm, xm, Am, Dm, Bm),
        preloadSounds: mm => {
          Hm.audio.preload(rx(mm))
        },
        onSessionEnd: () => {
          HR(Am.o), HR(ZB), HR((() => {
            xm.d.closeDialog()
          })), HR((() => {
            Hm.audio.endSession()
          }))
        },
        beforeWrite: Hm.beforeWrite,
        beforeOp: Hm.beforeOp,
        cameraScreen: jB,
        showCameraFacing: CB,
        reportCameraFault: Hm.reportCameraFault,
        onEventOverflow: Hm.onEventOverflow,
        screenBandY: Lm.j,
        replayEntities: Bm.entityHooks,
        hasPackModel: Hm.hasPackModel,
        connectionSuspended: Hm.connectionSuspended,
        batchUpdates: mm => {
          (0, dm.unstable_batchedUpdates)(mm)
        }
      });
      return bm.attach(mm), mR.set(bm, Bm), FB(bm.items, Hm.audio), Hm.audio.preload(rx(RB)),
        function(mm) {
          mm.setClientFreeCameraGrant("isDev", !1);
          const Hm = Hm => {
            mm.setClientFreeCameraGrant("hasDeveloperRank", Hm.playerHasRank("developer"))
          };
          xR.set(mm, (0, Pm.p)("userContextUpdated", Hm))
        }(bm), ik || (ik = !0, (0, Pm.p)("appManagerUpdated|menuStack", (mm => {
          0 === mm.length && (0, hm.t)().includes(hm.h) && (0, hm.u)(hm.h)
        }))), bm
    }

    function dR(mm) {
      try {
        mm.closeGame()
      } finally {
        var Hm, Um;
        null === (Hm = mR.get(mm)) || void 0 === Hm || Hm.stop(), mR.delete(mm), null === (Um = xR.get(mm)) || void 0 === Um || Um(), xR.delete(mm)
      }
    }
    const xR = new WeakMap
  },
  39933: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm,
      e: () => Fm,
      g: () => Dm
    });
    var dm = Um(92),
      xm = Um(812),
      Am = Um(6637);

    function Dm(mm, Hm, Um) {
      if ("webgpu" === mm) return Um ? ((0, dm.seedGpuVendor)(Um), {
        vendor: Um,
        renderer: ""
      }) : null;
      try {
        const Um = hm(mm, Hm);
        "webgl" === mm && Um && (0, xm.D)(Um);
        const Dm = null === Um || void 0 === Um ? void 0 : Um.getExtension("WEBGL_debug_renderer_info");
        if (Um && Dm) {
          const mm = String(Um.getParameter(Dm.UNMASKED_VENDOR_WEBGL)),
            Hm = String(Um.getParameter(Dm.UNMASKED_RENDERER_WEBGL));
          return (0, dm.seedGpuVendor)(mm), (0, xm.I)(mm, Hm), (0, Am.p)(Hm), {
            vendor: mm,
            renderer: Hm
          }
        }
        Um && (0, xm.I)(String(Um.getParameter(Um.VENDOR)), String(Um.getParameter(Um.RENDERER)))
      } catch {}
      return (0, Am.y)(), null
    }
    const Bm = !0;
    let Pm = !1;

    function Lm(mm) {
      const Hm = [];
      try {
        const Um = hm("webgl", mm);
        if (Um) {
          const mm = Um.getExtension("WEBGL_debug_renderer_info"),
            dm = [Um.VENDOR, Um.RENDERER, ...mm ? [mm.UNMASKED_VENDOR_WEBGL, mm.UNMASKED_RENDERER_WEBGL] : []];
          Hm.push(...dm.map((mm => String(Um.getParameter(mm)))))
        }
      } catch {}
      const Um = Hm.join(" ");
      Pm = Bm && /PowerVR|Imagination/.test(Um) && Um.includes("ANGLE"), Pm && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Fm() {
      return Pm
    }

    function hm(mm, Hm) {
      return "transferControlToOffscreen" in Hm ? "webgl" === mm ? Hm.getContext("webgl2") : Hm.getContext("webgl") : Hm.getContext("webgl2")
    }
  },
  54899: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      g: () => Bm
    });
    var dm = Um(10487),
      xm = Um(10466),
      Am = Um(151),
      Dm = Um(6818);
    const Bm = {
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
      ...Pm("White"),
      ...Pm("Orange"),
      ...Pm("Magenta"),
      ...Pm("Light Blue"),
      ...Pm("Yellow"),
      ...Pm("Lime"),
      ...Pm("Pink"),
      ...Pm("Gray"),
      ...Pm("Light Gray"),
      ...Pm("Cyan"),
      ...Pm("Purple"),
      ...Pm("Blue"),
      ...Pm("Brown"),
      ...Pm("Green"),
      ...Pm("Red"),
      ...Pm("Black"),
      ...Pm("Draugr"),
      ...Pm("Skull"),
      ...Pm("Rainbow"),
      ...Lm("Sheep"),
      ...Lm("Cow"),
      ...Lm("Pig"),
      ...Lm("Horse"),
      ...Lm("Camel"),
      ...Lm("Wolf"),
      ...Lm("Deer"),
      ...Lm("Wildcat"),
      ...Fm("Radar"),
      ...Fm("Inactive Radar"),
      ...Fm("Active Radar"),
      ...hm("Magenta"),
      ...hm("Light Gray"),
      ...hm("Red"),
      ...hm("White"),
      ...hm("Orange"),
      ...hm("Light Blue"),
      ...hm("Yellow"),
      ...hm("Lime"),
      ...hm("Pink"),
      ...hm("Gray"),
      ...hm("Cyan"),
      ...hm("Purple"),
      ...hm("Blue"),
      ...hm("Brown"),
      ...hm("Green"),
      ...hm("Black"),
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
          Hm = {};
        for (let Um = 1; Um <= 4; Um++) {
          const xm = 1 === Um ? "" : `|meta|rot${Um}`;
          Hm[`${dm.b[0].block}${xm}`] = {
            positions: dm.b.map((Hm => {
              let {
                block: dm,
                y: Am,
                z: Dm
              } = Hm;
              return {
                block: `${dm}${xm}`,
                y: Am,
                ...mm[Um](Dm)
              }
            }))
          }
        }
        return Hm
      }(),
      ... function() {
        const mm = {};
        for (let Hm = 1; Hm <= dm.h; Hm++) {
          const Um = (0, dm.Yb)(Hm),
            xm = dm.j[Hm - 1],
            Am = [{
              block: Um,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const mm of dm.d)
            for (let Hm = 1; Hm <= xm; Hm++) {
              if ("southwest" === mm && 1 === Hm) continue;
              const {
                x: Um,
                z: xm
              } = dm.e[mm];
              Am.push({
                block: (0, dm.Vb)(mm, Hm),
                x: Um,
                y: Hm - 1,
                z: xm
              })
            }
          mm[Um] = {
            positions: Am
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
        for (const Hm in xm.k) {
          const {
            model: Um,
            meta: dm
          } = xm.k[Hm];
          if ("door" === Um && !Hm.includes("|") && !Hm.startsWith("_") && Hm === dm.rootName)
            for (let xm = 1; xm <= 4; xm++)
              for (const Um of [!1, !0]) {
                const dm = (0, Dm.k)(Hm, xm, Um);
                mm[dm] = {
                  positions: [{
                    block: dm,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, Dm.k)(`_${Hm} Top`, xm, Um),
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

    function Pm(mm) {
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

    function Lm(mm) {
      const Hm = (0, Am.Lb)(mm);
      return {
        [Hm]: {
          positions: [{
            block: Hm,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Hm} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Hm} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${Hm} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${Hm}|meta|rot2`]: {
          positions: [{
            block: `${Hm}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Hm} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Hm} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${Hm} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${Hm}|meta|rot3`]: {
          positions: [{
            block: `${Hm}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Hm} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Hm} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${Hm} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${Hm}|meta|rot4`]: {
          positions: [{
            block: `${Hm}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${Hm} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${Hm} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${Hm} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function Fm(mm) {
      const Hm = `_${mm} Back`,
        Um = `_${mm} Dish`;
      return {
        [mm]: {
          positions: [{
            block: mm,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: Hm,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Um,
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
            block: `${Hm}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Um}|meta|rot2`,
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
            block: `${Hm}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Um}|meta|rot3`,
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
            block: `${Hm}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Um}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function hm(mm) {
      const Hm = `Small ${mm} Pod`;
      return {
        [Hm]: {
          positions: [{
            block: Hm,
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
    for (const am in Bm) {
      for (const mm of Bm[am].positions)
        if (mm.id = xm.k[mm.block].id, am === mm.block && (0 !== mm.x || 0 !== mm.y || 0 !== mm.z)) throw new Error(`Multiblock "${am}" has main block "${mm.block}" at non-origin position (${mm.x}, ${mm.y}, ${mm.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Bm[xm.k[am].id] = Bm[am]
    }
    const bm = {};
    for (const am in Bm)
      for (const {
          block: mm,
          x: Hm,
          y: Um,
          z: dm
        }
        of Bm[am].positions) {
        const Am = {
          mainMultiblock: am,
          compX: Hm,
          compY: Um,
          compZ: dm
        };
        bm[mm] = Am, bm[xm.k[mm].id] = Am
      }
  },
  44815: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      f: () => xm
    });
    const dm = ["creative", "useCreativeInventory"];

    function xm(mm) {
      return Boolean(mm("creative")) || Boolean(mm("useCreativeInventory"))
    }
  },
  39667: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      i: () => Bm,
      m: () => Dm,
      o: () => xm,
      p: () => dm
    });
    const dm = {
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
      xm = "/textures/dayNight/sun.png",
      Am = "/textures/dayNight/moon.png",
      Dm = "/textures/dayNight/stars",
      Bm = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  46133: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      h: () => Am,
      k: () => Bm,
      l: () => Dm,
      o: () => Lm
    });
    const dm = 64,
      xm = 8e3,
      Am = 20,
      Dm = 10,
      Bm = 5e3,
      Pm = Bm + 3e3;

    function Lm(mm, Hm) {
      const Um = JSON.stringify(Hm);
      return 0 === mm.length || mm.length > dm || Um.length > xm ? (console.error(`Not sending game message ${JSON.stringify(mm.slice(0,dm))}: its type must be 1-${dm} characters and its data's JSON at most ${xm} (${Um.length})`), null) : {
        aB: mm,
        kB: Um
      }
    }
  },
  44803: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      g: () => Bm
    });
    var dm = Um(151),
      xm = Um(10554);
    const Am = new Set(xm.g),
      Dm = new Map;

    function Bm(mm, Hm) {
      let Um = Dm.get(Hm);
      void 0 === Um && (Um = new Map, Dm.set(Hm, Um));
      let xm = Um.get(mm);
      return void 0 === xm && (xm = `${mm}${(0,dm.m)(Hm)}`, Um.set(mm, xm)), xm
    }
  },
  54902: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm
    });
    const dm = {
      cL: 1,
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
  54936: (mm, Hm, Um) => {
    var dm = {
      "./bedwars/bedwarsClient": [66099, 191, 229, 144, 233, 10],
      "./bridgeBattle/bridgeBattleClient": [66215, 11],
      "./buildAFactory2/buildAFactory2Client": [66221, 104, 103, 105, 101, 230, 12],
      "./carDash/carDashClient": [66264, 105, 13],
      "./classic/classicClient": [66272, 14],
      "./classic/smp2/smp2Client": [66280, 15],
      "./clutch/clutchClient": [66300, 16],
      "./containmentBreach/containmentBreachClient": [66302, 17],
      "./cooking/cookingClient": [66426, 18],
      "./defusal/defusalClient": [66430, 19],
      "./frontline/frontlineClient": [66435, 104, 103, 105, 101, 20],
      "./goalRush/goalRushClient": [66462, 21],
      "./greenville/greenvilleClient": [66464, 180, 22],
      "./hideseek/hideseekClient": [66531, 23],
      "./luckyBedwars/luckyBedwarsClient": [66540, 191, 229, 144, 233, 24],
      "./murderMystery/murderMysteryClient": [66542, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [66544, 26],
      "./oneBlock/oneBlockClient": [66550, 27],
      "./plots/plotsClient": [66567, 230, 28],
      "./pvpCiv/pvpCivClient": [66638, 29],
      "./secretSanta/secretSantaClient": [66643, 30],
      "./shooting/shootingClient": [66664, 229, 144, 31],
      "./skyIslands/skyIslandsClient": [66670, 32],
      "./skyblock/skyblockClient": [66673, 104, 326, 133, 180, 33],
      "./snowballForts/snowballFortsClient": [66759, 229, 34],
      "./tsunami/tsunamiClient": [66765, 35]
    };

    function xm(mm) {
      if (!Um.o(dm, mm)) return Promise.resolve().then((() => {
        var Hm = new Error("Cannot find module '" + mm + "'");
        throw Hm.code = "MODULE_NOT_FOUND", Hm
      }));
      var Hm = dm[mm],
        xm = Hm[0];
      return Promise.all(Hm.slice(1).map(Um.e)).then((() => Um(xm)))
    }
    xm.keys = () => Object.keys(dm), xm.id = 54936, mm.exports = xm
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
export const id = 80;
export const ids = [80];
export const modules = {
  54036: (VV, GV, FV) => {
    var kV = {
      "./bedwars/bedwarsClient": [65240, 189, 224, 144, 228, 10],
      "./bridgeBattle/bridgeBattleClient": [65350, 11],
      "./buildAFactory2/buildAFactory2Client": [65352, 102, 101, 103, 99, 225, 12],
      "./carDash/carDashClient": [65403, 103, 13],
      "./classic/classicClient": [65406, 14],
      "./classic/smp2/smp2Client": [65414, 15],
      "./clutch/clutchClient": [65433, 16],
      "./containmentBreach/containmentBreachClient": [65442, 17],
      "./cooking/cookingClient": [65592, 18],
      "./defusal/defusalClient": [65601, 19],
      "./frontline/frontlineClient": [65606, 102, 101, 103, 99, 20],
      "./goalRush/goalRushClient": [65637, 21],
      "./greenville/greenvilleClient": [65641, 178, 22],
      "./hideseek/hideseekClient": [65731, 23],
      "./luckyBedwars/luckyBedwarsClient": [65734, 189, 224, 144, 228, 24],
      "./murderMystery/murderMysteryClient": [65736, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [65738, 26],
      "./oneBlock/oneBlockClient": [65742, 27],
      "./plots/plotsClient": [65759, 225, 28],
      "./pvpCiv/pvpCivClient": [65831, 29],
      "./secretSanta/secretSantaClient": [65840, 30],
      "./shooting/shootingClient": [65858, 224, 144, 31],
      "./skyIslands/skyIslandsClient": [65860, 32],
      "./skyblock/skyblockClient": [65866, 102, 320, 128, 178, 33],
      "./snowballForts/snowballFortsClient": [65956, 224, 34],
      "./tsunami/tsunamiClient": [65959, 35]
    };

    function iV(VV) {
      if (!FV.o(kV, VV)) return Promise.resolve().then((() => {
        var GV = new Error("Cannot find module '" + VV + "'");
        throw GV.code = "MODULE_NOT_FOUND", GV
      }));
      var GV = kV[VV],
        iV = GV[0];
      return Promise.all(GV.slice(1).map(FV.e)).then((() => FV(iV)))
    }
    iV.keys = () => Object.keys(kV), iV.id = 54036, VV.exports = iV
  },
  54032: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV,
      i: () => yV,
      j: () => RV,
      k: () => gV,
      l: () => jV
    });
    var kV = FV(931),
      iV = FV(3949),
      lV = FV(3315),
      fV = FV(448);
    const KV = Object.freeze({
      wearers: null,
      shownBand: kV.h,
      nearBand: kV.h
    });

    function yV() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function IV(VV) {
      for (const GV of iV.n) VV[GV] = 0
    }
    const dV = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let XV = 0,
      MV = 0;

    function LV(VV, GV) {
      var FV, kV;
      const iV = VV[GV];
      return void 0 !== iV && "default" !== (null !== (FV = null === (kV = (0, lV.f)(GV, iV)) || void 0 === kV ? void 0 : kV.cosmeticPack) && void 0 !== FV ? FV : "default")
    }

    function jV(VV, GV, FV, kV) {
      VV.players++, VV.aura += FV ? 1 : 0, VV.pet += kV ? 1 : 0, VV.cape += void 0 !== GV.cape && GV.cape !== fV.i ? 1 : 0, VV.other += LV(GV, "walk") || LV(GV, "hands") ? 1 : 0
    }

    function RV(VV, GV) {
      for (const FV of iV.n) dV[FV] += VV[FV];
      XV += GV, MV++
    }

    function eV(VV, GV, FV) {
      const kV = Math.round(VV),
        iV = GV.findIndex((VV => kV < VV));
      return FV[iV < 0 ? GV.length : iV]
    }

    function gV() {
      if (0 === MV) return KV;
      const VV = {
        wearers: iV.n.map((VV => dV[VV] / MV)),
        shownBand: eV(XV / MV, [1, 4, 12], kV.R),
        nearBand: eV(dV.players / MV, [2, 6, 16], kV.D)
      };
      return IV(dV), XV = 0, MV = 0, VV
    }
  },
  45281: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      i: () => fV
    });
    var kV = FV(162),
      iV = FV(39330);

    function lV(VV, GV) {
      return "pet" === VV || "aura" === VV ? (0, iV.e)(GV, VV) : null
    }

    function fV(VV, GV) {
      var FV, lV, fV;
      return null !== (FV = null !== (lV = (0, kV.d)(VV, GV)) && void 0 !== lV ? lV : null === (fV = (0, iV.g)(GV)) || void 0 === fV ? void 0 : fV.ownInFirstPerson) && void 0 !== FV && FV
    }
  },
  10221: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      g: () => lV
    });
    var kV = FV(10210);
    let iV = {
      open: async () => {
        throw new Error(kV.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function lV(VV) {
      iV = VV
    }

    function fV() {
      return iV
    }
  },
  54019: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      h: () => iV
    });
    const kV = new Map;

    function iV(VV, GV) {
      kV.set(VV, GV)
    }

    function lV(VV) {
      return VV ? kV.get(VV) : void 0
    }
  },
  10210: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => IV,
      g: () => dV,
      h: () => yV
    });
    var kV = FV(27);
    const iV = 1500,
      lV = 1e3,
      fV = {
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
      KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function yV(VV) {
      return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
    }

    function IV(VV) {
      kV.i.wX("hideBottomMessage", VV.text)
    }

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
      kV.i.wX("showBottomMessage", {
        message: VV.text,
        timeoutLength: FV,
        type: VV.type
      })
    }
  },
  41993: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      f: () => KV,
      j: () => IV,
      m: () => yV,
      o: () => wV
    });
    var kV = FV(479),
      iV = FV(2435),
      lV = FV(7867);
    class fV {
      constructor(VV, GV) {
        this.width = VV, this.capacity = GV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * GV)
      }
      push(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FV = this.data,
          kV = this.next * this.width;
        for (let iV = 0; iV < this.width; iV++) FV[kV + iV] = VV[GV + iV];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const FV = [],
          kV = (this.next - this.size + this.capacity) % this.capacity;
        for (let iV = 0; iV < this.size; iV++) {
          const lV = (kV + iV) % this.capacity * this.width;
          this.data[lV + VV] >= GV && FV.push(Array.from(this.data.subarray(lV, lV + this.width)))
        }
        return FV
      }
      lines() {
        return this.rows().map((VV => VV.join(",")))
      }
    }
    const KV = 16,
      yV = {
        idle: 0,
        tX: 1,
        XGV: 2,
        MGV: 3,
        Kj: 4
      },
      IV = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      dV = {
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
      XV = 12e3,
      MV = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      LV = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      jV = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      RV = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eV = ["nowMs", "change", "count"];

    function gV(VV) {
      return "js" === VV ? dV.jsClient : dV.wasmClient
    }
    class YV {
      constructor() {
        this.steps = new fV(KV, XV), this.events = new fV(LV.length, XV), this.frames = new fV(jV.length, XV), this.cameraSets = new fV(lV.t, 256), this.changes = new fV(eV.length, 256)
      }
    }
    const wV = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(LV.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(VV, GV) {
        this.startedClient = VV, this.startedAtMs = performance.now(), null !== this.rings ? this.change(gV(VV)) : GV && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(dV.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new YV, null !== this.startedClient && this.changeAt(this.startedAtMs, gV(this.startedClient), 1))
      }
      step(VV, GV) {
        var FV;
        VV[GV + 6] !== yV.Kj && (null === (FV = this.rings) || void 0 === FV || FV.steps.push(VV, GV))
      }
      cameraSet(VV, GV) {
        var FV;
        null === (FV = this.rings) || void 0 === FV || FV.cameraSets.push(VV, GV)
      }
      mouseMove(VV, GV) {
        const FV = this.rings;
        if (null === FV) return;
        const kV = this.sample;
        kV[0] = VV.timeStamp, kV[1] = performance.now(), kV[2] = VV.movementX, kV[3] = VV.movementY, kV[4] = GV ? 1 : 0, FV.events.push(kV)
      }
      frame(VV, GV, FV, kV) {
        const iV = this.rings;
        if (null === iV || kV === IV.none) return;
        const lV = this.sample;
        lV[0] = performance.now(), lV[1] = VV, lV[2] = GV, lV[3] = FV, lV[4] = kV, iV.frames.push(lV)
      }
      change(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), VV, GV)
      }
      changeAt(VV, GV, FV) {
        const kV = this.rings;
        if (null === kV) return;
        const iV = this.sample;
        iV[0] = VV, iV[1] = GV, iV[2] = FV, kV.changes.push(iV)
      }
      dumpText() {
        var VV, GV;
        const FV = this.rings;
        return [`look records (${this.startedClient}): ${MV.join(",")}`, ...null !== (VV = null === FV || void 0 === FV ? void 0 : FV.steps.lines()) && void 0 !== VV ? VV : [], `mousemove events: ${LV.join(",")}`, ...null !== (GV = null === FV || void 0 === FV ? void 0 : FV.events.lines()) && void 0 !== GV ? GV : []].join("\n")
      }
      toJson(VV, GV) {
        var FV;
        const iV = VV - 6e4,
          lV = this.rings,
          fV = function(VV, GV) {
            var FV;
            let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const lV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.rows(kV, iV)) && void 0 !== FV ? FV : [];
            return {
              columns: GV,
              fromMs: 0 === lV.length ? null : lV[0][kV],
              rows: lV
            }
          };
        return {
          version: kV.e,
          client: null !== (FV = this.startedClient) && void 0 !== FV ? FV : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: VV,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          kj: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...GV,
          outcomes: yV,
          frameKinds: IV,
          changes: dV,
          lookSteps: fV(null === lV || void 0 === lV ? void 0 : lV.steps, MV),
          mouseMoves: fV(null === lV || void 0 === lV ? void 0 : lV.events, LV, 1),
          frames: fV(null === lV || void 0 === lV ? void 0 : lV.frames, jV),
          cameraSets: fV(null === lV || void 0 === lV ? void 0 : lV.cameraSets, RV),
          pageChanges: fV(null === lV || void 0 === lV ? void 0 : lV.changes, eV)
        }
      }
      save(VV) {
        const GV = JSON.stringify(this.toJson(performance.now(), VV));
        (0, iV.c)(new Blob([GV], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45272: (VV, GV, FV) => {
    function kV(VV) {
      switch (VV.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    FV.d(GV, {
      c: () => lV,
      g: () => fV,
      j: () => iV,
      n: () => kV
    });
    const iV = 8,
      lV = 4,
      fV = 3
  },
  54027: (VV, GV, FV) => {
    function kV(VV, GV) {
      return GV < 0 || VV < GV ? VV : VV - GV
    }
    FV.d(GV, {
      e: () => kV
    })
  },
  13166: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(21),
      iV = FV(1184),
      lV = FV(116);

    function fV() {
      const VV = kV.e.get("clientEscMenuOptions");
      return kV.e.get("isTouchScreen") || (0, lV.isMobile)() ? (0, iV.t)(VV) : VV.mouseSensitivity
    }
  },
  13022: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      g: () => fV,
      j: () => KV,
      n: () => yV
    });
    var kV = FV(27);
    const iV = "touchSprintChanged";
    let lV = !0;

    function fV() {
      return lV
    }

    function KV(VV) {
      VV !== lV && (lV = VV, kV.i.wX(iV, VV))
    }

    function yV(VV, GV) {
      return null !== VV && null !== GV && VV > GV
    }
  },
  54010: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => iV
    });
    const kV = ["recording", "freecam", "keyframe"];

    function iV() {
      const VV = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(VV[1]) << 32n | BigInt(VV[0])
    }
  },
  43963: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV,
      f: () => yV,
      g: () => KV
    });
    var kV = FV(1634),
      iV = FV(43945);
    const lV = new TextDecoder,
      fV = new TextEncoder;

    function KV(VV, GV) {
      const FV = VV.queries.entityName(GV);
      if (FV === iV.Ec) return;
      const fV = VV.memoryData(VV.scratch(), 4 + FV, 4, "entity_name's answer");
      if (!fV) return;
      const KV = fV.getUint32(0, !0),
        yV = lV.decode(new Uint8Array(fV.buffer, fV.byteOffset + 4, FV));
      return (0, kV.d)(yV, !1, KV === iV.Hd ? null : KV)
    }

    function yV(VV, GV, FV) {
      const kV = fV.encode(FV);
      if (kV.length > iV.Fb) return !1;
      const lV = VV.memoryView(Uint8Array, VV.scratch(), kV.length, "has_effect's name");
      return !!lV && (lV.set(kV), 1 === VV.queries.hasEffect(GV, kV.length))
    }

    function IV(VV, GV, FV, kV) {
      const fV = VV.queries.blockData(GV, FV, kV);
      if (fV === iV.Ec) return;
      const KV = VV.memoryView(Uint8Array, VV.scratch(), fV, "block_data's answer");
      return KV ? JSON.parse(lV.decode(KV)) : void 0
    }
  },
  39182: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      e: () => yV
    });
    var kV = FV(21);
    const iV = 24,
      lV = "farNametags",
      fV = 1e5;

    function KV() {
      var VV;
      return null === (VV = kV.e.get("showDistantNametags")) || void 0 === VV || VV
    }

    function yV() {
      var VV;
      return null !== (VV = function() {
        const VV = new URLSearchParams(window.location.search).get(lV),
          GV = null === VV || "" === VV ? NaN : Number(VV);
        return Number.isFinite(GV) && GV >= 0 ? Math.min(GV, fV) : null
      }()) && void 0 !== VV ? VV : KV() ? 0 : iV
    }
  },
  45263: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      blockIdOf: () => jj,
      clearWasmCameraScreen: () => pK,
      creativeItemIds: () => gf.creativeItemIds,
      decodeMapSettings: () => gj,
      drainTextRerasters: () => cX.b,
      enchantmentPerksOf: () => gf.enchantmentPerksOf,
      endGameHost: () => aj,
      followCursorAim: () => ej,
      followMenuPrefs: () => By,
      loadAudio: () => qj,
      loadClientGame: () => tj,
      loadTextIcons: () => cX.f,
      rasterText: () => TX.d,
      readBoardToEdit: () => Lj,
      readDrawCensus: () => Yj.g,
      reloadTextImages: () => cX.j,
      setTextHost: () => cX.m,
      setTextLocalPlayer: () => cX.n,
      showInCreativeInvenOf: () => gf.showInCreativeInvenOf,
      startGameHost: () => pj,
      startShellAnalytics: () => DL,
      startSkyFeed: () => yM,
      textChanged: () => cX.r,
      warmText: () => TX.i,
      wasmCameraScreen: () => cK,
      watchTouchWalkKeys: () => sL
    });
    var kV = FV(89),
      iV = (FV(42147), FV(1422)),
      lV = FV(42468),
      fV = FV(169);
    const KV = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var yV = FV(27),
      IV = FV(6416),
      dV = FV(42459),
      XV = FV(1690),
      MV = FV(460),
      LV = FV(176),
      jV = FV(463);
    const RV = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...jV.p.map((VV => `${VV} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...LV.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var eV = FV(7861),
      gV = FV(41782),
      YV = FV(43945);
    const wV = YV.Ib / 4,
      oV = YV.q.PlaySound,
      OV = YV.q.SoundReset,
      tV = eV.kb.ReplayFailed,
      qV = eV.kb.RecorderEvent;
    class AV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = VV, this.memory = GV, this.audio = FV, this.serverIds = new Int32Array(256).fill(YV.Uc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(YV.w.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new YV.bb(VV, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.iVV(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(VV, GV) {
        const FV = this.eventView();
        return new Uint8Array(FV.buffer, FV.byteOffset + VV, GV)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return YV.w.localId(this.apiView, 0)
      }
      localDeaths() {
        return YV.w.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const VV = this.apiView,
          GV = YV.w.entRenderPtr(VV, 0),
          FV = YV.w.entVisPtr(VV, 0),
          kV = YV.w.entCapacity(VV, 0);
        if (GV !== this.renderPtr || FV !== this.visPtr || kV !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = GV, this.visPtr = FV, this.capacity = kV, this.renderBuffer = this.buffer;
          const VV = this.memoryView(Float32Array, GV, kV * wV, "the render array"),
            iV = this.memoryView(Uint8Array, FV, kV, "the visibility array");
          this.renderCapacity = VV && iV ? kV : 0, this.render = VV && iV ? VV : new Float32Array(0), this.vis = VV && iV ? iV : new Uint8Array(0)
        }
      }
      memoryView(VV, GV, FV, kV) {
        try {
          return (0, gV.r)(VV, this.memory().buffer, GV, FV, kV)
        } catch (iV) {
          return this.keepCorruption(iV), null
        }
      }
      memoryData(VV, GV, FV, kV) {
        try {
          return (0, gV.h)(this.memory().buffer, VV, GV, FV, kV)
        } catch (iV) {
          return this.keepCorruption(iV), null
        }
      }
      scratchData(VV, GV) {
        const FV = this.scratch(),
          kV = this.scratchView;
        return (null === kV || void 0 === kV ? void 0 : kV.buffer) === this.memory().buffer && kV.byteOffset === FV && kV.byteLength >= VV ? kV : (this.scratchView = this.memoryData(FV, VV, 8, GV), this.scratchView)
      }
      reportCorruption(VV) {
        this.keepCorruption(new gV.d(VV))
      }
      keepCorruption(VV) {
        if (!(VV instanceof gV.d)) throw VV;
        this.corruption ??= VV
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(VV, GV, FV) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: kV,
          len: iV
        } = VV;
        this.eventsPtr = kV, this.eventsLen = iV, this.eventsBuffer = null;
        const lV = this.eventView();
        for (let IV = 0; IV < iV;) {
          const VV = lV.getUint32(IV, !0),
            FV = 65535 & VV,
            kV = VV >>> 16,
            iV = IV + eV.hb;
          if (FV === YV.q.EntitySpawned) {
            var fV;
            if (kV !== YV.Lb.BYTES) throw BV(FV, IV, kV);
            const VV = YV.Lb.serverId(lV, iV);
            this.spawned(VV, YV.Lb.index(lV, iV), YV.Lb.kind(lV, iV)), null === (fV = GV.entityAdded) || void 0 === fV || fV.call(GV, VV)
          } else if ((FV === YV.q.ChunkSlot || FV === YV.q.EntityInfoChanged) && !(0, YV.ce)(FV, lV, iV, kV, GV)) throw BV(FV, IV, kV);
          IV = iV + (0, eV.Ie)(kV)
        }
        try {
          var KV;
          null === (KV = GV.afterPrescan) || void 0 === KV || KV.call(GV), this.throwCorruption(), !FV() && this.dispatch(VV, GV, FV) && (this.throwCorruption(), this.applyListener(), void 0 !== VV.afterWalkMs && (VV.afterWalkMs = performance.now()), GV.afterWalk(VV.kind)), this.throwCorruption()
        } catch (yV) {
          throw yV instanceof gV.d && (this.corruption ??= yV), yV
        } finally {
          FV() || null !== this.corruption || this.applyDespawns(iV, GV)
        }
      }
      applyDespawns(VV, GV) {
        const FV = this.eventView();
        for (let iV = 0; iV < VV;) {
          const VV = FV.getUint32(iV, !0),
            lV = iV + eV.hb;
          if ((65535 & VV) === YV.q.EntityDespawned && VV >>> 16 === YV.Lb.BYTES) {
            const VV = YV.Lb.serverId(FV, lV);
            var kV;
            if (this.despawned(VV, YV.Lb.index(FV, lV))) null === (kV = GV.entityRemoved) || void 0 === kV || kV.call(GV, VV)
          }
          iV = lV + (0, eV.Ie)(VV >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(VV, GV, FV) {
        const {
          len: kV,
          net: iV,
          netOffsets: lV
        } = VV;
        let fV = this.eventView(),
          KV = 0;
        const yV = GV.netBatch;
        for (let AV = 0; AV < kV;) {
          const VV = fV.getUint32(AV, !0),
            TV = 65535 & VV,
            cV = VV >>> 16,
            pV = AV + eV.hb,
            mV = KV < iV.length && lV[KV] === AV;
          if (mV && null !== yV && void 0 !== yV && yV.joins(iV[KV])) {
            const VV = KV;
            let IV = pV + (0, eV.Ie)(cV);
            for (KV++; IV < kV && KV < iV.length && lV[KV] === IV && yV.joins(iV[KV]);) IV += eV.hb + (0, eV.Ie)(fV.getUint32(IV, !0) >>> 16), KV++;
            const dV = KV;
            if (yV.run((() => {
                for (let kV = VV; kV < dV && !FV(); kV++) GV.netEvent(iV[kV])
              })), FV()) return !1;
            fV = this.eventView(), AV = IV;
            continue
          }
          let DV = !1;
          if (mV) GV.netEvent(iV[KV]), KV++, DV = !0;
          else if (TV === eV.kb.LocalPlayerBound) {
            var IV;
            if (cV !== eV.Vb) throw BV(TV, AV, cV);
            null === (IV = GV.localPlayerBound) || void 0 === IV || IV.call(GV, fV.getInt32(pV, !0)), DV = !0
          } else if (TV === eV.kb.LocalHurt) {
            var dV;
            if (cV !== eV.Ub) throw BV(TV, AV, cV);
            null === (dV = GV.localHurt) || void 0 === dV || dV.call(GV, fV.getInt32(pV, !0), fV.getFloat32(pV + 4, !0), fV.getUint32(pV + 8, !0)), DV = !0
          } else if (TV === eV.kb.AttackHit) {
            var XV;
            if (cV !== eV.l) throw BV(TV, AV, cV);
            const VV = fV.getFloat32(pV, !0),
              FV = fV.getFloat32(pV + 4, !0),
              kV = fV.getFloat32(pV + 8, !0),
              iV = fV.getUint32(pV + 12, !0);
            null === (XV = GV.attackHit) || void 0 === XV || XV.call(GV, VV, FV, kV, 0 !== (iV & eV.B.Crit), 0 !== (iV & eV.B.HitSelf))
          } else if (TV === eV.kb.PhysicsType) {
            var MV;
            if (cV !== eV.qc) throw BV(TV, AV, cV);
            null === (MV = GV.physicsType) || void 0 === MV || MV.call(GV, fV.getUint32(pV, !0), fV.getInt32(pV + 4, !0)), DV = !0
          } else if (TV === eV.kb.VehicleEffect) {
            var LV;
            const VV = aV(fV, pV, cV);
            if (null === VV) throw BV(TV, AV, cV);
            null === (LV = GV.vehicleEffect) || void 0 === LV || LV.call(GV, VV.op, VV.name, VV.icon, VV.level, VV.durationMs), DV = !0
          } else if (TV === eV.kb.ZoomChanged) {
            var jV;
            if (cV !== eV.le) throw BV(TV, AV, cV);
            null === (jV = GV.zoomChanged) || void 0 === jV || jV.call(GV, fV.getFloat32(pV, !0), fV.getUint8(pV + 4)), DV = !0
          } else if (TV === eV.kb.ZoomDisabled) {
            var RV;
            if (0 !== cV) throw BV(TV, AV, cV);
            null === (RV = GV.zoomDisabled) || void 0 === RV || RV.call(GV), DV = !0
          } else if (TV === eV.kb.BhopDisabled) {
            var gV;
            if (0 !== cV) throw BV(TV, AV, cV);
            null === (gV = GV.bhopDisabled) || void 0 === gV || gV.call(GV), DV = !0
          } else if (TV === eV.kb.GameCamera) {
            var wV;
            null === (wV = GV.gameCamera) || void 0 === wV || wV.call(GV, new Uint8Array(fV.buffer, fV.byteOffset + pV, cV).slice()), DV = !0
          } else if (TV === YV.q.ChunkSlot || TV === YV.q.EntityInfoChanged);
          else if (TV >= oV && TV <= OV) {
            if (this.audio && !this.audio.onAudioEvent(TV, fV, pV, cV)) throw BV(TV, AV, cV)
          } else if (TV >= tV && TV <= qV) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(TV, fV, pV, cV)) throw BV(TV, AV, cV);
              DV = !0
            }
          } else if (TV >= YV.dd && TV <= YV.fd && TV !== eV.kb.EnvLighting) {
            if (!(0, YV.ce)(TV, fV, pV, cV, GV)) throw BV(TV, AV, cV);
            DV = !0
          }
          if (DV) {
            if (FV()) return !1;
            fV = this.eventView()
          }
          AV = pV + (0, eV.Ie)(cV)
        }
        return !FV()
      }
      applyListener() {
        var VV;
        if (!this.audio) return;
        const GV = YV.w.audioViewPtr(this.apiView, 0),
          FV = this.memory().buffer;
        let kV = this.audioView;
        (null === (VV = kV) || void 0 === VV ? void 0 : VV.buffer) === FV && kV.byteOffset === GV || (kV = (0, gV.h)(FV, GV, YV.z.BYTES, 8, "the audio view"), this.audioView = kV), kV && this.audio.applyListener(kV)
      }
      indexOf(VV) {
        return this.indexById.get("number" === typeof VV ? VV : +VV)
      }
      isLocal(VV) {
        return VV !== YV.Uc && VV === YV.w.localId(this.apiView, 0)
      }
      Yq(VV) {
        const GV = [0, 0, 0];
        return this.readPosition("number" === typeof VV ? VV : +VV, GV) ? GV : null
      }
      readPosition(VV, GV) {
        const FV = this.apiView;
        if (void 0 !== this.indexById.get(VV) && this.isLocal(VV)) {
          for (let VV = 0; VV < 3; VV++) GV[VV] = YV.w.localPos(FV, 0, VV);
          return !0
        }
        return this.readDrawnPosition(VV, GV)
      }
      readDrawnPosition(VV, GV) {
        const FV = this.apiView,
          kV = this.indexById.get(VV);
        if (void 0 === kV || kV >= this.renderCapacity) return GV[0] = GV[1] = GV[2] = NaN, !1;
        const iV = kV * wV;
        for (let lV = 0; lV < 3; lV++) GV[lV] = this.render[iV + lV] + YV.w.origin(FV, 0, lV);
        return !0
      }
      checkValid(VV) {
        return void 0 !== this.indexOf(VV)
      }
      isAlive(VV) {
        const GV = this.indexOf(VV);
        if (void 0 === GV) return null;
        if (this.ensureViews(), GV >= this.renderCapacity) return null;
        const FV = this.vis[GV];
        return 0 === FV ? null : 0 !== (FV & YV._d.Alive)
      }
      getEntityType(VV) {
        const GV = this.indexOf(VV);
        return void 0 === GV ? this.isLocal("number" === typeof VV ? VV : +VV) ? "Player" : null : cV(this.kinds[GV])
      }
      spawned(VV, GV, FV) {
        if (GV >= 1048576) throw new gV.d(`entity ${VV} spawned at index ${GV}`);
        this.ensureIndex(GV), this.serverIds[GV] === VV && null !== this.idStr[GV] || (this.idStr[GV] = String(VV)), this.serverIds[GV] = VV, this.kinds[GV] = FV, this.indexById.set(VV, GV)
      }
      despawned(VV, GV) {
        let FV = !1;
        return this.indexById.get(VV) === GV && (this.indexById.delete(VV), FV = !0), GV < this.serverIds.length && this.serverIds[GV] === VV && (this.serverIds[GV] = YV.Uc, this.kinds[GV] = 0, this.idStr[GV] = null), FV
      }
      ensureIndex(VV) {
        const GV = this.serverIds.length;
        if (VV < GV) return;
        let FV = 2 * GV;
        for (; FV <= VV;) FV *= 2;
        const kV = new Int32Array(FV).fill(YV.Uc);
        kV.set(this.serverIds), this.serverIds = kV;
        const iV = new Uint16Array(FV);
        iV.set(this.kinds), this.kinds = iV;
        for (let lV = GV; lV < FV; lV++) this.idStr.push(null)
      }
      eventView() {
        const VV = this.memory().buffer;
        return VV !== this.eventsBuffer && (this.eventsBuffer = VV, this.events = new DataView(VV, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const VV = this.memory().buffer;
        this.buffer = VV, this.viewPtr < 0 && (this.viewPtr = this.core.FQ()), this.view = new DataView(VV, this.viewPtr, YV.w.BYTES), this.rereadDirectory()
      }
    }

    function TV(VV) {
      return VV >>> YV.e === YV.t.Item
    }

    function cV(VV) {
      var GV, FV;
      const kV = VV & YV.h;
      switch (VV >>> YV.e) {
        case YV.t.Lifeform:
          return null !== (GV = MV.g[kV]) && void 0 !== GV ? GV : null;
        case YV.t.Throwable:
          return null !== (FV = RV[kV]) && void 0 !== FV ? FV : null;
        case YV.t.Mesh:
          return "Mesh";
        case YV.t.Audio:
          return "AudioEntity";
        case YV.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const pV = new TextDecoder;

    function aV(VV, GV, FV) {
      if (FV < eV.Pd.HEAD_BYTES) return null;
      const kV = VV.getUint32(GV, !0),
        iV = VV.getUint32(GV + 20, !0),
        lV = VV.getUint32(GV + 24, !0),
        fV = eV.Pd.HEAD_BYTES + (0, eV.Ie)(iV);
      if (kV !== eV.Pd.UPDATE && kV !== eV.Pd.REMOVE || iV > FV || fV + lV > FV) return null;
      const KV = (FV, kV) => pV.decode(new Uint8Array(VV.buffer, VV.byteOffset + GV + FV, kV)),
        yV = VV.getFloat64(GV + 12, !0);
      return {
        op: kV,
        level: VV.getFloat64(GV + 4, !0),
        durationMs: Number.isNaN(yV) ? null : yV,
        name: KV(eV.Pd.HEAD_BYTES, iV),
        icon: KV(fV, lV)
      }
    }

    function BV(VV, GV, FV) {
      return new gV.d(`event ${VV} at ${GV} of ${FV} bytes`)
    }
    var mV = FV(42628),
      DV = FV(786),
      CV = FV(44028);
    var UV = FV(38981),
      JV = FV(42489),
      EV = FV(2664),
      uV = FV(12828),
      rV = FV(44296),
      ZV = FV(2603),
      WV = FV(42383);
    const vV = ["linear", "easeIn", "easeOut", "easeInOut"],
      SV = ["feet", "eye"],
      PV = ["movement", "camera", "cursor"],
      HV = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function nV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (VV === GV || Number.isNaN(VV) && Number.isNaN(GV)) return !0;
      if ("object" !== typeof VV || "object" !== typeof GV || null === VV || null === GV || Array.isArray(VV) !== Array.isArray(GV)) return !1;
      const kV = VV,
        iV = GV;
      for (const lV of new Set([...Object.keys(kV), ...Object.keys(iV)]))
        if (!FV.includes(lV) && !nV(kV[lV], iV[lV])) return !1;
      return !0
    }
    const xV = 1e4,
      sV = 10,
      NV = 120,
      zV = 128,
      bV = 5e3,
      hV = 1e4,
      QV = 5e3,
      VG = 200,
      GG = 333,
      FG = 180,
      kG = 64,
      iG = 6e5,
      lG = 64,
      fG = 128,
      KG = 360,
      yG = 90,
      IG = 1e6,
      dG = 1e-6,
      XG = -1,
      MG = 2,
      LG = "#000000";
    var jG = FV(42668);

    function RG(VV, GV, FV, kV) {
      if (!(kV > 0)) return GV;
      const iV = GV > VV ? Math.min(GV, VV + FV / kV) : Math.max(GV, VV - FV / kV);
      return Math.abs(GV - iV) < 1e-9 ? GV : iV
    }
    class eG {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.KJ = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: LG,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(VV) {
        !this.isGoingOut() && this.sinceTurnMs < GG ? this.waiting = {
          turn: "out",
          transition: VV
        } : (this.waiting = null, this.startOut(VV))
      }
      fadeIn(VV) {
        this.isGoingOut() ? this.sinceTurnMs < GG ? this.waiting = {
          turn: "in",
          minMs: VV
        } : (this.waiting = null, this.startIn(VV)) : this.waiting = null
      }
      advance(VV) {
        const GV = this.waiting;
        if (null === GV) return this.step(VV);
        const FV = GG - this.sinceTurnMs;
        if (FV > VV) return this.step(VV);
        const kV = this.step(FV);
        return this.waiting = null, "out" === GV.turn ? this.startOut(GV.transition) : this.startIn(GV.minMs), this.step(VV - FV) || kV
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(VV) {
        ("in" === this.phase || null === this.phase && this.clearMs < GG) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = VV.colour), this.outMs = VV.outMs, this.holdMs = VV.holdMs, this.inMs = VV.inMs
      }
      startIn(VV) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(VV, this.inMs)
      }
      step(VV) {
        const GV = this.screen;
        this.sinceTurnMs += VV, null === this.phase && (this.clearMs += VV);
        let FV = !1,
          kV = VV;
        if ("out" === this.phase) {
          const iV = (1 - GV.alpha) * this.outMs;
          if (GV.alpha = RG(GV.alpha, 1, VV, this.outMs), GV.alpha < 1) return !1;
          this.phase = "hold", this.KJ = 0, kV = Math.max(0, VV - iV), FV = !0
        }
        let iV = VV;
        if ("hold" === this.phase) {
          this.KJ += kV;
          const VV = Math.min(this.KJ - this.holdMs, this.sinceTurnMs - GG);
          if (VV < 0 || FV) return FV;
          this.phase = "in", this.sinceTurnMs = VV, iV = VV
        }
        return "in" === this.phase && (GV.alpha = RG(GV.alpha, 0, iV, this.inMs), GV.alpha <= 0 && (this.phase = null, this.clearMs = 0)), FV
      }
    }
    const gG = {
      WU: 0,
      PU: 0
    };

    function YG(VV, GV) {
      return GV[0] = VV[0], GV[1] = VV[1], GV[2] = VV[2], GV
    }

    function wG(VV, GV) {
      return YG(VV.position, GV.position), GV.heading = VV.heading, GV.pitch = VV.pitch, GV.fov = VV.fov, GV
    }

    function oG(VV, GV) {
      return Array.isArray(VV) && VV.length === GV && VV.every(Number.isFinite)
    }

    function OG(VV) {
      return oG(VV.position, 3) && Number.isFinite(VV.heading) && Number.isFinite(VV.pitch) && Number.isFinite(VV.fov)
    }
    const tG = vV,
      qG = PV,
      AG = SV;

    function TG(VV, GV, FV, kV) {
      return Number.isFinite(VV) ? Math.min(FV, Math.max(GV, VV)) : kV
    }

    function cG(VV, GV, FV) {
      return void 0 !== VV && Number.isFinite(VV) ? Math.min(FV, Math.max(GV, VV)) : void 0
    }

    function pG(VV) {
      const GV = IG;
      return [Math.min(GV, Math.max(-GV, VV[0])), Math.min(GV, Math.max(-GV, VV[1])), Math.min(GV, Math.max(-GV, VV[2]))]
    }

    function aG(VV) {
      return "string" === typeof VV ? VV : oG(VV, 3) ? pG(VV) : void 0
    }
    const BG = new RegExp("^-[1-9][0-9]*$");

    function mG(VV) {
      return "string" === typeof VV && BG.test(VV)
    }

    function DG(VV) {
      const GV = [];
      if (!Array.isArray(VV)) return GV;
      for (const FV of VV.slice(0, lG)) {
        const VV = aG(FV);
        void 0 === VV || "string" === typeof VV && !mG(VV) || GV.push(VV)
      }
      return GV
    }

    function CG(VV) {
      if (!oG(VV, 3)) return;
      const GV = Math.max(Math.abs(VV[0]), Math.abs(VV[1]), Math.abs(VV[2])),
        FV = Math.hypot(VV[0] / GV, VV[1] / GV, VV[2] / GV);
      return 0 === GV || GV * FV < dG ? void 0 : [VV[0] / GV / FV, VV[1] / GV / FV, VV[2] / GV / FV]
    }

    function UG(VV) {
      if (void 0 !== VV) return "string" === typeof VV ? tG.includes(VV) ? VV : void 0 : oG(VV, 4) ? [TG(VV[0], 0, 1, 0), TG(VV[1], XG, MG, 0), TG(VV[2], 0, 1, 1), TG(VV[3], XG, MG, 1)] : "linear"
    }

    function JG(VV) {
      if (VV) return {
        maxYaw: TG(VV.maxYaw, 0, FG, 0),
        maxPitch: TG(VV.maxPitch, 0, FG, 0),
        returnMs: cG(VV.returnMs, 0, hV)
      }
    }
    const EG = new RegExp("^#[0-9a-fA-F]{6}$");

    function uG(VV) {
      var GV;
      if ("object" !== typeof VV || null === VV) return;
      const FV = QV,
        kV = VG;
      return {
        colour: "string" === typeof VV.colour && EG.test(VV.colour) ? VV.colour : LG,
        outMs: TG(VV.outMs, kV, FV, kV),
        holdMs: TG(null !== (GV = VV.holdMs) && void 0 !== GV ? GV : 0, 0, FV, 0),
        inMs: TG(VV.inMs, kV, FV, kV)
      }
    }

    function rG(VV) {
      return !0 === VV || void 0
    }

    function ZG(VV) {
      if ("object" !== typeof VV || null === VV) return !1;
      const GV = VV.lookAt;
      return Number.isFinite(VV.timeMs) && oG(VV.position, 3) && (void 0 === GV || "string" === typeof GV || oG(GV, 3))
    }

    function WG(VV) {
      return {
        ...VV,
        timeMs: TG(VV.timeMs, 0, iG, 0),
        position: pG(VV.position),
        lookAt: aG(VV.lookAt),
        lookDirection: CG(VV.lookDirection),
        fov: cG(VV.fov, sV, NV),
        easing: UG(VV.easing)
      }
    }

    function vG(VV) {
      const GV = [];
      if (!Array.isArray(VV)) return GV;
      for (const FV of VV.slice(0, kG)) {
        if (!ZG(FV)) continue;
        const VV = WG(FV);
        (0 === GV.length || VV.timeMs > GV[GV.length - 1].timeMs) && GV.push(VV)
      }
      return GV
    }
    var SG = FV(42677),
      PG = FV(42234);

    function HG(VV, GV) {
      for (let FV = 0; FV < GV.length; FV++) GV[FV] = VV[FV]
    }

    function nG(VV, GV) {
      var FV;
      return null !== (FV = VV.fov) && void 0 !== FV ? FV : GV.getDefaultFov()
    }

    function xG(VV, GV, FV, kV, iV) {
      const lV = 2 / kV,
        fV = Math.exp(-lV * iV);
      for (let KV = 0; KV < VV.length; KV++) {
        const kV = VV[KV] - FV[KV],
          yV = (GV[KV] + lV * kV) * iV;
        VV[KV] = FV[KV] + (kV + yV) * fV, GV[KV] = (GV[KV] - lV * yV) * fV
      }
    }
    class sG {
      constructor(VV, GV, FV, kV) {
        var iV, lV, fV, KV, yV;
        this.settings = VV, this.sX = GV, this.targets = FV, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.eC = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, WV.p)((0, ZV.k)(null !== (iV = VV.viewHeading) && void 0 !== iV ? iV : 0)),
          pitch: (0, WV.j)((0, ZV.k)(null !== (lV = VV.viewElevation) && void 0 !== lV ? lV : 45))
        }, this.closestDistance = null !== (fV = VV.closestDistance) && void 0 !== fV ? fV : Math.min(6, null !== (KV = VV.furthestDistance) && void 0 !== KV ? KV : 1 / 0), this.furthestDistance = null !== (yV = VV.furthestDistance) && void 0 !== yV ? yV : Math.max(64, this.closestDistance);
        const IV = (0, WV.h)(this.base.heading, this.base.pitch, this.forward),
          dV = kV.position,
          XV = this.closestDistance;
        this.goal = [dV[0] + IV[0] * XV, dV[1] + IV[1] * XV, dV[2] + IV[2] * XV, XV, this.base.heading, this.base.pitch]
      }
      update(VV, GV, FV) {
        var kV, iV;
        this.placeGoal(null !== (kV = this.settings.fov) && void 0 !== kV ? kV : this.sX.getBaseFov()), this.goal[4] = (0, WV.x)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const lV = null !== (iV = this.settings.smoothMs) && void 0 !== iV ? iV : 400;
        !this.started || lV < 1 ? (HG(this.goal, this.smoothed), this.eC.fill(0), this.started = !0) : xG(this.smoothed, this.eC, this.goal, lV, VV), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, WV.j)(this.smoothed[5]), GV.apply(this.angles, FV);
        const fV = (0, WV.h)(FV.heading, FV.pitch, this.forward);
        for (let KV = 0; KV < 3; KV++) FV.position[KV] = this.smoothed[KV] - fV[KV] * this.smoothed[3];
        FV.fov = nG(this.settings, this.sX)
      }
      continueFrom(VV) {
        VV instanceof sG && (HG(VV.goal, this.goal), HG(VV.smoothed, this.smoothed), HG(VV.eC, this.eC), this.framedTargets = VV.framedTargets, this.started = VV.started)
      }
      reset() {
        this.eC.fill(0), this.started = !1
      }
      placeGoal(VV) {
        var GV;
        let FV = 0;
        for (const IV of this.settings.targets) {
          const VV = this.targets.currentAimPoint(IV);
          VV && YG(VV, this.pointAt(FV++))
        }
        if (FV > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const VV = this.targets.aimPoint(this.sX.localPlayerId);
          VV && YG(VV, this.pointAt(FV++))
        }
        const kV = this.goal;
        if (0 === FV) return void(kV[3] = this.withinDistances(kV[3]));
        for (let IV = 0; IV < 3; IV++) {
          let VV = 1 / 0,
            GV = -1 / 0;
          for (let kV = 0; kV < FV; kV++) VV = Math.min(VV, this.points[kV][IV]), GV = Math.max(GV, this.points[kV][IV]);
          kV[IV] = (VV + GV) / 2
        }
        let iV = 0;
        for (let IV = 0; IV < FV; IV++) {
          const VV = this.points[IV];
          iV = Math.max(iV, Math.hypot(VV[0] - kV[0], VV[1] - kV[1], VV[2] - kV[2]))
        }
        const lV = Math.tan((0, ZV.k)(VV) / 2),
          fV = Math.atan(lV * (!0 === this.settings.letterbox ? PG.d : 1)),
          KV = Math.atan(lV * this.sX.getAspectRatio()),
          yV = (iV + (null !== (GV = this.settings.padding) && void 0 !== GV ? GV : 2)) / Math.sin(Math.min(fV, KV));
        kV[3] = this.withinDistances(yV)
      }
      withinDistances(VV) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, VV))
      }
      pointAt(VV) {
        return VV === this.points.length && this.points.push([0, 0, 0]), this.points[VV]
      }
    }
    class NG {
      constructor(VV) {
        this.limits = VV, this.yawOffset = 0, this.pitchOffset = 0, this.kE = 0, this.pointedAt = null
      }
      continueFrom(VV) {
        this.limits && (this.yawOffset = VV.yawOffset, this.pitchOffset = VV.pitchOffset, this.kE = VV.kE)
      }
      update(VV, GV) {
        const FV = this.limits;
        if (!FV) return;
        const kV = Number.isFinite(GV.WU) ? GV.WU : 0,
          iV = Number.isFinite(GV.PU) ? GV.PU : 0;
        if (GV.pointedAt) this.kE = 0, this.pointedAt = {
          heading: GV.pointedAt.heading,
          pitch: GV.pointedAt.pitch
        };
        else if (0 !== kV || 0 !== iV) this.kE = 0, this.yawOffset += kV, this.pitchOffset += iV;
        else {
          const GV = Math.max(0, this.kE + VV - 200) - Math.max(0, this.kE - 200);
          if (this.kE += VV, void 0 !== FV.returnMs && GV > 0) {
            const VV = FV.returnMs > 0 ? Math.exp(-3 * GV / FV.returnMs) : 0;
            this.yawOffset *= VV, this.pitchOffset *= VV
          }
        }
        this.clampOffsets(FV)
      }
      clampOffsets(VV) {
        if (VV.maxYaw >= 180) this.yawOffset = (0, WV.t)(0, this.yawOffset);
        else {
          const GV = (0, ZV.k)(VV.maxYaw);
          this.yawOffset = Math.max(-GV, Math.min(GV, this.yawOffset))
        }
        const GV = (0, ZV.k)(VV.maxPitch);
        this.pitchOffset = Math.max(-GV, Math.min(GV, this.pitchOffset))
      }
      apply(VV, GV) {
        this.pointedAt && this.limits && (this.yawOffset = (0, WV.t)(VV.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - VV.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const FV = (0, WV.j)(VV.pitch + this.pitchOffset);
        this.pitchOffset = FV - VV.pitch, GV.heading = (0, WV.p)(VV.heading + this.yawOffset), GV.pitch = FV
      }
      unapply(VV, GV) {
        GV.heading = (0, WV.p)(VV.heading - this.yawOffset), GV.pitch = (0, WV.j)(VV.pitch - this.pitchOffset)
      }
    }
    const zG = 1e-6;

    function bG(VV) {
      return Math.sqrt(VV[0] * VV[0] + VV[1] * VV[1] + VV[2] * VV[2])
    }

    function hG(VV, GV, FV, kV, iV) {
      const lV = iV * iV,
        fV = lV * iV;
      return (2 * fV - 3 * lV + 1) * VV + (fV - 2 * lV + iV) * GV + (-2 * fV + 3 * lV) * FV + (fV - lV) * kV
    }

    function QG(VV, GV, FV, kV, iV) {
      const lV = iV * iV;
      return (6 * lV - 6 * iV) * VV + (3 * lV - 4 * iV + 1) * GV + (-6 * lV + 6 * iV) * FV + (3 * lV - 2 * iV) * kV
    }

    function VF(VV, GV) {
      const FV = GV[0] - VV[0],
        kV = GV[1] - VV[1],
        iV = GV[2] - VV[2];
      return Math.sqrt(FV * FV + kV * kV + iV * iV)
    }

    function GF(VV, GV, FV, kV, iV, lV) {
      for (let fV = 0; fV < 3; fV++) lV[fV] = iV ? VV[fV] * kV : FV[fV] - GV[fV];
      return iV && function(VV, GV) {
        const FV = bG(VV);
        if (FV > GV) {
          const kV = GV / FV;
          VV[0] *= kV, VV[1] *= kV, VV[2] *= kV
        }
      }(lV, 3 * VF(GV, FV)), lV
    }

    function FF(VV, GV, FV, kV) {
      for (let iV = 0; iV < 3; iV++) kV[iV] = 6 * (GV[iV] - VV[iV]) - 2 * FV[iV];
      if (bG(kV) < zG)
        for (let iV = 0; iV < 3; iV++) kV[iV] = GV[iV] - VV[iV];
      return kV
    }

    function kF(VV, GV) {
      return [2 * GV[0] - VV[0], 2 * GV[1] - VV[1], 2 * GV[2] - VV[2]]
    }

    function iF(VV, GV, FV, kV, iV, lV, fV) {
      if (!lV && !fV) return 0;
      const KV = lV ? VV : 2 * GV - FV,
        yV = fV ? FV : 2 * GV - VV,
        IV = lV ? kV : iV,
        dV = fV ? iV : kV,
        XV = (GV - KV) / IV,
        MV = (yV - GV) / dV;
      if (XV * MV <= 0) return 0;
      const LV = (yV - KV) / (IV + dV),
        jV = 3 * Math.min(Math.abs(XV), Math.abs(MV));
      return Math.max(-jV, Math.min(jV, LV))
    }

    function lF(VV, GV, FV, kV, iV, lV, fV) {
      const {
        u: KV,
        segmentMs: yV
      } = VV;
      if (!VV.curved) return FV + (kV - FV) * KV;
      return hG(FV, iF(GV, FV, kV, VV.beforeMs, yV, lV, !0) * yV, kV, iF(FV, kV, iV, yV, VV.afterMs, !0, fV) * yV, KV)
    }

    function fF(VV) {
      return Math.abs(VV.pitch) >= WV.e
    }
    class KF {
      constructor(VV, GV, FV, kV, iV) {
        this.nodes = VV, this.prevNodes = FV, this.nextNodes = kV, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = VV.map(((VV, FV) => this.nodeTangent(GV, iV, FV)))
      }
      sample(VV, GV, FV) {
        const {
          index: kV,
          toIndex: iV,
          segmentMs: lV,
          curved: fV
        } = VV, KV = this.fromAngles, yV = this.toAngles, IV = this.nodeAngles(kV, FV.position, GV, KV), dV = this.nodeAngles(iV, FV.position, GV, yV);
        if (lV > 0 && "aim" !== IV && "aim" !== dV && this.liveTangent(VV, KV)) return FV.heading = (0, WV.p)(KV.heading), void(FV.pitch = KV.pitch);
        if ("none" === IV && "none" === dV) return;
        !fV && lV > 0 && ("tangent" === IV && this.liveTangent(VV, KV), "tangent" === dV && this.liveTangent(VV, yV)), "none" === IV ? (0, WV.l)(yV, KV) : "none" === dV && (0, WV.l)(KV, yV);
        const XV = fV && VV.beforeIndex >= 0 && "none" !== this.nodeAngles(VV.beforeIndex, FV.position, GV, this.beforeAngles),
          MV = fV && VV.afterIndex >= 0 && "none" !== this.nodeAngles(VV.afterIndex, FV.position, GV, this.afterAngles),
          LV = (0, WV.x)(KV.heading, yV.heading),
          jV = lF(VV, XV ? (0, WV.x)(KV.heading, this.beforeAngles.heading) : 0, KV.heading, LV, MV ? (0, WV.x)(LV, this.afterAngles.heading) : 0, XV, MV);
        FV.heading = (0, WV.p)(jV), FV.pitch = (0, WV.j)(lF(VV, this.beforeAngles.pitch, KV.pitch, yV.pitch, this.afterAngles.pitch, XV, MV))
      }
      nodeAngles(VV, GV, FV, kV) {
        const iV = this.rawNodeAngles(VV, GV, FV, kV);
        return "none" !== iV && fF(kV) && !this.borrowHeading(this.prevNodes[VV], GV, FV, kV) && this.borrowHeading(this.nextNodes[VV], GV, FV, kV), iV
      }
      borrowHeading(VV, GV, FV, kV) {
        const iV = this.borrowedAngles;
        return !(VV < 0 || "none" === this.rawNodeAngles(VV, GV, FV, iV) || fF(iV)) && (kV.heading = iV.heading, !0)
      }
      rawNodeAngles(VV, GV, FV, kV) {
        const iV = this.nodes[VV].keyframe;
        if (iV.lookDirection) return (0, WV.m)(iV.lookDirection, kV), "aim";
        if (void 0 !== iV.lookAt) {
          const VV = FV(iV.lookAt);
          if (VV) return (0, WV.n)(GV, VV, kV), "aim"
        }
        const lV = this.tangents[VV];
        return lV ? ((0, WV.l)(lV, kV), "tangent") : "none"
      }
      liveTangent(VV, GV) {
        const FV = this.nodes[VV.index].position,
          kV = this.nodes[VV.toIndex].position,
          iV = this.derivative;
        for (let lV = 0; lV < 3; lV++) iV[lV] = QG(FV[lV], VV.fromTangent[lV], kV[lV], VV.toTangent[lV], VV.u);
        return bG(iV) > 1e-9 ? ((0, WV.m)(iV, GV), !0) : !(VF(FV, kV) < zG) && ((0, WV.m)(FF(FV, kV, VV.u < .5 ? VV.toTangent : VV.fromTangent, iV), GV), !0)
      }
      nodeTangent(VV, GV, FV) {
        var kV;
        const iV = VV[FV];
        if (bG(iV) > 1e-9) return (0, WV.m)(iV, {
          heading: 0,
          pitch: 0
        });
        const lV = null !== (kV = this.restDirectionTo(FV, FV + 1, VV, GV)) && void 0 !== kV ? kV : this.restDirectionTo(FV, FV - 1, VV, GV);
        return lV ? (0, WV.m)(lV, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(VV, GV, FV, kV) {
        const iV = this.nodes[VV],
          lV = this.nodes[GV];
        if (!lV || VF(iV.position, lV.position) < zG) return null;
        const [fV, KV] = GV > VV ? [iV, lV] : [lV, iV], yV = GF(FV[GV], fV.position, KV.position, KV.timeMs - fV.timeMs, kV, [0, 0, 0]);
        return FF(fV.position, KV.position, yV, [0, 0, 0])
      }
    }

    function yF(VV, GV) {
      const FV = VV.lookDirection || GV.lookDirection ? function(VV, GV) {
        if (!VV || !GV) return VV === GV;
        const FV = bG(VV),
          kV = bG(GV);
        return Math.hypot(VV[0] / FV - GV[0] / kV, VV[1] / FV - GV[1] / kV, VV[2] / FV - GV[2] / kV) < zG
      }(VV.lookDirection, GV.lookDirection) : (kV = VV.lookAt, iV = GV.lookAt, "object" !== typeof kV || "object" !== typeof iV ? kV === iV : VF(kV, iV) < zG);
      var kV, iV;
      return VF(VV.position, GV.position) < zG && VV.fov === GV.fov && FV
    }
    class IF {
      constructor(VV, GV, FV) {
        if (this.smooth = GV, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === VV.length) throw new Error("A camera path needs at least one keyframe");
        for (let fV = 1; fV < VV.length; fV++)
          if (!(VV[fV].timeMs > VV[fV - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = VV.map((VV => {
          var GV;
          return {
            timeMs: VV.timeMs,
            position: [...VV.position],
            keyframe: VV,
            easing: (0, jG.o)(null !== (GV = VV.easing) && void 0 !== GV ? GV : "linear")
          }
        }));
        const kV = this.nodes[0],
          iV = this.nodes[this.nodes.length - 1],
          lV = FV && this.nodes.length > 1;
        lV && !yF(kV.keyframe, iV.keyframe) && this.nodes.push({
          ...kV,
          timeMs: iV.timeMs + (iV.timeMs - kV.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = lV ? this.nodes[this.nodes.length - 1].timeMs - kV.timeMs : 0, this.prevNodes = this.nodes.map(((VV, GV) => this.neighbour(GV, -1))), this.nextNodes = this.nodes.map(((VV, GV) => this.neighbour(GV, 1))), this.prevGaps = this.prevNodes.map(((VV, GV) => VV >= 0 ? this.gapMs(GV, -1) : 0)), this.nextGaps = this.nextNodes.map(((VV, GV) => VV >= 0 ? this.gapMs(GV, 1) : 0)), this.velocities = this.nodes.map(((VV, GV) => {
          const FV = this.prevNodes[GV],
            kV = this.nextNodes[GV];
          return function(VV, GV, FV, kV, iV, lV) {
            if (lV[0] = 0, lV[1] = 0, lV[2] = 0, !VV && !FV) return lV;
            const fV = null !== VV && void 0 !== VV ? VV : kF(null !== FV && void 0 !== FV ? FV : GV, GV),
              KV = null !== FV && void 0 !== FV ? FV : kF(null !== VV && void 0 !== VV ? VV : GV, GV),
              yV = VV ? kV : iV,
              IV = FV ? iV : kV,
              dV = VF(fV, GV),
              XV = VF(GV, KV);
            if (dV < zG || XV < zG) return lV;
            const MV = Math.sqrt(dV),
              LV = Math.sqrt(XV),
              jV = (MV + LV) / (yV + IV);
            for (let RV = 0; RV < 3; RV++) {
              const VV = (GV[RV] - fV[RV]) / MV - (KV[RV] - fV[RV]) / (MV + LV) + (KV[RV] - GV[RV]) / LV;
              lV[RV] = VV * jV
            }
            return lV
          }(FV >= 0 ? this.nodes[FV].position : null, VV.position, kV >= 0 ? this.nodes[kV].position : null, this.prevGaps[GV], this.nextGaps[GV], [0, 0, 0])
        })), this.aim = new KF(this.nodes, this.velocities, this.prevNodes, this.nextNodes, GV)
      }
      sample(VV, GV, FV, kV) {
        const iV = this.findSegment(this.pathTime(VV));
        this.samplePosition(iV, kV.position), this.aim.sample(iV, GV, kV);
        const {
          beforeIndex: lV,
          afterIndex: fV
        } = iV;
        kV.fov = lF(iV, lV >= 0 ? this.fovAt(lV, FV) : 0, this.fovAt(iV.index, FV), this.fovAt(iV.toIndex, FV), fV >= 0 ? this.fovAt(fV, FV) : 0, lV >= 0, fV >= 0)
      }
      pathTime(VV) {
        const GV = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || VV <= GV) return VV;
        const FV = VV - GV;
        return GV + FV - this.loopMs * Math.floor(FV / this.loopMs)
      }
      findSegment(VV) {
        const GV = this.nodes,
          FV = this.segment;
        let kV = FV.index;
        for (VV < GV[kV].timeMs && (kV = 0); kV < GV.length - 2 && GV[kV + 1].timeMs <= VV;) kV++;
        const iV = Math.min(kV + 1, GV.length - 1),
          lV = GV[iV].timeMs - GV[kV].timeMs;
        return FV.index = kV, FV.toIndex = iV, FV.segmentMs = lV, FV.u = lV > 0 ? (0, jG.k)((VV - GV[kV].timeMs) / lV, GV[kV].easing) : 1, FV.curved = this.smooth && lV > 0, FV.beforeIndex = this.prevNodes[kV], FV.afterIndex = this.nextNodes[iV], FV.beforeMs = this.prevGaps[kV], FV.afterMs = this.nextGaps[iV], FV
      }
      samplePosition(VV, GV) {
        const {
          fromTangent: FV,
          toTangent: kV,
          curved: iV
        } = VV, lV = this.nodes[VV.index].position, fV = this.nodes[VV.toIndex].position;
        GF(this.velocities[VV.index], lV, fV, VV.segmentMs, iV, FV), GF(this.velocities[VV.toIndex], lV, fV, VV.segmentMs, iV, kV);
        const KV = VV.u;
        for (let yV = 0; yV < 3; yV++) GV[yV] = iV ? hG(lV[yV], FV[yV], fV[yV], kV[yV], KV) : lV[yV] + (fV[yV] - lV[yV]) * KV
      }
      fovAt(VV, GV) {
        var FV;
        return null !== (FV = this.nodes[VV].keyframe.fov) && void 0 !== FV ? FV : GV
      }
      neighbour(VV, GV) {
        const FV = this.nodes.length - 1,
          kV = VV + GV;
        return kV >= 0 && kV <= FV ? kV : this.loopMs <= 0 || FV < 2 ? -1 : kV < 0 ? FV - 1 : 1
      }
      gapMs(VV, GV) {
        const FV = this.nodes.length - 1;
        if (1 === GV) {
          const GV = VV === FV ? 0 : VV;
          return this.nodes[GV + 1].timeMs - this.nodes[GV].timeMs
        }
        const kV = 0 === VV ? FV : VV;
        return this.nodes[kV].timeMs - this.nodes[kV - 1].timeMs
      }
    }

    function dF(VV, GV, FV) {
      return null !== FV && Number.isFinite(FV) ? (VV.set(GV, FV), FV) : VV.get(GV)
    }
    class XF {
      constructor(VV) {
        this.sX = VV, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = GV => VV.getEntityPosition(GV), this.readAimPoint = GV => VV.getEntityAimPoint(GV)
      }
      aimPoint(VV) {
        return "string" !== typeof VV ? oG(VV, 3) ? VV : null : this.resolve(VV, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(VV) {
        const GV = "string" === typeof VV ? this.sX.getEntityAimPoint(VV) : VV;
        return GV && oG(GV, 3) ? GV : null
      }
      feetPosition(VV) {
        return this.resolve(VV, this.readFeet, this.lastFeet)
      }
      heading(VV) {
        const GV = dF(this.lastHeadings, VV, this.sX.getEntityHeading(VV));
        return void 0 !== GV ? GV : VV === this.sX.localPlayerId ? 0 : this.heading(this.sX.localPlayerId)
      }
      pitch(VV) {
        var GV;
        return null !== (GV = dF(this.lastPitches, VV, this.sX.getEntityPitch(VV))) && void 0 !== GV ? GV : 0
      }
      lookHeading(VV) {
        var GV;
        return null !== (GV = dF(this.lastLookHeadings, VV, this.sX.getEntityLookHeading(VV))) && void 0 !== GV ? GV : this.heading(VV)
      }
      resolve(VV, GV, FV) {
        const kV = GV(VV);
        let iV = FV.get(VV);
        return kV && oG(kV, 3) ? (iV || (iV = [0, 0, 0], FV.set(VV, iV)), iV[0] = kV[0], iV[1] = kV[1], iV[2] = kV[2], iV) : iV || (VV === this.sX.localPlayerId ? null : this.resolve(this.sX.localPlayerId, GV, FV))
      }
    }
    const MF = 20 * Math.PI / 180,
      LF = Math.cos(MF);
    class jF {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(VV, GV, FV, kV) {
        this.advance(kV);
        const iV = this.slice;
        VV < GV && (VV < this.nearest[iV] || !this.holdsAlong(iV, FV)) && (this.nearest[iV] = VV, this.nearestDir.set(FV, 3 * iV));
        let lV = Math.min(VV, GV);
        for (let yV = 0; yV < 8; yV++) this.nearest[yV] < lV && this.holdsAlong(yV, FV) && (lV = this.nearest[yV]);
        const fV = this.distance,
          KV = fV < 0 || lV <= fV ? lV : lV + (fV - lV) * Math.exp(-kV / 150);
        return GV - KV < .001 ? (this.reset(), GV) : (this.distance = KV, KV)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      LGV(VV) {
        this.distance = VV.distance, this.nearest.set(VV.nearest), this.nearestDir.set(VV.nearestDir), this.slice = VV.slice, this.sliceLeftMs = VV.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(VV, GV) {
        const FV = 3 * VV;
        return GV[0] * this.nearestDir[FV] + GV[1] * this.nearestDir[FV + 1] + GV[2] * this.nearestDir[FV + 2] >= LF
      }
      advance(VV) {
        if (VV >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= VV; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function RF(VV) {
      return {
        heading: VV.heading,
        pitch: VV.pitch
      }
    }

    function eF(VV, GV) {
      Number.isFinite(VV.heading) && Number.isFinite(VV.pitch) || (0, WV.l)(GV, VV)
    }

    function gF(VV, GV, FV, kV, iV) {
      if (GV) return void(0, WV.m)(GV, iV);
      const lV = kV.aimPoint(FV);
      lV && (0, WV.n)(VV, lV, iV)
    }
    class YF {
      constructor(VV, GV, FV, kV) {
        this.settings = VV, this.sX = GV, this.targets = FV, this.base = void 0, this.base = RF(kV)
      }
      update(VV, GV, FV) {
        var kV;
        const iV = this.settings;
        YG(iV.position, FV.position), gF(iV.position, iV.lookDirection, null !== (kV = iV.lookAt) && void 0 !== kV ? kV : this.sX.localPlayerId, this.targets, this.base), GV.apply(this.base, FV), FV.fov = nG(iV, this.sX)
      }
      continueFrom(VV) {
        VV instanceof YF && (0, WV.l)(VV.base, this.base)
      }
      reset(VV) {
        eF(this.base, VV)
      }
    }
    class wF {
      constructor(VV, GV, FV, kV) {
        this.settings = VV, this.sX = GV, this.targets = FV, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.eC = [0, 0, 0], this.started = !1, this.pull = new jF, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new SG.d, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = RF(kV), this.goal = [...kV.position]
      }
      update(VV, GV, FV, kV) {
        var iV, lV;
        const fV = this.settings,
          KV = null !== (iV = fV.target) && void 0 !== iV ? iV : this.sX.localPlayerId,
          yV = this.targets.feetPosition(KV),
          IV = "eye" === fV.anchor,
          dV = IV && !fV.lookDirection && void 0 === fV.lookAt;
        this.drag.update(kV);
        let XV = !1;
        var MV, LV;
        yV && (XV = this.foundFeet && VF(this.lastFeet, yV) > 32 + .1 * VV, YG(yV, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (MV = IV ? this.targets.aimPoint(KV) : null) && void 0 !== MV ? MV : yV, KV), dV || this.drag.orbit(this.goal, null !== (LV = this.targets.aimPoint(KV)) && void 0 !== LV ? LV : yV));
        const jV = null !== (lV = fV.smoothMs) && void 0 !== lV ? lV : 0;
        !this.started || jV < 1 || XV ? (YG(this.goal, this.smoothed), this.eC.fill(0), this.started = !0) : xG(this.smoothed, this.eC, this.goal, jV, VV), XV && this.pull.reset(), YG(this.smoothed, FV.position);
        const RV = !0 === fV.avoidTerrain ? this.pullIn(KV, VV, FV) : 1;
        let eV = this.goal;
        if ("target" === fV.offsetSpace) eV = FV.position;
        else if (RV < 1) {
          eV = this.aimOrigin;
          for (let VV = 0; VV < 3; VV++) eV[VV] = FV.position[VV] + (this.goal[VV] - this.smoothed[VV]) * RV
        }
        if (dV) {
          const GV = this.targets.lookHeading(KV),
            FV = this.targets.pitch(KV),
            kV = 1 - Math.exp(-VV / 50),
            iV = (0, WV.p)(this.eyeHeading + (0, WV.t)(this.eyeHeading, GV) * kV),
            lV = this.eyePitch + (FV - this.eyePitch) * kV,
            fV = KV !== this.sX.localPlayerId && Number.isFinite(iV) && Number.isFinite(lV) && !XV;
          this.eyeHeading = fV ? iV : (0, WV.p)(GV), this.eyePitch = fV ? lV : FV, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var gV;
          this.eyeHeading = NaN, this.eyePitch = NaN, gF(eV, fV.lookDirection, null !== (gV = fV.lookAt) && void 0 !== gV ? gV : KV, this.targets, this.base)
        }
        GV.apply(dV && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, FV), FV.fov = nG(fV, this.sX)
      }
      continueFrom(VV) {
        VV instanceof wF && nV(VV.settings.target, this.settings.target) && ((0, WV.l)(VV.base, this.base), YG(VV.goal, this.goal), YG(VV.lastFeet, this.lastFeet), this.foundFeet = VV.foundFeet, YG(VV.smoothed, this.smoothed), YG(VV.eC, this.eC), this.started = VV.started, this.eyeHeading = VV.eyeHeading, this.eyePitch = VV.eyePitch, VV.settings.anchor === this.settings.anchor && this.drag.LGV(VV.drag), !0 === VV.settings.avoidTerrain && this.pull.LGV(VV.pull))
      }
      reset(VV) {
        eF(this.base, VV), this.eC.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(VV, GV, FV) {
        const kV = this.targets.aimPoint(VV),
          iV = FV.position,
          lV = kV ? VF(kV, iV) : NaN;
        if (!kV || !(lV > 0)) return this.pull.reset(), 1;
        const fV = this.toCamera;
        for (let yV = 0; yV < 3; yV++) fV[yV] = (iV[yV] - kV[yV]) / lV;
        const KV = this.pull.update(function(VV, GV, FV, kV) {
          const iV = VV.raycastTerrain(GV, FV, kV);
          return null !== iV && Number.isFinite(iV) ? Math.min(kV, Math.max(0, iV - .2)) : kV
        }(this.sX, kV, fV, lV), lV, fV, GV);
        if (KV >= lV) return 1;
        for (let yV = 0; yV < 3; yV++) iV[yV] = kV[yV] + fV[yV] * KV;
        return KV / lV
      }
      placeGoal(VV, GV) {
        const FV = this.settings.offset;
        let kV = FV[0],
          iV = FV[2];
        if ("target" === this.settings.offsetSpace) {
          const VV = this.targets.heading(GV),
            lV = Math.cos(VV),
            fV = Math.sin(VV);
          kV = FV[0] * lV + FV[2] * fV, iV = -FV[0] * fV + FV[2] * lV
        }
        this.goal[0] = VV[0] + kV, this.goal[1] = VV[1] + FV[1], this.goal[2] = VV[2] + iV
      }
    }
    class oF {
      constructor(VV, GV, FV, kV) {
        var iV, lV;
        this.settings = VV, this.sX = GV, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = VV.keyframes.length > 0 ? new IF(VV.keyframes, null === (iV = VV.smooth) || void 0 === iV || iV, null !== (lV = VV.loop) && void 0 !== lV && lV) : null, this.base = wG(kV, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = VV => FV.aimPoint(VV)
      }
      update(VV, GV, FV) {
        this.elapsedMs += VV;
        const kV = nG(this.settings, this.sX);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, kV, this.base) : this.base.fov = kV, YG(this.base.position, FV.position), FV.fov = this.base.fov, GV.apply(this.base, FV)
      }
      continueFrom(VV) {
        VV instanceof oF && nV(VV.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = VV.elapsedMs, wG(VV.base, this.base))
      }
      reset(VV) {
        eF(this.base, VV), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function OF(VV, GV) {
      return function(VV, GV) {
        return nV(VV, GV, HV)
      }(VV, GV)
    }
    class tF {
      constructor(VV, GV, FV) {
        var kV;
        this.settings = VV, this.sX = GV, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const iV = null !== FV && FV.settings.mode === VV.mode,
          lV = iV ? FV.pose : GV.getDefaultPose();
        this.pose = wG(lV, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = wG(iV ? FV.lastGoodPose : lV, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new NG(VV.playerLook), this.targets = null !== (kV = null === FV || void 0 === FV ? void 0 : FV.targets) && void 0 !== kV ? kV : new XF(GV);
        const fV = wG(lV, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        iV && FV.look.unapply(fV, fV), this.mode = function(VV, GV, FV, kV) {
          switch (VV.mode) {
            case "fixed":
              return new YF(VV, GV, FV, kV);
            case "follow":
              return new wF(VV, GV, FV, kV);
            case "path":
              return new oF(VV, GV, FV, kV);
            case "frame":
              return new sG(VV, GV, FV, kV)
          }
        }(VV, GV, this.targets, fV), iV && (this.look.continueFrom(FV.look), this.mode.continueFrom(FV.mode))
      }
      update(VV, GV) {
        return this.look.update(VV, GV), this.mode.update(VV, this.look, this.pose, GV), OG(this.pose) ? wG(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), wG(this.lastGoodPose, this.pose), this.mode.reset(OG(this.lastGoodPose) ? this.lastGoodPose : this.sX.getDefaultPose())), this.pose
      }
    }

    function qF(VV) {
      return [0, 0, VV[2], VV[3]]
    }
    class AF {
      constructor(VV) {
        this.sX = VV, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new eG, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(VV) {
        const GV = function(VV) {
          if ("object" !== typeof VV || null === VV) return {
            mode: "default"
          };
          const GV = {
              blendInMs: cG(VV.blendInMs, 0, xV),
              blendEasing: UG(VV.blendEasing),
              transition: uG(VV.transition),
              letterbox: rG(VV.letterbox),
              hideHud: rG(VV.hideHud)
            },
            FV = {
              mode: "default",
              ...GV
            };
          if ("default" === VV.mode || "fixed" === VV.mode && !oG(VV.position, 3)) return FV;
          const kV = {
            ...GV,
            fov: cG(VV.fov, sV, NV),
            playerFacing: (iV = VV.playerFacing, qG.includes(iV) ? iV : void 0),
            playerLook: JG(VV.playerLook)
          };
          var iV, lV, fV;
          switch (VV.mode) {
            case "fixed":
              return {
                ...VV, ...kV, position: pG(VV.position), lookAt: aG(VV.lookAt), lookDirection: CG(VV.lookDirection)
              };
            case "follow":
              return {
                ...VV, ...kV, target: "string" === typeof VV.target ? VV.target : void 0, anchor: (fV = VV.anchor, AG.includes(fV) ? fV : void 0), lookAt: aG(VV.lookAt), offset: (lV = VV.offset, Array.isArray(lV) ? [TG(lV[0], -zV, zV, 0), TG(lV[1], -zV, zV, 0), TG(lV[2], -zV, zV, 0)] : [0, 0, 0]), lookDirection: CG(VV.lookDirection), smoothMs: cG(VV.smoothMs, 0, bV)
              };
            case "path":
              return {
                ...VV, ...kV, keyframes: vG(VV.keyframes)
              };
            case "frame":
              return {
                ...VV, ...kV, targets: DG(VV.targets), viewHeading: cG(VV.viewHeading, -KG, KG), viewElevation: cG(VV.viewElevation, 0, yG), padding: cG(VV.padding, 0, fG), closestDistance: cG(VV.closestDistance, 0, fG), furthestDistance: cG(VV.furthestDistance, 0, fG), smoothMs: cG(VV.smoothMs, 0, bV)
              };
            default:
              return FV
          }
        }(VV);
        if (nV(GV, this.pending ? this.pending.settings : this.settings)) return;
        const FV = OF(this.settings, GV);
        if (void 0 !== GV.transition && !FV) return this.pending = {
          settings: GV,
          shot: "default" === GV.mode ? null : new tF(GV, this.sX, null)
        }, void this.fade.fadeOut(GV.transition);
        const kV = null !== this.pending;
        this.pending = null, !kV && FV || this.fade.fadeIn(VG), this.show(GV, !1)
      }
      show(VV, GV) {
        var FV, kV;
        if (nV(VV, this.settings)) return;
        const iV = !GV && OF(this.settings, VV);
        this.settings = VV;
        const lV = null !== this.blend && this.blend.elapsedMs > 0,
          fV = wG(this.hasOutput ? this.output : this.sX.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === VV.mode ? null : new tF(VV, this.sX, GV ? null : this.shot), iV) return;
        const KV = GV || !this.shot && !this.hasOutput ? 0 : null !== (FV = VV.blendInMs) && void 0 !== FV ? FV : 0;
        if (KV <= 0) return void(this.blend = null);
        const yV = (0, jG.o)(null !== (kV = VV.blendEasing) && void 0 !== kV ? kV : "easeInOut");
        this.blend = {
          from: fV,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: KV,
          easing: lV ? qF(yV) : yV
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
      update(VV, GV) {
        const FV = Number.isFinite(VV) && VV > 0 ? VV : 0;
        if (this.fade.advance(FV) && null !== this.pending) {
          const {
            settings: VV
          } = this.pending;
          this.pending = null, this.show(VV, !0)
        }
        this.loadingPositions.length = 0;
        const kV = this.pending;
        if (null !== kV && void 0 !== kV && kV.shot) {
          const VV = "path" === kV.settings.mode ? 0 : FV;
          this.noteLoadingPosition(kV.shot.update(VV, gG).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const iV = this.shot ? this.shot.update(FV, GV) : this.sX.getDefaultPose();
        this.shot && this.noteLoadingPosition(iV.position);
        const lV = this.blend;
        if (!lV) return this.writeOutput(iV);
        lV.elapsedMs += FV;
        const fV = Math.min(1, lV.elapsedMs / lV.durationMs);
        if (lV.headingDelta = Number.isFinite(lV.headingDelta) ? (0, WV.x)(lV.headingDelta, iV.heading - lV.from.heading) : (0, WV.t)(lV.from.heading, iV.heading), function(VV, GV, FV, kV, iV) {
            for (let lV = 0; lV < 3; lV++) iV.position[lV] = VV.position[lV] + (GV.position[lV] - VV.position[lV]) * kV;
            iV.heading = (0, WV.p)(VV.heading + FV * kV), iV.pitch = VV.pitch + (GV.pitch - VV.pitch) * kV, iV.fov = VV.fov + (GV.fov - VV.fov) * kV
          }(lV.from, iV, lV.headingDelta, (0, jG.k)(fV, lV.easing), this.mixed), fV >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else lV.fromScripted && this.noteLoadingPosition(lV.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(VV) {
        if (VV.every(Number.isFinite)) {
          const GV = this.loadingPositions;
          GV.push(YG(VV, this.loadingSlots[GV.length]))
        }
      }
      writeOutput(VV) {
        const GV = this.output;
        OG(VV) ? wG(VV, GV) : this.hasOutput || wG(this.sX.getDefaultPose(), GV), GV.pitch = (0, WV.j)(GV.pitch);
        const FV = this.sX.getDefaultFov(),
          kV = Number.isFinite(FV) && FV > 0 && FV < 180,
          iV = kV ? Math.min(sV, FV) : sV,
          lV = kV ? Math.max(NV, FV) : NV;
        return GV.fov = Number.isFinite(GV.fov) ? Math.min(lV, Math.max(iV, GV.fov)) : lV, this.hasOutput = !0, GV
      }
    }
    var TF = FV(43974),
      cF = FV(4277),
      pF = FV(481);

    function aF(VV, GV) {
      switch (VV) {
        case pF.n.next:
          return 1;
        case pF.n.previous:
          return -1;
        case pF.n.view:
          return GV.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class BF {
      constructor(VV, GV) {
        this.now = VV, this.core = GV, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var VV, GV;
        return null !== (VV = null === (GV = this.predicted) || void 0 === GV ? void 0 : GV.settings) && void 0 !== VV ? VV : null
      }
      serverCamera(VV) {
        const GV = this.afterReset || null === VV || void 0 === VV ? void 0 : VV.switchSeq;
        this.afterReset = !1;
        const FV = "number" === typeof GV && Number.isInteger(GV) && GV >= 0 ? GV : void 0,
          kV = this.serverSeq;
        if (this.serverSeq = FV, void 0 === FV || void 0 !== kV && FV < kV) return this.sent = null !== FV && void 0 !== FV ? FV : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, FV);
        const iV = this.predicted;
        return null === iV || ("follow" !== (null === VV || void 0 === VV ? void 0 : VV.mode) ? (this.drop(), !0) : !(FV < iV.seq) && (this.predicted = null, !0))
      }
      click(VV, GV, FV, kV) {
        var iV, lV;
        if (!GV || null === aF(VV, GV) || void 0 === this.serverSeq) return null;
        const fV = this.now();
        fV - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = fV;
        const KV = ++this.sent,
          yV = function(VV, GV, FV, kV) {
            const iV = aF(VV, GV),
              {
                order: lV
              } = GV;
            if (null === iV || 0 === iV || "follow" !== FV.mode || void 0 === FV.target) return null;
            const fV = (0, pF.Wc)(lV, FV.target, iV);
            if (null === fV || fV === FV.target) return null;
            const KV = kV(fV);
            if (null === KV) return null;
            const [yV, IV, dV] = KV, XV = lV.includes(FV.target) ? kV(FV.target) : null, MV = null !== XV && Math.hypot(XV[0] - yV, XV[1] - IV, XV[2] - dV) <= pF.p;
            return {
              ...FV,
              target: fV,
              blendInMs: MV ? pF.r : 0
            }
          }(VV, GV, null !== (iV = null === (lV = this.predicted) || void 0 === lV ? void 0 : lV.settings) && void 0 !== iV ? iV : FV, kV);
        if ("follow" !== (null === yV || void 0 === yV ? void 0 : yV.mode) || void 0 === yV.target) return null;
        this.predicted = {
          seq: KV,
          settings: yV
        };
        const IV = Number(yV.target);
        var dV;
        Number.isInteger(IV) && (null === (dV = this.core) || void 0 === dV || dV.predict(IV, KV));
        return yV
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var VV;
        null !== this.predicted && (this.predicted = null, null === (VV = this.core) || void 0 === VV || VV.clear())
      }
    }

    function mF(VV) {
      if (!mG(VV)) return null;
      const GV = Number(VV);
      return (0 | GV) === GV ? GV : null
    }
    class DF {
      constructor(VV) {
        this.api = VV, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.CV = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = YV.Uc, this.localName = String(YV.Uc)
      }
      readView() {
        this.defaultPoseRead = !1, this.CV = null;
        const VV = this.api.queries.directorView() >= YV.Bb.BYTES ? this.api.scratchData(YV.Bb.BYTES, "the director's view") : null;
        null !== VV && (this.defaultFov = (0, ZV.A)(YV.Bb.fov(VV, 0)), this.baseFov = (0, ZV.A)(YV.Bb.baseFov(VV, 0)), this.aspect = YV.Bb.aspect(VV, 0), this.bodyHeading = YV.Bb.bodyHeading(VV, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(VV) {
        this.viewHeading = VV
      }
      get localPlayerId() {
        const VV = YV.w.localId(this.api.apiView, 0);
        return VV !== this.localId && (this.localId = VV, this.localName = String(VV)), this.localName
      }
      getEntityPosition(VV) {
        return this.readEntity(VV) ? this.entityFeet : null
      }
      getEntityAimPoint(VV) {
        return this.readEntity(VV) ? this.entityAim : null
      }
      getEntityHeading(VV) {
        const GV = mF(VV);
        if (null === GV) return null;
        const FV = YV.w.localId(this.api.apiView, 0);
        return GV === FV && FV !== YV.Uc ? this.viewHeading : this.readEntity(VV) ? this.entityHeading : null
      }
      getEntityPitch(VV) {
        return this.readEntity(VV) ? this.entityPitch : null
      }
      getEntityLookHeading(VV) {
        return this.readEntity(VV) ? this.entityLookHeading : null
      }
      raycastTerrain(VV, GV, FV) {
        const kV = this.api.queries.cameraSweep(VV[0], VV[1], VV[2], GV[0], GV[1], GV[2], FV);
        return kV < FV - 1e-6 ? kV : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const VV = this.defaultPose;
        VV.fov = this.defaultFov;
        const GV = this.api.queries.directorDefaultPose() >= YV.wb.BYTES ? this.api.scratchData(YV.wb.BYTES, "the director's default pose") : null;
        if (null === GV) return VV;
        for (let FV = 0; FV < 3; FV++) VV.position[FV] = YV.wb.eye(GV, 0, FV);
        return VV.heading = YV.wb.heading(GV, 0), VV.pitch = YV.wb.pitch(GV, 0), VV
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
      readEntity(VV) {
        const GV = mF(VV);
        if (null === GV) return !1;
        if (GV === this.CV) return this.entityLive;
        this.CV = GV;
        const FV = this.api.queries.directorEntity(GV) >= YV.yb.BYTES ? this.api.scratchData(YV.yb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== FV, null === FV) return !1;
        for (let lV = 0; lV < 3; lV++) this.entityFeet[lV] = YV.yb.feet(FV, 0, lV), this.entityAim[lV] = this.entityFeet[lV];
        this.entityAim[1] += YV.yb.eyeHeight(FV, 0), this.entityHeading = YV.yb.heading(FV, 0);
        const kV = YV.yb.pitch(FV, 0);
        this.entityPitch = Number.isNaN(kV) ? null : kV;
        const iV = YV.yb.lookHeading(FV, 0);
        return this.entityLookHeading = Number.isNaN(iV) ? null : iV, !0
      }
    }
    const CF = {
        mode: "default"
      },
      UF = {
        show: () => {},
        clear: () => {}
      };

    function JF() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class EF {
      constructor(VV) {
        this.options = VV, this.sX = void 0, this.director = void 0, this.latest = CF, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          WU: 0,
          PU: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = YV.ub.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.uC = new Int32Array(3 * YV.Ed), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * YV.Ed), this.switchPrediction = void 0, this.sX = new DF(VV.api), this.director = new AF(this.sX), this.switchPrediction = new BF((() => this.now()), VV.watched)
      }
      settingsChanged(VV) {
        let GV = CF;
        if (VV.length > 0) try {
          GV = (0, TF.e)(VV)
        } catch {}
        this.latest = GV, this.switchPrediction.serverCamera(GV) && (this.pending = GV)
      }
      predictSpectatorSwitch(VV, GV) {
        const FV = this.switchPrediction.click(VV, GV, this.latest, (VV => this.sX.getEntityPosition(VV)));
        null !== FV && (this.pending = FV)
      }
      call(VV, GV, FV, kV, iV, lV) {
        var fV, KV;
        this.holding = !1;
        const yV = this.answeredPose && 0 === (kV & YV.Ab.Held);
        let IV;
        try {
          IV = this.answer(VV, GV, FV, kV, iV, lV), this.threw = !1
        } catch (dV) {
          this.options.reportError(dV);
          IV = !this.threw && this.answeredPose && !yV ? this.sendLastPose() : YV.ub.None, this.threw = !0
        }
        return this.answeredPose = IV !== YV.ub.None, this.holding = this.answeredPose && !yV, null === (fV = (KV = this.options).showFacing) || void 0 === fV || fV.call(KV, this.holding ? this.facing : null), IV
      }
      holdsView() {
        return this.holding
      }
      answer(VV, GV, FV, kV, iV, lV) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          sX: fV
        } = this;
        fV.readView();
        if (0 !== (kV & YV.Ab.Held) || fV.setViewHeading((0, WV.p)(fV.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const VV = this.pending;
          this.pending = void 0, this.director.setSettings(VV), this.syncShownSettings()
        }
        this.readLook((0, cF.e)(GV), (0, cF.e)(FV), kV, (0, cF.e)(iV), (0, cF.e)(lV));
        const KV = this.director.update(VV / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !KV) return YV.ub.None;
        const yV = this.lastPose;
        return YG(KV.position, yV.position), yV.heading = (0, WV.p)(KV.heading), yV.pitch = (0, WV.j)(KV.pitch), yV.fovRadians = (0, ZV.k)(KV.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return YV.ub.Pose;
        switch (this.facing) {
          case "camera":
            return YV.ub.FaceCamera;
          case "cursor":
            return YV.ub.FaceCursor;
          default:
            return YV.ub.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: VV,
          heading: GV,
          pitch: FV,
          fovRadians: kV
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(VV[0], VV[1], VV[2], GV, FV, kV) ? YV.ub.None : this.lastAnswer
      }
      afterFrame(VV) {
        VV ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = CF, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const VV = this.holding;
        this.idle(), this.holding = VV
      }
      idle() {
        var VV, GV, FV;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new AF(this.sX), this.pending = null !== (VV = this.switchPrediction.shown()) && void 0 !== VV ? VV : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (GV = (FV = this.options).showFacing) || void 0 === GV || GV.call(FV, null), this.setCentres(0)
      }
      syncShownSettings() {
        const VV = this.director.getSettings();
        if (VV === this.shownSettings) return;
        this.shownSettings = VV;
        const GV = function(VV) {
          var GV;
          const FV = "default" === VV.mode ? "movement" : null !== (GV = VV.playerFacing) && void 0 !== GV ? GV : "movement";
          return "cursor" === FV ? {
            facing: FV,
            mouseTurns: null
          } : {
            facing: FV,
            mouseTurns: "default" !== VV.mode && void 0 !== VV.playerLook ? "look" : "view"
          }
        }(VV);
        this.facing = GV.facing, this.mouseTurns = GV.mouseTurns
      }
      readLook(VV, GV, FV, kV, iV) {
        const lV = this.look;
        (0, SG.k)(lV);
        const fV = 0 !== (FV & YV.Ab.LookPointed);
        if (null === this.mouseTurns && !fV) return lV.WU = 0, lV.PU = 0, void(lV.pointedAt = void 0);
        let KV;
        fV && (this.pointedAt.heading = kV, this.pointedAt.pitch = iV, KV = this.pointedAt);
        const {
          sX: yV
        } = this;
        yV.setViewHeading(function(VV, GV, FV, kV, iV, lV) {
          return lV.WU = 0, lV.PU = 0, lV.pointedAt = void 0, void 0 !== kV ? iV ? (lV.pointedAt = kV, VV) : (0, WV.p)(kV.heading) : iV ? (lV.WU = GV, lV.PU = FV, VV) : (0, WV.p)(VV + GV)
        }(yV.getViewHeading(), VV, GV, KV, "look" === this.mouseTurns, lV))
      }
      writeCentres(VV) {
        const GV = this.next,
          FV = Math.min(VV.length, YV.Ed);
        for (let kV = 0; kV < FV; kV++)
          for (let FV = 0; FV < 3; FV++) GV[3 * kV + FV] = Math.floor(VV[kV][FV] / YV.J);
        this.setCentres(FV)
      }
      setCentres(VV) {
        const {
          uC: GV,
          next: FV
        } = this;
        let kV = VV === this.centresLen;
        for (let iV = 0; kV && iV < 3 * VV; iV++) kV = GV[iV] === FV[iV];
        kV || (GV.fill(0), GV.set(FV.subarray(0, 3 * VV)), this.centresLen = VV, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const VV = this.options.cmd();
        null !== VV && (0, YV.Rf)(VV, 0, this.uC, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var VV, GV, FV;
        return null !== (VV = null === (GV = (FV = this.options).screen) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : UF
      }
      hidden() {
        var VV;
        return (null !== (VV = this.options.isPageHidden) && void 0 !== VV ? VV : JF)()
      }
      now() {
        var VV, GV, FV;
        return null !== (VV = null === (GV = (FV = this.options).now) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : performance.now()
      }
    }
    var uF = FV(948);
    var rF = FV(41796);
    const ZF = YV.J * YV.J * YV.J,
      WF = Math.log2(YV.J),
      vF = YV.J - 1,
      SF = 65535,
      PF = YV.V.BYTES / 4,
      HF = new Uint16Array(ZF);

    function nF(VV, GV, FV) {
      return VV * YV.J * YV.J + GV * YV.J + FV
    }
    class xF {
      constructor(VV) {
        this.chunk = VV
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(VV, GV, FV) {
        return nF(VV, GV, FV)
      }
    }
    class sF {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class NF {
      constructor(VV, GV, FV, kV) {
        this.table = VV, this.slot = GV, this.generation = FV, this.epoch = kV, this.JL = new xF(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = HF, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get eGV() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get jGV() {
        const VV = this.gameVoxels(),
          GV = this.layers ??= new Uint16Array(YV.J);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let FV = 0; 0 !== this.staleLayers; FV++) {
          const kV = 1 << FV;
          0 !== (this.staleLayers & kV) && (this.staleLayers &= ~kV, GV[FV] = zF(VV, FV))
        }
        return GV
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const VV = this.voxelData(),
          GV = this.writes;
        if (null === GV || 0 === GV.ids.size) return VV;
        if (GV.from !== VV) {
          const FV = GV.patched ??= new Uint16Array(ZF);
          FV.set(VV);
          for (const [VV, kV] of GV.ids) FV[VV] = kV;
          GV.from = VV
        }
        return GV.patched
      }
      written(VV) {
        var GV;
        return null === (GV = this.writes) || void 0 === GV ? void 0 : GV.ids.get(VV)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(VV, GV, FV) {
        const kV = this.writes ??= new sF;
        kV.ids.set(VV, GV), FV && kV.cleared.add(VV), null !== kV.from && (kV.patched[VV] = GV);
        const iV = 1 << (VV >> WF & vF);
        kV.layers |= iV, this.staleLayers |= iV, this.writeCount++
      }
      clearWrites() {
        const VV = this.writes;
        null !== VV && (this.staleLayers |= VV.layers, VV.ids.clear(), VV.cleared.clear(), VV.layers = 0, VV.from = null)
      }
      dataCleared(VV) {
        var GV;
        return !0 === (null === (GV = this.writes) || void 0 === GV ? void 0 : GV.cleared.has(VV))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const VV = this.table.slotWords(),
          GV = this.slot * PF;
        if (this.epoch !== this.table.epoch || GV + PF > VV.length || 0 === VV[GV + 3] || VV[GV + 2] !== this.generation) return this.data = HF, this.dataPtr = 0, HF;
        this.version = VV[GV + 1];
        const FV = VV[GV + 0],
          kV = VV.buffer;
        return FV === this.dataPtr && kV === this.dataBuffer || (this.dataPtr = FV, this.dataBuffer = kV, this.data = this.table.voxelsAt(kV, FV)), this.data
      }
    }

    function zF(VV, GV) {
      const FV = VV[GV * YV.J];
      for (let kV = 0; kV < YV.J; kV++) {
        const iV = nF(kV, GV, 0);
        for (let GV = 0; GV < YV.J; GV++)
          if (VV[iV + GV] !== FV) return SF
      }
      return FV
    }
    const bF = new Uint32Array(0);

    function hF(VV, GV, FV) {
      return nF(VV & vF, GV & vF, FV & vF)
    }
    class QF {
      constructor(VV, GV) {
        this.memory = VV, this.apiView = GV, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = bF, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = bF, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(VV, GV, FV, kV, iV, lV) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, lV === YV.Y.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (lV !== YV.Y.Stored && lV !== YV.Y.Unloaded) throw new gV.d(`ChunkSlot flags ${lV}`);
        const fV = (0, rF.c)(VV, GV, FV);
        if (fV < 0) return null;
        if (lV === YV.Y.Unloaded) return this.chunks.delete(fV), null;
        const KV = this.chunks.get(fV);
        return (null === KV || void 0 === KV ? void 0 : KV.slot) === kV && KV.generation === iV || this.chunks.set(fV, new NF(this, kV, iV, this.epoch)), void 0 === KV ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const VV = this.apiView(),
          GV = YV.w.chunkSlotsPtr(VV, 0),
          FV = YV.w.chunkSlotsLen(VV, 0);
        GV === this.slotsPtr && FV === this.slotsLen || (this.slotsPtr = GV, this.slotsLen = FV, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const VV = this.apiView(),
          GV = YV.w.walkThroughPtr(VV, 0),
          FV = YV.w.walkThroughLen(VV, 0);
        GV === this.walkPtr && FV === this.walkLen || (this.walkPtr = GV, this.walkLen = FV, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const VV of this.written) VV.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const VV = this.memory().buffer;
        var GV;
        VV !== this.slotsBuffer && (this.slotsBuffer = VV, this.slots = null !== (GV = (0, gV.r)(Uint32Array, VV, this.slotsPtr, this.slotsLen * PF, "the chunk directory")) && void 0 !== GV ? GV : bF);
        return this.slots
      }
      voxelsAt(VV, GV) {
        try {
          var FV;
          return null !== (FV = (0, gV.r)(Uint16Array, VV, GV, ZF, "a chunk's voxels")) && void 0 !== FV ? FV : HF
        } catch (kV) {
          if (!(kV instanceof gV.d)) throw kV;
          return this.corruption ??= kV, HF
        }
      }
      chunk(VV, GV, FV) {
        var kV;
        return null !== (kV = this.chunks.get((0, rF.c)(VV, GV, FV))) && void 0 !== kV ? kV : null
      }
      isLoaded(VV, GV, FV) {
        return void 0 !== this.chunkAt(Math.floor(VV), Math.floor(GV), Math.floor(FV))
      }
      Af(VV, GV, FV) {
        var kV;
        const iV = Math.floor(VV),
          lV = Math.floor(GV),
          fV = Math.floor(FV),
          KV = this.chunkAt(iV, lV, fV);
        if (!KV) return 0;
        const yV = hF(iV, lV, fV);
        return null !== (kV = KV.written(yV)) && void 0 !== kV ? kV : KV.voxelData()[yV]
      }
      setOverlay(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const lV = this.chunkAt(VV, GV, FV);
        return !!lV && (lV.hasWrites() || this.written.push(lV), lV.write(hF(VV, GV, FV), kV, iV), !0)
      }
      version(VV, GV, FV) {
        var kV, iV;
        return null !== (kV = null === (iV = this.chunks.get((0, rF.c)(VV, GV, FV))) || void 0 === iV ? void 0 : iV.eGV) && void 0 !== kV ? kV : null
      }
      scan(VV, GV, FV, kV, iV, lV, fV, KV) {
        const yV = YV.J;
        let IV = 0;
        for (let dV = Math.floor(GV / yV); dV * yV < iV; dV++) {
          const XV = dV * yV,
            MV = Math.min(iV - XV, yV);
          for (let iV = Math.floor(VV / yV); iV * yV < kV; iV++) {
            const LV = iV * yV,
              jV = Math.min(kV - LV, yV);
            for (let kV = Math.floor(FV / yV); kV * yV < lV; kV++) {
              const RV = this.chunks.get((0, rF.c)(iV, dV, kV));
              if (!RV) continue;
              const eV = kV * yV,
                gV = Math.max(FV - eV, 0),
                YV = Math.min(lV - eV, yV),
                wV = RV.jGV,
                oV = RV.gameVoxels();
              for (let FV = Math.max(GV - XV, 0); FV < MV; FV++) {
                const GV = wV[FV];
                if (GV === SF || 0 !== fV[GV]) {
                  IV++;
                  for (let GV = Math.max(VV - LV, 0); GV < jV; GV++) {
                    const VV = nF(GV, FV, 0);
                    for (let kV = gV; kV < YV; kV++) {
                      const iV = oV[VV + kV];
                      0 !== fV[iV] && KV.push(LV + GV, XV + FV, eV + kV, iV)
                    }
                  }
                }
              }
            }
          }
        }
        return IV
      }
      columnTops(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        ! function(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV) {
          const XV = uF.h.UX,
            MV = iV - FV;
          let LV = MV * (lV - kV);
          IV.fill(0, 0, LV);
          for (let jV = Math.floor((KV - 1) / XV);
            (jV + 1) * XV > fV; jV--) {
            const RV = jV * XV;
            for (let eV = Math.floor(FV / XV); eV * XV < iV; eV++) {
              const gV = eV * XV,
                YV = Math.max(FV - gV, 0),
                wV = Math.min(iV - gV, XV);
              for (let iV = Math.floor(kV / XV); iV * XV < lV; iV++) {
                const oV = VV(eV, jV, iV);
                if (!oV) continue;
                const OV = iV * XV,
                  tV = Math.max(kV - OV, 0),
                  qV = Math.min(lV - OV, XV),
                  AV = oV.jGV,
                  TV = oV.JL,
                  cV = TV.data;
                for (let VV = Math.min(KV - 1 - RV, XV - 1); VV >= Math.max(fV - RV, 0); VV--) {
                  const iV = AV[VV],
                    lV = iV === GV;
                  if (lV || 0 !== yV[iV]) {
                    for (let GV = YV; GV < wV; GV++)
                      for (let fV = tV; fV < qV; fV++) {
                        const KV = (OV + fV - kV) * MV + gV + GV - FV;
                        if (0 !== IV[KV]) continue;
                        const XV = lV ? cV[TV.index(GV, VV, fV)] : iV;
                        0 !== yV[XV] && (IV[KV] = XV, dV[KV] = RV + VV, LV--)
                      }
                    if (0 === LV) return
                  }
                }
              }
            }
          }
        }(((VV, GV, FV) => {
          var kV;
          return null !== (kV = this.chunks.get((0, rF.c)(VV, GV, FV))) && void 0 !== kV ? kV : null
        }), SF, VV, GV, FV, kV, iV, lV, fV, KV, yV)
      }
      dataCleared(VV, GV, FV) {
        var kV;
        const iV = Math.floor(VV),
          lV = Math.floor(GV),
          fV = Math.floor(FV);
        return !0 === (null === (kV = this.chunkAt(iV, lV, fV)) || void 0 === kV ? void 0 : kV.dataCleared(hF(iV, lV, fV)))
      }
      isWalkThrough(VV) {
        if (!Number.isInteger(VV) || VV < 0 || VV > 65535) return !1;
        const GV = this.walkWords(),
          FV = VV >>> 5;
        return FV < GV.length && 1 === (GV[FV] >>> (31 & VV) & 1)
      }
      walkWords() {
        const VV = this.memory().buffer;
        var GV;
        VV !== this.walkBuffer && (this.walkBuffer = VV, this.walk = null !== (GV = (0, gV.r)(Uint32Array, VV, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== GV ? GV : bF);
        return this.walk
      }
      chunkAt(VV, GV, FV) {
        if ((0 | VV) !== VV || (0 | GV) !== GV || (0 | FV) !== FV) return;
        const kV = (0, rF.c)(VV >> WF, GV >> WF, FV >> WF);
        return kV !== this.lastKey && (this.lastKey = kV, this.lastChunk = this.chunks.get(kV)), this.lastChunk
      }
    }
    var Vk = FV(45272),
      Gk = FV(53997),
      Fk = FV(9799),
      kk = FV(54005);
    const ik = {
        Yy: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(fV.ac.map((VV => [VV, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(fV.ac.map((VV => [VV, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      lk = {
        [mV.f.WOOD]: {},
        [mV.f.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [mV.f.SPEED]: {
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
      fk = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      Kk = {
        Yy: 2.5,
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
        steering: fk
      },
      yk = {
        ...fk,
        gripStrength: 5,
        turnRate: 2.2
      },
      Ik = {
        Yy: 3,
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
        steering: yk,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function dk(VV, GV) {
      return {
        ...Ik,
        speedMultiplier: GV,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: VV
        },
        horizontalBounciness: 0,
        steering: {
          ...yk,
          turnRate: 1.65
        }
      }
    }
    const Xk = {
      [mV.i.KART]: {},
      [mV.i.OFF_ROADER]: Ik,
      [mV.i.CAR]: {
        Yy: 2.75,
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
          ...fk,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((VV => [VV, .6])))
      },
      [mV.i.GOLD_MINING_DRILL]: dk("Gold Mining Drill", 5),
      [mV.i.IRON_MINING_DRILL]: dk("Iron Mining Drill", 4),
      [mV.i.DIAMOND_MINING_DRILL]: dk("Diamond Mining Drill", 6),
      [mV.i.MOONSTONE_MINING_DRILL]: dk("Moonstone Mining Drill", 7),
      [mV.i.ARMORED_CAR]: {
        Yy: 4.5,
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
          ...fk,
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

    function Mk(VV) {
      return {
        model: "cameraDirection",
        maxSpeed: VV,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const Lk = {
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
          activeMovementType: mV.o.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: Mk(13)
      },
      jk = {
        [mV.m.WOOD]: {},
        [mV.m.IRON]: {
          airborneMovement: Mk(17)
        },
        [mV.m.GOLD]: {
          airborneMovement: Mk(21)
        },
        [mV.m.DIAMOND]: {
          airborneMovement: Mk(25)
        }
      },
      Rk = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...gk("Red"),
        airborneMode: {
          activeMovementType: mV.o.FLOATING,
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
      ek = {
        [mV.c.YELLOW]: gk("Yellow"),
        [mV.c.WHITE]: gk("White"),
        [mV.c.RED]: gk("Red"),
        [mV.c.PURPLE]: gk("Purple"),
        [mV.c.PINK]: gk("Pink"),
        [mV.c.ORANGE]: gk("Orange"),
        [mV.c.MAGENTA]: gk("Magenta"),
        [mV.c.LIME]: gk("Lime"),
        [mV.c.LIGHT_GRAY]: gk("Light Gray"),
        [mV.c.LIGHT_BLUE]: gk("Light Blue"),
        [mV.c.GREEN]: gk("Green"),
        [mV.c.GRAY]: gk("Gray"),
        [mV.c.CYAN]: gk("Cyan"),
        [mV.c.BROWN]: gk("Brown"),
        [mV.c.BLUE]: gk("Blue"),
        [mV.c.BLACK]: gk("Black")
      };

    function gk(VV) {
      return {
        effect: {
          name: "Floating",
          icon: `${VV} Balloon`,
          duration: 16e3
        }
      }
    }
    const Yk = {
      [mV.t.ROTATION_1]: {
        fixedHeading: 0
      },
      [mV.t.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [mV.t.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [mV.t.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var wk = function(VV) {
      return VV[VV.Unset = 0] = "Unset", VV[VV.Off = 1] = "Off", VV[VV.On = 2] = "On", VV
    }(wk || {});
    class Ok {
      constructor(VV, GV) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...kk.b,
          ...VV
        };
        const FV = {};
        for (const yV in GV) {
          const VV = Number(yV);
          FV[VV] = {
            ...this.baseSettings,
            ...GV[VV]
          }
        }
        this.tierSettings = {
          ...FV
        };
        const kV = {},
          iV = {};
        for (const yV in this.baseSettings) {
          const VV = this.baseSettings[yV];
          if ("number" !== typeof VV) continue;
          let GV = VV,
            FV = VV;
          for (const kV in this.tierSettings) {
            const VV = this.tierSettings[kV][yV];
            "number" === typeof VV && (VV > FV && (FV = VV), VV < GV && (GV = VV))
          }
          kV[yV] = GV, iV[yV] = FV
        }
        this.minSettings = {
          ...kV
        }, this.maxSettings = {
          ...iV
        };
        const lV = this.buildTierLookups((VV => VV.speedMultiplierByBlock), tk),
          fV = this.buildTierLookups((VV => VV.canAutoStepByBlock), qk);
        this.baseBlockLookups = {
          speedMultiplier: lV.base,
          canAutoStep: fV.base
        };
        const KV = {};
        for (const yV in this.tierSettings) {
          const VV = Number(yV);
          KV[VV] = {
            speedMultiplier: lV.tiers[VV],
            canAutoStep: fV.tiers[VV]
          }
        }
        this.tierBlockLookups = KV
      }
      getAllSettingsForTier(VV) {
        return null === VV ? this.baseSettings : this.tierSettings[VV]
      }
      getBlockLookupsForTier(VV) {
        return null === VV ? this.baseBlockLookups : this.tierBlockLookups[VV]
      }
      getMinSetting(VV) {
        return this.minSettings[VV]
      }
      getMaxSetting(VV) {
        return this.maxSettings[VV]
      }
      buildTierLookups(VV, GV) {
        const FV = VV(this.baseSettings),
          kV = GV(FV),
          iV = {};
        for (const lV in this.tierSettings) {
          const fV = Number(lV),
            KV = VV(this.tierSettings[fV]);
          iV[fV] = KV === FV ? kV : GV(KV)
        }
        return {
          base: kV,
          tiers: iV
        }
      }
    }

    function tk(VV) {
      return (0, fV.ec)(VV) ? null : (0, fV.P)(Fk.r, (GV => {
        var FV;
        return null !== (FV = VV[(0, Fk.j)(GV)]) && void 0 !== FV ? FV : 1
      }), Float64Array)
    }

    function qk(VV) {
      return (0, fV.ec)(VV) ? null : (0, fV.P)(Fk.r, (GV => {
        const FV = VV[(0, Fk.j)(GV)];
        return void 0 === FV ? wk.Unset : FV ? wk.On : wk.Off
      }), Uint8Array)
    }
    const Ak = {
      [mV.s.DEFAULT]: new Ok(kk.b, {}),
      [mV.s.BOAT]: new Ok(ik, lk),
      [mV.s.GLIDER]: new Ok(Lk, jk),
      [mV.s.BALLOON]: new Ok(Rk, ek),
      [mV.s.SLEEPING]: new Ok({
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
      }, Yk),
      [mV.s.RIDING_MOB]: new Ok({
        Yy: 1,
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
      [mV.s.CAR]: new Ok(Kk, Xk),
      [mV.s.HOVERCRAFT]: new Ok({
        Yy: .5,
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
    const Tk = (0, Fk.n)("Water"),
      ck = (0, Fk.n)("Lava"),
      pk = ((0, Fk.n)("Air"), (0, Fk.n)("River Water"), {
        physicsState: {
          type: mV.s.CAR,
          tier: mV.i.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      ak = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function Bk(VV, GV, FV) {
      return {
        meshItemName: `INTERNAL_MESH_${VV}`,
        physicsState: {
          type: mV.s.CAR,
          tier: GV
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
            icon: VV
          },
          ...FV
        }
      }
    }
    const mk = (Dk = mV.s.CAR, Ck = mV.i.OFF_ROADER, Ak[Dk].getAllSettingsForTier(Ck));
    var Dk, Ck;
    const Uk = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: mV.s.BOAT,
          tier: mV.f.WOOD
        },
        validBlockIds: [Tk, ck],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: mV.s.BOAT,
          tier: mV.f.OBSIDIAN
        },
        validBlockIds: [Tk, ck],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: mV.s.BOAT,
          tier: mV.f.SPEED
        },
        validBlockIds: [Tk],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: mV.s.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...pk,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: mV.s.CAR,
          tier: mV.i.OFF_ROADER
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
        ...ak,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: mV.s.CAR,
          tier: mV.i.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...ak,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: mV.s.CAR,
          tier: mV.i.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...ak,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: mV.s.CAR,
          tier: mV.i.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...ak,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: mV.s.CAR,
          tier: mV.i.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: mV.s.CAR,
          tier: mV.i.ARMORED_CAR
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
          type: mV.s.CAR,
          tier: mV.i.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": Bk("City Mini", mV.i.CAR),
      "Muscle Car": Bk("Muscle Car", mV.i.CAR),
      "Police Car": Bk("Police Car", mV.i.CAR),
      "F1 Racer": Bk("F1 Racer", mV.i.KART),
      Truck: Bk("Truck", mV.i.ARMORED_CAR),
      "Monster Truck": Bk("Monster Truck", mV.i.OFF_ROADER),
      "Amphibious Buggy": {
        ...Bk("Amphibious Buggy", mV.i.OFF_ROADER, {
          Yy: .5,
          jumpMultiplier: .5 * mk.jumpMultiplier / mk.Yy,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...mk.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: Bk("Motorcycle", mV.i.KART)
    };
    Object.values(Uk).map((VV => VV.meshItemName));
    const Jk = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      Ek = {
        "Yellow Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.YELLOW
          }
        },
        "White Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.WHITE
          }
        },
        "Red Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.RED
          }
        },
        "Purple Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.PURPLE
          }
        },
        "Pink Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.PINK
          }
        },
        "Orange Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.ORANGE
          }
        },
        "Magenta Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.MAGENTA
          }
        },
        "Lime Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.LIME
          }
        },
        "Light Gray Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.GREEN
          }
        },
        "Gray Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.GRAY
          }
        },
        "Cyan Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.CYAN
          }
        },
        "Brown Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.BROWN
          }
        },
        "Blue Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.BLUE
          }
        },
        "Black Balloon": {
          ...Jk,
          physicsState: {
            type: mV.s.BALLOON,
            tier: mV.c.BLACK
          }
        }
      };
    const uk = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      rk = {
        "Wood Hang Glider": {
          ...uk,
          physicsState: {
            type: mV.s.GLIDER,
            tier: mV.m.WOOD
          }
        },
        "Iron Hang Glider": {
          ...uk,
          physicsState: {
            type: mV.s.GLIDER,
            tier: mV.m.IRON
          }
        },
        "Gold Hang Glider": {
          ...uk,
          physicsState: {
            type: mV.s.GLIDER,
            tier: mV.m.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...uk,
          physicsState: {
            type: mV.s.GLIDER,
            tier: mV.m.DIAMOND
          }
        }
      };
    const Zk = new Set(Object.values(Ek).map((VV => VV.physicsState.type))),
      Wk = new Set(Object.values(rk).map((VV => VV.physicsState.type)));

    function vk(VV) {
      return VV === mV.s.DEFAULT || function(VV) {
        return Zk.has(VV) || Wk.has(VV)
      }(VV)
    }
    var Sk = FV(21),
      Pk = FV(45281),
      Hk = FV(42376),
      nk = FV(39198),
      xk = FV(45286);
    const sk = {
        now: () => performance.now(),
        after: (VV, GV) => {
          const FV = setTimeout(GV, VV);
          return () => {
            clearTimeout(FV)
          }
        }
      },
      Nk = xk.d / xk.j * 1e3 + 200;
    class zk {
      constructor(VV, GV, FV) {
        this.send = VV, this.isSuspended = GV, this.clock = FV, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(VV, GV) {
        const FV = (0, xk.n)(VV, GV);
        null !== FV && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(VV)}: 100 are already waiting to be sent`) : (this.held.push({
          message: FV,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(FV))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < xk.d || this.clock.now() - this.sentAt[0] >= Nk
      }
      sendNow(VV) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > xk.d && this.sentAt.shift(), this.send(VV)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= xk.h) return;
        const VV = this.held.map((VV => {
          let {
            message: GV
          } = VV;
          return GV.RX
        }));
        this.held.length = 0, console.warn(`Dropping ${VV.length} game messages, the oldest held over ${xk.h} ms: ${JSON.stringify(VV)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const VV = this.isSuspended() ? 250 : this.sentAt[0] + Nk - this.clock.now();
        this.cancelFlush = this.clock.after(VV, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const VV = this.held[0];
            this.held.shift(), this.sendNow(VV.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var bk = FV(4380),
      hk = FV.n(bk);
    const Qk = [1, 1, 1];

    function Vi(VV) {
      if (!VV) return [...Qk];
      try {
        const [GV, FV, kV] = hk()(VV).rgb().array();
        return [GV / 255, FV / 255, kV / 255]
      } catch (GV) {
        return console.warn(`Invalid groundArrowPath colour "${VV}":`, GV), [...Qk]
      }
    }
    var Gi = FV(7941),
      Fi = FV(971);
    const ki = {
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
      ii = new Map,
      li = new WeakMap;

    function fi(VV, GV) {
      let {
        howl: FV,
        id: kV,
        restore: iV,
        input: lV,
        masterGain: fV
      } = GV;
      FV.off("stop", iV, kV), FV.off("end", iV, kV), li.delete(VV), VV.disconnect(lV), VV.connect(fV)
    }

    function Ki(VV, GV, FV) {
      const kV = ii.get(FV);
      if ((null === kV || void 0 === kV ? void 0 : kV.context) === VV) return kV;
      const {
        hz: iV,
        dry: lV,
        wet: fV
      } = ki[FV], KV = VV.createBiquadFilter();
      KV.type = "lowpass", KV.frequency.value = iV;
      const yV = VV.createGain();
      if (yV.gain.value = lV, KV.connect(yV).connect(GV), fV > 0) {
        const FV = VV.createConvolver();
        FV.buffer = function(VV) {
          const GV = Math.round(2.2 * VV.sampleRate),
            FV = VV.createBuffer(2, GV, VV.sampleRate);
          for (let kV = 0; kV < 2; kV++) {
            const VV = FV.getChannelData(kV);
            for (let FV = 0; FV < GV; FV++) VV[FV] = (2 * Math.random() - 1) * (1 - FV / GV) ** 3
          }
          return FV
        }(VV);
        const kV = VV.createGain();
        kV.gain.value = fV, KV.connect(FV).connect(kV).connect(GV)
      }
      return ii.set(FV, KV), KV
    }
    var yi = FV(39001);
    const Ii = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      di = [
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
      Xi = di.map((VV => {
        let [GV] = VV;
        return GV
      })),
      Mi = Uint8Array.from(di, (VV => {
        let [, GV] = VV;
        return GV
      })),
      Li = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      ji = 8,
      Ri = [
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
    var ei = FV(13505),
      gi = FV(38974),
      Yi = FV(1754),
      wi = FV(42387);
    const oi = "waterEnter",
      Oi = "waterDive",
      ti = "waterSwim",
      qi = "waterUnder",
      Ai = "waterMove",
      Ti = "waterBubble",
      ci = [qi, Ai],
      ai = [oi, Oi, ti, Ti, ...ci];

    function Bi(VV, GV) {
      const FV = VV.getDurationMs();
      return FV > 0 ? VV.loudness * Math.max(0, 1 - (GV - VV.startMs) / FV) : 0
    }
    class mi {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = VV, this.maxPerGroup = GV, this.voices = []
      }
      admit(VV) {
        if (this.voices = this.voices.filter((VV => VV.isAlive())), null !== VV.group) {
          const GV = this.voices.filter((GV => GV.group === VV.group));
          if (GV.length >= this.maxPerGroup && !this.dropLeastWorth(GV, VV)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, VV)) && (this.voices.push(VV), !0)
      }
      dropLeastWorth(VV, GV) {
        let FV = null,
          kV = 1 / 0;
        for (const iV of VV) {
          if (!iV.canStop()) continue;
          const VV = Bi(iV, GV.startMs);
          VV < kV && (FV = iV, kV = VV)
        }
        return !(!FV || GV.loudness < kV) && (this.voices.splice(this.voices.indexOf(FV), 1), FV.stop(), !0)
      }
    }
    class Di {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fi.d;
        this.sound = VV, this.onError = GV, this.idle = FV, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = VV => {
          this.cancelIdle = null;
          try {
            if (VV.timeRemaining() >= 1) {
              let VV = this.queue.shift();
              for (; void 0 !== VV && !this.load(VV);) VV = this.queue.shift()
            }
          } catch (GV) {
            this.onError(GV)
          } finally {
            this.schedule()
          }
        }
      }
      preload(VV) {
        const GV = [...VV].sort(((VV, GV) => VV - GV));
        for (const FV of GV) this.asked.has(FV) || (this.asked.add(FV), this.queue.push(FV));
        this.schedule()
      }
      cancel() {
        var VV;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (VV = this.cancelIdle) || void 0 === VV || VV.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(VV) {
        const GV = this.sound(VV, !1),
          FV = this.sound(VV, !0),
          [kV, iV] = "unloaded" === GV.state() && "unloaded" !== FV.state() ? [FV, GV] : [GV, FV],
          lV = this.gen,
          fV = () => {
            try {
              lV === this.gen && "unloaded" === iV.state() && iV.load()
            } catch (VV) {
              this.onError(VV)
            }
          },
          KV = kV.state();
        return "unloaded" === KV ? (kV.once("load", fV), kV.load(), !0) : "unloaded" === iV.state() && ("loading" === KV ? (kV.once("load", fV), !1) : (iV.load(), !0))
      }
    }
    var Ci = FV(44144);

    function Ui(VV) {
      var GV;
      const FV = function(VV) {
        let GV = 0,
          FV = Xi.length;
        for (; GV < FV;) {
          const kV = GV + FV >>> 1;
          Xi[kV] < VV ? GV = kV + 1 : FV = kV
        }
        return GV
      }(VV);
      if ("" === VV || null === (GV = Xi[FV]) || void 0 === GV || !GV.startsWith(VV)) return null;
      if (Xi[FV] === VV) return [FV, 1];
      let kV = FV + 1;
      for (; kV < Xi.length && Xi[kV].startsWith(VV);) kV++;
      return [FV, kV - FV]
    }

    function Ji(VV) {
      let [GV, FV] = VV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === FV ? GV : GV + Math.floor(kV() * FV)
    }

    function Ei(VV) {
      for (const GV of Ri)
        if (GV[0] <= VV && VV < GV[0] + GV[1]) return GV;
      return null
    }

    function ui(VV) {
      const GV = [];
      for (const FV of VV) {
        const VV = Ui(FV);
        if (null !== VV)
          for (let FV = VV[0]; FV < VV[0] + VV[1]; FV++) GV.push(FV)
      }
      return GV
    }

    function ri(VV) {
      const GV = [];
      for (let FV = 0; FV < Mi.length; FV++) Mi[FV] === VV && GV.push(FV);
      return GV
    }
    const Zi = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Wi = uF.h.Ij * uF.h.playerEyeToHeightRatio,
      vi = [0, 0, -1, 0, 1, 0],
      Si = Ii.indexOf("note");

    function Pi(VV) {
      return VV >= 0 ? Math.min(1, VV) : 0
    }
    class Hi {
      constructor(VV, GV, FV, kV, iV) {
        this.group = VV, this.loudness = GV, this.startMs = FV, this.howl = kV, this.host = iV, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const VV = this.host.alive(this.id);
        return VV ? 1e3 * this.howl.duration(this.id) / VV.rate : 0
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
    class ni {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kV = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = VV, this.listener = GV, this.now = FV, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new mi, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: VV => this.aliveVoice(VV),
          started: VV => this.started.has(VV),
          drop: VV => {
            var GV;
            null === (GV = this.live.get(VV)) || void 0 === GV || GV.howl.stop(VV), this.forget(VV)
          }
        }, this.handlers = {
          playSound: (VV, GV, FV, kV, iV, lV, fV, KV, yV) => {
            if (kV >= Xi.length) return;
            const IV = 0 !== (iV & YV.Ud.Loop);
            (0, Yi.o)("audio") && Xi[kV].startsWith("water") && (0, Yi.l)("audio", `water: play ${Xi[kV]} volume ${fV.toFixed(2)}${IV?" loop":""}${iV&YV.Ud.TwoD?"":" spatial (not the local player's)"}`), iV & YV.Ud.TwoD ? this.start(kV, !1, fV, lV, KV, IV, Ei(kV)) : this.startSpatial(kV, fV, lV, KV, IV, VV, GV, FV, yV, this.earDistSq(VV, GV, FV), Ei(kV))
          },
          soundPos: (VV, GV, FV, kV) => {
            const iV = this.core.get(kV);
            var lV;
            void 0 !== iV && (null === (lV = this.live.get(iV)) || void 0 === lV || lV.howl.pos(FV, GV, VV, iV))
          },
          soundSet: (VV, GV, FV, kV) => {
            const iV = this.core.get(VV),
              lV = void 0 === iV ? void 0 : this.live.get(iV);
            void 0 !== iV && lV && (this.setRel(iV, GV), lV.rate = FV, lV.howl.rate(FV, iV), lV.spatial && lV.howl.pannerAttr({
              refDistance: kV
            }, iV))
          },
          soundFade: (VV, GV, FV, kV) => {
            const iV = this.core.get(VV);
            void 0 !== iV && this.fade(iV, GV, FV, 0 !== (kV & YV.Rd.StopAfter))
          },
          soundStop: VV => {
            const GV = this.core.get(VV);
            var FV;
            void 0 !== GV && (null === (FV = this.live.get(GV)) || void 0 === FV || FV.howl.stop(GV), this.forget(GV))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Di(((VV, GV) => this.howl(VV, GV)), (VV => {
          this.errors++, console.error("Audio preload failed", VV)
        }), kV)
      }
      preload(VV) {
        this.loader.preload(VV)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let VV = 0; VV < Xi.length; VV++) {
          if (gi.e.has(Ii[Mi[VV]])) continue;
          const GV = [];
          for (const FV of [!1, !0]) {
            const kV = xi(VV, FV),
              iV = this.howls.get(kV);
            void 0 !== iV && "loading" !== iV.state() && GV.push({
              key: kV,
              howl: iV
            })
          }
          if (GV.some((VV => {
              let {
                howl: GV
              } = VV;
              return "loaded" === GV.state()
            })))
            for (const {
                key: VV,
                howl: FV
              }
              of GV) this.howls.delete(VV), "loaded" === FV.state() ? (0, ei.g)(FV) : FV.unload()
        }
      }
      onAudioEvent(VV, GV, FV, kV) {
        if (VV < YV.q.PlaySound || VV > YV.q.SoundReset) return !1;
        try {
          return (0, YV.ce)(VV, GV, FV, kV, this.handlers)
        } catch (iV) {
          return this.errors++, console.error("Audio event failed", iV), !0
        }
      }
      applyListener(VV) {
        const GV = 0 !== YV.z.underwater(VV, 0);
        GV !== this.underwater && (this.underwater = GV, this.listener.muffle(GV));
        const FV = 0 !== YV.z.waterNear(VV, 0);
        if (FV !== this.waterNear && (this.waterNear = FV, FV)) try {
          for (const VV of ui(ci)) {
            const GV = this.howl(VV, !1);
            "unloaded" === GV.state() && GV.load()
          }
        } catch (lV) {
          this.errors++, console.error("Audio preload failed", lV)
        }
        const kV = this.nextPose;
        for (let fV = 0; fV < 3; fV++) kV[2 - fV] = YV.z.listener(VV, 0, fV), kV[5 - fV] = YV.z.forward(VV, 0, fV), kV[8 - fV] = YV.z.up(VV, 0, fV);
        0 === kV[3] && 0 === kV[4] && 0 === kV[5] && kV.set(this.posed ? this.pose.subarray(3) : vi, 3);
        for (let fV = 0; fV < 9; fV++)
          if (!Number.isFinite(kV[fV])) return;
        const iV = this.pose;
        if (this.posed) {
          let VV = !0;
          for (let GV = 0; GV < 9 && VV; GV++) VV = kV[GV] === iV[GV];
          if (VV) return
        }
        this.listener.apply(kV) && (iV.set(kV), this.posed = !0)
      }
      playGame(VV, GV, FV, kV, iV, lV, fV) {
        const KV = Ui(VV);
        if (null === KV) return Ci.b;
        const yV = Ji(KV),
          IV = KV[1] > 1 ? KV : null;
        if (!FV) {
          const {
            howl: VV,
            id: FV
          } = this.start(yV, !1, GV, 0, 1, fV, IV);
          return this.gameSound(VV, FV, !1)
        }
        const dV = FV[0],
          XV = FV[1] + Wi,
          MV = FV[2];
        if (!Number.isFinite(dV) || !Number.isFinite(XV) || !Number.isFinite(MV)) return Ci.b;
        let LV;
        if (kV) {
          const VV = dV - kV[0],
            GV = XV - kV[1],
            FV = MV - kV[2];
          if (LV = VV * VV + GV * GV + FV * FV, LV > iV * iV) return Ci.b
        } else LV = this.earDistSq(dV, XV, MV);
        const jV = this.startSpatial(yV, GV, 0, 1, fV, dV, XV, MV, lV, LV, IV);
        return jV ? this.gameSound(jV.howl, jV.id, !0) : Ci.b
      }
      setMaster(VV, GV) {
        this.level = Pi(VV);
        const FV = GV ? this.level : 0;
        if (FV !== this.master) {
          this.master = FV;
          for (const [VV, GV] of this.live) GV.fadeMs = 0, GV.gain = GV.rel * this.master, (0, ei.f)(GV.howl, GV.gain, VV)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const GV of [...this.core.values()]) {
          var VV;
          null === (VV = this.live.get(GV)) || void 0 === VV || VV.howl.stop(GV)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [VV, GV] of [...this.live]) GV.howl.stop(VV), this.forget(VV);
        this.core.clear()
      }
      gameSound(VV, GV, FV) {
        const kV = {
          stop: () => (this.live.has(GV) && VV.stop(GV), kV),
          fade: (VV, FV, iV) => {
            var lV, fV;
            const KV = this.level > 0 ? FV / this.level : FV > 0 && null !== (lV = null === (fV = this.live.get(GV)) || void 0 === fV ? void 0 : fV.rel) && void 0 !== lV ? lV : 0;
            return this.fade(GV, KV, iV, !1), kV
          },
          rate: FV => {
            const iV = this.live.get(GV);
            return iV && (iV.rate = function(VV) {
              return VV > 0 && VV < 1 / 0 ? VV : 1
            }(FV), VV.rate(iV.rate, GV)), kV
          },
          getVolume: () => {
            var VV, FV;
            return (null !== (VV = null === (FV = this.live.get(GV)) || void 0 === FV ? void 0 : FV.rel) && void 0 !== VV ? VV : 0) * this.level
          },
          getRelativeVolume: () => {
            var VV, FV;
            return null !== (VV = null === (FV = this.live.get(GV)) || void 0 === FV ? void 0 : FV.rel) && void 0 !== VV ? VV : 0
          },
          setRelativeVolume: VV => (this.setRel(GV, VV), kV),
          setPannerAttr: iV => {
            if (FV && this.live.has(GV)) {
              const FV = {
                ...Zi,
                refDistance: 3
              };
              for (const [VV, GV] of Object.entries(iV)) "number" !== typeof GV && "string" !== typeof GV || (FV[VV] = GV);
              VV.pannerAttr({
                coneOuterAngle: FV.coneOuterAngle
              }, GV), VV.pannerAttr(FV, GV)
            }
            return kV
          },
          setPosition: iV => (FV && this.live.has(GV) && Number.isFinite(iV[0] + iV[1] + iV[2]) && VV.pos(iV[2], iV[1], iV[0], GV), kV),
          setMuffle: FV => (this.live.has(GV) && this.listener.muffleSound(VV, GV, FV), kV)
        };
        return kV
      }
      startSpatial(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV) {
        const XV = this.howl(VV, !0);
        let MV = null;
        if (!iV) {
          if (this.failed.has(XV)) return null;
          const FV = Mi[VV] === Si ? null : (LV = Xi[VV]).replace(/[_\-\s]*\d+$/, "") || LV,
            kV = function(VV, GV, FV) {
              return FV <= 0 ? 0 : VV * FV / Math.max(GV, FV)
            }(Pi(GV), Math.sqrt(IV), yV);
          if (MV = new Hi(FV, kV, this.now(), XV, this.voiceHost), !this.voices.admit(MV)) return null
        }
        var LV;
        this.loadOnFirstPlay(XV, dV, !0);
        const jV = function(VV, GV, FV, kV, iV) {
          if ("loaded" !== VV.state() || 0 !== VV._queue.length || !Number.isFinite(GV + FV + kV)) return iV();
          VV._pos = [kV, FV, GV];
          try {
            return iV()
          } finally {
            VV._pos = null
          }
        }(XV, lV, fV, KV, (() => this.start(VV, !0, GV, FV, kV, iV, dV)));
        return MV && (MV.id = jV.id, MV.direct = "loaded" === XV.state() && !XV._playLock), XV.pannerAttr({
          coneOuterAngle: 360
        }, jV.id), XV.pannerAttr({
          ...Zi,
          refDistance: yV
        }, jV.id), XV.pos(KV, fV, lV, jV.id), !iV && this.posed && (0, wi.h)() && (0, wi.g)(Ii[Mi[VV]], Xi[VV], lV - this.pose[2], KV - this.pose[0]), jV
      }
      aliveVoice(VV) {
        const GV = this.live.get(VV);
        if (!GV) return;
        const FV = GV.howl._soundById(VV);
        if (FV && !FV._ended) return GV;
        this.forget(VV)
      }
      earDistSq(VV, GV, FV) {
        if (!this.posed) return 0;
        const kV = VV - this.pose[2],
          iV = GV - this.pose[1],
          lV = FV - this.pose[0];
        return kV * kV + iV * iV + lV * lV
      }
      start(VV, GV, FV, kV, iV, lV, fV) {
        const KV = Pi(FV),
          yV = this.howl(VV, GV);
        this.loadOnFirstPlay(yV, fV, GV);
        const IV = yV.play(ei.d),
          dV = KV * this.master;
        return (0, ei.f)(yV, dV, IV), this.live.set(IV, {
          howl: yV,
          rel: KV,
          gain: dV,
          fadeFrom: dV,
          fadeAt: 0,
          fadeMs: 0,
          rate: iV,
          handle: kV,
          spatial: GV,
          stopTimer: void 0
        }), 0 !== kV && this.core.set(kV, IV), 1 !== iV && yV.rate(iV, IV), lV && yV.loop(!0, IV), {
          howl: yV,
          id: IV
        }
      }
      loadOnFirstPlay(VV, GV, FV) {
        "unloaded" === VV.state() && (VV.load(), null !== GV && this.loadPick(GV, FV))
      }
      loadPick(VV, GV) {
        let [FV, kV] = VV;
        for (let lV = FV; lV < FV + kV; lV++) {
          var iV;
          const VV = this.howl(lV, GV);
          "unloaded" === VV.state() && "loading" !== (null === (iV = this.howls.get(xi(lV, !GV))) || void 0 === iV ? void 0 : iV.state()) && VV.load()
        }
      }
      howl(VV, GV) {
        const FV = xi(VV, GV);
        let kV = this.howls.get(FV);
        if (!kV) {
          const iV = this.createHowl(Xi[VV], GV);
          iV.on("end", (VV => {
            iV.loop(VV) || this.forget(VV)
          })), iV.on("stop", (VV => {
            this.forget(VV)
          })), iV.on("play", (VV => {
            this.live.has(VV) && this.started.add(VV)
          })), iV.on("loaderror", (VV => {
            if ("loaded" !== iV.state()) {
              this.failed.add(iV);
              for (const [VV, GV] of this.live) GV.howl === iV && this.forget(VV)
            } else "number" === typeof VV && this.forget(VV)
          })), this.howls.set(FV, iV), kV = iV
        }
        return kV
      }
      setRel(VV, GV) {
        const FV = this.live.get(VV);
        FV && (si(FV), FV.fadeMs = 0, FV.rel = Pi(GV), FV.gain = FV.rel * this.master, (0, ei.f)(FV.howl, FV.gain, VV))
      }
      fade(VV, GV, FV, kV) {
        const iV = this.live.get(VV);
        if (!iV) return;
        si(iV);
        const {
          howl: lV
        } = iV, fV = this.gainNow(iV);
        iV.rel = Pi(GV), iV.gain = iV.rel * this.master;
        const KV = FV > 0 ? Math.min(FV, 65535) : 0,
          yV = "loaded" !== lV.state() || lV._playLock,
          IV = 0 === KV || fV === iV.gain || yV && lV._queue.some((VV => "fade" === VV.event));
        iV.fadeMs = IV ? 0 : KV, IV ? (0, ei.f)(lV, iV.gain, VV) : (iV.fadeFrom = fV, iV.fadeAt = this.now(), lV.fade(fV, iV.gain, KV, VV)), kV && (IV ? lV.stop(VV) : iV.stopTimer = setTimeout((() => {
          iV.stopTimer = void 0, lV.stop(VV)
        }), KV))
      }
      gainNow(VV) {
        if (VV.fadeMs > 0) {
          const GV = (this.now() - VV.fadeAt) / VV.fadeMs;
          if (GV < 1) return VV.fadeFrom + (VV.gain - VV.fadeFrom) * Math.max(0, GV);
          VV.fadeMs = 0
        }
        return VV.gain
      }
      forget(VV) {
        this.started.delete(VV);
        const GV = this.live.get(VV);
        GV && (si(GV), this.live.delete(VV), 0 !== GV.handle && this.core.get(GV.handle) === VV && this.core.delete(GV.handle))
      }
    }

    function xi(VV, GV) {
      return 2 * VV + (GV ? 1 : 0)
    }

    function si(VV) {
      void 0 !== VV.stopTimer && (clearTimeout(VV.stopTimer), VV.stopTimer = void 0)
    }
    var Ni = FV(43963);

    function zi(VV, GV) {
      return GV.set(VV), GV
    }
    class bi {
      constructor(VV, GV, FV, kV) {
        this.key = VV, this.model = GV, this.host = kV, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.PJ = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.jj = !1, this.capacity = Math.max(1, Math.ceil(FV)), this.records = new Float32Array(this.capacity * Vk.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * YV.nc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(kV.cmd())
      }
      setOrigin(VV, GV, FV) {
        this.origin[0] = VV, this.origin[1] = GV, this.origin[2] = FV
      }
      markDirty(VV) {
        !this.jj && VV >= 0 && VV < this.capacity && VV < YV.nc.Max && this.bC(VV, VV + 1)
      }
      commit(VV) {
        if (this.jj) return;
        (VV = Math.min(Math.max(Math.floor(VV), 0), this.capacity, YV.nc.Max)) > this.count && this.bC(this.count, VV), this.count = VV;
        const {
          origin: GV,
          sentOrigin: FV,
          dirtyList: kV
        } = this, iV = this.PJ !== VV, lV = FV[0] !== GV[0] || FV[1] !== GV[1] || FV[2] !== GV[2];
        if (0 === kV.length && !iV && !lV) return;
        const fV = this.host.cmd();
        if (!fV || !this.make(fV)) return;
        const KV = kV.length,
          {
            records: yV,
            tailView: IV
          } = this;
        for (let dV = 0; dV < KV; dV++) {
          const VV = kV[dV],
            GV = VV * Vk.c,
            FV = dV * YV.nc.Bytes,
            iV = 0 !== yV[GV + Vk.g] ? YV.nc.Hidden : 0;
          IV.setUint32(FV, (VV | iV) >>> 0, !0), IV.setFloat32(FV + 4, yV[GV], !0), IV.setFloat32(FV + 8, yV[GV + 1], !0), IV.setFloat32(FV + 12, yV[GV + 2], !0)
        }
        if ((0, YV.Me)(fV, 0, this.key, VV, GV, KV, this.tailOf(KV))) {
          for (let VV = 0; VV < KV; VV++) this.isDirty[kV[VV]] = 0;
          kV.length = 0, this.PJ = VV, FV[0] = GV[0], FV[1] = GV[1], FV[2] = GV[2]
        }
      }
      grow(VV) {
        (VV = Math.ceil(VV)) <= this.capacity || this.jj || (this.records = zi(this.records, new Float32Array(VV * Vk.c)), this.isDirty = zi(this.isDirty, new Uint8Array(VV)), this.tail = new Uint8Array(VV * YV.nc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = VV)
      }
      dispose() {
        this.jj || (this.jj = !0, this.host.jj(this, this.made ? this.key : null))
      }
      make(VV) {
        if (!this.made && VV) {
          const {
            item: GV,
            scale: FV,
            yaw: kV
          } = this.model;
          this.made = (0, YV.Qe)(VV, 0, this.key, GV, FV, kV)
        }
        return this.made
      }
      tailOf(VV) {
        const GV = VV * YV.nc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === GV || (this.tailCut = this.tail.subarray(0, GV)), this.tailCut
      }
      bC(VV, GV) {
        const {
          dirtyList: FV,
          isDirty: kV
        } = this;
        for (let iV = VV; iV < GV; iV++) 0 === kV[iV] && (kV[iV] = 1, FV.push(iV))
      }
    }
    var Qi = FV(45289);
    const Vl = new TextEncoder,
      Gl = new Uint8Array(0),
      Fl = [0, 0, 0];
    class kl {
      constructor(VV, GV) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: VV,
          serverId: GV,
          owes: VV => {
            this.owing.add(VV)
          },
          settled: (VV, GV) => {
            this.owing.delete(VV), GV && this.live.delete(VV)
          }
        }
      }
      create(VV, GV) {
        return function(VV) {
          return jV.m.includes(VV)
        }(VV) ? this.add({
          lifeform: MV.g.indexOf(VV)
        }, GV) : null
      }
      createCosmetic(VV, GV) {
        const FV = Qi.COSMETIC_MODEL_KEYS.get(VV);
        return void 0 === FV ? null : this.add({
          attachment: FV
        }, GV)
      }
      add(VV, GV) {
        const FV = new il(++this.keys, VV, GV, this.host);
        return this.live.add(FV), FV
      }
      disposeAll() {
        for (const VV of [...this.live]) VV.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const VV = this.host.cmd();
        for (const GV of this.owing)
          if (!GV.sync(VV)) return
      }
    }
    class il {
      constructor(VV, GV, FV, kV) {
        this.key = VV, this.source = GV, this.scale = FV, this.host = kV, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Gl, this.perch = null, this.opacity = 1, this.owed = 1, this.jj = !1, this.sync()
      }
      setPose(VV, GV) {
        this.jj || (this.feet[0] = VV[0], this.feet[1] = VV[1], this.feet[2] = VV[2], this.yaw = GV, this.owed |= 2, this.sync())
      }
      setVisible(VV) {
        this.jj || VV === this.visible || (this.visible = VV, this.owed |= 4, this.sync())
      }
      setClip(VV) {
        this.jj || VV === this.clip || (this.clip = VV, this.clipBytes = null === VV ? Gl : Vl.encode(VV), this.owed |= 16, this.sync())
      }
      setPerch(VV) {
        this.jj || (this.perch = VV, this.owed |= 32, this.sync())
      }
      setOpacity(VV) {
        !this.jj && VV !== this.opacity && Number.isFinite(VV) && (this.opacity = VV, this.owed |= 64, this.sync())
      }
      dispose() {
        this.jj || (this.jj = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(VV) ? (this.host.settled(this, this.jj), !0) : (this.host.owes(this), !1)
      }
      write(VV) {
        if (!VV) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, YV.$e)(VV, 0, this.key, this.source.lifeform, this.scale) : (0, YV.pe)(VV, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: GV,
          perch: FV
        } = this, kV = (2 & GV ? YV.Mc.Pose : 0) | (4 & GV ? YV.Mc.Visible : 0) | (16 & GV ? YV.Mc.Clip : 0) | (32 & GV ? YV.Mc.Perch : 0) | (64 & GV ? YV.Mc.Opacity : 0);
        if (0 !== kV) {
          var iV, lV;
          if (!(0, YV.Xe)(VV, 0, this.key, kV, this.visible ? 1 : 0, FV ? 1 : 0, this.feet, this.yaw, FV ? this.host.serverId(FV.CV) : 0, null !== (iV = null === FV || void 0 === FV ? void 0 : FV.offset) && void 0 !== iV ? iV : Fl, null !== (lV = null === FV || void 0 === FV ? void 0 : FV.yaw) && void 0 !== lV ? lV : 0, this.opacity, 16 & GV ? this.clipBytes : Gl)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, YV.Te)(VV, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var ll = FV(44286);

    function fl(VV, GV, FV, kV) {
      return (0, ll.e)(), (0, YV.Uf)(VV, GV, FV, kV)
    }
    var Kl = FV(43954),
      yl = FV(44293);
    const Il = [0, 0, 0],
      dl = [0, 0, 0],
      Xl = [0, 0, 0],
      Ml = [0, 0, 0],
      Ll = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      jl = [0, 0, 0],
      Rl = [0, 0],
      el = [1, 1, 1],
      gl = 1 / 3;
    const Yl = Gk.i;

    function wl(VV) {
      const GV = Gk.e[VV],
        FV = GV && Gk.i[GV.mainMultiblock];
      return FV && {
        main: FV,
        x: GV.compX,
        y: GV.compY,
        z: GV.compZ
      }
    }

    function ol(VV) {
      if (null === VV || void 0 === VV) return YV.Uc;
      const GV = +VV;
      return Number.isInteger(GV) && GV >= -2147483648 && GV <= 2147483647 && String(GV) === String(VV) ? GV : YV.Uc
    }

    function Ol(VV, GV, FV) {
      return (0, YV.ag)(VV, 0, GV, null !== FV && void 0 !== FV ? FV : Number.NaN)
    }
    class tl {
      constructor(VV) {
        this.deps = VV, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new kl((() => this.deps.cmd()), ol), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * Vk.j), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new zk((VV => {
          const GV = this.deps.sendCmd();
          null !== GV && fl(GV, 0, Kl.e.GameCodeMessage, (0, TF.i)((0, Kl.y)(VV)))
        }), (() => this.deps.connectionSuspended()), sk), this.poolHost = {
          cmd: () => this.deps.cmd(),
          jj: (VV, GV) => {
            this.livePools.delete(VV), null !== GV && (this.owedFrees.push(GV), this.flushOwed())
          }
        }, this.api = VV.api, this.live = VV.live, this.chunks = VV.chunks, this.items = VV.items, this.tables = VV.tables
      }
      isLocal(VV) {
        return null !== VV && void 0 !== VV && +VV === this.api.localId
      }
      assertLocal(VV, GV) {
        if (!this.isLocal(VV)) throw new Error(`Attempted to ${GV} for a player that is not the local player`)
      }
      Yq(VV) {
        const GV = this.api.Yq(VV);
        if (!GV) throw new Error(`Entity ${VV} has no replicated position`);
        return GV
      }
      checkValid(VV) {
        return !!this.deps.isSessionLive() && (null === VV || void 0 === VV || this.api.checkValid(VV))
      }
      isAlive(VV) {
        return !1 !== this.api.isAlive(VV)
      }
      getItemStat(VV, GV, FV) {
        return this.isLocal(VV) || null !== VV && "Player" === this.api.getEntityType(VV) ? this.tables.getItemStat(GV, FV) : this.tables.getDefaultItemStat(GV, FV)
      }
      getClientOption(VV, GV) {
        return this.assertLocal(VV, "get a client option"), this.tables.getClientOption(GV)
      }
      openShop(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(VV, "open shop"), yV.i.wX("showShopFromServer", {
          toggle: GV,
          Dl: FV
        }, !0)
      }
      sendMessage(VV, GV, FV) {
        this.assertLocal(VV, "send a message");
        const kV = "string" === typeof GV ? [{
          str: GV,
          style: FV
        }] : GV;
        yV.i.wX("chat", {
          content: kV
        }, !0)
      }
      getEntityType(VV) {
        return this.api.getEntityType(VV)
      }
      getEntityName(VV) {
        const GV = ol(VV);
        return GV === YV.Uc ? void 0 : (0, Ni.g)(this.api, GV)
      }
      hasEffect(VV, GV) {
        const FV = ol(VV);
        return FV !== YV.Uc && (0, Ni.f)(this.api, FV, GV)
      }
      getMetaInfo(VV) {
        return this.tables.getMetaInfo(VV)
      }
      getPlayerDbId(VV) {
        return this.assertLocal(VV, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(VV, GV, FV) {
        if (!this.chunks.dataCleared(VV, GV, FV)) return (0, Ni.e)(this.api, VV, GV, FV)
      }
      tM(VV, GV, FV, kV) {
        this.setBlockId(VV, GV, FV, this.tables.getItemId(kV))
      }
      setOtherEntitySetting(VV, GV, FV, kV) {
        if (!this.isLocal(VV)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(YV.bd, FV)) throw new Error(`Unknown other-entity setting ${FV}`);
        const iV = YV.bd[FV],
          lV = ol(GV);
        if (lV === YV.Uc || !this.deps.beforeWrite()) return;
        const fV = (0, TF.i)(kV);
        if (fV.length > 16384) throw new Error(`The other-entity setting ${FV}'s value is over 16384 bytes`);
        const KV = this.api.memoryView(Uint8Array, this.api.scratch(), fV.length, "set_other_entity_setting's value");
        KV && (KV.set(fV), this.api.queries.setOtherEntitySetting(lV, iV, fV.length))
      }
      getPositionView(VV) {
        return this.live.position(+VV)
      }
      readDrawnPosition(VV, GV) {
        return this.api.readDrawnPosition(ol(VV), GV)
      }
      getDrawnHeading(VV) {
        const GV = this.drawnEntity(VV);
        if (!GV) return null;
        if (1 === YV.yb.headingIsDrawn(GV, 0)) return YV.yb.heading(GV, 0);
        const FV = this.api.apiView;
        return this.isLocal(VV) && 0 === (YV.w.playerFlags(FV, 0) & YV.ud.FreeCam) ? YV.w.heading(FV, 0) : null
      }
      getDrawnEyeHeight(VV) {
        const GV = this.drawnEntity(VV),
          FV = GV ? YV.yb.eyeHeight(GV, 0) : 0;
        return FV > 0 ? FV : null
      }
      getServerOpacity(VV) {
        const GV = this.drawnEntity(VV);
        return GV ? YV.yb.opacity(GV, 0) : 1
      }
      isArmourPartWorn(VV, GV) {
        const FV = this.drawnEntity(VV);
        return null !== FV && 0 !== (YV.yb.armourWorn(FV, 0) & 1 << MV.e.indexOf(GV))
      }
      drawnEntity(VV) {
        const GV = ol(VV);
        return GV === YV.Uc || this.api.queries.directorEntity(GV) < YV.yb.BYTES ? null : this.api.scratchData(YV.yb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(VV) {
        const GV = ol(VV);
        return GV !== YV.Uc && 1 === this.api.queries.entityDrawn(GV)
      }
      getPlayerIds() {
        return yl.g.ids()
      }
      getPlayerCosmetics(VV) {
        var GV;
        return null !== (GV = (0, yl.h)(VV)) && void 0 !== GV ? GV : null
      }
      getLocalPlayerMovement() {
        const VV = YV.w.playerFlags(this.api.apiView, 0);
        return 0 === (VV & YV.ud.Replay) && this.api.readDrawnPosition(this.api.localId, Xl) ? {
          onGround: 0 !== (VV & YV.ud.OnGround),
          jumpHeld: 0 !== (VV & YV.ud.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !vk(VV = this.deps.localPhysicsType()) && VV !== mV.s.SLEEPING;
        var VV
      }
      uE(VV) {
        return this.isLocal(VV) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var VV, GV;
        return "Gun" === (null === (VV = this.aliveHeld()) || void 0 === VV || null === (GV = VV.typeObj) || void 0 === GV ? void 0 : GV.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var VV, GV;
        const FV = (0, Hk.e)(Sk.e.get("crosshairGameView"), Sk.e.get("crosshairShownOverride"));
        if (null !== FV) return FV;
        const kV = null === (VV = this.aliveHeld()) || void 0 === VV ? void 0 : VV.typeObj,
          iV = "Gun" === (null === kV || void 0 === kV ? void 0 : kV.type),
          lV = iV || !0 === (null === kV || void 0 === kV ? void 0 : kV.showsAimingUi),
          fV = 0 === (YV.w.playerFlags(this.api.apiView, 0) & YV.ud.ZoomFirstPerson),
          KV = null !== (GV = this.tables.getClientOption("gunshotOrigin")) && void 0 !== GV ? GV : null;
        return (0, Hk.h)({
          gun: iV,
          aimable: lV
        }, fV, (0, nk.c)(), KV)
      }
      setCrosshairShown(VV) {
        Sk.e.set({
          crosshairShownOverride: VV
        })
      }
      getInventoryFreeSlotCount(VV) {
        return this.isLocal(VV) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(VV) {
        return this.isLocal(VV) ? this.items.selectedSlot : null
      }
      getItemSlot(VV, GV) {
        return this.isLocal(VV) ? this.items.slot(GV) : null
      }
      swapInventorySlots(VV, GV) {
        return this.items.swap(VV, GV)
      }
      isPlayerCrouching(VV) {
        if (this.isLocal(VV)) return 0 !== (YV.w.playerFlags(this.api.apiView, 0) & YV.ud.Crouching);
        const GV = ol(VV);
        return GV !== YV.Uc && 1 === this.api.queries.entityCrouching(GV)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (YV.w.playerFlags(this.api.apiView, 0) & YV.ud.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.eZ()
      }
      getActionRay() {
        const VV = this.api.apiView;
        for (let GV = 0; GV < 3; GV++) Ll.origin[GV] = YV.w.YGV(VV, 0, GV), Ll.direction[GV] = YV.w.actionDir(VV, 0, GV);
        return Ll
      }
      canModifyBlockAt(VV, GV, FV) {
        return 1 === this.api.queries.canModify(VV, GV, FV)
      }
      isSolidToPlayerBlockId(VV) {
        return this.tables.isSolidBlockId(VV) && !this.chunks.isWalkThrough(VV)
      }
      blockNameToBlockId(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(VV, GV)
      }
      blockIdToBlockName(VV) {
        return this.tables.nameOfId(VV)
      }
      wGV(VV, GV, FV, kV, iV) {
        return 1 === this.api.queries.terrainBlocked(kV, VV, GV, FV, ol(null !== iV && void 0 !== iV ? iV : null))
      }
      getChunkVersion(VV, GV, FV) {
        return this.chunks.version(VV, GV, FV)
      }
      scanBlocks(VV, GV, FV, kV, iV, lV, fV, KV) {
        return this.chunks.scan(VV, GV, FV, kV, iV, lV, fV, KV)
      }
      readColumnTops(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        this.chunks.columnTops(VV, GV, FV, kV, iV, lV, fV, KV, yV)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(VV, GV, FV) {
        return this.chunks.isLoaded(VV, GV, FV)
      }
      getBlockId(VV, GV, FV) {
        return this.chunks.Af(VV, GV, FV)
      }
      playSound(VV, GV, FV, kV, iV) {
        let lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(VV)) return null;
        const fV = this.playSoundFrom(GV, FV, iV, lV);
        return 1 === kV ? fV : fV.rate(kV)
      }
      preloadSounds(VV) {
        var GV, FV;
        null === (GV = (FV = this.deps).preloadSounds) || void 0 === GV || GV.call(FV, VV)
      }
      prepareSoundMuffle(VV) {
        ! function(VV) {
          (0, Gi.whenAudioOutput)((() => {
            (0, Fi.d)((() => {
              const {
                ctx: GV,
                masterGain: FV
              } = Gi.howlerOutput;
              GV && FV && Ki(GV, FV, VV)
            }))
          }))
        }(VV)
      }
      setLavaMuffle(VV) {
        (0, yi.c)(VV)
      }
      playSoundFrom(VV, GV, FV, kV) {
        var iV, lV;
        const fV = this.deps.playSound;
        if (!fV) return Ci.b;
        const KV = null === FV || void 0 === FV ? void 0 : FV.MG,
          yV = null !== (iV = null === FV || void 0 === FV ? void 0 : FV.maxHearDist) && void 0 !== iV ? iV : 15,
          IV = null !== (lV = null === FV || void 0 === FV ? void 0 : FV.refDistance) && void 0 !== lV ? lV : 3;
        let dV = null;
        if (Array.isArray(KV)) Il[0] = KV[0], Il[1] = KV[1], Il[2] = KV[2], dV = Il;
        else if (void 0 !== KV && null !== KV) {
          const VV = ol(KV);
          if (!this.api.isLocal(VV)) {
            if (!this.api.readPosition(VV, Il)) return Ci.b;
            dV = Il
          }
        }
        return fV(VV, GV, dV, dV && this.ear(), yV, IV, kV)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, dl)) dl[1] += Wi;
        else {
          const VV = this.api.apiView;
          if (0 === YV.w.viewProj(VV, 0, 3) && 0 === YV.w.viewProj(VV, 0, 7) && 0 === YV.w.viewProj(VV, 0, 11)) return null;
          for (let GV = 0; GV < 3; GV++) dl[GV] = YV.w.eye(VV, 0, GV)
        }
        return Number.isFinite(dl[0] + dl[1] + dl[2]) ? dl : null
      }
      setBlockId(VV, GV, FV, kV) {
        if (!Number.isInteger(kV) || kV < 0 || kV > 65535) throw new Error(`Invalid block id ${kV}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(VV, GV, FV)) return;
        const iV = Math.floor(VV),
          lV = Math.floor(GV),
          fV = Math.floor(FV),
          KV = this.predictedCells(iV, lV, fV, kV);
        if (1 === this.api.queries.tM(iV, lV, fV, kV)) {
          for (let VV = 0; VV < KV.length; VV += 5) this.chunks.setOverlay(KV[VV], KV[VV + 1], KV[VV + 2], KV[VV + 3], 1 === KV[VV + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(VV) {
        return (0, Pk.i)(Sk.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, VV)
      }
      createParticles(VV, GV) {
        return this.deps.particles.create(VV, GV)
      }
      playParticleEffect(VV) {
        this.deps.particles.playEffect(VV)
      }
      burstParticlePreset(VV, GV, FV) {
        this.deps.particles.burstPreset(VV, GV, FV)
      }
      createGameMesh(VV, GV, FV) {
        const kV = ++this.meshKeys,
          iV = this.deps.cmd();
        if (!iV) return kV;
        const {
          look: lV,
          colour: fV
        } = function(VV) {
          switch (VV.kind) {
            case void 0:
            case "flatEmissive":
              return VV.onTop ? {
                look: YV.Vb.FlatOnTop,
                colour: [...VV.rgb, VV.alpha]
              } : VV.opaque ? {
                look: YV.Vb.FlatOpaque,
                colour: [...VV.rgb, 1]
              } : {
                look: YV.Vb.Flat,
                colour: [...VV.rgb, VV.alpha]
              };
            case "chevronPath":
              return {
                look: YV.Vb.Chevrons, colour: [...Vi(VV.colour), VV.alpha]
              };
            case "furnaceFire":
              return {
                look: YV.Vb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(GV), KV = Math.floor(VV.positions.length / 3), yV = function(VV, GV) {
          const FV = Math.floor(VV.positions.length / 3),
            kV = VV.indices.length,
            iV = FV * (GV ? 5 : 3),
            lV = new Uint8Array(4 * (iV + kV)),
            fV = new DataView(lV.buffer);
          for (let IV = 0; IV < 3 * FV; IV++) fV.setFloat32(4 * IV, VV.positions[IV], !0);
          if (GV) {
            var KV;
            const GV = null !== (KV = VV.uvs) && void 0 !== KV ? KV : [];
            for (let VV = 0; VV < 2 * FV; VV++) {
              var yV;
              fV.setFloat32(4 * (3 * FV + VV), null !== (yV = GV[VV]) && void 0 !== yV ? yV : 0, !0)
            }
          }
          for (let IV = 0; IV < kV; IV++) fV.setUint32(4 * (iV + IV), VV.indices[IV], !0);
          return lV
        }(VV, (0, Vk.n)(GV));
        return (0, YV.Ae)(iV, 0, kV, lV, fV, FV, KV, VV.indices.length, yV) && this.liveMeshes.add(kV), kV
      }
      setGameMesh(VV, GV) {
        var FV;
        const kV = this.deps.cmd();
        if (!kV) return;
        let iV = 0;
        GV.anchor && (iV |= YV.Yb.Anchor, jl[0] = GV.anchor[0], jl[1] = GV.anchor[1], jl[2] = GV.anchor[2]), void 0 !== GV.visible && (iV |= YV.Yb.Visible), GV.uvOffset && (iV |= YV.Yb.UvOffset, Rl[0] = GV.uvOffset[0], Rl[1] = GV.uvOffset[1]);
        const lV = null !== (FV = GV.visibility) && void 0 !== FV ? FV : 1;
        void 0 !== GV.visibility && (iV |= YV.Yb.Visibility), GV.scale && (iV |= YV.Yb.Scale, el[0] = GV.scale[0], el[1] = GV.scale[1], el[2] = GV.scale[2]), 0 !== iV && (0, YV.Fe)(kV, 0, VV, iV, GV.visible ? 1 : 0, jl, Rl, lV, el)
      }
      disposeGameMesh(VV) {
        const GV = this.deps.cmd();
        GV && !(0, YV.Ee)(GV, 0, VV) || this.liveMeshes.delete(VV)
      }
      hasPackModel(VV) {
        var GV, FV, kV;
        return null !== (GV = null === (FV = (kV = this.deps).hasPackModel) || void 0 === FV ? void 0 : FV.call(kV, VV)) && void 0 !== GV && GV
      }
      disposeGameOutput() {
        const VV = VV => {
          try {
            VV()
          } catch (GV) {
            console.error("Error freeing client game output", GV)
          }
        };
        for (const GV of [...this.liveMeshes]) VV((() => {
          this.disposeGameMesh(GV)
        }));
        for (const GV of [...this.livePools]) VV((() => {
          GV.dispose()
        }));
        VV((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), VV((() => {
          this.setGroundArrowStyle(null)
        })), VV((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), VV((() => {
          this.setCrosshairShown(null)
        })), VV((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), VV((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(VV, GV) {
        const FV = this.tables.idOf(VV.item);
        if (void 0 === FV) return null;
        const kV = new bi(++this.poolKeys, {
          item: FV,
          scale: VV.scale,
          yaw: VV.yaw
        }, GV, this.poolHost);
        return this.livePools.add(kV), kV
      }
      createMobModel(VV, GV) {
        return this.mobModels.create(VV, GV)
      }
      createCosmeticModel(VV, GV) {
        return this.mobModels.createCosmetic(VV, GV)
      }
      setRouteChevrons(VV) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !VV || 0 === VV.cells.length) return;
        const GV = `${VV.colour} ${VV.alpha}`;
        GV !== this.routeLook && (this.routeLook = GV, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(VV) {
          const [GV, FV, kV] = VV[0].pos, iV = [], lV = [], fV = [];
          return VV.forEach(((VV, KV) => {
            let {
              pos: yV,
              way: [IV, dV]
            } = VV;
            const XV = yV[0] - GV + .5,
              MV = yV[1] - FV + .04,
              LV = yV[2] - kV + .5,
              [jV, RV] = [.35 * -dV, .35 * IV],
              [eV, gV] = [KV * gl, (KV + 1) * gl],
              YV = iV.length / 3;
            iV.push(XV - .5 * IV + jV, MV, LV - .5 * dV + RV), iV.push(XV - .5 * IV - jV, MV, LV - .5 * dV - RV), iV.push(XV + .5 * IV + jV, MV, LV + .5 * dV + RV), iV.push(XV + .5 * IV - jV, MV, LV + .5 * dV - RV), lV.push(0, eV, 1, eV, 0, gV, 1, gV), fV.push(YV, YV + 1, YV + 2, YV + 1, YV + 3, YV + 2)
          })), {
            positions: iV,
            uvs: lV,
            indices: fV
          }
        }(VV.cells), {
          kind: "chevronPath",
          colour: VV.colour,
          alpha: VV.alpha
        }, VV.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(VV) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(VV, 250) / 1e3 * 1.2 * gl) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(VV) {
        this.pendingStyle = VV, this.flushOwed()
      }
      setLavaLights(VV, GV) {
        const FV = 4 * Math.max(0, Math.min(GV, Vk.j));
        for (let kV = 0; kV < this.pendingLava.length; kV++) this.pendingLava[kV] = kV < FV ? VV[kV] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const VV = this.owedFrees;
        if (0 === VV.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const GV = this.deps.cmd();
        if (!GV) return VV.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let FV = 0;
        for (; FV < VV.length && (0, YV.Oe)(GV, 0, VV[FV]);) FV++;
        VV.splice(0, FV);
        const kV = this.pendingStyle;
        if (void 0 !== kV) {
          (kV ? (0, YV.dg)(GV, 0, kV.width, kV.alpha, 1, kV.endAtSolidFace ? 1 : 0) : (0, YV.dg)(GV, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const iV = this.pendingFar;
        void 0 !== iV && (0, YV.Yf)(GV, 0, null !== iV && void 0 !== iV ? iV : 0, null === iV ? 1 : 0) && (this.pendingFar = void 0);
        const lV = this.pendingTurn;
        void 0 !== lV && (0, YV.ie)(GV, 0, lV.direction, lV.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, YV.ig)(GV, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(VV, GV) {
        const FV = this.deps.cmd(),
          kV = ol(VV);
        FV && kV !== YV.Uc && (0, YV.og)(FV, 0, kV, GV)
      }
      setFacingTolerance(VV, GV) {
        const FV = this.deps.cmd(),
          kV = ol(VV);
        FV && kV !== YV.Uc && Ol(FV, kV, GV)
      }
      forEachEntity(VV) {
        const {
          api: GV
        } = this;
        for (let FV = 0; FV < GV.idStr.length; FV++) {
          const kV = GV.idStr[FV];
          null === kV || TV(GV.kinds[FV]) || VV(kV)
        }
      }
      getEntityInfo(VV) {
        return this.deps.entityInfo.get(VV)
      }
      isEntityInteractable(VV) {
        const GV = ol(VV);
        return GV !== YV.Uc && 1 === this.api.queries.entityInteractable(GV)
      }
      isLocalPlayer(VV) {
        return this.isLocal(VV)
      }
      getLineOwner(VV) {
        var GV;
        const FV = null === (GV = this.deps.entityInfo.get(VV)) || void 0 === GV ? void 0 : GV.meshOpts;
        if (!FV) return null;
        try {
          const {
            lineToEId: VV
          } = JSON.parse(FV);
          return null !== VV && void 0 !== VV ? VV : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const VV = this.api.apiView;
        return Ml[0] = YV.w.eye(VV, 0, 0), Ml[1] = YV.w.eye(VV, 0, 1), Ml[2] = YV.w.eye(VV, 0, 2), Ml
      }
      getCameraFar() {
        return YV.w.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(VV) {
        null !== VV && (this.farSet = !0), this.pendingFar = VV, this.flushOwed()
      }
      turnCamera(VV, GV) {
        this.writeTurn({
          direction: [VV[0], VV[1], VV[2]],
          ms: GV
        })
      }
      writeTurn(VV) {
        const GV = this.deps.cmd();
        this.pendingTurn = GV && !(0, YV.ie)(GV, 0, VV.direction, VV.ms) ? VV : void 0
      }
      clearPickupDelay(VV) {
        const GV = this.deps.cmd(),
          FV = ol(VV);
        GV && FV !== YV.Uc && (0, YV.le)(GV, 0, FV)
      }
      sendChat(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FV = this.deps.sendCmd();
        return null !== FV && fl(FV, 0, Kl.e.Chat, (0, TF.i)((0, Kl.m)({
          Nd: VV,
          zd: GV
        })))
      }
      sendMessageToServer(VV, GV) {
        this.gameMessages.push(VV, GV)
      }
      predictedCells(VV, GV, FV, kV) {
        const iV = this.chunks,
          lV = [],
          fV = (VV, GV, FV, kV, iV) => {
            lV.push(VV, GV, FV, kV, this.tables.blockRootId(iV) === this.tables.blockRootId(kV) ? 0 : 1)
          },
          KV = iV.Af(VV, GV, FV),
          yV = wl(KV);
        if (yV) {
          const [kV, lV, IV] = [VV - yV.x, GV - yV.y, FV - yV.z], dV = Yl[iV.Af(kV, lV, IV)], XV = null === dV || void 0 === dV ? void 0 : dV.positions.some((VV => VV.id === KV && VV.x === yV.x && VV.y === yV.y && VV.z === yV.z));
          for (const VV of (XV && dV ? dV : yV.main).positions) iV.Af(kV + VV.x, lV + VV.y, IV + VV.z) === VV.id && fV(kV + VV.x, lV + VV.y, IV + VV.z, 0, VV.id)
        }
        const IV = wl(kV);
        if (IV)
          for (const XV of IV.main.positions) {
            const [kV, lV, KV] = [VV + XV.x - IV.x, GV + XV.y - IV.y, FV + XV.z - IV.z];
            fV(kV, lV, KV, XV.id, iV.Af(kV, lV, KV))
          } else fV(VV, GV, FV, kV, KV);
        const dV = this.tables;
        if ((0 !== dV.attachedTopOf(KV) || 0 !== dV.attachedTopOf(kV)) && iV.isLoaded(VV, GV + 1, FV)) {
          let yV = iV.Af(VV, GV + 1, FV);
          for (let kV = 0; kV < lV.length; kV += 5) lV[kV] === VV && lV[kV + 1] === GV + 1 && lV[kV + 2] === FV && (yV = lV[kV + 3]);
          const IV = this.attachedTopWrite(KV, kV, yV);
          void 0 !== IV && fV(VV, GV + 1, FV, IV, yV)
        }
        return lV
      }
      attachedTopWrite(VV, GV, FV) {
        const kV = this.tables,
          iV = kV.attachedTopOf(VV),
          lV = kV.attachedTopOf(GV),
          fV = 0 !== iV && 0 !== FV && kV.blockRootId(FV) === kV.blockRootId(iV);
        return 0 !== iV && 0 !== lV && kV.blockRootId(VV) === kV.blockRootId(GV) ? fV && FV !== lV ? lV : void 0 : 0 === lV || !fV && 0 !== FV ? fV ? 0 : void 0 : lV
      }
    }
    const ql = YV.gc + YV.jc * YV.qc.BYTES,
      Al = 2147483647,
      Tl = new TextDecoder,
      cl = new TextEncoder,
      pl = Object.freeze({
        sd: 0,
        Df: null,
        amountAddedToSlot: 0
      }),
      al = new Proxy({}, {
        get: () => () => YV.$c
      });

    function Bl(VV) {
      return Number.isInteger(VV) && VV >= 0 && VV <= 65535
    }

    function ml(VV) {
      return Number.isInteger(VV) && VV >= 0 && VV <= 4294967295
    }
    class Dl {
      constructor(VV) {
        this.deps = VV, this.PG = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(YV.jc), this.ids = new Uint16Array(YV.jc), this.amounts = new Uint16Array(YV.jc), this.attrRead = new Float64Array(YV.jc).fill(-1), this.stale = new Uint16Array(YV.jc), this.staleVersion = new Uint32Array(YV.jc), this.instances = new Uint32Array(YV.jc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(VV) {
        var GV;
        return Number.isInteger(VV) && VV >= 0 && VV < this.len && 0 !== this.ids[VV] && null !== (GV = this.facades[VV]) && void 0 !== GV ? GV : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const VV = [];
        for (let GV = 0; GV < Math.min(YV.gd, this.len); GV++) VV.push(this.slot(GV));
        return VV
      }
      freeSlots() {
        let VV = 0;
        for (let GV = 0; GV < Math.min(YV.gd - YV.i, this.len); GV++) 0 === this.ids[GV] && VV++;
        return VV
      }
      amountOf(VV) {
        let GV = 0;
        for (let kV = 0; kV < Math.min(YV.gd, this.len); kV++) {
          const iV = this.slot(kV);
          var FV;
          if ((null === iV || void 0 === iV ? void 0 : iV.name) === VV) GV += null !== (FV = iV.amount) && void 0 !== FV ? FV : 1
        }
        return GV
      }
      instance(VV) {
        var GV;
        return null !== (GV = this.instances[VV]) && void 0 !== GV ? GV : 0
      }
      watch(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      touch() {
        this.version++
      }
      flush(VV) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const FV of [...this.listeners]) try {
            FV()
          } catch (GV) {
            VV(GV)
          }
        }
      }
      chestOpened(VV, GV, FV) {
        this.PG[0] = VV, this.PG[1] = GV, this.PG[2] = FV, this.version++
      }
      refresh() {
        const VV = this.deps.api.apiView,
          GV = YV.w.inventoryViewPtr(VV, 0),
          FV = YV.w.inventoryVersion(VV, 0),
          kV = YV.w.selectedSlot(VV, 0);
        kV !== this.selected && (this.selected = kV, this.version++);
        const iV = YV.w.slotIcon(VV, 0);
        if (iV !== this.slotIconId && (this.slotIconId = iV, this.iconChanged = !0), GV === this.viewPtr && FV === this.viewVersion) return;
        this.viewPtr = GV, this.viewVersion = FV;
        const lV = this.deps.api.memoryData(GV, ql, 4, "the inventory view"),
          fV = lV ? Math.min(lV.getUint32(0, !0), YV.jc) : 0;
        fV !== this.len && (this.len = fV, this.version++);
        let KV = 0;
        for (let yV = 0; yV < YV.jc; yV++) {
          const VV = YV.gc + yV * YV.qc.BYTES,
            GV = null !== lV && yV < fV ? YV.qc.item(lV, VV) : 0;
          if (0 === GV || null === lV) {
            0 !== this.ids[yV] && (this.ids[yV] = 0, this.attrRead[yV] = -1, this.instances[yV]++, this.version++);
            continue
          }
          const FV = YV.qc.amount(lV, VV),
            kV = YV.qc.attrVersion(lV, VV);
          GV === this.ids[yV] && FV === this.amounts[yV] || this.fill(yV, GV, FV), kV !== this.attrRead[yV] && (this.stale[KV] = yV, this.staleVersion[KV] = kV, KV++)
        }
        KV > 0 && this.fetchAttributes(KV)
      }
      fill(VV, GV, FV) {
        const {
          tables: kV
        } = this.deps, iV = GV !== this.ids[VV];
        let lV = this.facades[VV];
        lV || (lV = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[VV] = lV), iV && (lV.name = kV.nameOfId(GV), lV.typeObj = kV.itemType(GV), lV.attributes = {
          customAttributes: {}
        }, this.attrRead[VV] = -1, this.instances[VV]++), lV.amount = 0 === FV ? null : FV, this.ids[VV] = GV, this.amounts[VV] = FV, this.version++
      }
      fetchAttributes(VV) {
        const {
          api: GV,
          onError: FV
        } = this.deps, kV = GV.memoryView(Uint16Array, GV.scratch(), VV, "item_attributes_batch's slots");
        if (!kV) return void this.markRead(VV);
        kV.set(this.stale.subarray(0, VV));
        const iV = GV.queries.itemAttributesBatch(VV),
          lV = 4294967295 === iV ? null : GV.memoryData(GV.scratch(), iV, 4, "item_attributes_batch's answer");
        if (!lV) return void this.markRead(VV);
        const fV = new Uint8Array(lV.buffer, lV.byteOffset, iV);
        for (let yV = 0; yV + 8 <= iV;) {
          const VV = lV.getUint16(yV, !0),
            GV = lV.getUint32(yV + 4, !0),
            kV = fV.subarray(yV + 8, yV + 8 + GV);
          yV += 8 + (0, eV.Ie)(GV);
          const iV = this.facades[VV];
          if (iV && 0 !== this.ids[VV] && 0 !== GV) {
            try {
              iV.attributes = JSON.parse(Tl.decode(kV))
            } catch (KV) {
              FV(KV)
            }
            this.version++
          }
        }
        this.markRead(VV)
      }
      markRead(VV) {
        for (let GV = 0; GV < VV; GV++) this.attrRead[this.stale[GV]] = this.staleVersion[GV]
      }
      swap(VV, GV) {
        return Bl(VV) && Bl(GV) && this.settle(this.queries().invSwap(VV, GV))
      }
      move(VV, GV, FV) {
        return Bl(VV) && Bl(GV) && ml(FV) && this.settle(this.queries().invMove(VV, GV, FV))
      }
      quickMove(VV, GV, FV, kV) {
        var iV, lV;
        if (!Bl(VV) || !Bl(GV) || !Bl(FV) || null !== kV && !ml(kV)) return null;
        const fV = this.queries().invQuickMove(VV, GV, FV, null === kV ? -1 : Math.min(kV, Al)),
          KV = fV === YV.$c ? YV.Kb : null !== (iV = null === (lV = this.extras()) || void 0 === lV ? void 0 : lV[1]) && void 0 !== iV ? iV : YV.Kb;
        return this.settle(fV), KV === YV.Kb ? null : KV
      }
      remove(VV, GV, FV) {
        return Bl(VV) && ml(GV) && this.settle(this.queries().invRemove(VV, GV, FV ? 1 : 0))
      }
      selectSlot(VV) {
        return Bl(VV) && this.settle(this.queries().selectSlot(VV))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(VV, GV, FV) {
        if (!Bl(VV) || !Number.isInteger(GV)) return !1;
        const [kV, iV, lV] = FV;
        return this.settle(this.queries().invEnchant(VV, GV, Math.floor(kV), Math.floor(iV), Math.floor(lV)))
      }
      craft(VV, GV, FV) {
        let kV;
        try {
          kV = this.deps.tables.getItemId(VV)
        } catch {
          return pl
        }
        if (!Bl(GV) || null !== FV && (Number.isNaN(FV) || FV < 0)) return pl;
        const iV = null === FV || FV > Al ? -1 : Math.floor(FV),
          lV = this.queries().craft(kV, GV, iV);
        let fV = pl;
        const KV = lV === YV.$c ? null : this.extras();
        if (KV) {
          const [VV, GV, FV] = KV;
          fV = {
            sd: VV,
            Df: GV === YV.Kb ? null : GV,
            amountAddedToSlot: FV
          }
        }
        return this.settle(lV), fV
      }
      salvage(VV, GV, FV) {
        let kV;
        try {
          kV = this.deps.tables.getItemId(GV)
        } catch {
          return !1
        }
        return Bl(VV) && Number.isInteger(FV) && this.settle(this.queries().salvage(VV, kV, Math.max(Math.min(FV, Al), -Al)))
      }
      craftingView(VV, GV, FV) {
        var kV;
        if (this.stopped) return null;
        const {
          api: iV,
          onError: lV
        } = this.deps, fV = VV ? cl.encode(VV) : null;
        if (null !== fV) {
          if (fV.length > 1024) return lV(new Error(`The crafting station ${VV}'s name is over 1024 bytes`)), null;
          const GV = iV.memoryView(Uint8Array, iV.scratch(), fV.length, "crafting_view's station");
          if (!GV) return null;
          GV.set(fV)
        }
        const KV = Bl(GV) && Bl(FV),
          yV = iV.queries.craftingView(null !== (kV = null === fV || void 0 === fV ? void 0 : fV.length) && void 0 !== kV ? kV : 0, KV ? GV : 0, KV ? FV : 0);
        return yV < YV.tb.BYTES ? (iV.reportCorruption(`crafting_view's answer of ${yV} bytes`), null) : iV.memoryData(iV.scratch(), yV, 1, "crafting_view's answer")
      }
      queries() {
        var VV, GV;
        return !1 === (null === (VV = (GV = this.deps).beforeOp) || void 0 === VV ? void 0 : VV.call(GV)) ? (this.stopped = !0, al) : this.deps.api.queries
      }
      extras() {
        const {
          api: VV
        } = this.deps;
        return VV.memoryView(Uint32Array, VV.scratch(), 3, "a sync query's extra words")
      }
      settle(VV) {
        if (VV === YV.Yc)(0, ll.e)();
        else if (VV !== YV.$c) {
          const GV = this.deps.cmd();
          GV && function(VV, GV, FV) {
            return (0, ll.e)(), (0, YV.yg)(VV, GV, FV)
          }(GV, 0, VV) || this.deps.onError(new Error(`Sync op ${VV}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), VV !== YV.$c
      }
    }
    const Cl = 1 / .6,
      Ul = [0, 1, 0],
      Jl = [0, 0, 0],
      El = new Uint8Array(0),
      ul = 1.2 * uF.h.yj,
      rl = new TextEncoder,
      Zl = [0, 0, 0],
      Wl = [0, 0, 0],
      vl = new Map;

    function Sl(VV) {
      let GV = vl.get(VV);
      return GV || (vl.size >= 64 && vl.clear(), GV = rl.encode(`{"emitRate":${VV}}`), vl.set(VV, GV)), GV
    }

    function Pl(VV) {
      return Number.isFinite(VV) && VV > 0 ? VV : 0
    }

    function Hl(VV, GV) {
      for (let FV = 0; FV < 3; FV++) {
        const kV = Math.abs(GV[FV]);
        Zl[FV] = VV[FV] - kV, Wl[FV] = 2 * kV
      }
      return Number.isFinite(Zl[0] + Zl[1] + Zl[2] + Wl[0] + Wl[1] + Wl[2])
    }

    function nl(VV, GV) {
      return "pos1" === VV || "pos2" === VV ? void 0 : GV
    }

    function xl(VV, GV, FV) {
      return VV.length > YV.qd.MaxOpts ? (FV(new Error(`${GV}'s particle opts are over ${YV.qd.MaxOpts} bytes of JSON`)), null) : VV
    }
    const sl = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class Nl {
      constructor(VV) {
        this.deps = VV, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(VV, GV) {
        var FV;
        const kV = this.sink(),
          iV = null !== (FV = GV.half) && void 0 !== FV ? FV : Jl;
        if (!kV || this.live >= YV.qd.MaxLiveKeys || this.nextKey > YV.qd.MaxKey || !Hl(GV.pos, iV)) return sl;
        const lV = this.nextKey,
          fV = xl(function(VV) {
            var GV, FV, kV;
            const iV = JSON.stringify({
              texture: "string" === typeof VV.texture ? VV.texture : "smokePuff",
              capacity: VV.capacity,
              minLifeTime: VV.minLifeTime,
              maxLifeTime: VV.maxLifeTime,
              minSize: VV.minSize,
              maxSize: VV.maxSize,
              minEmitPower: VV.minEmitPower,
              maxEmitPower: VV.maxEmitPower,
              emitRate: Pl(VV.emitRate),
              gravity: null !== (GV = VV.gravity) && void 0 !== GV ? GV : Jl,
              dir1: null !== (FV = VV.dir1) && void 0 !== FV ? FV : Ul,
              dir2: null !== (kV = VV.dir2) && void 0 !== kV ? kV : Ul,
              colorGradients: VV.colorGradients,
              blendMode: VV.blendMode,
              shrinkFrom: VV.shrinkFrom
            });
            return rl.encode(iV)
          }(VV), "createParticles", this.deps.onError),
          KV = VV.isLocal ? YV.qd.Local : 0;
        return fV && (0, YV.kf)(kV, 0, lV, 0, YV.qd.PresetNone, KV, Zl, Wl, fV) ? (this.nextKey++, this.live++, this.started = !0, new zl(this, this.session, lV, VV, iV)) : sl
      }
      playEffect(VV) {
        const GV = this.sink(),
          {
            pos1: FV,
            pos2: kV
          } = VV;
        if (!GV || !FV || !kV) return;
        for (let lV = 0; lV < 3; lV++) Zl[lV] = Math.min(FV[lV], kV[lV]), Wl[lV] = Math.abs(kV[lV] - FV[lV]);
        if (!Number.isFinite(Zl[0] + Zl[1] + Zl[2] + Wl[0] + Wl[1] + Wl[2])) return;
        const iV = xl(rl.encode(JSON.stringify(VV, nl)), "playParticleEffect", this.deps.onError);
        iV && (0, YV.df)(GV, 0, 0, YV.qd.PresetNone, YV.qd.HasBox, 0, Zl, Wl, iV)
      }
      burstPreset(VV, GV, FV) {
        const kV = this.sink(),
          iV = Math.min(Math.floor(FV), YV.qd.MaxBurst);
        if (!kV || !Object.hasOwn(YV.Zb, VV) || !(iV > 0)) return;
        const lV = ul;
        for (let fV = 0; fV < 3; fV++) Zl[fV] = GV[fV] - lV / 2, Wl[fV] = lV;
        Number.isFinite(Zl[0] + Zl[1] + Zl[2]) && (0, YV.df)(kV, 0, 0, YV.Zb[VV], YV.qd.HasBox, iV, Zl, Wl, El)
      }
      sessionEnded() {
        this.session++;
        const VV = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !VV || (0, YV.of)(VV, 0)
      }
      isSession(VV) {
        return VV === this.session
      }
      sinkFor(VV) {
        return this.isSession(VV) ? this.deps.cmd() : null
      }
      stop(VV, GV) {
        const FV = this.sinkFor(VV);
        FV && (0, YV.sf)(FV, 0, GV) && this.live--
      }
    }
    class zl {
      constructor(VV, GV, FV, kV, iV) {
        this.owner = VV, this.session = GV, this.key = FV, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(iV[0]), Math.abs(iV[1]), Math.abs(iV[2])], this.rate = Pl(kV.emitRate), this.emitted = this.rate > 0;
        const lV = kV.maxLifeTime * Cl * 1e3 + 250;
        this.stopDelayMs = lV >= 0 ? Math.min(lV, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(VV, GV) {
        const FV = this.sink();
        if (FV) {
          if (GV)
            for (let VV = 0; VV < 3; VV++) this.half[VV] = Math.abs(GV[VV]);
          Hl(VV, this.half) && (0, YV.vf)(FV, 0, this.key, YV.qd.HasBox, Zl, Wl, El)
        }
      }
      setEmitRate(VV) {
        const GV = this.sink(),
          FV = Pl(VV);
        GV && FV !== this.rate && (0, YV.vf)(GV, 0, this.key, 0, Jl, Jl, Sl(FV)) && (this.rate = FV, this.emitted ||= FV > 0)
      }
      emit(VV) {
        const GV = this.sink(),
          FV = Math.min(Math.floor(VV), YV.qd.MaxBurst);
        GV && FV > 0 && (0, YV.df)(GV, 0, this.key, YV.qd.PresetNone, 0, FV, Jl, Jl, El) && (this.emitted = !0)
      }
      emitPoints(VV, GV, FV) {
        const kV = this.sink(),
          iV = Math.min(Math.floor(FV), YV.qd.MaxPoints, Math.floor(GV.length / 4));
        if (!kV || !(iV > 0) || !Number.isFinite(VV[0] + VV[1] + VV[2])) return;
        const lV = new Uint8Array(GV.buffer, GV.byteOffset, iV * YV.qd.PointBytes);
        (0, YV.gf)(kV, 0, this.key, iV, VV, lV) && (this.emitted = !0)
      }
      setDirections(VV, GV) {
        const FV = this.sink();
        if (!FV || !Number.isFinite(VV[0] + VV[1] + VV[2] + GV[0] + GV[1] + GV[2])) return;
        const kV = rl.encode(JSON.stringify({
          dir1: [VV[0], VV[1], VV[2]],
          dir2: [GV[0], GV[1], GV[2]]
        }));
        (0, YV.vf)(FV, 0, this.key, 0, Jl, Jl, kV)
      }
      stop() {
        const VV = this.sink();
        this.stopped = !0, VV && (this.emitted ? (this.rate > 0 && (0, YV.vf)(VV, 0, this.key, 0, Jl, Jl, Sl(0)), setTimeout((() => {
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
    const bl = jV.n,
      hl = new TextDecoder;

    function Ql(VV, GV) {
      const {
        serverIds: FV,
        kinds: kV
      } = VV;
      let iV = 0;
      for (let lV = 0; lV < FV.length; lV++) {
        const VV = FV[lV];
        if (VV !== YV.Uc && !TV(kV[lV])) {
          if (iV === GV.length) {
            const VV = new Int32Array(Math.max(64, 2 * iV));
            VV.set(GV), GV = VV
          }
          GV[iV++] = VV
        }
      }
      return {
        ids: GV,
        count: iV
      }
    }

    function Vf(VV, GV) {
      return VV.length >= GV ? VV : new Int32Array(Math.max(GV, 2 * VV.length))
    }

    function Gf(VV, GV, FV, kV) {
      for (let iV = 0; iV < FV; iV += 4096) {
        const lV = Math.min(4096, FV - iV),
          fV = VV.memoryView(Int32Array, VV.scratch(), lV, "entity_info_batch's ids");
        if (!fV) return !1;
        fV.set(GV.subarray(iV, iV + lV));
        const KV = VV.queries.entityInfoBatch(lV),
          yV = 4294967295 === KV ? null : VV.memoryData(VV.scratch(), KV, 4, "entity_info_batch's records");
        if (!yV) return !1;
        for (let VV = 0; VV + YV.Nb.BYTES <= KV;) {
          const GV = YV.Nb.len(yV, VV);
          kV(YV.Nb.serverId(yV, VV), Ff(yV, VV, GV)), VV += YV.Nb.BYTES + (0, eV.Ie)(GV)
        }
      }
      return !0
    }

    function Ff(VV, GV, FV) {
      var kV, iV, lV;
      const fV = YV.Nb.kind(VV, GV),
        KV = 0 === fV ? null : cV(fV);
      if (null === KV) return null;
      const yV = YV.Nb.variation(VV, GV),
        IV = YV.Nb.pose(VV, GV),
        dV = YV.Nb.meta(VV, GV),
        XV = YV.Nb.mesh(VV, GV),
        MV = 0 !== (YV.Nb.flags(VV, GV) & YV.Mb.HasOpts),
        LV = bl[KV];
      return Object.freeze({
        type: KV,
        variation: yV === YV.Xc ? void 0 : null !== (kV = null !== (iV = null === LV || void 0 === LV ? void 0 : LV[yV]) && void 0 !== iV ? iV : null === LV || void 0 === LV ? void 0 : LV[0]) && void 0 !== kV ? kV : "default",
        pose: IV === YV.ec ? void 0 : null !== (lV = YV.Hb[IV]) && void 0 !== lV ? lV : YV.Hb[0],
        metaInfo: dV === YV.ec ? void 0 : YV.Kc[dV],
        meshKind: XV === YV.ec ? void 0 : YV.Hc[XV],
        meshOpts: MV ? hl.decode(new Uint8Array(VV.buffer, VV.byteOffset + GV + YV.Nb.BYTES, FV)) : void 0
      })
    }
    const kf = 1,
      lf = 2;
    class ff {
      constructor(VV) {
        this.deps = VV, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(VV, GV) {
        this.wanted = GV ? this.wanted | VV : this.wanted & ~VV;
        const FV = 0 !== this.wanted;
        if (FV === this.held) return;
        const kV = this.deps.cmd();
        null !== kV ? (0, YV.Fg)(kV, 0, FV ? 1 : 0) ? (this.held = FV, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Kf {
      constructor(VV) {
        this.deps = VV, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(VV) {
        var GV;
        return this.complete || this.fill(), null !== (GV = this.entries.get("string" === typeof VV ? VV : String(VV))) && void 0 !== GV ? GV : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(VV) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const VV = new Int32Array(2 * this.pending.length);
            VV.set(this.pending), this.pending = VV
          }
          this.pending[this.pendingCount++] = VV
        }
      }
      removed(VV) {
        this.entries.size > 0 && this.entries.delete(String(VV))
      }
      refresh() {
        const VV = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (VV > 0 && this.complete) {
          const {
            api: GV
          } = this.deps;
          let FV = 0;
          const kV = this.ids = Vf(this.ids, VV);
          for (let iV = 0; iV < VV; iV++) {
            const VV = this.pending[iV],
              lV = GV.indexById.get(VV);
            void 0 === lV || TV(GV.kinds[lV]) ? this.entries.delete(String(VV)) : kV[FV++] = VV
          }
          FV > 0 && !this.batch(kV, FV) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(kf, !1)
      }
      fill() {
        const {
          api: VV
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: VV
          } = this.deps, GV = VV.on;
          VV.want(kf, !0), !GV && VV.on && (this.refill = this.midFrame)
        }
        const {
          ids: GV,
          count: FV
        } = Ql(VV, this.ids);
        this.ids = GV, FV > 0 && !this.batch(GV, FV) && (this.refill = !0)
      }
      batch(VV, GV) {
        return Gf(this.deps.api, VV, GV, ((VV, GV) => {
          null === GV ? this.entries.delete(String(VV)) : this.entries.set(String(VV), GV)
        }))
      }
    }
    var yf = FV(7867);

    function If(VV) {
      if ("message" !== VV.type || VV.Nd !== yf.zc.NewClientOptions || VV.payloadKind !== eV.vc.Msgpack) return null;
      const GV = (0, TF.e)(VV.payload);
      if (null === GV || "object" !== typeof GV || Array.isArray(GV)) throw new Error("NewClientOptions whose body isn't an object of options");
      return GV
    }
    var df = FV(799),
      Xf = FV(42379);

    function Mf(VV, GV, FV, kV, lV, fV, KV) {
      var IV, dV, XV;
      switch (VV) {
        case YV.Xd.ToggleMenu: {
          const VV = YV.N[GV];
          iV.f.toggleDialog("inventory", null !== VV && void 0 !== VV ? VV : null);
          break
        }
        case YV.Xd.EditBoard:
          yV.i.wX("EditBoard", {
            pos: 0 === GV ? null : FV
          });
          break;
        case YV.Xd.EditCodeBlock:
        case YV.Xd.ViewCodeBlock:
          yV.i.wX("EditCodeBlock", {
            pos: FV,
            canChangePos: VV === YV.Xd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case YV.Xd.EditCustomLobbyBlock:
          yV.i.wX("EditCustomLobbyBlock", {
            pos: FV
          });
          break;
        case YV.Xd.OpenIronChest:
          yV.i.wX("OpenIronChest", {
            pos: FV
          });
          break;
        case YV.Xd.EditNameTag:
          yV.i.wX("EditNameTag", null !== (IV = null === (dV = lV.held()) || void 0 === dV || null === (XV = dV.attributes.customAttributes) || void 0 === XV ? void 0 : XV.text) && void 0 !== IV ? IV : "");
          break;
        case YV.Xd.EditBook: {
          var MV, LV, jV;
          const VV = null === (MV = lV.held()) || void 0 === MV ? void 0 : MV.attributes;
          yV.i.wX("EditBook", {
            pages: (0, df.R)(null === VV || void 0 === VV || null === (LV = VV.customAttributes) || void 0 === LV ? void 0 : LV.pages),
            title: null !== (jV = null === VV || void 0 === VV ? void 0 : VV.customDisplayName) && void 0 !== jV ? jV : "Title",
            isPublished: !(null === VV || void 0 === VV || !VV.customDescription)
          });
          break
        }
        case YV.Xd.CantChangeBlock:
          ! function(VV, GV) {
            const FV = GV.getClientOption("cantChangeError"),
              kV = GV.getClientOption(VV ? "cantBuildError" : "cantBreakError"),
              iV = VV ? FV : kV;
            (GV.getClientOption("canChange") || iV || "You cannot modify this block" !== FV) && yV.i.wX("showBottomMessage", {
              message: kV || FV,
              type: "Error"
            })
          }(1 === GV, fV);
          break;
        case YV.Xd.MiddleBarStart:
          yV.i.wX("middleScreenBarInitiate", {
            duration: kV,
            dV: 1 === FV[0],
            horizBarRemOffset: GV
          });
          break;
        case YV.Xd.MiddleBarStop:
          yV.i.wX("middleScreenBarRemove");
          break;
        case YV.Xd.Hitmarker:
          yV.i.wX("localGunHitmarker", {
            GV: 1 === GV
          });
          break;
        case YV.Xd.ShotsLeft:
          yV.i.wX("localPlayerNewShotsLeft", kV);
          break;
        case YV.Xd.AimingOverlay:
          yV.i.wX("aimingOverlay", 3 === (3 & GV) ? "sniper" : "none");
          break;
        case YV.Xd.BottomMessage:
          yV.i.wX("showBottomMessage", JSON.parse(KV()));
          break;
        case YV.Xd.Crosshair:
          lV.inaccuracy = (0, cF.e)(kV), (0, Xf.e)().crosshairAccuracy(lV.inaccuracy);
          break;
        case YV.Xd.ChargeStage:
          break;
        case YV.Xd.EmoteWheelClose:
          yV.i.wX("requestEmoteWheelClose");
          break;
        case YV.Xd.BlockMined:
          yV.i.wX("localBlockMined");
          break;
        default:
          throw new gV.d(`UiEvent of no kind: what ${VV}`)
      }
    }

    function Lf(VV, GV) {
      var FV;
      GV || (GV = {});
      const kV = null !== (FV = GV.customAttributes) && void 0 !== FV ? FV : {};
      var iV, lV, fV;
      "Gun" === (null === VV || void 0 === VV ? void 0 : VV.type) && (kV.shotsLeft = null !== (iV = null !== (lV = kV.shotsLeft) && void 0 !== lV ? lV : null === (fV = kV.gunStats) || void 0 === fV ? void 0 : fV.clipSize) && void 0 !== iV ? iV : VV.clipSize);
      if (kV.enchantmentTier && (kV.enchantmentTier = kV.enchantmentTier.toString()), kV.enchantments)
        for (const XV in kV.enchantments) {
          const VV = kV.enchantments[XV];
          if ("number" !== typeof VV) {
            const GV = parseInt(VV);
            isNaN(GV) || GV < 0 ? kV.enchantments[XV] = void 0 : kV.enchantments[XV] = GV > 1e9 ? 1e9 : GV
          }
        }
      if (kV.enchantmentData)
        for (const XV in kV.enchantmentData) {
          const VV = kV.enchantmentData[XV];
          if (!VV) continue;
          if ("object" !== typeof VV) {
            kV.enchantmentData[XV] = void 0;
            continue
          }
          const GV = VV.icon,
            FV = VV.description;
          var KV, yV, IV, dV;
          if ("string" !== typeof GV) kV.enchantmentData[XV].icon = null !== (KV = null === GV || void 0 === GV || null === (yV = GV.toString) || void 0 === yV ? void 0 : yV.call(GV)) && void 0 !== KV ? KV : void 0;
          if ("string" !== typeof FV) kV.enchantmentData[XV].description = null !== (IV = null === FV || void 0 === FV || null === (dV = FV.toString) || void 0 === dV ? void 0 : dV.call(FV)) && void 0 !== IV ? IV : void 0
        }
      return GV.customAttributes = kV, GV
    }
    var jf = FV(39253),
      Rf = FV(2682),
      ef = FV(42451),
      gf = FV(39271),
      Yf = FV(7847);
    const wf = 10,
      of = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Of = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      tf = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function qf(VV, GV) {
      let FV, kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const lV = () => (FV = (0, Rf.m)(FV, GV()), FV);
      return {
        current: lV,
        watch(GV) {
          const FV = () => {
              GV(lV())
            },
            fV = [VV.watch(FV)];
          return null !== kV && fV.push((0, Rf.o)((VV => {
            VV.some(kV) && FV()
          }))), null !== iV && fV.push(iV(FV)), () => {
            for (const VV of fV) VV()
          }
        }
      }
    }

    function Af(VV) {
      return VV && {
        name: VV.name,
        amount: VV.amount,
        attributes: VV.attributes
      }
    }
    const Tf = new WeakMap;

    function pf(VV) {
      let GV = Tf.get(VV);
      return void 0 === GV && (GV = (0, gf.creativeItemIds)().map((GV => ({
        name: VV.nameOfId(GV),
        amount: VV.isStackableId(GV) ? 1 : null,
        attributes: Lf("Gun" === (0, gf.itemTypeOf)(GV) ? {
          type: "Gun",
          clipSize: (0, gf.clipSizeOf)(GV)
        } : void 0)
      }))), Tf.set(VV, GV)), GV
    }

    function af(VV, GV, FV, kV) {
      const iV = GV => (VV.flush(kV), GV),
        lV = FV => {
          var kV, iV, lV, fV, KV, yV, IV;
          const dV = VV.slot(FV);
          if (!dV) return null;
          const {
            rootName: XV,
            metaStr: MV
          } = GV.getMetaInfo(dV.name);
          return {
            name: dV.name,
            amount: dV.amount,
            attributes: dV.attributes,
            instance: VV.instance(FV),
            displayName: null !== (kV = dV.attributes.customDisplayName) && void 0 !== kV ? kV : GV.getDisplayName(XV),
            requiresAmmo: "RequiresAmmo" === MV,
            clipSize: null !== (iV = null !== (lV = null === (fV = dV.attributes.customAttributes) || void 0 === fV || null === (KV = fV.gunStats) || void 0 === KV ? void 0 : KV.clipSize) && void 0 !== lV ? lV : null === (yV = GV.getGunStats(XV)) || void 0 === yV ? void 0 : yV.clipSize) && void 0 !== iV ? iV : null === (IV = dV.typeObj) || void 0 === IV ? void 0 : IV.clipSize
          }
        },
        fV = function(VV, GV) {
          let FV = null,
            kV = {
              focus: null,
              recipes: [],
              detail: null
            },
            iV = -1,
            lV = !1;
          const fV = new Set;
          return {
            read() {
              var fV, KV, yV;
              if (null === FV) return null !== kV.focus && (kV = {
                ...kV,
                focus: null
              }), kV;
              const IV = iV === VV.changes;
              if (kV.focus === FV && IV) return kV;
              const dV = IV && lV && (null === (fV = kV.focus) || void 0 === fV ? void 0 : fV.station) === FV.station ? kV.recipes : null;
              if (iV = VV.changes, 0 === VV.length) return kV = {
                focus: FV,
                recipes: [],
                detail: null
              }, kV;
              let XV = 0;
              if (null !== FV.recipe) try {
                XV = GV.getItemId(FV.recipe.name)
              } catch {}
              const MV = VV.craftingView(FV.station, XV, null !== (KV = null === (yV = FV.recipe) || void 0 === yV ? void 0 : yV.xd) && void 0 !== KV ? KV : 0);
              return lV = null !== MV, kV = null === MV ? {
                focus: FV,
                recipes: [],
                detail: null
              } : function(VV, GV, FV, kV) {
                const iV = null === kV ? function(VV, GV) {
                    let FV = YV.tb.BYTES;
                    const kV = [];
                    for (let iV = YV.tb.recipes(VV, 0); iV > 0; iV--) {
                      const iV = YV.lb.flags(VV, FV),
                        lV = {
                          name: GV.nameOfId(YV.lb.item(VV, FV)),
                          xd: YV.lb.recipe(VV, FV),
                          requires: [],
                          produces: YV.lb.produces(VV, FV),
                          haveIngredients: 0 !== (iV & YV.hb.HaveIngredients),
                          listed: 0 !== (iV & YV.hb.Listed)
                        };
                      FV = Uf(VV, FV, ((FV, kV, iV) => {
                        lV.requires.push({
                          items: Df(VV, kV, FV, GV),
                          amt: iV
                        })
                      })), kV.push(lV)
                    }
                    return {
                      recipes: kV,
                      at: FV
                    }
                  }(VV, GV) : {
                    recipes: kV,
                    at: Cf(VV)
                  },
                  {
                    recipes: lV
                  } = iV;
                let {
                  at: fV
                } = iV;
                const KV = YV.tb.flags(VV, 0);
                if (null === FV.recipe || 0 === (KV & YV.rb.Detail)) return {
                  focus: FV,
                  recipes: lV,
                  detail: null
                };
                const yV = {},
                  IV = {};
                for (let MV = YV.tb.ingredients(VV, 0); MV > 0; MV--) {
                  const FV = YV.fb.item(VV, fV),
                    kV = YV.fb.from(VV, fV),
                    iV = YV.fb.amount(VV, fV);
                  fV += YV.fb.BYTES;
                  const lV = kV === YV.M ? null : Df(VV, fV, kV, GV);
                  if (null !== lV && (fV += 2 * kV), 0 === FV) continue;
                  const KV = GV.nameOfId(FV);
                  yV[KV] = iV, null !== lV && (IV[KV] = lV)
                }
                const {
                  name: dV,
                  xd: XV
                } = FV.recipe;
                return {
                  focus: FV,
                  recipes: lV,
                  detail: {
                    name: dV,
                    xd: XV,
                    craftAllTimes: YV.tb.craftAllTimes(VV, 0),
                    roomForOne: 0 !== (KV & YV.rb.RoomForOne),
                    resultStackable: Boolean(GV.getItemStat(dV, "stackable")),
                    amounts: yV,
                    ingredientsCraftedFrom: IV
                  }
                }
              }(MV, GV, FV, dV), kV
            },
            setFocus(VV) {
              FV = VV;
              for (const GV of [...fV]) GV()
            },
            watchFocus: VV => (fV.add(VV), () => {
              fV.delete(VV)
            })
          }
        }(VV, GV);
      return {
        states: {
          inventory: qf(VV, (() => {
            const FV = VV.length;
            if (0 === FV) return of;
            const kV = [];
            for (let GV = 0; GV < YV.gd; GV++) kV.push(Af(VV.slot(GV)));
            const iV = VV.slotIcon,
              lV = kV[VV.selectedSlot];
            0 !== iV && lV && (kV[VV.selectedSlot] = {
              ...lV,
              icon: GV.nameOfId(iV)
            });
            const fV = (0, CV.h)((VV => GV.getClientOption(VV)));
            let KV = [],
              yV = null;
            if (FV > YV.gd) {
              for (let GV = YV.gd; GV < FV; GV++) KV.push(Af(VV.slot(GV)));
              yV = {
                type: null,
                pos: [...VV.PG],
                numSlots: FV - YV.gd,
                ironChest: null
              }
            } else fV && (KV = pf(GV));
            return {
              player: kV,
              chestOrCreative: KV,
              chest: yV,
              creative: fV,
              selectedSlot: VV.selectedSlot,
              freeSlots: VV.freeSlots()
            }
          }), (0, Rf.h)(...CV.d)),
          hotbar: qf(VV, (() => {
            if (0 === VV.length) return Of;
            const GV = [];
            for (let VV = 0; VV < wf; VV++) GV.push(lV(VV));
            return {
              items: GV,
              ammo: VV.amountOf("Ammo"),
              selectedSlot: VV.selectedSlot
            }
          }), (0, Rf.e)("DisplayName", "GunStats")),
          crafting: qf(VV, fV.read, null, fV.watchFocus),
          heldItemAim: qf(VV, (() => {
            var kV;
            if (!FV()) return tf;
            const iV = null === (kV = VV.held()) || void 0 === kV ? void 0 : kV.typeObj,
              lV = "Gun" === (null === iV || void 0 === iV ? void 0 : iV.type),
              fV = void 0 !== iV && void 0 !== GV.getItemStat(iV.name, "dashImpulse");
            return {
              gun: lV,
              aimable: lV || !0 === (null === iV || void 0 === iV ? void 0 : iV.showsAimingUi),
              chargeName: "Chargeable" === (null === iV || void 0 === iV ? void 0 : iV.type) ? iV.name : null,
              dashName: fV ? iV.name : null
            }
          }), null, (VV => function(VV, GV) {
            let FV = VV();
            return (0, Yf.t)((() => {
              const kV = VV();
              kV !== FV && (FV = kV, GV(kV))
            }))
          }(FV, VV)))
        },
        events: {
          hotbarSlotRequested: (0, Rf.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Rf.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, Rf.d)("numkeyPressed"),
          inventoryDropRequested: (0, Rf.d)("DropInvenItem"),
          chestToggled: (0, Rf.d)("chestToggleFromServer"),
          chestRefreshed: (0, Rf.d)("chestRefreshedFromServer", mf),
          inventorySynced: (0, Rf.d)("syncedInvenFromServer", mf),
          enchantingTableOpened: (0, Rf.d)("enchantingTable", (VV => {
            let {
              position: FV,
              Af: kV
            } = VV;
            return {
              position: [...FV],
              blockName: GV.getMetaInfo(kV).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(GV) {
            VV.selectSlot(GV), VV.flush(kV)
          },
          removeInventoryItem(GV) {
            let {
              slot: FV,
              amount: kV,
              drop: lV
            } = GV;
            return iV(VV.remove(FV, kV, lV))
          },
          swapInventorySlots(GV) {
            let {
              a: FV,
              b: kV
            } = GV;
            return iV(VV.swap(FV, kV))
          },
          moveInventoryItem(GV) {
            let {
              from: FV,
              to: kV,
              amount: lV
            } = GV;
            return iV(VV.move(FV, kV, lV))
          },
          quickMoveInventoryItem(GV) {
            let {
              slot: FV,
              start: kV,
              end: lV,
              amount: fV
            } = GV;
            return iV(VV.quickMove(FV, kV, lV, fV))
          },
          closeChest() {
            VV.closeChest(), VV.flush(kV), yV.i.wX("chestClosedByPlayer")
          },
          focusCrafting(VV) {
            fV.setFocus(VV)
          },
          craftRecipe(GV) {
            let {
              name: FV,
              xd: kV,
              times: lV
            } = GV;
            return iV(VV.craft(FV, kV, lV))
          },
          salvageItem(GV) {
            let {
              slot: FV,
              name: kV,
              amount: lV
            } = GV;
            return iV(VV.salvage(FV, kV, lV))
          },
          enchantItem(GV) {
            let {
              slot: FV,
              level: kV,
              tablePos: iV
            } = GV;
            VV.enchant(FV, kV, iV)
          }
        },
        queries: {
          enchantingOffer(FV) {
            let {
              slot: kV,
              blockName: iV
            } = FV;
            return function(VV, GV, FV, kV) {
              const iV = VV.slot(FV);
              if (!iV || !GV.getClientOption("canCraft") || !(0, jf.h)(kV) || (0, jf.g)(iV.attributes)) return Bf;
              const lV = (0, gf.enchantmentPerksOf)(GV.getItemId(iV.name));
              if (0 === lV.length) return Bf;
              const fV = [];
              for (let KV = 0; KV < ef.g; KV++) {
                const {
                  commonProb: VV,
                  uncommonProb: GV,
                  rareProb: FV,
                  epicProb: iV,
                  legendaryProb: lV,
                  level: yV
                } = (0, jf.d)(kV, KV);
                fV.push({
                  level: yV,
                  odds: [VV, GV, FV, iV, lV].map((VV => 100 * VV))
                })
              }
              return {
                perks: [...lV],
                options: fV
              }
            }(VV, GV, kV, iV)
          }
        }
      }
    }
    const Bf = Object.freeze({
      perks: [],
      options: []
    });

    function mf() {
      return null
    }

    function Df(VV, GV, FV, kV) {
      const iV = [];
      for (let lV = 0; lV < FV; lV++) {
        const FV = VV.getUint16(GV + 2 * lV, !0);
        0 !== FV && iV.push(kV.nameOfId(FV))
      }
      return iV
    }

    function Cf(VV) {
      let GV = YV.tb.BYTES;
      for (let FV = YV.tb.recipes(VV, 0); FV > 0; FV--) GV = Uf(VV, GV);
      return GV
    }

    function Uf(VV, GV, FV) {
      let kV = YV.lb.requires(VV, GV);
      for (GV += YV.lb.BYTES; kV > 0; kV--) {
        const kV = YV.pb.items(VV, GV);
        null === FV || void 0 === FV || FV(kV, GV + YV.pb.BYTES, YV.pb.amount(VV, GV)), GV += YV.pb.BYTES + 2 * kV
      }
      return GV
    }
    class Jf {
      constructor(VV) {
        this.api = VV, this.positions = new Map, this.targeted = {
          sZ: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          YC: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(VV) {
        let GV = this.positions.get(VV);
        return GV || (this.api.checkValid(VV) || this.api.isLocal(VV) ? (GV = [NaN, NaN, NaN], this.api.readPosition(VV, GV), this.positions.set(VV, GV), GV) : null)
      }
      eZ() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [GV, FV] of this.positions) this.api.readPosition(GV, FV) || this.api.checkValid(GV) || this.api.isLocal(GV) || this.positions.delete(GV);
        const VV = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (YV.w.playerFlags(VV, 0) & YV.ud.Breaking) && YV.w.breakingProgress(VV, 0) >= 0, this.isBreaking)
          for (let GV = 0; GV < 3; GV++) this.breaking[GV] = YV.w.breakingPos(VV, 0, GV)
      }
      refreshTarget() {
        const VV = this.api.apiView,
          GV = YV.w.targetBlockId(VV, 0);
        if (this.hasTarget = GV !== YV.Vc, this.hasTarget) {
          const FV = this.targeted;
          FV.sZ = GV;
          for (let GV = 0; GV < 3; GV++) FV.position[GV] = YV.w.targetBlock(VV, 0, GV), FV.normal[GV] = YV.w.targetNormal(VV, 0, GV), FV.YC[GV] = YV.w.targetAdjacent(VV, 0, GV)
        }
      }
      despawned(VV) {
        const GV = this.positions.get(VV);
        GV && !this.api.isLocal(VV) && (GV.fill(NaN), this.positions.delete(VV))
      }
    }
    var Ef = FV(43977),
      uf = FV(43966),
      rf = FV(41993),
      Zf = FV(39006);
    const Wf = 1,
      vf = 2;
    class Sf {
      constructor() {
        this.game = new Zf.c, this.client = new Zf.c, this.held = 0, this.movesFly = null
      }
      setGame(VV) {
        if (null === VV || "object" !== typeof VV) return !1;
        const {
          key: GV,
          value: FV
        } = VV;
        return "string" === typeof GV && (this.game.setBooleanType(GV, Boolean(FV)), !0)
      }
      setClient(VV, GV) {
        this.client.setBooleanType(VV, GV)
      }
      clearGame() {
        this.game = new Zf.c, this.movesFly = null
      }
      setMovesFly(VV) {
        this.movesFly = VV
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Wf : 0) | (this.client._getTotalBooleanVal() ? vf : 0)
      }
      write(VV) {
        const GV = this.perms(),
          {
            movesFly: FV
          } = this;
        if (GV === this.held && null === FV) return !0;
        let kV = YV.Qb.Keep;
        return null !== FV && (kV = FV ? YV.Qb.On : YV.Qb.Off), !(!VV || !(0, YV.ve)(VV, 0, kV, GV, FV ? 1 : 0)) && (this.held = GV, this.movesFly = null, !0)
      }
    }
    var Pf = FV(44175);
    class Hf {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = VV, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: IV.d,
          get y() {
            return GV()
          }
        }
      }
      get hasView() {
        const VV = this.api.apiView,
          GV = YV.w.viewProj;
        return 0 !== GV(VV, 0, 3) || 0 !== GV(VV, 0, 7) || 0 !== GV(VV, 0, 11) || 0 !== GV(VV, 0, 15)
      }
      get cameraPosition() {
        const VV = this.api.apiView,
          {
            eye: GV
          } = this;
        for (let FV = 0; FV < 3; FV++) GV[FV] = YV.w.eye(VV, 0, FV);
        return GV
      }
      get cameraDirection() {
        const VV = this.api.apiView,
          GV = YV.w.viewProj,
          FV = GV(VV, 0, 3),
          kV = GV(VV, 0, 7),
          iV = GV(VV, 0, 11),
          lV = Math.hypot(FV, kV, iV),
          {
            forward: fV
          } = this;
        return lV > 0 && (fV[0] = FV / lV, fV[1] = kV / lV, fV[2] = iV / lV), fV
      }
      get cameraHeading() {
        return YV.w.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return YV.w.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return YV.w.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return YV.w.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(VV) {
        return this.screenPos(VV, !0)
      }
      screenPos(VV, GV) {
        this.clip(VV, GV);
        const {
          clipX: FV,
          clipY: kV,
          clipW: iV
        } = this;
        if (iV > 0) {
          const VV = FV / iV * 50,
            GV = -kV / iV * 50;
          return Math.abs(VV) <= this.screenBandPct.x && Math.abs(GV) <= this.screenBandPct.y ? {
            x: 50 + VV,
            y: 50 + GV
          } : this.clampToBand(VV, GV)
        }
        const lV = this.cameraPosition,
          fV = Math.hypot(VV[0] - lV[0], VV[1] - lV[1], VV[2] - lV[2]),
          KV = this.api.apiView,
          yV = YV.w.viewProj,
          IV = fV > 0 ? FV / fV : 0,
          dV = fV > 0 ? -kV / fV : 0,
          XV = Math.hypot(yV(KV, 0, 1), yV(KV, 0, 5), yV(KV, 0, 9)),
          MV = IV / Math.hypot(yV(KV, 0, 0), yV(KV, 0, 4), yV(KV, 0, 8)),
          LV = dV / XV,
          jV = !(Math.abs(MV) >= .001 || Math.abs(LV) >= .001);
        return this.clampToBand(IV, jV ? -(XV || 1) : dV)
      }
      projectDirectionToScreenPos(VV) {
        if (!this.hasView) return;
        const GV = this.cameraPosition,
          FV = this.along;
        for (let kV = 0; kV < 3; kV++) FV[kV] = GV[kV] + 10 * VV[kV];
        return this.screenPos(FV, !1)
      }
      projectWorldPosToViewport(VV) {
        this.clip(VV, !0);
        const {
          clipX: GV,
          clipY: FV,
          clipW: kV
        } = this;
        return kV > 0 ? {
          x: 50 + GV / kV * 50,
          y: 50 - FV / kV * 50
        } : null
      }
      clip(VV, GV) {
        GV && (0, Pf.e)();
        const FV = this.api.apiView,
          kV = VV[0] - YV.w.origin(FV, 0, 0),
          iV = VV[1] - YV.w.origin(FV, 0, 1),
          lV = VV[2] - YV.w.origin(FV, 0, 2),
          fV = YV.w.viewProj;
        this.clipX = fV(FV, 0, 0) * kV + fV(FV, 0, 4) * iV + fV(FV, 0, 8) * lV + fV(FV, 0, 12), this.clipY = fV(FV, 0, 1) * kV + fV(FV, 0, 5) * iV + fV(FV, 0, 9) * lV + fV(FV, 0, 13), this.clipW = fV(FV, 0, 3) * kV + fV(FV, 0, 7) * iV + fV(FV, 0, 11) * lV + fV(FV, 0, 15)
      }
      clampToBand(VV, GV) {
        return (0, IV.g)(VV, GV, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var nf = FV(7885);
    const xf = new TextEncoder,
      sf = new Uint8Array(YV.U * YV.R);
    class Nf {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(VV) {
        this.buttons = VV, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(VV) {
        if (this.held) return;
        const GV = new Uint8Array(YV.U),
          FV = new Uint8Array(YV.U);
        let kV = 0,
          iV = 0;
        for (const {
            id: lV,
            keycode: fV
          }
          of this.buttons) {
          if (kV === YV.U) break;
          const {
            read: VV,
            written: KV
          } = xf.encodeInto(lV, sf.subarray(iV, iV + YV.R));
          if (VV < lV.length) continue;
          const yV = nf.n[fV];
          GV[kV] = "number" === typeof yV ? yV : 0, FV[kV] = KV, kV++, iV += KV
        }
        this.held = (0, YV.ee)(VV, 0, kV, GV, FV, sf.subarray(0, iV))
      }
    }

    function zf(VV, GV, FV) {
      const kV = xf.encode(GV);
      return kV.length <= YV.R && function(VV, GV, FV, kV) {
        return (0, ll.e)(), (0, YV.Bf)(VV, GV, FV, kV)
      }(VV, 0, FV ? 1 : 0, kV)
    }
    const bf = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      hf = new TextDecoder,
      Qf = new TextEncoder,
      VK = new Uint8Array(0),
      GK = [0, 0, 0],
      FK = {
        off: YV.vd.Off,
        key: YV.vd.Key,
        touch: YV.vd.Touch
      };
    class kK {
      constructor(VV) {
        var GV;
        this.options = VV, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Nf, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = mV.s.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Sf, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.report = VV => {
          if ((0, gV.i)(VV)) throw VV;
          this.onError(VV)
        }, this.api = VV.api, this.tables = VV.tables, this.onError = null !== (GV = VV.onError) && void 0 !== GV ? GV : VV => {
          console.error("Error in client game callback", VV)
        };
        const FV = VV.batchUpdates;
        this.netBatch = FV ? function(VV, GV) {
          return {
            joins: VV => "message" === VV.type && VV.Nd === yf.zc.NewClientOptions,
            run: FV => {
              const kV = {};
              try {
                VV((() => {
                  try {
                    FV()
                  } catch (VV) {
                    kV.threw = !0, kV.error = VV
                  }
                }))
              } catch (iV) {
                GV(iV)
              }
              if (kV.threw) throw kV.error
            }
          }
        }(FV, this.onError) : void 0, this.renderFrame = new Hf(this.api, VV.screenBandY), this.live = new Jf(this.api), this.chunks = new QF(this.api.memory, (() => this.api.apiView)), this.items = new Dl({
          api: this.api,
          tables: VV.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: VV.beforeOp
        });
        const kV = () => this.stopped() ? null : this.cmd,
          iV = () => this.sessionLive;
        this.entityInfoWatch = new ff({
          cmd: kV,
          onError: this.onError
        }), this.entityInfo = new Kf({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: iV
        }), this.particles = new Nl({
          cmd: kV,
          isSessionLive: iV,
          onError: this.onError
        }), this.clientApi = new tl({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: VV.tables,
          cmd: kV,
          sendCmd: () => this.sendCmd(),
          isSessionLive: iV,
          beforeWrite: () => {
            var GV;
            if (this.stopped()) return !1;
            const FV = this.generation;
            return !1 !== (null === (GV = VV.beforeWrite) || void 0 === GV ? void 0 : GV.call(VV)) && FV === this.generation
          },
          playerDbId: () => {
            const VV = this.session;
            if (null === VV) throw new Error("No game session has started, so the local player has no DB id");
            return VV.playerDbId
          },
          playSound: VV.playSound,
          preloadSounds: VV.preloadSounds,
          hasPackModel: VV.hasPackModel,
          connectionSuspended: VV.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new EF({
          api: this.api,
          reportError: GV => {
            var FV;
            this.report(GV), null === (FV = VV.reportCameraFault) || void 0 === FV || FV.call(VV, GV)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: VV.cameraScreen,
          showFacing: VV.showCameraFacing,
          watched: {
            predict: (VV, GV) => {
              this.predictFollowTarget(VV, GV)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= af(this.items, this.tables, (() => this.localPlayerAlive()), this.report), this.itemSources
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
      clickCodeBlock(VV) {
        const GV = this.sessionLive ? this.sendCmd() : null;
        return null !== GV && (FV = GV, kV = 0, iV = VV[0], lV = VV[1], fV = VV[2], (0, ll.e)(), (0, YV.me)(FV, kV, iV, lV, fV));
        var FV, kV, iV, lV, fV
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(VV) {
        const GV = this.liveCmd();
        return null === GV ? (this.pendingZoom = VV, !1) : (this.pendingZoom = null, (0, YV.wg)(GV, 0, VV, 1))
      }
      KU(VV) {
        const GV = this.stopped() ? null : this.cmd;
        return null !== GV && (0, YV.pg)(GV, 0, VV ? 1 : 0)
      }
      respawn() {
        const VV = this.sessionLive ? this.sendCmd() : null;
        return null !== VV && (GV = VV, FV = 0, (0, ll.e)(), (0, YV.Pf)(GV, FV));
        var GV, FV
      }
      bindCustomButtonKeys(VV) {
        this.customButtons.set(VV)
      }
      pressCustomButton(VV, GV) {
        const FV = this.sessionLive ? this.sendCmd() : null;
        return null !== FV && zf(FV, VV, GV)
      }
      predictSpectatorSwitch(VV, GV) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(VV, GV)
      }
      padMove(VV, GV, FV, kV, iV, lV) {
        const fV = this.liveCmd();
        return null !== fV && (0, YV.af)(fV, 0, VV, GV, FV, kV, iV, lV)
      }
      thirdPersonFor(VV) {
        const GV = this.liveCmd();
        return null !== GV && (0, YV.Bg)(GV, 0, null !== VV && void 0 !== VV ? VV : 1 / 0)
      }
      predictFollowTarget(VV, GV) {
        const FV = this.liveCmd();
        return null !== FV && (0, YV.xf)(FV, 0, VV, GV, 0)
      }
      clearFollowPrediction() {
        const VV = this.liveCmd();
        return null !== VV && (0, YV.xf)(VV, 0, 0, 0, 1)
      }
      send(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kV = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== kV && fl(kV, FV ? eV.Bd : 0, VV, (0, TF.i)(GV))
      }
      socketAttached(VV) {
        this.openSocket = VV, this.socketLeftSinceAttach = !1
      }
      socketDetached(VV) {
        this.openSocket === VV && (this.openSocket = 0)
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
      attach(VV) {
        const GV = () => VV.isStopped;
        this.stopped = GV, this.cmd = VV.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const FV = this.api.apiView;
        this.overflowGen = YV.w.eventOverflowGen(FV, 0), this.resyncOwed = 0 !== YV.w.eventOverflowMask(FV, 0), VV.setGameHost(this), VV.setEventWalker((VV => {
          this.api.walk(VV, this, GV)
        }))
      }
      watchPromptPick(VV) {
        this.promptWatch = VV, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : iK(YV.w.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? YV.oc.None : YV.w.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : YV.w.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === VV || VV >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, VV, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(VV) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(VV)
      }
      netEvent(VV) {
        "connection" === VV.type ? VV.phase === eV.P.Activated && VV.conn !== this.activeConn && VV.conn > this.closedThrough ? (this.endSession(), this.activeConn = VV.conn, this.endGameGrants(), this.dropGameCamera()) : VV.phase !== eV.P.Left && VV.phase !== eV.P.Closed || VV.conn !== this.activeConn ? VV.phase === eV.P.Resumed && 0 !== this.activeConn && VV.conn > this.closedThrough && (this.activeConn = VV.conn) : this.closeGame() : VV.conn === this.activeConn && 0 !== VV.conn && (VV.Nd === uf.v ? this.gunHit(VV.payload) : VV.Nd === yf.zc.EditItemCraftingRecipes || VV.Nd === uf.P ? this.items.touch() : (this.serverOptions(VV), this.gameMessage(VV)));
        const GV = this.options.onNetEvent;
        GV && this.guard((() => {
          GV(VV)
        }))
      }
      serverOptions(VV) {
        const GV = this.options.serverOptions,
          FV = GV ? this.decoded(If, VV) : null;
        if (GV && FV) {
          this.guard((() => {
            GV.applyNewClientOptions(FV)
          }));
          const VV = FV.holdThirdPerson;
          void 0 !== VV && (this.thirdPersonWanted = VV, this.writeOwedThirdPerson())
        }
      }
      gameMessage(VV) {
        let GV = null;
        try {
          GV = function(VV) {
            if ("message" !== VV.type || VV.Nd !== yf.zc.GameCodeMessage || VV.payloadKind !== eV.vc.Msgpack) return null;
            const GV = (0, TF.e)(VV.payload);
            if (null === GV || "object" !== typeof GV || "string" !== typeof GV.messageType) throw new Error("GameCodeMessage without a messageType");
            return GV
          }(VV)
        } catch (FV) {
          this.sessionLive && this.onError(FV)
        }
        if (GV) {
          const {
            messageType: VV,
            data: FV
          } = GV;
          if ((0, JV.e)(VV)) return void this.guard((() => {
            (0, JV.d)(VV, FV)
          }));
          "freeCamPerms" === VV && this.freeCam.setGame(FV) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (GV => {
            GV.onReceivedMessageFromServer(VV, FV)
          }))
        }
      }
      decoded(VV, GV) {
        try {
          return VV(GV)
        } catch (FV) {
          return this.onError(FV), null
        }
      }
      setClientFreeCameraGrant(VV, GV) {
        this.freeCam.setClient(VV, GV), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(VV) {
        this.freeCam.setMovesFly(VV), this.writeFreeCam()
      }
      setBlockHighlight(VV) {
        this.highlight = VV, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const VV = this.thirdPersonWanted;
        VV !== this.thirdPersonHeld && this.thirdPersonFor(VV ? void 0 : 0) && (this.thirdPersonHeld = VV)
      }
      writeOwedHighlight() {
        const VV = this.liveCmd();
        if (null === VV || !this.highlightOwed) return;
        const GV = this.highlight;
        this.highlightOwed = null === GV ? !(0, YV.Je)(VV, 0, GK, GK, 0) : !(0, YV.Je)(VV, 0, GV.pos, GV.normal, 1)
      }
      localPlayerBound(VV) {
        var GV, FV;
        if (0 === this.activeConn || this.sessionLive && VV === this.boundId) return;
        const kV = this.sessionLive;
        let iV, lV, KV, yV;
        this.endSession(), kV && this.restartGameCamera();
        try {
          var IV;
          this.session = null;
          const VV = this.options.sessionInfo(this.activeConn);
          if (this.session = VV, !VV) return;
          iV = VV.gameNameWithVariation, lV = null !== (IV = (0, fV.vb)(iV)) && void 0 !== IV ? IV : void 0, KV = (0, DV.o)(VV.lobbyName), yV = (0, DV.B)(VV.lobbyName)
        } catch (wV) {
          return void this.onError(wV)
        }
        const dV = {
          localPlayerId: String(VV)
        };
        let XV = {},
          MV = [];
        try {
          var LV, jV;
          XV = null !== (LV = null === (jV = this.options.gameFactory((0, fV.Ab)(iV))) || void 0 === jV ? void 0 : jV(yV, KV, lV, dV)) && void 0 !== LV ? LV : {}
        } catch (wV) {
          this.report(wV)
        }
        try {
          var RV, eV;
          MV = function(VV, GV) {
            return Object.values({
              ...VV,
              ...GV
            }).filter((VV => null !== VV))
          }(null === (RV = (eV = this.options).defaultPlugins) || void 0 === RV ? void 0 : RV.call(eV, yV, KV, lV, dV), XV.plugins)
        } catch (wV) {
          this.report(wV)
        }
        const gV = [XV, ...MV];
        this.owners = gV, this.tickers = gV.filter((VV => void 0 !== VV.PX)), this.renderers = gV.filter((VV => void 0 !== VV.onAfterRender)), this.receivers = gV.filter((VV => void 0 !== VV.onReceivedMessageFromServer)), this.writeAltVeto(gV), this.writeHooks(gV), this.writePublicLobby(yV), this.writeLocalDbId(null !== (GV = null === (FV = this.session) || void 0 === FV ? void 0 : FV.playerDbId) && void 0 !== GV ? GV : null), this.boundId = VV, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(gV, (VV => {
          var GV;
          null === (GV = VV.onCreate) || void 0 === GV || GV.call(VV, this.clientApi)
        }));
        const YV = this.generation;
        setTimeout((() => {
          if (YV !== this.generation) return;
          (0, CV.h)((VV => this.tables.getClientOption(VV))) && pf(this.tables)
        }), 0)
      }
      chunkSlot(VV, GV, FV, kV, iV, lV) {
        const fV = this.chunks.apply(VV, GV, FV, kV, iV, lV);
        "arrived" === fV ? (0, UV.d)() : "reset" === fV && (0, UV.c)()
      }
      entityAdded(VV) {
        var GV;
        this.entityInfo.stale(VV), null === (GV = this.options.replayEntities) || void 0 === GV || GV.entityAdded(VV)
      }
      entityInfoChanged(VV) {
        var GV;
        this.entityInfo.stale(VV), null === (GV = this.options.replayEntities) || void 0 === GV || GV.entityInfoChanged(VV)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const VV = performance.now();
          this.round(this.tickers, lK), (0, Yf.c)(performance.now() - VV)
        }
      }
      afterWalk(VV) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const GV = this.options.replayEntities;
        GV && this.guard((() => {
          this.entityInfoWatch.want(lf, GV.wantsWatch), GV.flush(this.entityInfoWatch.on)
        }));
        const FV = this.api.apiView,
          kV = YV.w.frameMs(FV, 0);
        rf.o.frame(kV, YV.w.heading(FV, 0), YV.w.pitch(FV, 0), rf.j[VV]);
        const iV = (0, Yf.l)(VV, kV);
        if (null !== iV) {
          const VV = this.renderFrame;
          this.guard((() => {
            (0, Xf.e)().turnDamageIndicators(VV.cameraHeading), (0, Xf.e)().turnSoundCues(VV.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(iV)
          })), this.round(this.renderers, (GV => {
            GV.onAfterRender(iV, VV)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== iV)
        } catch (fV) {
          this.report(fV)
        }
        this.showZoom(), this.items.flush(this.report), this.writePromptWatch(), this.writeCustomButtons();
        const lV = this.ticks;
        this.ticks = 0, (0, Yf.j)(lV, VV, iV, this.report)
      }
      entityRemoved(VV) {
        this.live.despawned(VV), this.entityInfo.removed(VV)
      }
      ackEventOverflow() {
        const VV = this.api.apiView,
          GV = YV.w.eventOverflowGen(VV, 0),
          FV = GV - this.overflowGen >>> 0;
        if (0 === FV && !this.resyncOwed) return;
        this.overflowGen = GV;
        const kV = YV.w.eventOverflowMask(VV, 0),
          iV = this.cmd;
        0 === kV || null === iV || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, YV.te)(iV, 0, kV);
        const lV = this.options.onEventOverflow;
        0 !== FV && lV && this.guard((() => {
          lV(kV, FV)
        }))
      }
      gameCall(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        if (VV === YV.bc.Director) try {
          return this.scriptedCamera.call(GV, FV, kV, iV, lV, fV)
        } catch (IV) {
          return this.report(IV), YV.ub.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return VV === YV.bc.AltVeto ? YV.j.Allow : 0;
        try {
          return this.callGames(VV, GV, FV, kV, iV, lV, fV, KV)
        } catch (IV) {
          throw (0, gV.i)(IV) && (this.fault = IV), IV
        }
      }
      takeFault() {
        const VV = this.fault;
        return this.fault = void 0, VV
      }
      callGames(VV, GV, FV, kV, iV, lV, fV, KV) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: yV
        } = this.options, IV = String(this.boundId);
        switch (VV) {
          case YV.bc.AltVeto:
          case YV.bc.AltAction: {
            const KV = 0 !== fV,
              [dV, XV, MV] = KV ? [GV, FV, kV] : [void 0, void 0, void 0],
              LV = KV ? yV.nameOfId(iV) : "Air",
              jV = iK(lV);
            if (VV === YV.bc.AltAction) return this.first((VV => {
              var GV;
              return null === (GV = VV.onPlayerAltAction) || void 0 === GV ? void 0 : GV.call(VV, IV, dV, XV, MV, LV, jV)
            })), 0;
            const RV = this.first((VV => {
              var GV;
              return null === (GV = VV.onPlayerAttemptAltAction) || void 0 === GV ? void 0 : GV.call(VV, IV, dV, XV, MV, LV, jV)
            }));
            return "preventAction" === RV ? YV.j.Prevent : "preventPlacement" === RV ? YV.j.PreventPlacement : YV.j.Allow
          }
          case YV.bc.Click: {
            const VV = KV,
              dV = 0 !== (VV & YV.ab.Alt),
              XV = 0 !== (VV & YV.ab.HasPos),
              MV = XV ? yV.nameOfId(iV) : "Air",
              [LV, jV, RV] = XV ? [GV, FV, kV] : [null, null, null],
              eV = iK(lV),
              gV = 0 !== (VV & YV.ab.Up),
              wV = iK(fV);
            if (0 === (VV & YV.ab.AttackOnly) && this.first((VV => {
                var GV, FV;
                return gV ? null === (GV = VV.onPlayerClickUp) || void 0 === GV ? void 0 : GV.call(VV, IV, dV, LV, jV, RV, MV, eV) : null === (FV = VV.onPlayerClick) || void 0 === FV ? void 0 : FV.call(VV, IV, dV, LV, jV, RV, MV, eV)
              })), !gV && !dV && null !== wV) {
              const VV = this.clientApi.getPositionView(wV),
                GV = VV ? [VV[0], VV[1], VV[2]] : [0, 0, 0];
              this.first((VV => {
                var FV;
                return null === (FV = VV.onPlayerAttackEntity) || void 0 === FV ? void 0 : FV.call(VV, IV, wV, GV)
              }))
            }
            return 0
          }
          case YV.bc.ChangeBlock: {
            const VV = yV.nameOfId(iV),
              fV = yV.nameOfId(lV);
            return this.first((iV => {
              var lV;
              return null === (lV = iV.onPlayerChangeBlock) || void 0 === lV ? void 0 : lV.call(iV, IV, GV, FV, kV, VV, fV)
            })), 0
          }
          case YV.bc.DropItem: {
            const VV = yV.nameOfId(GV);
            return this.first((GV => {
              var iV;
              return null === (iV = GV.onPlayerDropItem) || void 0 === iV ? void 0 : iV.call(GV, IV, VV, FV, kV)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${VV}`)), 0
        }
      }
      changeBlockFail(VV, GV, FV, kV, iV, lV, fV) {
        const KV = iV === YV.Nc ? null : hf.decode(this.api.eventBytes(lV, Math.min(iV, fV)));
        this.failures.push({
          QV: [VV, GV, FV],
          VG: kV,
          GG: KV
        })
      }
      changeBlockFailEnd() {
        const VV = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (GV => {
          var FV;
          null === (FV = GV.onChangeBlockFail) || void 0 === FV || FV.call(GV, VV)
        })), this.wX("blockChangeRefused", null), this.wX("EditBoard", {
          pos: null
        }), this.wX("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(VV, GV, FV, kV, iV, lV) {
        VV === YV.sc.ChestOpened ? this.items.chestOpened(FV, kV, iV) : VV !== YV.sc.Synced && VV !== YV.sc.ChestClosed && VV !== YV.sc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(VV, GV, FV, kV) {
            switch (VV) {
              case YV.sc.Synced:
                yV.i.wX("syncedInvenFromServer");
                break;
              case YV.sc.ChestOpened:
              case YV.sc.ChestClosed:
                yV.i.wX("chestToggleFromServer", VV === YV.sc.ChestOpened, !0);
                break;
              case YV.sc.ChestRefreshed:
                yV.i.wX("chestRefreshedFromServer");
                break;
              case YV.sc.EnchantingTable:
                yV.i.wX("enchantingTable", {
                  Af: kV,
                  position: FV
                });
                break;
              case YV.sc.HotbarRequest:
                yV.i.wX("setSelectedInventorySlotI", GV, !0);
                break;
              case YV.sc.Scrolled:
                yV.i.wX("ScrollInventorySlot", GV);
                break;
              case YV.sc.NumberKey:
                yV.i.wX("numkeyPressed", GV + 1);
                break;
              case YV.sc.DropRequested:
                yV.i.wX("DropInvenItem", 0 !== GV);
                break;
              default:
                throw new gV.d(`InventoryEvent of no kind: what ${VV}`)
            }
          }(VV, GV, [FV, kV, iV], lV)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(VV, GV, FV, kV) {
        this.wX("shotPlayer", {
          playerId: String(VV),
          damage: GV,
          wasCrit: 0 !== kV,
          distance: FV
        })
      }
      localHurt(VV, GV, FV) {
        if (0 === (FV & eV.Xb.Watched)) this.wX("closeShopOnDamaged", null);
        else if (!(0, uV.i)()) return;
        this.guard((() => {
          yV.i.wX("damagedByOtherPlayer", {
            Qk: null,
            direction: Number.isNaN(GV) ? null : GV,
            ck: VV
          })
        }))
      }
      attackHit(VV, GV, FV, kV, iV) {
        this.guard((() => {
          yV.i.wX("yourAttackHit", {
            GV: kV,
            screenPos: this.renderFrame.projectDirectionToScreenPos([VV, GV, FV]),
            hitSelf: iV
          })
        }))
      }
      physicsType(VV) {
        this.localPhysicsType = VV, this.wX("PlayerPhysicsTypeUpdate", VV)
      }
      vehicleEffect(VV, GV, FV, kV, iV) {
        this.guard((() => {
          VV === eV.Pd.UPDATE ? (0, rV.k)(GV, {
            icon: FV,
            level: kV,
            displayName: null,
            durationMs: iV
          }) : EV.b.remove(GV)
        }))
      }
      zoomChanged(VV) {
        this.zoom = VV, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.wX("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.wX("showBottomMessage", bf)
      }
      showZoom() {
        const VV = this.scriptedCamera.holdsView();
        !this.zoomUnshown || VV && this.zoomHeld || (this.zoomUnshown = !1, this.wX("cameraZoomSet", this.zoom)), this.zoomHeld = VV
      }
      gunHit(VV) {
        this.guard((() => {
          const {
            Qk: GV,
            Vi: FV
          } = (0, Ef.b)(uf.v, VV);
          yV.i.wX("damagedByOtherPlayer", {
            Qk: GV,
            direction: FV
          })
        }))
      }
      uiEvent(VV, GV, FV, kV, iV, lV, fV, KV) {
        this.guard((() => {
          Mf(VV, GV, [FV, kV, iV], lV, this.items, this.options.tables, (() => hf.decode(this.api.eventBytes(fV, KV))))
        }))
      }
      writeAltVeto(VV) {
        const GV = this.cmd;
        if (!GV) return;
        let FV;
        try {
          FV = function(VV, GV) {
            const FV = new Set;
            let kV = !1;
            for (const iV of VV)
              if (iV.onPlayerAttemptAltAction) {
                if (kV = !0, !iV.altVetoBlocks) return {
                  mode: YV.Zd.All,
                  roots: []
                };
                for (const VV of iV.altVetoBlocks) FV.add(GV.getMetaInfo(VV).rootId)
              } return kV ? FV.size > YV.Gc ? {
              mode: YV.Zd.All,
              roots: []
            } : {
              mode: YV.Zd.Filter,
              roots: [...FV]
            } : {
              mode: YV.Zd.Off,
              roots: []
            }
          }(VV, this.options.tables)
        } catch (iV) {
          this.onError(iV), FV = {
            mode: YV.Zd.All,
            roots: []
          }
        }
        if (FV.mode === YV.Zd.Off && !this.vetoSet) return;
        const kV = new Uint8Array(new Uint32Array(FV.roots).buffer);
        (0, YV.Vf)(GV, 0, FV.mode, FV.roots.length, kV) ? this.vetoSet = FV.mode !== YV.Zd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(VV) {
        const GV = this.cmd;
        if (!GV) return;
        const FV = function(VV) {
          let GV = 0;
          for (const FV of VV) FV.onPlayerAltAction && (GV |= 1 << YV.bc.AltAction), (FV.onPlayerClick || FV.onPlayerClickUp || FV.onPlayerAttackEntity) && (GV |= 1 << YV.bc.Click), FV.onPlayerChangeBlock && (GV |= 1 << YV.bc.ChangeBlock), FV.onPlayerDropItem && (GV |= 1 << YV.bc.DropItem);
          return GV
        }(VV);
        (0 !== FV || this.hooksSet) && ((0, YV.gg)(GV, 0, FV) ? this.hooksSet = 0 !== FV : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const VV = this.cmd;
        VV && !this.stopped() && this.customButtons.write(VV)
      }
      writePromptWatch() {
        const VV = this.cmd,
          GV = this.promptWatch;
        GV !== this.promptWatchSent && VV && !this.stopped() && (0, YV.Gg)(VV, 0, FK[GV]) && (this.promptWatchSent = GV)
      }
      writePublicLobby(VV) {
        const GV = this.cmd;
        GV && VV !== this.writtenPublicLobby && ((0, YV.sg)(GV, 0, VV ? 1 : 0) ? this.writtenPublicLobby = VV : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(VV) {
        const GV = this.cmd;
        GV && ((0, YV.kg)(GV, 0, null === VV ? 0 : 1, null === VV ? VK : Qf.encode(VV)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(VV) {
        const GV = this.generation;
        for (const kV of this.owners) {
          if (GV !== this.generation) break;
          try {
            const GV = VV(kV);
            if (void 0 !== GV) return GV
          } catch (FV) {
            this.report(FV)
          }
        }
      }
      wX(VV, GV) {
        this.guard((() => {
          yV.i.wX(VV, GV)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (VV) {
          this.report(VV)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (VV) {
          this.report(VV)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = mV.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const VV = this.owners;
        let GV;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (kV) {
          GV = kV
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (kV) {
          GV ??= kV
        }
        this.round(VV, fK, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (kV) {
          GV ??= kV
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (kV) {
          GV ??= kV
        }
        const FV = this.options.onSessionEnd;
        if (FV) try {
          FV()
        } catch (kV) {
          this.onError(kV)
        }
        void 0 !== GV && this.report(GV)
      }
      round(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kV = this.generation;
        for (const lV of VV) {
          if (kV !== this.generation) break;
          try {
            GV(lV)
          } catch (iV) {
            FV ? this.onError(iV) : this.report(iV)
          }
        }
      }
      guard(VV) {
        try {
          VV()
        } catch (GV) {
          this.report(GV)
        }
      }
    }

    function iK(VV) {
      return VV === YV.Qc ? null : String(VV)
    }

    function lK(VV) {
      VV.PX(eV.Id)
    }

    function fK(VV) {
      var GV;
      null === (GV = VV.onClose) || void 0 === GV || GV.call(VV)
    }

    function KK(VV, GV) {
      VV.watch((() => {
        const FV = function(VV) {
          const GV = [],
            FV = Math.min(wf, VV.length);
          for (let iV = 0; iV < FV; iV++) {
            var kV;
            const FV = null === (kV = VV.slot(iV)) || void 0 === kV ? void 0 : kV.typeObj,
              lV = FV ? (0, gf.gunTypeOf)(FV.id) : void 0;
            void 0 !== lV && GV.push(Li[lV])
          }
          return GV
        }(VV);
        FV.length > 0 && (GV.preload(FV.flatMap((VV => ri(VV)))), GV.preload(ri(ji)))
      }))
    }
    const yK = "lavaEnter",
      IK = "lavaExit",
      dK = "lavaPop",
      XK = [yK, IK, dK];
    const MK = [...XK, ...ai];
    var LK = FV(38978),
      jK = FV(38968),
      RK = FV(13507),
      eK = FV(38986);

    function gK(VV) {
      const GV = (0, jK.countDecodesAs)(new Gi.Howl({
          src: [...(0, RK.v)(VV).src],
          pool: 15,
          preload: !1
        }), "sound"),
        FV = GV.load.bind(GV);
      return GV.load = () => (GV._preload = !0, (0, eK.e)(VV), FV()), GV
    }

    function YK(VV, GV, FV) {
      const kV = VV.listener;
      if (kV.positionX) wK(kV.positionX, GV, FV, 0), wK(kV.positionY, GV, FV, 1), wK(kV.positionZ, GV, FV, 2), wK(kV.forwardX, GV, FV, 3), wK(kV.forwardY, GV, FV, 4), wK(kV.forwardZ, GV, FV, 5), wK(kV.upX, GV, FV, 6), wK(kV.upY, GV, FV, 7), wK(kV.upZ, GV, FV, 8);
      else {
        let VV = !1;
        for (let kV = 0; kV < 9; kV++) VV ||= GV[kV] !== FV[kV];
        VV && (kV.setPosition(GV[0], GV[1], GV[2]), kV.setOrientation(GV[3], GV[4], GV[5], GV[6], GV[7], GV[8]), FV.set(GV))
      }
    }

    function wK(VV, GV, FV, kV) {
      GV[kV] !== FV[kV] && (VV.value = GV[kV], FV[kV] = GV[kV])
    }
    class oK {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(VV) {
        this.pose.set(VV);
        const GV = Gi.Howler.ctx;
        return !!GV && (GV !== this.watchedCtx && (this.watchedCtx = GV, this.written.fill(Number.NaN), GV.addEventListener("statechange", (() => {
          "running" === GV.state && YK(GV, this.pose, this.written)
        }))), "running" === GV.state && YK(GV, VV, this.written), !0)
      }
      muffle(VV) {
        (0, yi.f)(VV)
      }
      muffleSound(VV, GV, FV) {
        ! function(VV, GV, FV) {
          var kV;
          const iV = VV,
            lV = iV._webAudio ? null === (kV = iV._soundById(GV)) || void 0 === kV ? void 0 : kV._node : void 0,
            {
              ctx: fV,
              masterGain: KV
            } = Gi.howlerOutput;
          if (!lV || !fV || !KV) return;
          const yV = li.get(lV);
          if ((null === yV || void 0 === yV ? void 0 : yV.id) === GV && yV.muffle === FV) return;
          if (yV && fi(lV, yV), null === FV) return;
          const IV = Ki(fV, KV, FV);
          lV.disconnect(KV), lV.connect(IV);
          const dV = () => {
            const VV = li.get(lV);
            (null === VV || void 0 === VV ? void 0 : VV.id) === GV && fi(lV, VV)
          };
          li.set(lV, {
            howl: iV,
            id: GV,
            muffle: FV,
            restore: dV,
            input: IV,
            masterGain: KV
          }), iV.once("stop", dV, GV), iV.loop(GV) || iV.once("end", dV, GV)
        }(VV, GV, FV)
      }
    }
    var OK = FV(42226);
    class tK {
      constructor(VV) {
        this.screen = VV, this.hidesHud = !1
      }
      show(VV, GV) {
        this.screen.setFade(VV.colour, VV.alpha), this.screen.setLetterbox(!0 === GV.letterbox, VV.alpha < 1), this.setHudHidden(!0 === GV.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(VV) {
        this.hidesHud !== VV && (this.hidesHud = VV, Sk.e.set({
          isUiHiddenByCamera: VV
        }))
      }
    }
    let qK = null,
      AK = null;

    function TK() {
      return null === qK && (qK = document.createElement("div"), qK.className = "WasmCameraLayer", qK.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(qK)), qK
    }

    function cK() {
      return AK ??= new tK(new OK.g(TK)), AK
    }

    function pK() {
      var VV;
      null === (VV = AK) || void 0 === VV || VV.clear(), aK(null)
    }

    function aK(VV) {
      Sk.e.get("scriptedCameraFacing") !== VV && Sk.e.set({
        scriptedCameraFacing: VV
      })
    }
    var BK = FV(9924),
      mK = FV(9845),
      DK = FV(44016),
      CK = FV(44330),
      UK = FV(6317);
    const JK = Object.entries(YV._b).reduce(((VV, GV) => {
      let [FV, kV] = GV;
      return VV[kV] = FV, VV
    }), []);

    function EK(VV, GV) {
      var FV;
      return 0 !== ((null !== (FV = VV.itemFlags[GV]) && void 0 !== FV ? FV : 0) & YV.uc.Stackable)
    }
    const uK = /^(0|[1-9][0-9]*)$/,
      rK = {
        displayName: (VV, GV) => (0, gf.displayNameOf)(GV),
        description: (VV, GV) => (0, gf.descriptionOf)(GV),
        type: (VV, GV) => (0, gf.itemTypeOf)(GV),
        clipSize: (VV, GV) => (0, gf.clipSizeOf)(GV),
        armourReduction: (VV, GV) => (0, gf.armourReductionOf)(GV),
        dashImpulse: (VV, GV) => (0, gf.dashImpulseOf)(GV),
        scopeType: (VV, GV) => (0, gf.scopeTypeOf)(GV),
        stackable: EK,
        harvestType: (VV, GV) => JK[VV.blockHarvestTypes[GV]],
        harvestLevel: (VV, GV) => {
          const FV = VV.blockHarvestLevels[GV];
          return FV === YV.Ac ? void 0 : FV
        },
        harvests: (VV, GV) => {
          var FV;
          const kV = null !== (FV = VV.itemHarvests[GV]) && void 0 !== FV ? FV : 0;
          return 0 !== kV ? JK[kV] : void 0 === (0, gf.harvestsNullLevelOf)(GV) ? void 0 : null
        },
        level: (VV, GV) => {
          var FV, kV;
          const iV = null !== (FV = VV.itemLevels[GV]) && void 0 !== FV ? FV : YV.Ac;
          return iV !== YV.Ac ? iV : null !== (kV = (0, gf.harvestsNullLevelOf)(GV)) && void 0 !== kV ? kV : void 0
        }
      };

    function ZK(VV, GV, FV) {
      return vK(new Uint8Array(Math.floor(VV.length / GV)), VV, GV, FV)
    }

    function WK(VV, GV, FV) {
      return vK(new Uint16Array(Math.floor(VV.length / GV)), VV, GV, FV)
    }

    function vK(VV, GV, FV, kV) {
      const iV = new DataView(GV.buffer, GV.byteOffset, GV.byteLength);
      for (let lV = 0; lV < VV.length; lV++) VV[lV] = kV(iV, lV * FV);
      return VV
    }
    class SK {
      constructor(VV, GV) {
        this.options = GV, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = VV => {
          const GV = this.idOf(VV);
          if (void 0 === GV) throw new Error(`No item is named ${VV}, an item's root`);
          return GV
        };
        const FV = GV => {
            const FV = GV();
            return new Uint8Array(VV.memory().buffer, VV.scratch(), FV).slice()
          },
          kV = (new TextDecoder).decode(FV((() => VV.queries.itemNames()))).split("\n"),
          iV = FV((() => VV.queries.blockProps())),
          lV = FV((() => VV.queries.itemProps()));
        this.props = {
          blockFlags: ZK(iV, YV.F.BYTES, YV.F.flags),
          blockHarvestTypes: ZK(iV, YV.F.BYTES, YV.F.harvestType),
          blockHarvestLevels: ZK(iV, YV.F.BYTES, YV.F.harvestLevel),
          blockAttachedTops: WK(iV, YV.F.BYTES, YV.F.attachedTop),
          itemFlags: ZK(lV, YV.wc.BYTES, YV.wc.flags),
          itemHarvests: ZK(lV, YV.wc.BYTES, YV.wc.harvests),
          itemLevels: ZK(lV, YV.wc.BYTES, YV.wc.level)
        }, (0, UK.j)(Object.freeze(kV)), (0, CK.f)()
      }
      idOf(VV) {
        if ("number" === typeof VV) return void 0 === (0, UK.f)(VV) ? void 0 : VV;
        const GV = (0, UK.b)(VV);
        return void 0 === GV && uK.test(VV) ? void 0 === (0, UK.f)(+VV) ? void 0 : +VV : GV
      }
      getMetaInfo(VV) {
        if (!VV || VV === BK.d) return BK.e;
        const GV = this.idOf(VV);
        if (void 0 === GV) throw new Error(`Item ${VV} not found in registry`);
        return this.metaOf(GV)
      }
      blockRootId(VV) {
        return 0 !== VV && void 0 !== (0, UK.f)(VV) ? this.metaOf(VV).rootId : VV
      }
      metaOf(VV) {
        return this.metas[VV] ??= (0, mK.n)((0, UK.f)(VV), VV, this.rootIdOf, (0, gf.rootMetaDescOf)(VV))
      }
      getItemId(VV) {
        if (!VV || VV === BK.d) return 0;
        const GV = this.idOf(VV);
        if (void 0 === GV) throw new Error(`Invalid block name. You sent ${VV}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return GV
      }
      getItemName(VV) {
        if (!VV || VV === BK.d) return BK.d;
        const GV = this.idOf(VV);
        if (void 0 === GV) throw new Error(`Item ${VV} not found in registry`);
        return (0, UK.f)(GV)
      }
      blockNameToBlockId(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (VV === BK.d) return 0;
        let FV = this.idOf(VV);
        if (void 0 === FV || !this.isBlockId(FV)) {
          const GV = VV.indexOf("|"),
            kV = GV > 0 ? (0, UK.b)(VV.slice(0, GV)) : void 0;
          FV = void 0 !== kV && this.isBlockId(kV) && (0, gf.rootMetaDescOf)(kV) === VV ? kV : void 0
        }
        if (void 0 !== FV) return FV;
        if (!GV) throw new Error(`Invalid block name. You sent ${VV}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(VV) {
        return VV > 0 && VV < this.props.blockFlags.length
      }
      nameOfId(VV) {
        return 0 !== VV && (0, UK.f)(VV) || BK.d
      }
      itemType(VV) {
        const GV = VV ? this.idOf(VV) : void 0;
        if (!GV) return null;
        let FV = this.types.get(GV);
        return void 0 === FV && (FV = Object.freeze({
          id: GV,
          name: (0, UK.f)(GV),
          meta: this.getMetaInfo(GV),
          stackable: EK(this.props, GV),
          type: (0, gf.itemTypeNameOf)(GV),
          clipSize: (0, gf.clipSizeOf)(GV),
          scopeType: (0, gf.scopeTypeOf)(GV),
          showsAimingUi: (0, gf.showsAimingUi)(GV)
        }), this.types.set(GV, FV)), FV
      }
      getItemStat(VV, GV) {
        if (DK.d.has(GV)) {
          const FV = "minChargeStateToUse" === GV ? this.getMetaInfo(VV).rootName : this.getItemName(VV),
            kV = this.options.get((0, DK.f)(FV, GV));
          if (null !== kV && void 0 !== kV) return kV
        }
        return this.defaultStat(VV, GV, this.statOf(GV))
      }
      getDisplayName(VV) {
        return this.getItemStat(VV, "displayName")
      }
      getDefaultItemStat(VV, GV) {
        return this.defaultStat(VV, GV, this.statOf(GV))
      }
      statOf(VV) {
        const GV = rK[VV];
        return void 0 === GV && function(VV, GV) {
          throw new Error(`ClientApi.${VV} is not available yet in the wasm client (${GV})`)
        }(`getItemStat("${VV}")`, `a table of the stat: the wasm client answers ${Object.keys(rK).join(", ")}`), GV
      }
      defaultStat(VV, GV, FV) {
        const kV = this.idOf(VV),
          iV = void 0 === kV ? void 0 : FV(this.props, kV);
        return null !== iV && void 0 !== iV || "displayName" !== GV ? iV : this.getItemName(VV)
      }
      getClientOption(VV) {
        return this.options.get(VV)
      }
      getGunStats(VV) {
        return this.getClientOption(`${VV}GunStats`)
      }
      watchClientOption(VV, GV) {
        return this.options.subscribe(VV, GV)
      }
      isSolidBlockId(VV) {
        var GV;
        return 0 !== ((null !== (GV = this.props.blockFlags[VV]) && void 0 !== GV ? GV : 0) & YV.B.Solid)
      }
      isStackableId(VV) {
        return EK(this.props, VV)
      }
      isFluidBlockId(VV) {
        var GV;
        return 0 !== ((null !== (GV = this.props.blockFlags[VV]) && void 0 !== GV ? GV : 0) & YV.B.Fluid)
      }
      canPlaceOverBlockId(VV) {
        var GV;
        return 0 !== ((null !== (GV = this.props.blockFlags[VV]) && void 0 !== GV ? GV : 0) & YV.B.PlaceOver)
      }
      attachedTopOf(VV) {
        var GV;
        return null !== (GV = this.props.blockAttachedTops[VV]) && void 0 !== GV ? GV : 0
      }
      isDroplessBlockId(VV) {
        return (0, gf.dropsNothing)(VV)
      }
    }

    function PK(VV, GV) {
      const FV = new Map;
      return (kV, iV) => {
        const lV = GV.idOf(kV),
          fV = void 0 === lV ? null : (kV => {
            let iV = FV.get(kV);
            if (void 0 === iV) {
              const lV = VV.queries.salvageRecipe(kV),
                fV = new DataView(VV.memory().buffer, VV.scratch(), lV),
                KV = [];
              for (let VV = 0; VV + YV.Ld.BYTES <= lV; VV += YV.Ld.BYTES) KV.push(Object.freeze({
                item: GV.nameOfId(YV.Ld.item(fV, VV)),
                amt: YV.Ld.amount(fV, VV)
              }));
              iV = 0 === KV.length ? null : Object.freeze(KV), FV.set(kV, iV)
            }
            return iV
          })(lV);
        if (null === fV || void 0 === iV) return fV;
        const KV = iV <= 0 ? 1 : iV;
        return fV.map((VV => {
          let {
            item: GV,
            amt: FV
          } = VV;
          return {
            item: GV,
            amt: FV * KV
          }
        }))
      }
    }
    var HK = FV(41773),
      nK = FV(1695),
      xK = FV(39241),
      sK = FV(10221),
      NK = FV(10210),
      zK = FV(42131),
      bK = FV(1255),
      hK = FV(6022),
      QK = FV(42815),
      Vy = FV(54010);
    const Gy = -1,
      Fy = new Uint8Array(0),
      ky = new TextEncoder;

    function iy(VV) {
      if (null === VV) return null;
      const GV = ky.encode(VV);
      return GV.byteLength < eV.Pc ? GV : GV.subarray(0, eV.Pc - 1)
    }
    class ly {
      constructor(VV) {
        this.deps = VV, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Gy, this.keyframesSettled = !1, this.reloadFrom = Gy
      }
      reloadKeyframes() {
        var VV, GV;
        this.keyframesVersion = Gy, this.reloadFrom = null !== (VV = null === (GV = this.view()) || void 0 === GV ? void 0 : GV.version) && void 0 !== VV ? VV : Gy
      }
      setPlayback(VV) {
        const GV = 1 === this.deps.core.RVV(VV);
        return GV && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Gy, this.reloadFrom = Gy), GV
      }
      async open(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kV = await this.deps.replay.open(VV, GV, FV);
        return "opening" === kV && (this.reloadKeyframes(), this.deps.recorder.prefetch()), kV
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(VV)), GV)
      }
      setSpeed(VV) {
        this.deps.replay.setSpeed(VV)
      }
      setCameraMode(VV) {
        this.deps.replay.setCameraMode(Vy.d.indexOf(VV))
      }
      view() {
        var VV;
        const GV = YV.w.replayViewPtr(this.deps.apiView(), 0);
        if (0 === GV) return this.lastView = null, null;
        const FV = new DataView(this.deps.buffer(), GV, YV.Ad.BYTES),
          kV = YV.Ad.version(FV, 0),
          iV = this.lastView;
        if (null !== iV && iV.version === kV) return iV;
        const lV = YV.Ad.markIn(FV, 0),
          fV = {
            version: kV,
            state: YV.Ad.state(FV, 0),
            cameraMode: null !== (VV = Vy.d[YV.Ad.cameraMode(FV, 0)]) && void 0 !== VV ? VV : "recording",
            PX: YV.Ad.PX(FV, 0),
            totalTicks: YV.Ad.totalTicks(FV, 0),
            speed: YV.Ad.speed(FV, 0),
            mark: lV === YV.zd ? null : {
              inTick: lV,
              outTick: YV.Ad.markOut(FV, 0)
            },
            editVersion: YV.Ad.editVersion(FV, 0)
          };
        return this.lastView = fV, fV
      }
      keyframes() {
        const VV = this.view();
        if (null === VV) return [];
        VV.version !== this.reloadFrom && (this.reloadFrom = Gy);
        const GV = this.reloadFrom === Gy && VV.state !== eV.yd.Cropping && VV.state !== eV.yd.None,
          FV = GV ? VV.editVersion : VV.version;
        if (FV === this.keyframesVersion && GV === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: kV
        } = this.deps, iV = kV.I6(), lV = kV.Gj(), fV = [];
        if (0 !== lV && iV > 0) {
          const VV = new DataView(this.deps.buffer(), lV, iV * eV.Cc);
          for (let GV = 0; GV < iV; GV++) {
            const FV = GV * eV.Cc,
              kV = GV => VV.getFloat64(FV + GV, !0);
            fV.push({
              PX: VV.getUint32(FV + eV.Mc, !0),
              position: [kV(eV.Lc), kV(eV.Lc + 8), kV(eV.Lc + 16)],
              direction: [kV(eV.Gc), kV(eV.Gc + 8), kV(eV.Gc + 16)],
              easing: [kV(eV.Kc), kV(eV.Kc + 8), kV(eV.Kc + 16), kV(eV.Kc + 24)]
            })
          }
        }
        return this.keyframesVersion = FV, this.keyframesSettled = GV, this.lastKeyframes = fV, fV
      }
      addKeyframe() {
        const VV = this.deps.apiView(),
          GV = [YV.w.eye(VV, 0, 0), YV.w.eye(VV, 0, 1), YV.w.eye(VV, 0, 2)];
        return this.deps.replay.addKeyframe(GV, function(VV, GV) {
          const FV = Math.cos(GV);
          return [FV * Math.sin(VV), -Math.sin(GV), FV * Math.cos(VV)]
        }(YV.w.heading(VV, 0), YV.w.pitch(VV, 0)))
      }
      setKeyframe(VV) {
        return this.deps.replay.setKeyframe(VV.PX, Float64Array.from([...VV.position, ...VV.direction, ...VV.easing]))
      }
      moveKeyframe(VV, GV) {
        return this.deps.replay.moveKeyframe(VV, GV)
      }
      deleteKeyframes(VV, GV) {
        return this.deps.replay.deleteKeyframes(VV, GV)
      }
      setMark(VV) {
        var GV, FV;
        return this.deps.replay.setMark(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.inTick) && void 0 !== GV ? GV : -1, null !== (FV = null === VV || void 0 === VV ? void 0 : VV.outTick) && void 0 !== FV ? FV : -1)
      }
      crop(VV, GV) {
        const FV = this.deps.replay.crop(VV, GV);
        return FV && this.reloadKeyframes(), FV
      }
      save(VV) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(VV)
      }
      recorderControl(VV) {
        this.deps.recorder.control(VV)
      }
      recorderPrefs(VV, GV) {
        this.deps.recorder.prefs(VV, GV)
      }
      recorderOption(VV, GV) {
        const FV = this.deps.cmd();
        return null !== FV && (0, YV.If)(FV, 0, VV, null === GV ? Fy : ky.encode(GV))
      }
      recordFlyingText(VV, GV, FV, kV) {
        const iV = this.deps.cmd(),
          lV = Math.max(0, Math.min(4294967295, Math.round(kV)));
        return null !== iV && (0, YV.Df)(iV, 0, GV, FV, lV, ky.encode(VV))
      }
      recordPlayerKilled(VV, GV, FV, kV) {
        const iV = this.deps.cmd();
        return null !== iV && (0, YV.Lf)(iV, 0, VV, GV, Math.max(0, FV), ky.encode(kV))
      }
      recordKillfeed(VV, GV, FV) {
        var kV, iV;
        const lV = this.deps.cmd(),
          fV = function(VV) {
            const GV = VV.reduce(((VV, GV) => {
                var FV;
                return VV + yf.Eb + (null !== (FV = null === GV || void 0 === GV ? void 0 : GV.byteLength) && void 0 !== FV ? FV : 0)
              }), 0),
              FV = new Uint8Array(GV),
              kV = new DataView(FV.buffer);
            let iV = 0;
            for (const fV of VV) {
              var lV;
              kV.setUint16(iV, null !== (lV = null === fV || void 0 === fV ? void 0 : fV.byteLength) && void 0 !== lV ? lV : eV.Pc, !0), iV += yf.Eb, null !== fV && (FV.set(fV, iV), iV += fV.byteLength)
            }
            return FV
          }([iy(VV.name), iy(VV.colour), iy(GV.name), iy(GV.colour), iy(FV)]);
        return null !== lV && (0, YV.Hf)(lV, 0, null !== (kV = VV.id) && void 0 !== kV ? kV : YV.Uc, null !== (iV = GV.id) && void 0 !== iV ? iV : YV.Uc, fV)
      }
      recorderSession(VV, GV) {
        this.deps.recorder.session({
          session: GV,
          lobbyType: VV.lobbyType,
          game: VV.gameNameWithVariation,
          lobby: VV.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.o4()
      }
      filePartDone(VV, GV) {
        this.deps.recorder.filePartDone(VV, GV)
      }
      fileDone(VV) {
        this.deps.recorder.fileDone(VV)
      }
    }
    const fy = -2147483648;
    class Ky {
      constructor(VV) {
        var GV;
        this.deps = VV, this.state = ef.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (GV = VV.now) && void 0 !== GV ? GV : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var VV, GV, FV;
        return null === (VV = null === (GV = (FV = this.deps).live) || void 0 === GV ? void 0 : GV.call(FV)) || void 0 === VV || VV
      }
      activated(VV) {
        var GV, FV;
        this.live && (this.viewerShown(!0 === (null === (GV = (FV = this.deps).viewerOpen) || void 0 === GV ? void 0 : GV.call(FV))), this.deps.client.recorderSession(VV, (0, Vy.h)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var VV, GV;
        this.live && (this.state.recording || !0 !== (null === (VV = (GV = this.deps).viewerOpen) || void 0 === VV ? void 0 : VV.call(GV))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(eV.ed.ToggleRecording)) : this.deps.notify(NK.b.appCantSave) : this.deps.notify(NK.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(eV.ed.SaveClip) : this.deps.notify(NK.b.appCantSave) : this.deps.notify(NK.b.clippingNotOn)
      }
      viewerShown(VV) {
        this.live && this.deps.client.recorderControl(VV ? eV.ed.ViewerOpened : eV.ed.ViewerClosed)
      }
      setPrefs(VV, GV) {
        if (this.live) {
          const FV = VV && this.deps.canDownload();
          FV && this.releaseOptions(), this.deps.client.recorderPrefs(FV, GV)
        }
      }
      setAllOptions(VV) {
        var GV;
        this.live && (null === (GV = this.heldOptions) || void 0 === GV || GV.clear(), VV.forEach(((VV, GV) => {
          this.sendOption(GV, VV)
        })))
      }
      setOption(VV, GV) {
        this.live && (this.heldOptions ? this.heldOptions.set(VV, GV) : this.sendOption(VV, GV))
      }
      releaseOptions() {
        const VV = this.heldOptions;
        if (VV) {
          this.heldOptions = null;
          for (const [GV, FV] of VV) this.sendOption(GV, FV)
        }
      }
      sendOption(VV, GV) {
        var FV;
        this.deps.client.recorderOption(VV, void 0 === GV || null === GV ? null : null !== (FV = JSON.stringify(GV)) && void 0 !== FV ? FV : null)
      }
      recordFlyingText(VV, GV, FV, kV) {
        this.live && this.deps.client.recordFlyingText(VV, GV, FV, kV)
      }
      recordPlayerKilled(VV, GV, FV, kV) {
        this.live && this.deps.client.recordPlayerKilled(VV, GV, FV, kV)
      }
      recordKillfeed(VV, GV, FV) {
        this.live && this.deps.client.recordKillfeed(VV, GV, FV)
      }
      PX() {
        let VV = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, VV = {
            ...VV,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const GV = Math.floor((this.now() - this.recordingSince) / 1e3);
          GV !== VV.seconds && (VV = {
            ...VV,
            seconds: GV
          })
        }
        this.set(VV)
      }
      onEvent(VV) {
        var GV, FV;
        const {
          notify: kV
        } = this.deps, iV = NK.b;
        switch (VV.what) {
          case eV.cd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), kV(iV.recordingStarted);
            break;
          case eV.cd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && kV(iV.recordingStopped), this.saveState(eV.qd.Recording, "saving");
            break;
          case eV.cd.RecordingDiscarded:
            this.stopRecording(), kV(iV.recordingDiscarded);
            break;
          case eV.cd.RecordingTurnedOff:
            this.stopRecording(), kV(iV.recordingTurnedOff);
            break;
          case eV.cd.LimitReached:
            this.deps.canDownload() && kV(iV.limitReached);
            break;
          case eV.cd.ClipSaved:
            this.saveState(eV.qd.Clip, "saving");
            break;
          case eV.cd.ClipEmpty:
            kV(iV.clipEmpty);
            break;
          case eV.cd.ClippingNotOn:
            kV(iV.clippingNotOn);
            break;
          case eV.cd.Disallowed:
            kV(iV.disallowed);
            break;
          case eV.cd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case eV.cd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case eV.cd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case eV.cd.SaveBusy:
            null === (GV = (FV = this.deps).onSaveState) || void 0 === GV || GV.call(FV, VV.kind, "busy"), kV(iV.saveBusy);
            break;
          case eV.cd.CloseViewerFirst:
            kV(iV.closeViewerFirst)
        }
      }
      fileReady(VV, GV) {
        if (!this.deps.canDownload()) return this.saveState(VV, "failed"), void this.deps.notify(NK.b.appCantSave);
        this.deps.download(GV), this.saveState(VV, "done"), this.deps.notify(VV === eV.qd.Clip ? NK.b.clipSaved : NK.b.recordingSaved)
      }
      failed(VV) {
        this.saveState(VV, "failed"), this.deps.notify(VV === eV.qd.Clip ? NK.b.clipFailed : NK.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(ef.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(VV, GV) {
        var FV, kV;
        null === (FV = (kV = this.deps).onSaveState) || void 0 === FV || FV.call(kV, VV, GV)
      }
      set(VV) {
        VV !== this.state && (this.state = VV, this.deps.onState(VV))
      }
    }
    const yy = new TextDecoder;

    function Iy(VV, GV, FV, kV) {
      const iV = [];
      for (let lV = 0; lV < kV; lV++) {
        if (GV + yf.Eb > FV) return null;
        const kV = VV.getUint16(GV, !0);
        if (GV += yf.Eb, kV !== eV.Pc) {
          if (GV + kV > FV) return null;
          iV.push(yy.decode(new Uint8Array(VV.buffer, VV.byteOffset + GV, kV))), GV += kV
        } else iV.push(null)
      }
      return GV === FV ? iV : null
    }

    function dy(VV, GV) {
      let FV = new DataView(new ArrayBuffer(0)),
        kV = !0;
      const iV = {
        replayFailed: (GV, FV, kV) => {
          VV.replayFailed({
            reason: GV,
            code: FV,
            version: kV
          })
        },
        replayOption: (GV, iV, lV, fV) => {
          const KV = function(VV, GV, FV, kV) {
            switch (GV) {
              case eV.sd.Cleared:
                return 0 === kV ? null : void 0;
              case eV.sd.Text:
                return yy.decode(new Uint8Array(VV.buffer, VV.byteOffset + FV, kV));
              case eV.sd.Int:
                return kV === Int32Array.BYTES_PER_ELEMENT ? VV.getInt32(FV, !0) : void 0;
              case eV.sd.Double:
                return kV === Float64Array.BYTES_PER_ELEMENT ? VV.getFloat64(FV, !0) : void 0;
              default:
                return
            }
          }(FV, iV, lV, fV);
          void 0 !== KV ? VV.replayOption({
            key: GV,
            value: KV
          }) : kV = !1
        },
        replayUiEvent: (GV, iV, lV, fV, KV, yV) => {
          const IV = function(VV, GV, FV, kV, iV, lV, fV) {
            const KV = lV + fV;
            switch (GV) {
              case eV.ud.FlyingText: {
                const fV = Iy(VV, lV, KV, 1);
                return null !== fV && null !== fV[0] ? {
                  what: GV,
                  Wi: FV,
                  Zi: kV,
                  angle: iV,
                  contentJson: fV[0]
                } : null
              }
              case eV.ud.PlayerKilled: {
                const kV = Iy(VV, lV, KV, 3);
                return kV ? {
                  what: GV,
                  killstreak: FV,
                  dead: kV[0],
                  killer: kV[1],
                  withItem: kV[2]
                } : null
              }
              case eV.ud.Killfeed: {
                const FV = Iy(VV, lV, KV, 7);
                return FV ? {
                  what: GV,
                  killerId: FV[0],
                  killerName: FV[1],
                  killerColour: FV[2],
                  victimId: FV[3],
                  victimName: FV[4],
                  victimColour: FV[5],
                  withItem: FV[6]
                } : null
              }
              default:
                return null
            }
          }(FV, GV, iV, lV, fV, KV, yV);
          null !== IV ? VV.replayUiEvent(IV) : kV = !1
        },
        replayFilePart: (FV, iV, lV, fV) => {
          const KV = GV();
          lV + fV > KV.byteLength ? kV = !1 : VV.filePart(FV, iV, new Uint8Array(KV, lV, fV).slice())
        },
        replayFileReady: (GV, FV, kV, iV) => {
          VV.fileReady({
            save: GV,
            kind: FV,
            parts: kV,
            bytes: iV
          })
        },
        recorderEvent: (GV, FV, kV) => {
          VV.recorderEvent({
            what: GV,
            kind: FV,
            save: kV
          })
        },
        replayOpened: (GV, kV, iV) => {
          VV.replayOpened(yy.decode(new Uint8Array(FV.buffer, FV.byteOffset + kV, iV)))
        }
      };
      return (VV, GV, lV, fV) => !(VV < eV.kb.ReplayFailed || VV > eV.kb.RecorderEvent) && (FV = GV, kV = !0, (0, YV.ce)(VV, GV, lV, fV, iV) && kV)
    }

    function Xy(VV) {
      let GV = null;
      const FV = dy(VV, (() => {
        if (null === GV) throw new Error("a recorder event read outside recorderEventReader's call");
        return GV.buffer
      }));
      return (VV, kV) => {
        GV = kV;
        try {
          ! function(VV, GV) {
            const FV = VV.slice(),
              kV = new DataView(FV.buffer);
            for (let iV = 0; iV < FV.byteLength;) {
              if (iV + eV.hb > FV.byteLength) throw new Error(`the recorder module's events end mid-head at ${iV}`);
              const VV = kV.getUint32(iV, !0),
                lV = 65535 & VV,
                fV = VV >>> 16,
                KV = iV + eV.hb;
              if (KV + fV > FV.byteLength || !GV(lV, kV, KV, fV)) throw new Error(`the recorder module wrote a malformed event ${lV} (${fV} bytes) at ${iV}`);
              iV = KV + (0, eV.Ie)(fV)
            }
          }(VV, FV)
        } finally {
          GV = null
        }
      }
    }
    class My {
      constructor(VV, GV) {
        this.acks = VV, this.handlers = GV, this.parts = new Map
      }
      onPart(VV, GV, FV) {
        let kV = this.parts.get(VV);
        kV || (kV = [], this.parts.set(VV, kV)), kV[GV] = FV, this.acks.filePartDone(VV, GV)
      }
      onReady(VV) {
        var GV;
        const FV = null !== (GV = this.parts.get(VV.save)) && void 0 !== GV ? GV : [];
        this.parts.delete(VV.save);
        const kV = function(VV, GV, FV) {
          if (VV.length !== GV) return null;
          let kV = 0;
          for (let fV = 0; fV < GV; fV++) {
            if (void 0 === VV[fV]) return null;
            kV += VV[fV].byteLength
          }
          if (kV !== FV) return null;
          if (1 === GV) return VV[0];
          const iV = new Uint8Array(FV);
          let lV = 0;
          for (const fV of VV) iV.set(fV, lV), lV += fV.byteLength;
          return iV
        }(FV, VV.parts, VV.bytes);
        this.acks.fileDone(VV.save), null === kV ? this.handlers.fileIncomplete(VV.save, VV.kind) : this.handlers.fileReady(VV.save, VV.kind, kV)
      }
      onDiscarded(VV) {
        this.parts.delete(VV)
      }
    }

    function Ly() {
      return FV.e(84).then((() => FV(65171)))
    }
    class jy {
      constructor(VV) {
        var GV;
        this.deps = VV, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: FV
        } = VV;
        this.recorder = new Ky({
          client: FV,
          live: () => {
            var VV;
            return !0 !== (null === (VV = this.viewer) || void 0 === VV ? void 0 : VV.inPlayback)
          },
          viewerOpen: VV.viewerOpen,
          notify: VV.notify,
          download: GV => {
            var FV;
            null === (FV = VV.download) || void 0 === FV || FV.call(VV, GV)
          },
          canDownload: null !== (GV = VV.canDownload) && void 0 !== GV ? GV : () => !0,
          onState: VV.onRecorderState,
          onSaveState: VV.onSaveState
        }), this.parts = new My(FV, {
          fileReady: (VV, GV, FV) => {
            var kV;
            GV === eV.qd.Edited ? null === (kV = this.viewer) || void 0 === kV || kV.saveDone(FV) : this.recorder.fileReady(GV, FV)
          },
          fileIncomplete: (VV, GV) => {
            this.saveFailed(GV)
          }
        });
        const kV = {
          replayFailed: VV => {
            var GV;
            null === (GV = this.viewer) || void 0 === GV || GV.onFailed(VV)
          },
          replayOption: GV => {
            var FV;
            null === (FV = VV.onReplayOption) || void 0 === FV || FV.call(VV, GV)
          },
          replayUiEvent: GV => {
            var FV;
            null === (FV = VV.onReplayUiEvent) || void 0 === FV || FV.call(VV, GV)
          },
          filePart: (VV, GV, FV) => {
            this.parts.onPart(VV, GV, FV)
          },
          fileReady: VV => {
            this.parts.onReady(VV)
          },
          replayOpened: GV => {
            var FV;
            null === (FV = VV.onReplayOpened) || void 0 === FV || FV.call(VV, GV)
          },
          recorderEvent: VV => {
            var GV;
            switch (VV.what) {
              case eV.cd.FileDiscarded:
                this.parts.onDiscarded(VV.save);
                break;
              case eV.cd.SaveFailed:
                this.saveFailed(VV.kind);
                break;
              case eV.cd.SaveBusy:
                if (null !== (GV = this.viewer) && void 0 !== GV && GV.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(VV);
                break;
              default:
                this.recorder.onEvent(VV)
            }
          }
        };
        this.sink = function(VV, GV) {
          return {
            onReplayEvent: dy(VV, GV)
          }
        }(kV, VV.buffer), this.recorderEvents = Xy(kV)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var VV;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (VV = this.deps.loadViewer) && void 0 !== VV ? VV : Ly)().catch((VV => {
          throw this.viewerChunk = null, VV
        })), this.viewerChunk.then((VV => (this.viewer ??= new VV.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var VV, GV;
            null === (VV = (GV = this.deps).onViewerChange) || void 0 === VV || VV.call(GV)
          }
        }), this.viewer))))
      }
      activated(VV) {
        this.recorder.activated(VV)
      }
      afterFrame(VV) {
        try {
          VV > 0 && this.recorder.PX()
        } finally {
          var GV;
          null === (GV = this.viewer) || void 0 === GV || GV.afterFrame()
        }
      }
      end() {
        var VV;
        null === (VV = this.viewer) || void 0 === VV || VV.end()
      }
      saveFailed(VV) {
        var GV;
        VV === eV.qd.Edited ? null === (GV = this.viewer) || void 0 === GV || GV.saveFailed(!1) : this.recorder.failed(VV)
      }
    }
    var Ry = FV(43970),
      ey = FV(43980),
      gy = FV(7876),
      Yy = FV(44181);
    class wy {
      constructor(VV) {
        this.deps = VV, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(VV, GV) {
        if (!this.deps.live() || 0 === VV && 0 === GV) return;
        const FV = (0, cF.r)(0, performance.now()),
          kV = this.deps.dragScale();
        (0, Yy.h)((() => {
          (0, cF.w)(eV.Kb.MouseDown, 0, 0, 0, FV), (0, cF.w)(eV.Kb.MouseMove, 0, VV * kV, GV * kV, 0), (0, cF.w)(eV.Kb.MouseUp, 0, 0, 0, FV)
        }))
      }
      move(VV) {
        var GV, FV;
        this.analogue[0] = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.x) && void 0 !== GV ? GV : 0, this.analogue[1] = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.y) && void 0 !== FV ? FV : 0, this.send()
      }
      holdVertical(VV, GV) {
        const FV = "freeCamUp" === VV ? YV.Sb.Up : YV.Sb.Down;
        this.keys = GV ? this.keys | FV : this.keys & ~FV, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const VV = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== VV && !(0, YV.ye)(VV, 0, this.analogue, this.keys)
      }
    }
    var oy = FV(6596),
      Oy = FV(1184),
      ty = FV(116),
      qy = FV(13166),
      Ay = FV(39182),
      Ty = FV(13022),
      cy = FV(5913);

    function py() {
      const VV = Sk.e.get("clientEscMenuOptions"),
        GV = (0, Oy.t)(VV);
      return {
        mouse: (0, ty.isMobile)() ? GV : VV.mouseSensitivity,
        touch: GV,
        fovPercent: (0, Oy.i)(VV)
      }
    }

    function ay() {
      const VV = (0, qy.c)(),
        GV = py().mouse;
      return GV > 0 ? VV / GV : 1
    }

    function By(VV) {
      const GV = () => {
        VV.setSoundPrefs(Sk.e.get("soundVolume"), Sk.e.get("soundOnFromAd"))
      };
      let FV = null;
      const kV = () => {
        const {
          showFog: GV,
          enableLighting: kV,
          fogChunkDistance: iV,
          chunkFadeIn: lV
        } = Sk.e.get("clientEscMenuOptions"), fV = {
          showFog: GV,
          lighting: kV,
          fogChunks: iV,
          chunkFade: lV,
          cellLight: (0, oy.q)("cellLight") ? (0, oy.q)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        FV && (0, eV.qe)(FV) === (0, eV.qe)(fV) && FV.fogChunks === iV || (FV = fV, VV.setEnvPrefs(FV))
      };
      let iV = null;
      const lV = () => {
        const GV = function() {
          const VV = Sk.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: Sk.e.get("areNametagsHidden"),
            crouchToggle: VV.crouchIsToggle,
            bhopDisabled: VV.disableBunnyHopping,
            disableBobbing: VV.disableBobbing,
            ezTowering: VV.ezTowering,
            ezBridging: VV.ezBridging,
            showChunkBorders: VV.showChunkBorders,
            touchWalk: !(0, Ty.g)(),
            edgeGuard: VV.touchEdgeGuard,
            nametagCutDistance: (0, Ay.e)(),
            plainOthers: (0, cy.l)()
          }
        }();
        (0, fV.Rc)(iV, GV) || (iV = GV, VV.setUiPrefs(GV))
      };
      let KV = null;
      const IV = () => {
        const GV = py();
        (0, fV.Rc)(KV, GV) || (KV = GV, VV.setLookPrefs(GV))
      };
      GV(), kV(), lV(), IV();
      const dV = [(0, yV.m)("appManagerUpdated|soundVolume", GV), (0, yV.m)("appManagerUpdated|soundOnFromAd", GV), (0, yV.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        kV(), lV(), IV()
      })), (0, yV.m)(Ty.d, lV), (0, yV.m)("appManagerUpdated|enabledDebugFeatures", kV), (0, yV.m)("appManagerUpdated|areNametagsHidden", lV), (0, yV.m)("appManagerUpdated|showDistantNametags", lV), (0, Oy.u)(IV)];
      return () => {
        for (const VV of dV) VV()
      }
    }
    var my = FV(44152),
      Dy = FV(44155);
    var Cy = (0, Dy.e)("lend"),
      Uy = (0, Dy.e)("starting"),
      Jy = (0, Dy.e)("generation"),
      Ey = (0, Dy.e)("end");
    class uy {
      constructor(VV) {
        this.deps = VV, Object.defineProperty(this, Ey, {
          value: ry
        }), Object.defineProperty(this, Cy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Uy, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Jy, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, my.e)(this, Cy)[Cy] || (0, my.e)(this, Uy)[Uy]
      }
      async start(VV) {
        if (this.active) return "busy";
        const GV = (0, my.e)(this, Jy)[Jy];
        (0, my.e)(this, Uy)[Uy] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, my.e)(this, Uy)[Uy] = !1
        }
        if (GV !== (0, my.e)(this, Jy)[Jy]) return "refused";
        const FV = this.deps.beginSave();
        if (!FV) return "refused";
        const kV = Number(BigInt.asUintN(32, VV)),
          iV = Number(BigInt.asUintN(32, VV >> 32n));
        let lV = "refused";
        return this.deps.recorderCall(((VV, GV) => {
          const fV = FV.editState,
            KV = VV.stage(fV.length);
          0 !== KV ? (new Uint8Array(GV.buffer, KV, fV.length).set(fV), VV.tGV(FV.headLen, kV, iV) && (lV = "sealing")) : lV = "tooLarge"
        }), !0), "sealing" !== lV ? (FV.end(), lV) : ((0, my.e)(this, Cy)[Cy] = FV, "sealing")
      }
      beforeRecorderStep() {
        const VV = (0, my.e)(this, Cy)[Cy];
        if (!VV) return null;
        let GV = -1,
          FV = 0;
        if (!this.deps.recorderCall((VV => {
            GV = VV.qGV(), GV > 0 && (FV = VV.AGV())
          }))) return (0, my.e)(this, Ey)[Ey](VV, "stopped");
        if (GV < 0) return (0, my.e)(this, Ey)[Ey](VV, "read");
        if (0 === GV) return null;
        const kV = VV.head(FV, GV);
        let iV = !1;
        if (kV && this.deps.recorderCall(((VV, FV) => {
            const lV = VV.stage(GV);
            0 !== lV && (new Uint8Array(FV.buffer, lV, GV).set(kV), iV = !0)
          }), !0), iV) return null;
        const lV = VV.givenUp();
        this.deps.recorderCall((VV => {
          VV.TGV()
        }));
        const fV = (0, my.e)(this, Ey)[Ey](VV, lV ? "givenUp" : "stopped");
        return lV && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), fV
      }
      stop() {
        (0, my.e)(this, Jy)[Jy]++;
        const VV = (0, my.e)(this, Cy)[Cy];
        VV && (this.deps.recorderCall((VV => {
          VV.TGV()
        })), (0, my.e)(this, Ey)[Ey](VV, "stopped"))
      }
    }

    function ry(VV, GV) {
      return (0, my.e)(this, Cy)[Cy] = null, VV.end(), GV
    }

    function Zy(VV, GV) {
      const FV = new Uint8Array(4),
        kV = new DataView(FV.buffer);
      return kV.setUint8(0, VV ? 1 : 0), kV.setUint16(2, Math.max(0, Math.min(65535, Math.round(GV))), !0), FV
    }

    function Wy(VV, GV) {
      return VV > function(VV) {
        return 16777216 + 314572.8 * Math.max(0, VV)
      }(GV) + 33554432
    }
    let vy = null;

    function Sy(VV) {
      return vy ??= async function(VV) {
        const GV = VV.loadInFlight();
        GV && await GV.catch((() => {}));
        if (VV.trapped()) return "trapped";
        if (VV.busy() || !Wy(VV.memoryBytes(), VV.clipSeconds())) return "tX";
        VV.unload();
        let FV = !1;
        try {
          FV = await VV.load()
        } catch {
          FV = !1
        }
        if (!FV) return VV.trapped() ? "trapped" : VV.jj() ? "jj" : "failed";
        return "recycled"
      }(VV).finally((() => {
        vy = null
      })), vy
    }
    const Py = "Replay recording couldn't load, so try again.",
      Hy = "Replay recording stopped working, so reload the page to record replays again.",
      ny = new Set([eV.ed.ToggleRecording, eV.ed.SaveClip]);
    let xy = 0;
    const sy = new WeakSet;
    var Ny = (0, Dy.e)("bindings"),
      zy = (0, Dy.e)("module"),
      by = (0, Dy.e)("memory"),
      hy = (0, Dy.e)("trapped"),
      Qy = (0, Dy.e)("busyAtStep"),
      VI = (0, Dy.e)("jj"),
      GI = (0, Dy.e)("recycleDue"),
      FI = (0, Dy.e)("loading"),
      kI = (0, Dy.e)("generation"),
      iI = (0, Dy.e)("viewDrawn"),
      lI = (0, Dy.e)("refusedByGame"),
      fI = (0, Dy.e)("loadedAhead"),
      KI = (0, Dy.e)("clip"),
      yI = (0, Dy.e)("session"),
      II = (0, Dy.e)("control"),
      dI = (0, Dy.e)("deferred"),
      XI = (0, Dy.e)("coreU8"),
      MI = (0, Dy.e)("coreU32"),
      LI = (0, Dy.e)("moduleU8"),
      jI = (0, Dy.e)("edited"),
      RI = (0, Dy.e)("sendSession"),
      eI = (0, Dy.e)("checkNotInEvents"),
      gI = (0, Dy.e)("clipping"),
      YI = (0, Dy.e)("busy"),
      wI = (0, Dy.e)("useHeldClipping"),
      oI = (0, Dy.e)("loadAhead"),
      OI = (0, Dy.e)("reportLoad"),
      tI = (0, Dy.e)("unloadOvertaken"),
      qI = (0, Dy.e)("dropLoadAhead"),
      AI = (0, Dy.e)("use"),
      TI = (0, Dy.e)("ensureLoaded"),
      cI = (0, Dy.e)("loadOnce"),
      pI = (0, Dy.e)("recycleAfterStep"),
      aI = (0, Dy.e)("settleRecycle"),
      BI = (0, Dy.e)("load"),
      mI = (0, Dy.e)("attach"),
      DI = (0, Dy.e)("resendHeld"),
      CI = (0, Dy.e)("recycle"),
      UI = (0, Dy.e)("send"),
      JI = (0, Dy.e)("unload"),
      EI = (0, Dy.e)("moduleGone"),
      uI = (0, Dy.e)("dropModule"),
      rI = (0, Dy.e)("coreBytes"),
      ZI = (0, Dy.e)("coreWords"),
      WI = (0, Dy.e)("moduleBytes"),
      vI = (0, Dy.e)("loadFailed"),
      SI = (0, Dy.e)("call"),
      PI = (0, Dy.e)("guard"),
      HI = (0, Dy.e)("trapOn");
    class nI {
      constructor(VV) {
        this.deps = VV, Object.defineProperty(this, HI, {
          value: td
        }), Object.defineProperty(this, PI, {
          value: Od
        }), Object.defineProperty(this, SI, {
          value: od
        }), Object.defineProperty(this, vI, {
          value: wd
        }), Object.defineProperty(this, WI, {
          value: Yd
        }), Object.defineProperty(this, ZI, {
          value: gd
        }), Object.defineProperty(this, rI, {
          value: ed
        }), Object.defineProperty(this, uI, {
          value: Rd
        }), Object.defineProperty(this, EI, {
          value: jd
        }), Object.defineProperty(this, JI, {
          value: Ld
        }), Object.defineProperty(this, UI, {
          value: Md
        }), Object.defineProperty(this, CI, {
          value: Xd
        }), Object.defineProperty(this, DI, {
          value: dd
        }), Object.defineProperty(this, mI, {
          value: Id
        }), Object.defineProperty(this, BI, {
          value: yd
        }), Object.defineProperty(this, aI, {
          value: Kd
        }), Object.defineProperty(this, pI, {
          value: fd
        }), Object.defineProperty(this, cI, {
          value: ld
        }), Object.defineProperty(this, TI, {
          value: kd
        }), Object.defineProperty(this, AI, {
          value: Fd
        }), Object.defineProperty(this, qI, {
          value: Gd
        }), Object.defineProperty(this, tI, {
          value: Vd
        }), Object.defineProperty(this, OI, {
          value: QI
        }), Object.defineProperty(this, oI, {
          value: hI
        }), Object.defineProperty(this, wI, {
          value: bI
        }), Object.defineProperty(this, YI, {
          value: zI
        }), Object.defineProperty(this, gI, {
          value: NI
        }), Object.defineProperty(this, eI, {
          value: sI
        }), Object.defineProperty(this, RI, {
          value: xI
        }), Object.defineProperty(this, Ny, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, by, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hy, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Qy, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, VI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, GI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kI, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, iI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, lI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fI, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, KI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, II, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jI, {
          writable: !0,
          value: void 0
        }), (0, my.e)(this, jI)[jI] = new uy({
          ensureLoaded: () => (0, my.e)(this, TI)[TI]("edited"),
          recorderCall: (VV, GV) => {
            GV && (0, my.e)(this, eI)[eI]("an edited save's stage");
            const FV = (0, my.e)(this, SI)[SI](((GV, FV) => (VV(GV, FV), !0)));
            return null !== FV && void 0 !== FV && FV
          },
          beginSave: VV.beginSave,
          givenUp: VV.givenUp
        })
      }
      get active() {
        return null !== (0, my.e)(this, zy)[zy]
      }
      get trapped() {
        return (0, my.e)(this, hy)[hy]
      }
      get busy() {
        return (0, my.e)(this, Qy)[Qy]
      }
      get loading() {
        return null !== (0, my.e)(this, FI)[FI]
      }
      prefetch() {
        (0, my.e)(this, VI)[VI] || (0, my.e)(this, hy)[hy] || (0, my.e)(this, zy)[zy] || (0, my.e)(this, FI)[FI] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, my.e)(this, iI)[iI] = !0, (0, my.e)(this, wI)[wI]("clip")
      }
      gateOpened() {
        (0, my.e)(this, lI)[lI] && (0, my.e)(this, wI)[wI]("gate")
      }
      gateClosed() {
        (0, my.e)(this, qI)[qI]()
      }
      prefs(VV, GV) {
        (0, my.e)(this, KI)[KI] = {
          on: VV,
          seconds: GV
        }, (0, my.e)(this, UI)[UI](eV.$c.Prefs, Zy(VV, GV)), VV || (0, my.e)(this, qI)[qI](), (0, my.e)(this, wI)[wI]("clip")
      }
      control(VV) {
        const GV = function(VV) {
          return new Uint8Array([VV, 0, 0, 0])
        }(VV);
        if (ny.has(VV)) {
          if (!(0, my.e)(this, hy)[hy]) return (0, my.e)(this, zy)[zy] ? void(0, my.e)(this, UI)[UI](eV.$c.Control, GV) : ((0, my.e)(this, II)[II] = GV, void(0, my.e)(this, AI)[AI]("press"));
          this.deps.failed(Hy)
        } else(0, my.e)(this, VI)[VI] || this.deps.coreCommand(eV.$c.Control, GV)
      }
      session(VV) {
        (0, my.e)(this, yI)[yI] = VV, (0, my.e)(this, RI)[RI](VV)
      }
      filePartDone(VV, GV) {
        (0, my.e)(this, UI)[UI](eV.$c.FilePartDone, function(VV, GV) {
          const FV = new Uint8Array(8),
            kV = new DataView(FV.buffer);
          return kV.setUint32(0, VV, !0), kV.setUint32(4, GV, !0), FV
        }(VV, GV))
      }
      fileDone(VV) {
        return (0, my.e)(this, UI)[UI](eV.$c.FileDone, function(VV) {
          const GV = new Uint8Array(4);
          return new DataView(GV.buffer).setUint32(0, VV, !0), GV
        }(VV)), (0, my.e)(this, pI)[pI]()
      }
      saveEdited(VV) {
        return (0, my.e)(this, eI)[eI]("saveEdited"), (0, my.e)(this, jI)[jI].start(VV)
      }
      afterFrame() {
        if (!(0, my.e)(this, zy)[zy]) return;
        "read" === (0, my.e)(this, jI)[jI].beforeRecorderStep() && (0, my.e)(this, pI)[pI]();
        const VV = (0, my.e)(this, GI)[GI];
        (0, my.e)(this, GI)[GI] = null;
        const GV = (0, my.e)(this, zy)[zy],
          FV = (0, my.e)(this, by)[by];
        if (!GV || !FV) return void(null === VV || void 0 === VV || VV.resolve((0, my.e)(this, hy)[hy] ? "trapped" : "tX"));
        const {
          core: kV
        } = this.deps, iV = kV.J3(2);
        let lV, fV, KV, yV, IV = 0,
          dV = 0;
        if (0 !== iV) {
          var XV, MV;
          const VV = (0, my.e)(this, ZI)[ZI]();
          IV = null !== (XV = VV[iV >>> 2]) && void 0 !== XV ? XV : 0, dV = null !== (MV = VV[1 + (iV >>> 2)]) && void 0 !== MV ? MV : 0
        }
        try {
          if (dV > 0) {
            const VV = GV.feed(dV);
            0 !== VV && (0, my.e)(this, WI)[WI](FV).set((0, my.e)(this, rI)[rI]().subarray(IV, IV + dV), VV)
          }
          lV = GV.step(), fV = GV.BGV(), KV = GV.mGV(), yV = GV.DGV()
        } catch (jV) {
          if (!(0, my.e)(this, HI)[HI](jV)) throw null === VV || void 0 === VV || VV.resolve("tX"), jV;
          return void(null === VV || void 0 === VV || VV.resolve("trapped"))
        }
        if (lV > 0) {
          const VV = kV.W8(2, lV);
          0 !== VV && (0, my.e)(this, rI)[rI]().set((0, my.e)(this, WI)[WI](FV).subarray(fV, fV + lV), VV)
        }
        if (KV > 0) {
          (0, my.e)(this, dI)[dI] = [];
          try {
            this.deps.events(new Uint8Array(FV.buffer, yV, KV), FV)
          } catch (jV) {
            throw null === VV || void 0 === VV || VV.resolve("tX"), jV
          } finally {
            const VV = (0, my.e)(this, dI)[dI];
            (0, my.e)(this, dI)[dI] = null;
            for (const [GV, FV] of VV)(0, my.e)(this, UI)[UI](GV, FV)
          }
        }
        const LV = (0, my.e)(this, YI)[YI]();
        if (!(0, my.e)(this, gI)[gI]() && !LV) return (0, my.e)(this, JI)[JI](), void(null === VV || void 0 === VV || VV.resolve("tX"));
        LV !== (0, my.e)(this, Qy)[Qy] && null !== (0, my.e)(this, zy)[zy] && ((0, my.e)(this, Qy)[Qy] = LV, this.deps.busyOrModuleChanged()), null === VV || void 0 === VV || VV.resolve((0, my.e)(this, CI)[CI]())
      }
      dispose() {
        (0, my.e)(this, VI)[VI] = !0, (0, my.e)(this, JI)[JI]()
      }
    }

    function xI(VV) {
      (0, my.e)(this, UI)[UI](eV.$c.Session, function(VV) {
        const GV = new TextEncoder,
          FV = GV.encode(VV.game).subarray(0, 65535),
          kV = GV.encode(VV.lobby).subarray(0, 65535),
          iV = new Uint8Array(22 + FV.length + 2 + kV.length),
          lV = new DataView(iV.buffer);
        lV.setFloat64(0, VV.unixMs, !0), lV.setBigUint64(8, BigInt.asUintN(64, VV.session), !0), lV.setUint8(16, VV.lobbyType);
        let fV = 20;
        for (const KV of [FV, kV]) lV.setUint16(fV, KV.length, !0), iV.set(KV, fV + 2), fV += 2 + KV.length;
        return iV
      }({
        ...VV,
        unixMs: this.deps.unixNow()
      }))
    }

    function sI(VV) {
      false
    }

    function NI() {
      var VV, GV;
      return null !== (VV = null === (GV = (0, my.e)(this, KI)[KI]) || void 0 === GV ? void 0 : GV.on) && void 0 !== VV && VV
    }

    function zI() {
      const VV = (0, my.e)(this, zy)[zy];
      let GV = !0;
      if (VV) try {
        GV = VV.busy()
      } catch (FV) {
        if (!(0, my.e)(this, HI)[HI](FV)) throw FV
      }
      return GV || (0, my.e)(this, jI)[jI].active
    }

    function bI(VV) {
      (0, my.e)(this, gI)[gI]() && ((0, my.e)(this, iI)[iI] ? (0, my.e)(this, AI)[AI](VV) : (0, my.e)(this, oI)[oI]())
    }

    function hI() {
      if ((0, my.e)(this, fI)[fI] || (0, my.e)(this, VI)[VI] || (0, my.e)(this, hy)[hy] || (0, my.e)(this, zy)[zy] || (0, my.e)(this, FI)[FI] || !this.deps.loadsAhead()) return;
      (0, my.e)(this, fI)[fI] = !0;
      const VV = (0, my.e)(this, kI)[kI],
        GV = ++xy,
        FV = performance.now();
      this.deps.load().then((kV => {
        (0, my.e)(this, OI)[OI](kV, "clip", "loading", FV), VV !== (0, my.e)(this, kI)[kI] && (0, my.e)(this, tI)[tI](GV)
      }), (VV => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", VV)
      }))
    }

    function QI(VV, GV, FV, kV) {
      try {
        const iV = VV.cGV();
        if ("object" !== typeof iV || null === iV || sy.has(iV)) return;
        sy.add(iV), this.deps.loaded(GV, FV, performance.now() - kV)
      } catch (iV) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", iV)
      }
    }

    function Vd(VV) {
      VV === xy && this.deps.unload()
    }

    function Gd() {
      !(0, my.e)(this, fI)[fI] || (0, my.e)(this, zy)[zy] || (0, my.e)(this, FI)[FI] || (0, my.e)(this, JI)[JI]()
    }
    async function Fd(VV) {
      if (!(0, my.e)(this, VI)[VI]) return this.deps.allowed() ? void await (0, my.e)(this, TI)[TI](VV) : ((0, my.e)(this, II)[II] = null, void((0, my.e)(this, lI)[lI] = !0));
      (0, my.e)(this, II)[II] = null
    }

    function kd(VV) {
      return (0, my.e)(this, hy)[hy] || (0, my.e)(this, VI)[VI] ? Promise.resolve(!1) : (0, my.e)(this, zy)[zy] ? Promise.resolve(!0) : ((0, my.e)(this, lI)[lI] = !1, (0, my.e)(this, FI)[FI] ??= (0, my.e)(this, cI)[cI](VV), (0, my.e)(this, FI)[FI])
    }
    async function ld(VV) {
      let GV = !1;
      try {
        return GV = await (0, my.e)(this, BI)[BI](VV), GV
      } finally {
        GV || ((0, my.e)(this, II)[II] = null), (0, my.e)(this, FI)[FI] = null
      }
    }

    function fd() {
      if (!(0, my.e)(this, zy)[zy]) return Promise.resolve((0, my.e)(this, hy)[hy] ? "trapped" : "tX");
      if (!(0, my.e)(this, GI)[GI]) {
        let VV = () => {};
        const GV = new Promise((GV => {
          VV = GV
        }));
        (0, my.e)(this, GI)[GI] = {
          promise: GV,
          resolve: VV
        }
      }
      return (0, my.e)(this, GI)[GI].promise
    }

    function Kd(VV) {
      const GV = (0, my.e)(this, GI)[GI];
      (0, my.e)(this, GI)[GI] = null, null === GV || void 0 === GV || GV.resolve(VV)
    }
    async function yd(VV) {
      let GV = (0, my.e)(this, Ny)[Ny];
      if (!GV) {
        const FV = (0, my.e)(this, kI)[kI],
          iV = ++xy,
          lV = (0, my.e)(this, iI)[iI] ? "in_game" : "loading",
          fV = performance.now();
        try {
          GV = await this.deps.load()
        } catch (kV) {
          return FV === (0, my.e)(this, kI)[kI] && await (0, my.e)(this, vI)[vI](kV), !1
        }
        if ((0, my.e)(this, OI)[OI](GV, VV, lV, fV), FV !== (0, my.e)(this, kI)[kI]) return (0, my.e)(this, tI)[tI](iV), !1;
        const KV = GV,
          yV = (0, my.e)(this, PI)[PI]((() => KV.w6()));
        if (void 0 === yV) return !1;
        const IV = this.deps.core.H6();
        if (yV !== IV) return await (0, my.e)(this, vI)[vI](new Error(`recorder port version ${yV}, the core's ${IV}`)), !1;
        (0, my.e)(this, Ny)[Ny] = GV
      }
      const FV = GV;
      try {
        if (!(0, my.e)(this, PI)[PI]((() => ((0, my.e)(this, zy)[zy] = new FV.aGV, (0, my.e)(this, by)[by] = FV.cGV(), !0)))) return !1;
        (0, my.e)(this, DI)[DI]();
        const VV = (0, my.e)(this, II)[II];
        return (0, my.e)(this, II)[II] = null, VV && (0, my.e)(this, UI)[UI](eV.$c.Control, VV), (0, my.e)(this, mI)[mI]()
      } catch (kV) {
        return (0, my.e)(this, JI)[JI](), await (0, my.e)(this, vI)[vI](kV), !1
      }
    }

    function Id() {
      return this.deps.core.K3(0), 1 === this.deps.core.K3(1) || ((0, my.e)(this, JI)[JI](), this.deps.failed(Py), !1)
    }

    function dd() {
      (0, my.e)(this, KI)[KI] && (0, my.e)(this, UI)[UI](eV.$c.Prefs, Zy((0, my.e)(this, KI)[KI].on, (0, my.e)(this, KI)[KI].seconds)), (0, my.e)(this, yI)[yI] && (0, my.e)(this, RI)[RI]((0, my.e)(this, yI)[yI])
    }

    function Xd() {
      return Sy({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var VV, GV;
          return null !== (VV = null === (GV = (0, my.e)(this, KI)[KI]) || void 0 === GV ? void 0 : GV.seconds) && void 0 !== VV ? VV : 0
        },
        trapped: () => (0, my.e)(this, hy)[hy],
        busy: () => (0, my.e)(this, YI)[YI](),
        loadInFlight: () => (0, my.e)(this, FI)[FI],
        jj: () => (0, my.e)(this, VI)[VI],
        unload: () => {
          (0, my.e)(this, JI)[JI]()
        },
        load: () => (0, my.e)(this, TI)[TI]("recycle")
      })
    }

    function Md(VV, GV) {
      (0, my.e)(this, dI)[dI] ? (0, my.e)(this, dI)[dI].push([VV, GV]): (0, my.e)(this, SI)[SI](((FV, kV) => {
        const iV = FV.pGV(GV.length);
        0 !== iV && (new Uint8Array(kV.buffer, iV, GV.length).set(GV), FV.command(VV, GV.length))
      }))
    }

    function Ld() {
      (0, my.e)(this, kI)[kI]++, (0, my.e)(this, fI)[fI] = !1, (0, my.e)(this, aI)[aI]("tX"), (0, my.e)(this, jI)[jI].stop(), this.deps.core.K3(0), (0, my.e)(this, uI)[uI](), (0, my.e)(this, hy)[hy] || ((0, my.e)(this, Ny)[Ny] = null, this.deps.unload()), (0, my.e)(this, EI)[EI]()
    }

    function jd() {
      (0, my.e)(this, Qy)[Qy] = !1, this.deps.busyOrModuleChanged()
    }

    function Rd() {
      (0, my.e)(this, SI)[SI]((VV => {
        VV.free()
      })), (0, my.e)(this, zy)[zy] = null, (0, my.e)(this, by)[by] = null, (0, my.e)(this, LI)[LI] = null
    }

    function ed() {
      var VV;
      const GV = this.deps.coreBuffer();
      return (null === (VV = (0, my.e)(this, XI)[XI]) || void 0 === VV ? void 0 : VV.buffer) !== GV && ((0, my.e)(this, XI)[XI] = new Uint8Array(GV)), (0, my.e)(this, XI)[XI]
    }

    function gd() {
      var VV;
      const GV = this.deps.coreBuffer();
      return (null === (VV = (0, my.e)(this, MI)[MI]) || void 0 === VV ? void 0 : VV.buffer) !== GV && ((0, my.e)(this, MI)[MI] = new Uint32Array(GV, 0, GV.byteLength >>> 2)), (0, my.e)(this, MI)[MI]
    }

    function Yd(VV) {
      var GV;
      const FV = VV.buffer;
      return (null === (GV = (0, my.e)(this, LI)[LI]) || void 0 === GV ? void 0 : GV.buffer) !== FV && ((0, my.e)(this, LI)[LI] = new Uint8Array(FV)), (0, my.e)(this, LI)[LI]
    }
    async function wd(VV) {
      await this.deps.staleOr(VV, (() => {
        this.deps.failed(Py)
      }))
    }

    function od(VV) {
      const GV = (0, my.e)(this, zy)[zy],
        FV = (0, my.e)(this, by)[by];
      if (GV && FV) return (0, my.e)(this, PI)[PI]((() => VV(GV, FV)))
    }

    function Od(VV) {
      if (!(0, my.e)(this, hy)[hy]) try {
        return VV()
      } catch (GV) {
        if (!(0, my.e)(this, HI)[HI](GV)) throw GV;
        return
      }
    }

    function td(VV) {
      return VV instanceof WebAssembly.RuntimeError && ((0, my.e)(this, hy)[hy] = !0, (0, my.e)(this, zy)[zy] = null, (0, my.e)(this, by)[by] = null, (0, my.e)(this, LI)[LI] = null, (0, my.e)(this, Ny)[Ny] = null, (0, my.e)(this, II)[II] = null, (0, my.e)(this, EI)[EI](), (0, my.e)(this, aI)[aI]("trapped"), this.deps.core.K3(0), (0, my.e)(this, jI)[jI].stop(), this.deps.crash(this.deps.markTrapped(VV)), this.deps.failed(Hy), !0)
    }
    var qd = FV(54019);
    const Ad = new Map([
      ["skyblock", () => FV.e(68).then((() => FV(65233)))]
    ]);

    function Td(VV) {
      const GV = Ad.get(VV);
      return GV ? GV().then((() => {
        const GV = (0, qd.e)(VV);
        if (!GV) throw new Error(`${VV}'s replay hook module registered no hook`);
        return GV
      })) : null
    }
    class cd {
      constructor(VV) {
        this.deps = VV, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(VV) {
        if (this.pending.clear(), VV === this.game && null !== this.hook) return void(this.all = !0);
        const GV = ++this.generation;
        this.game = VV, this.hook = null, this.all = !1;
        const FV = this.deps.loadHook(VV);
        null === FV || void 0 === FV || FV.then((VV => {
          GV === this.generation && (this.hook = VV, this.all = !0)
        }), (VV => {
          GV === this.generation && this.deps.onError(VV)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(VV) {
        null === this.hook || this.all || this.pending.set(VV, !0)
      }
      entityInfoChanged(VV) {
        null === this.hook || this.all || this.pending.has(VV) || this.pending.set(VV, !1)
      }
      flush(VV) {
        const {
          hook: GV
        } = this;
        if (null === GV || !VV || !this.all && 0 === this.pending.size) return;
        const FV = this.deps.cmd();
        if (null === FV) return;
        const {
          api: kV
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: VV,
            count: GV
          } = Ql(kV, this.ids);
          this.ids = VV;
          for (let FV = 0; FV < GV; FV++) this.pending.set(VV[FV], !0)
        }
        const iV = this.ids = Vf(this.ids, this.pending.size);
        let lV = 0;
        for (const IV of this.pending.keys()) iV[lV++] = IV;
        const fV = [],
          KV = Gf(kV, iV, lV, ((VV, GV) => {
            null !== GV && fV.push({
              serverId: VV,
              info: GV,
              spawned: !0 === this.pending.get(VV)
            })
          }));
        if (KV) {
          this.pending.clear();
          for (const {
              serverId: VV,
              info: kV,
              spawned: iV
            }
            of fV) try {
            GV(kV, {
              setFacingTolerance: GV => {
                null === GV && iV || Ol(FV, VV, GV) || this.pending.set(VV, iV)
              }
            })
          } catch (yV) {
            this.deps.onError(yV)
          }
        }
      }
    }
    var pd = (0, Dy.e)("bindings"),
      Bd = (0, Dy.e)("module"),
      md = (0, Dy.e)("memory"),
      Dd = (0, Dy.e)("trapped"),
      Cd = (0, Dy.e)("generation"),
      Ud = (0, Dy.e)("loading"),
      Jd = (0, Dy.e)("lend"),
      Ed = (0, Dy.e)("givenUp"),
      ud = (0, Dy.e)("afterSave"),
      rd = (0, Dy.e)("opens"),
      Zd = (0, Dy.e)("saveAskedAt"),
      Wd = (0, Dy.e)("unload"),
      vd = (0, Dy.e)("dropModule"),
      Sd = (0, Dy.e)("loadFailed"),
      Pd = (0, Dy.e)("saveReadsBody"),
      Hd = (0, Dy.e)("command"),
      nd = (0, Dy.e)("call"),
      xd = (0, Dy.e)("guard"),
      sd = (0, Dy.e)("trapOn");
    class Nd {
      constructor(VV) {
        this.deps = VV, Object.defineProperty(this, sd, {
          value: kX
        }), Object.defineProperty(this, xd, {
          value: FX
        }), Object.defineProperty(this, nd, {
          value: GX
        }), Object.defineProperty(this, Hd, {
          value: VX
        }), Object.defineProperty(this, Pd, {
          get: Qd,
          set: void 0
        }), Object.defineProperty(this, Sd, {
          value: hd
        }), Object.defineProperty(this, vd, {
          value: bd
        }), Object.defineProperty(this, Wd, {
          value: zd
        }), Object.defineProperty(this, pd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Bd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, md, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Dd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Cd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ud, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Jd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ed, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ud, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Zd, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, my.e)(this, Bd)[Bd] && null === (0, my.e)(this, ud)[ud]
      }
      async open(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, my.e)(this, Dd)[Dd]) return eV.pd.ModuleTrap;
        let kV = (0, my.e)(this, pd)[pd];
        if (!kV) {
          const VV = (0, my.e)(this, Cd)[Cd];
          (0, my.e)(this, Ud)[Ud]++;
          try {
            kV = await this.deps.load()
          } catch (lV) {
            return (0, my.e)(this, Ud)[Ud]--, VV !== (0, my.e)(this, Cd)[Cd] ? "stopped" : (0, my.e)(this, Sd)[Sd](lV, GV)
          }
          if ((0, my.e)(this, Ud)[Ud]--, VV !== (0, my.e)(this, Cd)[Cd]) return (0, my.e)(this, pd)[pd] || 0 !== (0, my.e)(this, Ud)[Ud] || (0, my.e)(this, Dd)[Dd] || this.deps.unload(), "stopped";
          if ((0, my.e)(this, Dd)[Dd]) return eV.pd.ModuleTrap;
          const FV = kV.w6(),
            iV = this.deps.core.H6();
          if (FV !== iV) return (0, my.e)(this, Sd)[Sd](new Error(`replay port version ${FV}, the core's ${iV}`), GV);
          (0, my.e)(this, pd)[pd] = kV
        }
        if (!(0, my.e)(this, Bd)[Bd]) {
          const VV = kV;
          if (!(0, my.e)(this, xd)[xd]((() => {
              (0, my.e)(this, Bd)[Bd] = new VV.CGV, (0, my.e)(this, md)[md] = VV.UGV()
            }))) return eV.pd.ModuleTrap
        }
        let iV = !1;
        return (0, my.e)(this, nd)[nd](((GV, kV) => {
          null !== (0, my.e)(this, ud)[ud] && GV.step(0, 0);
          const lV = GV.stage(VV.length);
          0 !== lV && (new Uint8Array(kV.buffer, lV, VV.length).set(VV), GV.open(), null !== FV && GV.JGV(FV), (0, my.e)(this, Ed)[Ed] = (0, my.e)(this, Jd)[Jd], (0, my.e)(this, ud)[ud] = null, (0, my.e)(this, rd)[rd]++, iV = !0)
        })) ? iV ? "opening" : eV.pd.TooLarge : eV.pd.ModuleTrap
      }
      beforeFrame(VV) {
        const GV = (0, my.e)(this, Bd)[Bd],
          FV = (0, my.e)(this, md)[md];
        if (!GV || !FV || null !== (0, my.e)(this, ud)[ud]) return;
        const {
          core: kV
        } = this.deps, iV = kV.Z2(VV);
        if (iV < 0) return;
        const lV = Math.floor(iV);
        let fV, KV;
        try {
          fV = GV.step(lV, iV - lV), KV = GV.BGV()
        } catch (IV) {
          return void(0, my.e)(this, sd)[sd](IV)
        }
        const yV = kV.W8(1, fV);
        if (0 === yV) {
          const VV = (0, my.e)(this, nd)[nd]((VV => {
            VV.close()
          }));
          if (!VV) return;
          return (0, my.e)(this, Pd)[Pd] ? (0, my.e)(this, ud)[ud] = "drop" : (0, my.e)(this, vd)[vd](), void kV.W4(eV.pd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), yV, fV).set(new Uint8Array(FV.buffer, KV, fV))
      }
      play() {
        (0, my.e)(this, Hd)[Hd]((VV => {
          VV.play()
        }))
      }
      pause() {
        (0, my.e)(this, Hd)[Hd]((VV => {
          VV.pause()
        }))
      }
      seek(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, my.e)(this, Hd)[Hd]((FV => {
          FV.seek(VV, GV)
        }))
      }
      setMark(VV, GV) {
        return (0, my.e)(this, Hd)[Hd]((FV => {
          FV.EGV(VV, GV)
        }))
      }
      addKeyframe(VV, GV) {
        return (0, my.e)(this, Hd)[Hd]((FV => {
          FV.uGV(VV[0], VV[1], VV[2], GV[0], GV[1], GV[2])
        }))
      }
      setKeyframe(VV, GV) {
        return (0, my.e)(this, Hd)[Hd]((FV => {
          FV.rGV(VV, GV)
        }))
      }
      moveKeyframe(VV, GV) {
        return (0, my.e)(this, Hd)[Hd]((FV => {
          FV.ZGV(VV, GV)
        }))
      }
      deleteKeyframes(VV, GV) {
        return (0, my.e)(this, Hd)[Hd]((FV => {
          FV.WGV(VV, GV)
        }))
      }
      crop(VV, GV) {
        return null === (0, my.e)(this, Jd)[Jd] && (0, my.e)(this, Hd)[Hd]((FV => {
          FV.crop(VV, GV)
        }))
      }
      beginSave() {
        const VV = (0, my.e)(this, Zd)[Zd];
        if ((0, my.e)(this, Zd)[Zd] = null, null !== VV && VV !== (0, my.e)(this, rd)[rd]) return null;
        let GV = 0,
          FV = null;
        if ((0, my.e)(this, nd)[nd](((VV, kV) => {
            GV = VV.save(), 0 !== GV && (FV = new Uint8Array(kV.buffer, VV.vGV(), VV.SGV()).slice())
          })), 0 === GV || !FV) return null;
        const kV = {
          headLen: GV,
          editState: FV,
          givenUp: () => (0, my.e)(this, Ed)[Ed] === kV,
          head: (VV, GV) => {
            if ((0, my.e)(this, Jd)[Jd] !== kV || !(0, my.e)(this, Pd)[Pd]) return null;
            let FV = null;
            return (0, my.e)(this, nd)[nd](((kV, iV) => {
              const lV = kV.PGV();
              0 !== lV && VV >= 0 && GV >= 0 && VV + GV <= lV && (FV = new Uint8Array(iV.buffer, kV.HGV() + VV, GV))
            })), FV
          },
          end: () => {
            if ((0, my.e)(this, Jd)[Jd] !== kV) return;
            (0, my.e)(this, Jd)[Jd] = null, (0, my.e)(this, Ed)[Ed] = null, (0, my.e)(this, nd)[nd]((VV => {
              VV.nGV()
            }));
            const VV = (0, my.e)(this, ud)[ud];
            (0, my.e)(this, ud)[ud] = null, "unload" === VV ? (0, my.e)(this, Wd)[Wd]() : "drop" === VV && (0, my.e)(this, vd)[vd]()
          }
        };
        return (0, my.e)(this, Jd)[Jd] = kV, kV
      }
      askSave() {
        (0, my.e)(this, Zd)[Zd] = (0, my.e)(this, rd)[rd]
      }
      setSpeed(VV) {
        (0, my.e)(this, Hd)[Hd]((GV => {
          GV.xGV(VV)
        }))
      }
      setCameraMode(VV) {
        (0, my.e)(this, Hd)[Hd]((GV => {
          GV.sGV(VV)
        }))
      }
      close() {
        (0, my.e)(this, Hd)[Hd]((VV => {
          VV.close()
        }))
      }
      stop() {
        (0, my.e)(this, Cd)[Cd]++, (0, my.e)(this, Pd)[Pd] && ((0, my.e)(this, nd)[nd]((VV => {
          VV.close()
        })), (0, my.e)(this, Bd)[Bd]) ? (0, my.e)(this, ud)[ud] = "unload" : (0, my.e)(this, Wd)[Wd]()
      }
    }

    function zd() {
      (0, my.e)(this, vd)[vd](), (0, my.e)(this, Dd)[Dd] || ((0, my.e)(this, pd)[pd] = null, this.deps.unload())
    }

    function bd() {
      (0, my.e)(this, nd)[nd]((VV => {
        VV.free()
      })), (0, my.e)(this, Bd)[Bd] = null, (0, my.e)(this, md)[md] = null
    }
    async function hd(VV, GV) {
      return await this.deps.staleOr(VV, (() => {}), {
        beforeReload: GV
      }) ? "reloading" : eV.pd.ModuleLoad
    }

    function Qd() {
      return null !== (0, my.e)(this, Jd)[Jd] && (0, my.e)(this, Ed)[Ed] !== (0, my.e)(this, Jd)[Jd]
    }

    function VX(VV) {
      return null === (0, my.e)(this, ud)[ud] && (0, my.e)(this, nd)[nd](VV)
    }

    function GX(VV) {
      const GV = (0, my.e)(this, Bd)[Bd],
        FV = (0, my.e)(this, md)[md];
      return !(!GV || !FV) && (0, my.e)(this, xd)[xd]((() => {
        VV(GV, FV)
      }))
    }

    function FX(VV) {
      if ((0, my.e)(this, Dd)[Dd]) return !1;
      try {
        return VV(), !0
      } catch (GV) {
        return (0, my.e)(this, sd)[sd](GV), !1
      }
    }

    function kX(VV) {
      if (!(VV instanceof WebAssembly.RuntimeError)) throw VV;
      (0, my.e)(this, Dd)[Dd] = !0, (0, my.e)(this, Bd)[Bd] = null, (0, my.e)(this, md)[md] = null, (0, my.e)(this, pd)[pd] = null, this.deps.crash(this.deps.markTrapped(VV)), this.deps.core.W4(eV.pd.ModuleTrap)
    }
    var iX = FV(9598),
      lX = FV(44310);
    const fX = "[bloxd-wasm-client]";
    const KX = String(fy);

    function yX(VV) {
      return null === VV || VV === KX ? void 0 : VV
    }

    function IX(VV) {
      var GV, FV, kV, iV, lV, fV, KV;
      switch (VV.what) {
        case eV.ud.FlyingText: {
          let GV;
          try {
            GV = JSON.parse(VV.contentJson)
          } catch (IV) {
            return void console.warn(`${fX} a replay's flying text isn't JSON`, IV)
          }
          yV.i.wX("forceFlyingMiddleMessage", {
            content: GV,
            Zi: VV.Zi,
            angle: VV.angle,
            Wi: VV.Wi
          });
          break
        }
        case eV.ud.PlayerKilled:
          (0, lX.e)({
            kind: "killed",
            body: {
              deadEId: null !== (GV = yX(VV.dead)) && void 0 !== GV ? GV : "",
              killerEId: yX(VV.killer),
              withItem: null !== (FV = VV.withItem) && void 0 !== FV ? FV : "",
              killstreak: VV.killstreak
            }
          });
          break;
        case eV.ud.Killfeed:
          (0, lX.e)({
            kind: "custom",
            body: {
              killer: {
                eId: yX(VV.killerId),
                name: null !== (kV = VV.killerName) && void 0 !== kV ? kV : void 0,
                colour: null !== (iV = VV.killerColour) && void 0 !== iV ? iV : void 0
              },
              victim: {
                eId: yX(VV.victimId),
                name: null !== (lV = VV.victimName) && void 0 !== lV ? lV : void 0,
                colour: null !== (fV = VV.victimColour) && void 0 !== fV ? fV : void 0
              },
              withItem: null !== (KV = VV.withItem) && void 0 !== KV ? KV : ""
            }
          })
      }
    }
    const dX = "[bloxd-wasm-client]";

    function XX(VV) {
      if (void 0 === VV || null === VV || "" === VV) return null;
      const GV = Number(VV);
      return Number.isInteger(GV) && GV > fy && GV <= 2147483647 ? GV : null
    }

    function MX(VV) {
      return {
        id: XX(VV.eId),
        name: "string" === typeof VV.name ? VV.name : null,
        colour: "string" === typeof VV.colour ? VV.colour : null
      }
    }

    function LX(VV) {
      const GV = (0, ey.o)(yf.zc.PlayerKilled, (GV => {
          var FV, kV;
          const iV = (0, Ry.i)(GV);
          if (!(0, Ry.d)(iV)) return;
          const {
            deadEId: lV,
            killerEId: fV,
            withItem: KV,
            killstreak: yV
          } = iV;
          VV.recordPlayerKilled(null !== (FV = XX(lV)) && void 0 !== FV ? FV : fy, null !== (kV = XX(fV)) && void 0 !== kV ? kV : fy, "number" === typeof yV ? yV : 0, "string" === typeof KV ? KV : "")
        })),
        FV = (0, ey.o)(yf.zc.CustomKillfeed, (GV => {
          const FV = (0, Ry.i)(GV);
          if (!(0, Ry.d)(FV) || !(0, Ry.d)(FV.killer) || !(0, Ry.d)(FV.victim)) return;
          const {
            killer: kV,
            victim: iV,
            withItem: lV
          } = FV;
          VV.recordKillfeed(MX(kV), MX(iV), "string" === typeof lV ? lV : null)
        }));
      return () => {
        GV(), FV()
      }
    }

    function jX(VV) {
      let GV = null;
      const FV = () => {
        const {
          enableClipping: FV,
          clipDurationSeconds: kV
        } = Sk.e.get("clientEscMenuOptions"), iV = `${FV}:${kV}`;
        iV !== GV && (GV = iV, VV.recorder.setPrefs(FV, kV))
      };
      return FV(), (0, yV.m)("appManagerUpdated|clientEscMenuOptions", FV)
    }

    function RX(VV) {
      return !0 === VV.get("canRecordReplays")
    }

    function eX(VV) {
      return !1 === VV.get("canRecordReplays")
    }
    const gX = "replayModule",
      YX = "recorderModule",
      wX = 64 << 20;

    function oX(VV, GV, FV) {
      return function() {
        return VV.isStopped ? FV : GV(...arguments)
      }
    }
    const OX = {
      open: () => Promise.reject(new Error(NK.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function tX() {
      return FV.e(90).then((() => FV(65221)))
    }

    function qX(VV) {
      (0, NK.g)({
        text: VV,
        type: "Error"
      })
    }
    class AX {
      constructor(VV) {
        this.deps = VV, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: GV,
          api: kV,
          core: iV
        } = VV, lV = () => VV.memory().buffer, KV = () => GV.isStopped ? null : GV.rings.cmd, yV = oX(GV, ((VV, GV) => iV.W8(VV, GV)), 0), IV = () => iV.H6();
        let dV = null;
        this.replay = new Nd({
          core: {
            Z2: oX(GV, (VV => iV.Z2(VV)), -1),
            W8: yV,
            H6: IV,
            W4: oX(GV, (VV => {
              iV.W4(VV)
            }), void 0)
          },
          coreBuffer: lV,
          load: async () => (dV = await FV.e(91).then((() => FV(65228))), dV.loadReplayModule()),
          unload: () => {
            var VV;
            null === (VV = dV) || void 0 === VV || VV.unloadReplayModule()
          },
          markTrapped: VV => dV ? dV.markReplayTrapped(VV) : new Error(String(VV)),
          staleOr: (GV, FV, kV) => VV.staleOr(gX, GV, FV, kV),
          crash: GV => {
            VV.reportFault(gX, GV)
          }
        });
        let XV = null;
        const MV = () => {
          var VV, GV;
          return null !== (VV = null === (GV = XV) || void 0 === GV ? void 0 : GV.recorderMemoryBytes()) && void 0 !== VV ? VV : 0
        };
        this.recorder = new nI({
          core: {
            K3: oX(GV, (VV => iV.K3(VV)), 0),
            J3: oX(GV, (VV => iV.J3(VV)), 0),
            W8: yV,
            H6: IV
          },
          coreCommand: (VV, GV) => {
            var FV, kV;
            return null !== (FV = null === (kV = KV()) || void 0 === kV ? void 0 : kV.writeCmd(VV, 0, GV)) && void 0 !== FV && FV
          },
          coreBuffer: lV,
          load: async () => (XV = await tX(), XV.loadRecorderModule()),
          prefetch: () => {
            tX().then((VV => VV.prefetchRecorderModule())).catch((VV => {
              console.warn(`${dX} the recorder module didn't prefetch, so a save loads it:`, VV)
            }))
          },
          unload: () => {
            var VV;
            null === (VV = XV) || void 0 === VV || VV.unloadRecorderModule()
          },
          markTrapped: VV => XV ? XV.markRecorderTrapped(VV) : new Error(String(VV)),
          memoryBytes: MV,
          staleOr: (GV, FV) => VV.staleOr(YX, GV, FV),
          crash: GV => {
            VV.reportFault(YX, GV)
          },
          allowed: () => RX(VV.options),
          loadsAhead: () => !eX(VV.options) && (0, hK.d)(),
          loaded: (VV, GV, FV) => {
            (0, nK.O)({
              cause: VV,
              phase: GV,
              ms: FV
            })
          },
          failed: VV => {
            this.runtime.recorder.stopped(), qX(VV)
          },
          events: (VV, GV) => {
            this.runtime.recorderEvents(VV, GV)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: qX,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            RV()
          }
        });
        const LV = new ly({
          core: {
            RVV: oX(GV, (VV => iV.RVV(VV)), 0),
            o4: oX(GV, (() => {
              iV.o4()
            }), void 0),
            Gj: oX(GV, (() => iV.Gj()), 0),
            I6: oX(GV, (() => iV.I6()), 0)
          },
          buffer: lV,
          apiView: () => kV.apiView,
          cmd: KV,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new cd({
          api: kV,
          cmd: KV,
          loadHook: Td,
          onError: VV => {
            console.warn(`${dX} the recorded game's replay hooks:`, VV)
          }
        });
        let jV = null;
        const RV = () => {
            var VV;
            const GV = (0, QK.g)(eV.recorder.current, this.recorder.busy, MV()),
              FV = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.recState) && void 0 !== VV ? VV : null;
            FV !== jV && (jV = FV, (0, bK.X)())
          },
          eV = new jy({
            client: LV,
            buffer: lV,
            setHoldDraws: VV => {
              GV.setHoldDraws(VV)
            },
            notify: NK.g,
            onRecorderState: () => {
              var VV;
              null === (VV = (0, QK.k)()) || void 0 === VV || VV.recorderChanged(), RV()
            },
            onViewerChange: () => {
              var VV;
              null === (VV = (0, QK.k)()) || void 0 === VV || VV.viewerChanged()
            },
            onReplayOption: GV => {
              ! function(VV, GV) {
                var FV, kV;
                const iV = yf.Bb[GV.key];
                if (void 0 === iV) return;
                let lV = null !== (FV = GV.value) && void 0 !== FV ? FV : JSON.parse(JSON.stringify(null !== (kV = iX.c[iV]) && void 0 !== kV ? kV : null));
                if (null !== GV.value && GV.key < yf.ac.Environment && "string" === typeof lV) try {
                  lV = JSON.parse(lV)
                } catch (fV) {
                  return void console.warn(`${fX} a replay's ${iV} isn't JSON`, fV)
                }
                VV.applyNewClientOptions({
                  [iV]: lV
                })
              }(VV.options, GV)
            },
            onReplayUiEvent: IX,
            onReplayOpened: GV => {
              this.entityHooks.opened((0, fV.Ab)(GV)), VV.replayShaderPack(GV)
            },
            meshPending: () => {
              var VV, FV;
              return null !== (VV = null === (FV = GV.lastHeader) || void 0 === FV ? void 0 : FV.renderPending) && void 0 !== VV ? VV : 0
            },
            viewerOpen: zK.e,
            download: VV => {
              (0, xK.n)(VV)
            },
            canDownload: xK.j
          });
        this.runtime = eV, kV.replay = eV.sink, (0, QK.w)(eV, {
          memoryBytes: MV,
          busy: () => this.recorder.busy
        });
        const gV = new wy({
          live: () => {
            var VV;
            return !GV.isStopped && !0 === (null === (VV = eV.currentViewer) || void 0 === VV ? void 0 : VV.inPlayback)
          },
          cmd: KV,
          dragScale: ay
        });
        var YV, wV, oV;
        this.freecam = gV, (0, QK.t)(gV), this.recordedOptions = function(VV, GV) {
          const FV = yf.Bb,
            kV = FV.map(((FV, kV) => GV.subscribe(FV, (GV => {
              VV.setOption(kV, GV)
            }))));
          return {
            sendAll() {
              VV.setAllOptions(FV.map((VV => GV.get(VV))))
            },
            stop() {
              for (const VV of kV) VV()
            }
          }
        }(eV.recorder, VV.options), this.stops = [(0, Yf.n)((VV => {
          gV.flush();
          try {
            this.replay.beforeFrame(VV)
          } catch (GV) {
            this.deps.reportFault("replayFrame", GV)
          }
        })), (0, Yf.u)(((VV, GV) => {
          try {
            this.recorder.afterFrame(), GV && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (FV) {
            this.deps.reportFault("recorderFrame", FV)
          }
          try {
            eV.afterFrame(VV)
          } catch (FV) {
            this.deps.reportFault("replayRuntime", FV)
          }
        })), jX(eV), (YV = VV.options, wV = () => {
          this.recorder.gateOpened()
        }, oV = () => {
          this.recorder.gateClosed()
        }, YV.subscribe("canRecordReplays", (() => {
          RX(YV) ? wV() : eX(YV) && oV()
        }))), () => {
          this.recordedOptions.stop()
        }, LX(eV.recorder), (0, gy.h)((VV => {
          let {
            action: GV,
            down: FV
          } = VV;
          var kV;
          FV && (null === (kV = (0, QK.k)()) || void 0 === kV || kV.keyDown(GV))
        }))];
        const OV = () => {
          const VV = eV.currentViewer;
          return !0 === (null === VV || void 0 === VV ? void 0 : VV.isOpen) ? VV : null
        };
        (0, sK.g)({
          open: (VV, GV) => this.open(VV, GV),
          replayKey: () => {
            var VV, GV;
            return null !== (VV = null === (GV = OV()) || void 0 === GV ? void 0 : GV.id) && void 0 !== VV ? VV : null
          },
          maxBytes: wX,
          saveRefusal: () => {
            var VV, GV;
            return null !== (VV = null === (GV = OV()) || void 0 === GV ? void 0 : GV.saveRefusal) && void 0 !== VV ? VV : null
          },
          encode: () => {
            var VV, GV;
            return null !== (VV = null === (GV = OV()) || void 0 === GV ? void 0 : GV.save()) && void 0 !== VV ? VV : Promise.resolve(null)
          },
          fileHandle: () => {
            var VV, GV;
            return null !== (VV = null === (GV = eV.currentViewer) || void 0 === GV ? void 0 : GV.fileHandle) && void 0 !== VV ? VV : null
          },
          markSaved: (VV, GV) => {
            var FV;
            null === (FV = eV.currentViewer) || void 0 === FV || FV.markSaved(VV, GV)
          }
        })
      }
      netEvent(VV) {
        if ("connection" === VV.type)
          if (VV.phase === eV.P.Activated) {
            this.activeConn = VV.conn;
            const GV = this.deps.sessionInfo(VV.conn);
            null !== GV && (this.runtime.activated({
              lobbyType: (0, DV.o)(GV.lobbyName),
              gameNameWithVariation: GV.gameNameWithVariation,
              lobbyName: GV.lobbyName
            }), this.recordedOptions.sendAll())
          } else VV.phase !== eV.P.Left && VV.phase !== eV.P.Closed || VV.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const VV of this.stops) VV();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, QK.p)() === this.runtime && (0, QK.w)(null), (0, QK.o)() === this.freecam && (0, QK.t)(null), (0, sK.g)(OX), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(VV, GV) {
        const {
          running: FV
        } = this.deps;
        if (FV.isStopped) throw new Error(NK.b.coreStopped.text);
        if (VV.byteLength > wX) throw new Error(NK.b.cantOpen.text);
        const kV = performance.now();
        let iV;
        try {
          iV = await async function(VV) {
            const GV = await VV.loadViewer();
            return GV.inPlayback || (0, Yf.B)().leaveGame(null), GV
          }(this.runtime)
        } catch (lV) {
          throw console.warn(`${dX} the replay viewer didn't load`, lV), new Error(NK.b.viewerLoadFailed.text)
        }
        if (FV.isStopped) throw new Error(NK.b.coreStopped.text);
        await iV.open(VV, GV), (0, nK.P)(performance.now() - kV)
      }
    }
    var TX = FV(41531),
      cX = FV(41602),
      pX = FV(44198),
      aX = FV(44282),
      BX = FV(3376),
      mX = FV(44201);
    class DX extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class CX extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${pX.c} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function UX(VV) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const GV = URL.createObjectURL(new Blob([VV], {
        type: "text/javascript"
      }));
      let FV;
      try {
        FV = new Worker(GV)
      } catch (kV) {
        throw URL.revokeObjectURL(GV), kV
      }
      return {
        worker: FV,
        stop: () => {
          FV.terminate(), URL.revokeObjectURL(GV)
        }
      }
    }
    const JX = new class {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UX;
          this.start = VV, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(VV, GV) {
          return new Promise(((FV, kV) => {
            let iV;
            try {
              var lV;
              iV = null !== (lV = this.running) && void 0 !== lV ? lV : this.started()
            } catch (yV) {
              return void kV(yV)
            }
            const fV = this.nextJob++;
            this.jobs.set(fV, {
              resolve: FV,
              reject: kV
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const KV = VV.slice();
            iV.worker.postMessage({
              job: fV,
              png: KV.buffer,
              maxSide: GV
            }, [KV.buffer])
          }))
        }
        started() {
          const VV = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return VV.worker.onmessage = VV => {
            this.answered(VV.data)
          }, VV.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, VV.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = VV, VV
        }
        answered(VV) {
          const GV = null !== VV && void 0 !== VV ? VV : {},
            FV = "number" === typeof GV.job ? this.jobs.get(GV.job) : void 0;
          if (void 0 === FV) return;
          this.jobs.delete(GV.job);
          const {
            width: kV,
            height: iV,
            texels: lV
          } = GV;
          "number" === typeof kV && "number" === typeof iV && lV instanceof Uint8Array && lV.length === kV * iV && kV > 0 ? FV.resolve({
            texels: lV,
            width: kV,
            height: iV
          }) : FV.reject(new Error("string" === typeof GV.error ? GV.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(VV) {
          const GV = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const FV = [...this.jobs.values()];
          this.jobs.clear();
          for (const kV of FV) kV.reject(null !== VV && void 0 !== VV ? VV : new Error("the R8 texels worker stopped"));
          null === GV || void 0 === GV || GV.stop()
        }
      },
      EX = {
        takes: pX.E,
        decode: (VV, GV) => JX.decode(VV, GV),
        register: VV => {
          let {
            texels: GV,
            width: FV,
            height: kV
          } = VV;
          return (0, pX.y)(GV, FV, kV)
        }
      },
      uX = new Set;

    function rX(VV, GV) {
      const FV = GV instanceof Error ? GV.message : String(GV);
      !uX.has(FV) && uX.size < 4 && (uX.add(FV), console.warn(`skyTexels: ${VV} didn't decode to R8 texels; the stars load as bitmaps`, GV))
    }
    const ZX = [1e3, 3e3, 9e3];
    class WX {
      constructor(VV) {
        this.host = VV, this.sets = new Map, this.table = [], this.generation = 0, this.jj = !1
      }
      onEvent(VV) {
        const GV = function(VV) {
          if (VV.byteLength !== eV.Dd) return null;
          const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
          return {
            want: GV.getUint16(0, !0),
            release: GV.getUint16(2, !0)
          }
        }(VV);
        GV && !this.jj && (GV.release !== eV.Ed && this.release(GV.release), GV.want !== eV.Ed && this.want(GV.want))
      }
      reset(VV) {
        if (!this.jj) {
          for (const [VV, GV] of this.sets) "ready" === GV.state && this.releaseAll(GV.distinct), this.sets.delete(VV);
          this.table = VV, this.generation++
        }
      }
      dispose() {
        if (this.jj) return;
        this.jj = !0, this.generation++, this.table = [];
        const VV = [...this.sets.values()];
        this.sets.clear();
        let GV = null;
        for (const kV of VV)
          for (const VV of "ready" === kV.state ? kV.distinct : []) try {
            this.host.Nx(VV)
          } catch (FV) {
            GV ??= {
              error: FV
            }
          }
        if (GV) throw GV.error
      }
      isReady(VV) {
        var GV;
        return "ready" === (null === (GV = this.sets.get(VV)) || void 0 === GV ? void 0 : GV.state)
      }
      want(VV) {
        const GV = this.sets.get(VV);
        if ("loading" === (null === GV || void 0 === GV ? void 0 : GV.state)) return GV.wanted = !0, void this.capAnswer(VV, GV);
        if ("ready" === (null === GV || void 0 === GV ? void 0 : GV.state)) return void this.host.sendReady(SX(VV, GV.images, GV.size));
        const FV = this.table[VV];
        if (!FV || 1 !== FV.urls.length && FV.urls.length !== yf.tc.CubeFaces) return this.host.sendReady(PX(VV)), void this.host.onLoadFailed(VV, "", new Error(`no image set ${VV}`));
        const kV = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(VV, kV), this.load(VV, FV, kV, this.generation, 0), this.capAnswer(VV, kV)
      }
      capAnswer(VV, GV) {
        this.host.wait(4e3, (() => {
          this.sets.get(VV) === GV && GV.wanted && this.host.sendReady(PX(VV))
        }))
      }
      load(VV, GV, FV, kV, iV) {
        const lV = [...new Set(GV.urls)];
        Promise.allSettled(lV.map((VV => this.host.loadImage(VV, GV)))).then((fV => {
          const KV = fV.flatMap((VV => "fulfilled" === VV.status ? [VV.value] : [])),
            yV = kV === this.generation && this.sets.get(VV) === FV,
            IV = fV.findIndex((VV => "rejected" === VV.status));
          if (!yV || !FV.wanted) return this.jj ? void this.releaseAfterDispose(KV.map(vX)) : (this.releaseAll(KV.map(vX)), void(yV && this.sets.delete(VV)));
          IV < 0 ? this.loaded(VV, GV, lV, KV) : (this.releaseAll(KV.map(vX)), this.host.sendReady(PX(VV)), iV < ZX.length ? this.host.wait(ZX[iV], (() => {
            kV === this.generation && this.sets.get(VV) === FV && (FV.wanted ? this.load(VV, GV, FV, kV, iV + 1) : this.sets.delete(VV))
          })) : (this.sets.delete(VV), this.host.onLoadFailed(VV, lV[IV], fV[IV].reason)))
        }))
      }
      loaded(VV, GV, FV, kV) {
        const [iV] = kV, lV = [iV.width, iV.height], fV = kV.every((VV => VV.width === lV[0] && VV.height === lV[1])), KV = GV.urls.length === yf.tc.CubeFaces;
        if (!fV || lV[0] <= 0 || lV[1] <= 0 || lV[0] > 65535 || lV[1] > 65535 || KV && lV[0] !== lV[1]) {
          this.releaseAll(kV.map(vX)), this.sets.delete(VV), this.host.sendReady(PX(VV));
          const FV = kV.map((VV => `${VV.width}x${VV.height}`));
          return void this.host.onLoadFailed(VV, GV.urls[0], new Error(`set ${VV}'s images can't make its texture: ${FV.join(", ")}`))
        }
        const yV = GV.urls.map((VV => kV[FV.indexOf(VV)].id)),
          IV = kV.map(vX);
        this.sets.set(VV, {
          state: "ready",
          images: yV,
          distinct: IV,
          size: lV
        }), this.host.sendReady(SX(VV, yV, lV))
      }
      release(VV) {
        const GV = this.sets.get(VV);
        "loading" === (null === GV || void 0 === GV ? void 0 : GV.state) ? GV.wanted = !1: "ready" === (null === GV || void 0 === GV ? void 0 : GV.state) && (this.releaseAll(GV.distinct), this.sets.delete(VV))
      }
      releaseAll(VV) {
        for (const GV of VV) this.host.Nx(GV)
      }
      releaseAfterDispose(VV) {
        for (const GV of VV) try {
          this.host.Nx(GV)
        } catch {}
      }
    }

    function vX(VV) {
      return VV.id
    }

    function SX(VV, GV, FV) {
      const kV = new Uint8Array(yf.tc.SkyImagesReadyBytes),
        iV = new DataView(kV.buffer);
      return iV.setUint16(0, VV, !0), iV.setUint16(2, GV.length, !0), iV.setUint16(4, FV[0], !0), iV.setUint16(6, FV[1], !0), GV.slice(0, yf.tc.CubeFaces).forEach(((VV, GV) => {
        iV.setUint32(8 + 4 * GV, VV, !0)
      })), kV
    }

    function PX(VV) {
      const GV = new Uint8Array(yf.tc.SkyImagesReadyBytes),
        FV = new DataView(GV.buffer);
      return FV.setUint16(0, VV, !0), FV.setUint16(2, yf.tc.Failed, !0), GV
    }
    const HX = new class {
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
      request(VV, GV) {
        let {
          downloads: FV = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((kV, iV) => {
          const lV = {
              resolve: kV,
              reject: iV
            },
            fV = this.byKey.get(VV);
          if (void 0 !== fV) {
            var KV;
            const GV = fV.request,
              kV = FV && (null !== (KV = this.olderByKey.get(VV)) && void 0 !== KV ? KV : 0) >= 1;
            if ("waiting" === fV.state || "running" === fV.state || kV) return fV.request = lV, void(null === GV || void 0 === GV || GV.reject(new DX));
            fV.request = null, fV.older = !0, this.countOlder(VV, 1), null === GV || void 0 === GV || GV.reject(new DX)
          }
          const yV = {
            key: VV,
            state: "waiting",
            make: GV,
            request: lV,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(VV, yV), this.waiting.push(yV), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(VV) {
        let GV;
        VV.state = "running", this.inSlots.add(VV), VV.slotTimer = setTimeout((() => {
          VV.slotTimer = null, VV.state = "overdue", this.freeOverdueSlots()
        }), mX.b), VV.abandonTimer = setTimeout((() => {
          VV.abandonTimer = null, this.leave(VV), VV.state = "abandoned";
          const GV = VV.request;
          VV.request = null, null === GV || void 0 === GV || GV.reject(new CX), this.freeOverdueSlots()
        }), pX.c);
        try {
          GV = VV.make()
        } catch (FV) {
          GV = Promise.reject(FV)
        }
        GV.then((GV => {
          this.settle(VV, GV, null)
        }), (GV => {
          this.settle(VV, null, GV)
        }))
      }
      leave(VV) {
        this.inSlots.delete(VV), "hung" === VV.state && this.hung--
      }
      countOlder(VV, GV) {
        var FV;
        const kV = (null !== (FV = this.olderByKey.get(VV)) && void 0 !== FV ? FV : 0) + GV;
        kV > 0 ? this.olderByKey.set(VV, kV) : this.olderByKey.delete(VV)
      }
      freeOverdueSlots() {
        for (const VV of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === VV.state && (this.inSlots.delete(VV), VV.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(VV, GV, FV) {
        for (const lV of [VV.slotTimer, VV.abandonTimer]) null !== lV && clearTimeout(lV);
        VV.slotTimer = null, VV.abandonTimer = null, this.leave(VV), VV.older && this.countOlder(VV.key, -1);
        const kV = this.byKey.get(VV.key);
        kV === VV && this.byKey.delete(VV.key);
        const iV = VV.request;
        if (VV.request = null, null === GV) null === iV || void 0 === iV || iV.reject(FV);
        else if (null !== iV) iV.resolve(GV);
        else if (void 0 !== kV && kV !== VV && null !== kV.request) {
          const FV = kV.request;
          kV.request = null, "waiting" === kV.state && (this.waiting.splice(this.waiting.indexOf(kV), 1), this.byKey.delete(VV.key)), FV.resolve(GV)
        } else GV.close();
        this.freeOverdueSlots()
      }
    };
    async function nX(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EX;
      const {
        orientation: kV
      } = GV;
      let iV, lV;
      try {
        iV = await (0, BX.L)(VV)
      } catch (KV) {
        throw new pX.g("fetch", VV, {
          cause: KV
        })
      }
      if (!0 === GV.r8 && "none" === kV && FV.takes()) {
        const GV = await async function(VV, GV, FV, kV) {
          let iV;
          try {
            iV = await kV.decode(VV, FV)
          } catch (fV) {
            return rX(GV, fV), null
          }
          const lV = kV.register(iV);
          return null === lV ? (rX(GV, new Error("the renderer no longer takes R8 texels")), null) : {
            id: lV,
            width: iV.width,
            height: iV.height
          }
        }(iV, VV, 1024, FV);
        if (null !== GV) return GV
      }
      try {
        lV = await HX.request({}, (() => sX(iV, kV)))
      } catch (KV) {
        throw new pX.g("decode", VV, {
          cause: KV
        })
      }
      const fV = iV.byteLength <= lV.width * lV.height * 4 ? iV : null;
      return {
        id: (0, pX.u)(lV, null !== fV && void 0 !== fV ? fV : new Uint8Array(0), xX(fV, VV, kV), VV),
        width: lV.width,
        height: lV.height
      }
    }

    function xX(VV, GV, FV) {
      const kV = {};
      return () => HX.request(kV, (async () => sX(null !== VV && void 0 !== VV ? VV : await (0, BX.L)(GV), FV)), {
        downloads: null === VV
      })
    }
    async function sX(VV, GV) {
      const FV = new Blob([VV.slice()]);
      let kV = await createImageBitmap(FV, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: GV
      });
      const iV = 1024 / Math.max(kV.width, kV.height);
      if (iV < 1) {
        const VV = kV;
        try {
          kV = await createImageBitmap(VV, {
            resizeWidth: Math.max(1, Math.round(VV.width * iV)),
            resizeHeight: Math.max(1, Math.round(VV.height * iV)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          VV.close()
        }
      }
      return kV
    }
    var NX = FV(3054),
      zX = FV(38858),
      bX = (FV(1e3), FV(6031));
    const hX = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function QX(VV) {
      return VV.map((VV => VV.replace(hX, "/textures/skyBoxes/$1/1024/$2")))
    }
    const VM = NX.h.length,
      GM = new Set([...NX.h, "earth"]);

    function FM(VV) {
      const GV = [],
        FV = [],
        kV = (VV, kV) => {
          if ("custom" === kV.type) {
            FV.push({
              id: VV,
              kind: yf.tc.KindCustom,
              set: GV.length,
              earth: null
            });
            const iV = [kV.px, kV.py, kV.pz, kV.nx, kV.ny, kV.nz];
            GV.push({
              urls: QX(iV),
              orientation: "none"
            })
          } else FV.push({
            id: VV,
            kind: yf.tc.KindEarth,
            set: 0,
            earth: kV
          })
        };
      NX.h.forEach(((GV, FV) => {
        var iV;
        kV(FV, null !== (iV = kM(VV[GV])) && void 0 !== iV ? iV : zX.j[GV])
      }));
      const iV = kM(VV.earth);
      "earth" === (null === iV || void 0 === iV ? void 0 : iV.type) && kV(VM, iV);
      const lV = new TextEncoder,
        fV = [],
        KV = [];
      for (const [LV, jV] of Object.entries(VV)) {
        const VV = GM.has(LV) ? null : kM(jV);
        if (null === VV) continue;
        const GV = lV.encode(LV);
        GV.length > 255 ? KV.push(`Ignoring texture pack skybox ${LV}, whose name is over 255 bytes`) : fV.length === yf.tc.MaxAdded ? KV.push(`Ignoring texture pack skybox ${LV}, past the ${yf.tc.MaxAdded} skies a pack can add`) : (fV.push(GV), kV(yf.tc.AddedId, VV))
      }
      const yV = GV.length;
      GV.push({
        urls: zX.f.map((VV => zX.g + VV)),
        orientation: "none",
        r8: !0
      }), GV.push({
        urls: [zX.i],
        orientation: "flipY"
      }), GV.push({
        urls: [zX.b],
        orientation: "flipY"
      });
      const IV = yf.tc.SkyTableHeaderBytes + FV.length * yf.tc.SkyTableEntryBytes,
        dV = new Uint8Array(IV + fV.reduce(((VV, GV) => VV + 1 + GV.length), 0)),
        XV = new DataView(dV.buffer);
      XV.setUint16(0, yV, !0), XV.setUint16(2, yV + 1, !0), XV.setUint16(4, yV + 2, !0), XV.setUint16(6, FV.length, !0), FV.forEach(((VV, GV) => {
        const FV = yf.tc.SkyTableHeaderBytes + GV * yf.tc.SkyTableEntryBytes;
        XV.setUint16(FV, VV.id, !0), XV.setUint8(FV + 2, VV.kind);
        const kV = FV + 4;
        VV.earth ? function(VV, GV, FV) {
          const kV = VV;
          let iV = 0,
            lV = 0;
          for (const [fV, KV] of iM) {
            const VV = kV[fV];
            "number" === typeof VV && Number.isFinite(VV) && (GV.setFloat32(FV + 4 * KV, VV, !0), iV |= 1 << KV)
          }
          for (const [fV, KV, yV] of lM) {
            const VV = kV[fV];
            Array.isArray(VV) && 3 === VV.length && VV.every((VV => "number" === typeof VV && Number.isFinite(VV))) && (VV.forEach(((VV, kV) => {
              GV.setFloat32(FV + yV + 4 * kV, VV, !0)
            })), iV |= KV)
          }
          fM.forEach(((VV, lV) => {
            let [fV, KV] = VV;
            const yV = kV[fV];
            "number" === typeof yV && Number.isFinite(yV) && (GV.setFloat32(FV + yf.F.CameraOffsetAt + 4 * lV, yV, !0), iV |= KV)
          }));
          for (const [fV, KV] of KM) {
            const VV = kV[fV];
            null !== VV && void 0 !== VV && (iV |= KV, VV && (lV |= KV >>> 14))
          }
          GV.setUint32(FV + yf.F.PresentAt, iV, !0), GV.setUint8(FV + yf.F.FlagsAt, lV)
        }(VV.earth, XV, kV) : XV.setUint16(kV, VV.set, !0)
      }));
      let MV = IV;
      for (const LV of fV) dV[MV] = LV.length, dV.set(LV, MV + 1), MV += 1 + LV.length;
      return {
        payload: dV,
        sets: GV,
        leftOut: KV
      }
    }

    function kM(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const GV = VV;
      if ("earth" === GV.type) return VV;
      return "custom" === GV.type && ["px", "py", "pz", "nx", "ny", "nz"].every((VV => {
        const FV = GV[VV];
        return "string" === typeof FV && FV.length > 0
      })) ? VV : null
    }
    const iM = [
        ["inclination", yf.F.Inclination],
        ["turbidity", yf.F.Turbidity],
        ["luminance", yf.F.Luminance],
        ["rayleigh", yf.F.Rayleigh],
        ["mieCoefficient", yf.F.MieCoefficient],
        ["mieDirectionalG", yf.F.MieDirectionalG],
        ["distance", yf.F.Distance],
        ["azimuth", yf.F.Azimuth]
      ],
      lM = [
        ["sunPosition", yf.F.SunPosition, yf.F.SunPositionAt],
        ["up", yf.F.Up, yf.F.UpAt],
        ["vertexTint", yf.F.VertexTint, yf.F.VertexTintAt]
      ],
      fM = [
        ["xCameraOffset", yf.F.CameraOffsetX],
        ["yCameraOffset", yf.F.CameraOffsetY],
        ["zCameraOffset", yf.F.CameraOffsetZ]
      ],
      KM = [
        ["useSunPosition", yf.F.UseSunPosition],
        ["dithering", yf.F.Dithering],
        ["infiniteDistance", yf.F.InfiniteDistance]
      ];

    function yM(VV, GV, FV) {
      const kV = new dM({
        writeCmd: VV,
        warn: GV,
        followPack: IM(FV, GV)
      });
      return kV.start(), kV
    }

    function IM(VV, GV) {
      return FV => {
        let kV = () => {};
        const iV = VV((VV => {
          kV(), kV = () => {}, null !== VV ? kV = VV.subscribe((VV => {
            FV(function(VV, GV, FV) {
              if ("object" !== typeof VV || null === VV) return null;
              const kV = VV.skyBoxes;
              if ("object" !== typeof kV || null === kV) return null;
              if ("player" === GV) return kV;
              return Object.fromEntries(Object.entries(kV).filter((VV => {
                let [GV, kV] = VV;
                return !! function(VV) {
                  if ("object" !== typeof VV || null === VV) return !1;
                  return "earth" === VV.type || Object.entries(VV).every((VV => {
                    let [GV, FV] = VV;
                    return "type" === GV || ("" === (kV = FV) || null !== function(VV) {
                      var GV, FV, kV;
                      return "string" !== typeof VV ? null : null !== (GV = null === (FV = XM.exec(VV)) || void 0 === FV || null === (kV = FV.groups) || void 0 === kV ? void 0 : kV.base64) && void 0 !== GV ? GV : null
                    }(kV));
                    var kV
                  }))
                }(kV) || (FV(`Ignoring texture pack skybox ${GV}, whose faces are not all data URLs`, null), !1)
              })))
            }(VV.pack, null === VV.gameSource ? "player" : "customGame", GV))
          })) : FV(null)
        }));
        return () => {
          iV(), kV()
        }
      }
    }
    class dM {
      constructor(VV) {
        var GV, FV, kV;
        this.host = VV, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.jj = !1, this.wait = null !== (GV = VV.wait) && void 0 !== GV ? GV : (VV, GV) => {
          setTimeout(GV, VV)
        }, this.loader = new WX({
          loadImage: null !== (FV = VV.loadImage) && void 0 !== FV ? FV : nX,
          Nx: null !== (kV = VV.Nx) && void 0 !== kV ? kV : pX.D,
          sendReady: VV => {
            this.queue.push({
              kind: yf.tc.SkyImagesReady,
              payload: VV
            })
          },
          onLoadFailed: (GV, FV, kV) => {
            VV.warn(`sky image set ${GV} (${FV}) didn't load: the last sky stays`, kV)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(aX.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((VV => {
          this.write(null !== VV && void 0 !== VV ? VV : {})
        }))
      }
      onEvent(VV) {
        this.loader.onEvent(VV)
      }
      drain() {
        if (0 === this.queue.length) return;
        let VV = 0;
        for (; VV < this.queue.length && this.host.writeCmd(this.queue[VV].kind, 0, this.queue[VV].payload);) VV++;
        VV > 0 && this.queue.splice(0, VV)
      }
      dispose() {
        this.jj = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(VV) {
        if (this.jj) return;
        const GV = FM(VV);
        if (!(this.written && (FV = this.written, kV = GV, FV.payload.length === kV.payload.length && FV.payload.every(((VV, GV) => VV === kV.payload[GV])) && FV.sets.length === kV.sets.length && FV.sets.every(((VV, GV) => {
            const FV = kV.sets[GV];
            return VV.orientation === FV.orientation && VV.urls.length === FV.urls.length && VV.urls.every(((VV, GV) => VV === FV.urls[GV]))
          }))))) {
          var FV, kV;
          for (const VV of GV.leftOut) this.host.warn(VV, null);
          this.written = GV, this.loader.reset(GV.sets), this.queue = this.queue.filter((VV => VV.kind !== yf.tc.SkyImagesReady)), this.queue.push({
            kind: yf.tc.SkyTable,
            payload: GV.payload
          })
        }
      }
    }
    const XM = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var MM = FV(3949);

    function LM(VV, GV) {
      return 1e3 / VV >= .85 * GV
    }

    function jM(VV) {
      return null !== VV && VV >= 48
    }

    function RM(VV) {
      return 1e3 / (jM(VV) ? VV : 60)
    }
    const eM = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function gM(VV, GV) {
      let {
        busyMs: FV,
        frameMs: kV
      } = VV;
      if (FV / GV < .9) return null;
      const iV = kV - FV;
      return FV / kV >= .85 || iV < 3 ? "main_saturated" : iV < GV + 2 ? "main_partial" : null
    }

    function YM(VV, GV) {
      let {
        busyMs: FV,
        frameMs: kV
      } = VV;
      return FV / GV <= .6 || kV - FV >= GV + 6 ? "downstream" : "unclear"
    }

    function wM(VV) {
      let {
        frameMs: GV,
        refreshHz: FV,
        windowRefreshHz: kV,
        slowFrames: iV
      } = VV;
      if (null === GV) return "unknown";
      const lV = jM(FV);
      if (lV && LM(GV, FV)) return "cap";
      if (!lV && LM(GV, 48)) return "unknown";
      const fV = RM(FV);
      var KV;
      if (lV && FV > 60 && LM(GV, 60)) return null === iV ? eM.unclear : eM[null !== (KV = gM(iV, fV)) && void 0 !== KV ? KV : YM(iV, fV)];
      if (null === iV) return "unknown";
      const yV = gM(iV, fV);
      if (null !== yV) return yV;
      const IV = lV ? null : null !== FV && void 0 !== FV ? FV : kV;
      return null !== IV && !jM(kV) && LM(GV, IV) ? "throttled" : YM(iV, fV)
    }
    var oM = FV(1699),
      OM = FV(1766);
    const tM = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class qM {
      constructor() {
        var VV, GV;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (VV = null === (GV = PerformanceObserver.supportedEntryTypes) || void 0 === GV ? void 0 : GV.includes("long-animation-frame")) && void 0 !== VV && VV, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(VV) {
        this.supported && (this.worst = oM.thisPageLoadSampled ? new OM.i(VV, (VV => {
          let {
            values: GV,
            context: FV
          } = VV;
          (0, oM.logClientMeasurement)(OM.e, GV, FV)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((VV => {
          this.onEntries(VV.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const VV = performance.now();
          var GV;
          document.hidden ? (this.closeVisibleSpan(VV), this.closeWorstFrameWindow(), null === (GV = this.worst) || void 0 === GV || GV.flush()) : this.visibleSinceMs = VV
        }), {
          capture: !0
        }))
      }
      markFrame(VV) {
        this.blockingFromMs = VV, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const VV = performance.now();
        this.closeVisibleSpan(VV), this.closeWorstFrameWindow();
        const GV = this.supported ? function(VV) {
          const {
            count: GV,
            durationMs: FV,
            scriptMs: kV,
            foregroundMs: iV
          } = VV;
          return iV < 5e3 ? tM : {
            perMin: 6e4 * GV / iV,
            timeShare: Math.min(1, FV / iV),
            scriptShare: Math.min(1, kV / iV)
          }
        }(this.totals) : tM;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : VV, GV
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const VV = "inGame" === Sk.e.get("gameState");
        this.worst.closeWindow(VV && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = VV
      }
      onEntries(VV) {
        if (!document.hidden)
          for (const FV of VV) {
            var GV;
            this.totals.count++, this.totals.durationMs += FV.duration, this.totals.scriptMs += (0, OM.r)(FV), null === (GV = this.worst) || void 0 === GV || GV.onEntry(FV), FV.startTime + FV.duration > this.blockingFromMs && (this.blockingMs += FV.blockingDuration)
          }
      }
      closeVisibleSpan(VV) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += VV - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    const AM = 5e3;
    class TM {
      constructor(VV) {
        this.onProbe = VV, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(VV) {
        if (this.probedVisit = null !== VV && function(VV) {
            return "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict".indexOf(VV[VV.length - 1]) % 4 === 0
          }(VV) && !(0, cy.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var GV;
          null === (GV = this.stopWorker) || void 0 === GV || GV.call(this)
        }
      }
      startWorker() {
        let VV;
        const GV = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          VV = new Worker(GV)
        } catch (iV) {
          return URL.revokeObjectURL(GV), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", iV)
        }
        const FV = () => {
            VV.postMessage(!document.hidden)
          },
          kV = () => {
            document.removeEventListener("visibilitychange", FV), VV.terminate(), URL.revokeObjectURL(GV), this.stopWorker === kV && (this.stopWorker = null)
          };
        this.stopWorker = kV, VV.onerror = VV => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", VV.message), kV()
        }, VV.onmessage = FV => {
          if ("number" === typeof FV.data) return URL.revokeObjectURL(GV), void(this.workerClockOffsetMs = FV.data - performance.timeOrigin);
          const [kV, iV] = FV.data;
          VV.postMessage(kV);
          for (let VV = 0; VV < iV.length; VV += 2) {
            const GV = iV[VV + 1];
            this.onProbe(iV[VV] + this.workerClockOffsetMs, GV - this.baselineRoundTripMs(GV))
          }
        }, document.addEventListener("visibilitychange", FV), FV()
      }
      baselineRoundTripMs(VV) {
        const GV = performance.now();
        if (GV >= this.bucketEndsAtMs) {
          const VV = 6,
            FV = Math.min(VV, Math.floor((GV - this.bucketEndsAtMs) / AM) + 1);
          for (let GV = 0; GV < FV; GV++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - VV), this.bucketEndsAtMs = GV + AM
        }
        const FV = this.recentFastestMs.length - 1;
        return this.recentFastestMs[FV] = Math.min(this.recentFastestMs[FV], VV), Math.min(...this.recentFastestMs)
      }
    }
    const cM = 4096;
    class pM {
      constructor() {
        this.spanEndMs = new Float64Array(cM), this.spanCounted = new Uint8Array(cM), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(VV, GV) {
        this.spanCount === cM && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const FV = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[FV] = VV, this.spanCounted[FV] = GV ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < VV - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const kV = this.pending;
        this.pending = this.spare, this.spare = kV;
        for (let iV = 0; iV < kV.length; iV += 2) this.onProbe(kV[iV], kV[iV + 1]);
        kV.length = 0
      }
      onProbe(VV, GV) {
        const FV = this.spanCount;
        if (0 === FV || VV > this.spanEnd(FV - 1)) return this.pending.push(VV, GV), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let kV = FV - 1;
        for (; kV > 0 && this.spanEnd(kV - 1) >= VV;) kV--;
        0 !== kV && 0 !== this.spanCounted[this.spanHead + kV & 4095] && (this.probes.push([this.spanEnd(kV) - this.spanEnd(kV - 1), GV > 1]), this.delaySumMs += GV)
      }
      spanEnd(VV) {
        return this.spanEndMs[this.spanHead + VV & 4095]
      }
      snapshotAndReset(VV, GV) {
        const {
          probes: FV
        } = this, kV = VV && FV.length >= 50, iV = {
          busyShare: kV ? aM(FV) : null,
          meanDelayMs: kV ? this.delaySumMs / FV.length : null,
          slowFrames: kV ? BM(FV, GV) : null
        };
        return FV.length = 0, this.delaySumMs = 0, iV
      }
    }

    function aM(VV) {
      return VV.filter((VV => {
        let [, GV] = VV;
        return GV
      })).length / VV.length
    }

    function BM(VV, GV) {
      const FV = VV.filter((VV => {
          let [FV] = VV;
          return FV >= 1.5 * GV
        })),
        kV = FV.length >= 20 ? FV : VV;
      let iV = 0;
      for (const [fV] of kV) iV += 1 / fV;
      const lV = kV.length / iV;
      return {
        busyMs: aM(kV) * lV,
        frameMs: lV
      }
    }
    var mM = FV(1257);
    const DM = {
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
      gpuPassMs: null,
      gpuSubmitToDoneMs: null
    };
    class CM {
      constructor(VV) {
        this.minFrameIntervals = VV, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.longAnimationFrameTracker = new qM, this.busyShare = new pM, this.busyProbe = new TM(((VV, GV) => {
          this.busyShare.onProbe(VV, GV)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(VV, GV) {
        this.gpuSource = VV, this.longAnimationFrameTracker.start(GV), this.busyProbe.followVisit((0, mM.peekVisitSessionId)()), this.stopFollowingVisits = (0, mM.onVisitStarted)((VV => {
          this.busyProbe.followVisit(VV)
        }))
      }
      stop() {
        var VV;
        null === (VV = this.stopFollowingVisits) || void 0 === VV || VV.call(this), this.busyProbe.followVisit(null)
      }
      Jw(VV) {
        this.tickMsSum += VV
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(VV, GV, FV) {
        const kV = null !== GV && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(VV, kV), kV && (this.frameTimeSumMs += GV, this.frameTimeCount++, GV > 50 && (this.framesOver50ms++, GV > 100 && this.framesOver100ms++)), FV && this.foregroundFrames++
      }
      reset() {
        var VV;
        null === (VV = this.gpuSource) || void 0 === VV || VV.reset()
      }
      snapshotAndReset(VV, GV) {
        var FV, kV, iV;
        const lV = this.frameTimeCount >= this.minFrameIntervals,
          fV = lV ? this.frameTimeSumMs / this.frameTimeCount : null,
          KV = VV => lV && this.frameTimeSumMs >= 5e3 ? 6e4 * VV / this.frameTimeSumMs : null,
          yV = this.longAnimationFrameTracker.snapshotAndReset(),
          IV = this.busyShare.snapshotAndReset(this.busyProbe.running, RM(VV)),
          dV = null === (FV = this.gpuSource) || void 0 === FV ? void 0 : FV.snapshotAndReset(),
          XV = {
            frameMs: fV,
            tickMs: lV ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? wM({
              frameMs: fV,
              refreshHz: VV,
              windowRefreshHz: GV,
              slowFrames: IV.slowFrames
            }) : null,
            mainBusyShare: IV.busyShare,
            mainProbeDelayMs: IV.meanDelayMs,
            longAnimationFramesPerMin: yV.perMin,
            longAnimationFrameTimeShare: yV.timeShare,
            longAnimationFrameScriptShare: yV.scriptShare,
            framesOver50msPerMin: KV(this.framesOver50ms),
            framesOver100msPerMin: KV(this.framesOver100ms),
            gpuPassMs: null !== (kV = null === dV || void 0 === dV ? void 0 : dV.passMs) && void 0 !== kV ? kV : null,
            gpuSubmitToDoneMs: null !== (iV = null === dV || void 0 === dV ? void 0 : dV.submitToDoneMs) && void 0 !== iV ? iV : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, XV
      }
    }
    class UM {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JM;
        this.onChange = VV, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(VV, GV) {
        -1 === this.firstFrameMs && (this.firstFrameMs = VV - GV), this.framesMs += GV
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(VV, GV, FV, kV) {
        const {
          firstFrameMs: iV,
          framesMs: lV
        } = this, fV = null === FV ? null : FV + .5 * (null !== kV && void 0 !== kV ? kV : 0);
        this.discardWindow(), null === VV || lV < 5e3 || !this.countsTowardChange(VV, GV, fV) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = iV), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(VV, GV, FV) {
        return this.dropped ? VV >= 48 : 30 === VV && null !== GV && GV >= 48 && null !== FV && FV < 12.5
      }
    }

    function JM(VV) {
      yV.i.wX("refreshRateChange", VV)
    }
    class EM {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new CM(30), this.refreshDrops = new UM
      }
      get started() {
        return null !== this.paused
      }
      start(VV, GV, FV) {
        this.paused = VV, this.limiterTelemetry.start(GV, FV)
      }
      onAnimationFrame(VV) {
        if (this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const GV = VV - this.prevAnimationFrameMs;
            if (GV < 1.5 || GV > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(GV, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(VV, GV), this.prevAnimationFrameIntervalMs = GV
          }
          this.prevAnimationFrameMs = VV
        } else this.discardRefreshWindow()
      }
      onFrameStart(VV) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(VV, null, !1), void this.resetRenderTickChain();
        const GV = VV - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(VV, -1 !== this.prevRenderTickBeginMs && GV <= 400 ? GV : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const GV = VV - this.prevRenderTickBeginMs;
          GV >= 1.5 && GV <= 400 && (this.frameIntervalSumMs += GV, this.frameIntervalSumSqMs += GV * GV, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = VV, this.renderTickStartMs = VV
      }
      onFrameEnd(VV) {
        this.onFrameCpu(VV - this.renderTickStartMs)
      }
      onFrameCpu(VV) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, VV >= 0 && VV < 100 ? (this.cpuFrameMsSum += VV, this.cpuFrameMsCount++) : VV >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      Jw(VV) {
        this.isSampling() && this.limiterTelemetry.Jw(VV)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var VV;
        const GV = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let FV = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (FV = function(VV) {
          const GV = Math.max(3, Math.floor(.1 * (VV.length - 1))),
            FV = uM(1e3 / VV[GV]),
            kV = function(VV) {
              const GV = 3,
                FV = 1.1 * VV[GV];
              let kV = GV + 1;
              for (; kV < VV.length && VV[kV] <= FV;) kV++;
              return VV[GV + Math.floor((kV - 1 - GV) / 2)]
            }(VV),
            iV = uM(1e3 / kV);
          if (iV <= FV) return FV;
          const lV = VV.every((VV => Number.isInteger(VV)));
          return function(VV, GV) {
            const FV = Math.max(.1 * GV, 1);
            let kV = 0;
            for (const iV of VV) {
              const VV = Math.max(1, Math.round(iV / GV));
              Math.abs(iV - VV * GV) <= FV && kV++
            }
            return kV / VV.length
          }(VV, lV ? 1e3 / iV : kV) >= .9 ? iV : FV
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let kV = null,
          iV = null;
        if (this.frameIntervalCount >= 30 && (kV = this.frameIntervalSumMs / this.frameIntervalCount, kV > 0)) {
          const VV = kV * kV,
            GV = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - VV);
          iV = Math.sqrt(GV) / kV
        }
        var lV;
        null !== FV && this.refreshRateVoteCounts.set(FV, (null !== (lV = this.refreshRateVoteCounts.get(FV)) && void 0 !== lV ? lV : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const fV = null === FV ? null : this.latchedRefreshHz;
        let KV = null;
        if (null !== fV && null !== kV && null !== GV) {
          1e3 / kV < .85 * fV && (KV = Math.min(1, Math.max(0, GV / kV)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const yV = this.limiterTelemetry.snapshotAndReset(null !== (VV = this.latchedRefreshHz) && void 0 !== VV ? VV : this.provisionalRefreshHz(), FV);
        return this.refreshDrops.onWindow(FV, this.latchedRefreshHz, GV, yV.tickMs), {
          cpuFrameMs: GV,
          refreshHz: fV,
          cpuBottleneck: KV,
          frameIntervalCv: iV,
          ...yV
        }
      }
      provisionalRefreshHz() {
        let VV = null,
          GV = 2;
        for (const [FV, kV] of this.refreshRateVoteCounts) kV > GV && (VV = FV, GV = kV);
        return VV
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
        let VV = 0;
        for (const FV of this.refreshRateVoteCounts.values()) VV += FV;
        if (VV < 20) return this.latchedRefreshHz;
        let GV = this.latchedRefreshHz;
        for (const [FV, kV] of this.refreshRateVoteCounts) {
          kV >= 5 && kV >= .05 * VV && (null === GV || FV > GV) && (GV = FV)
        }
        return GV
      }
    }

    function uM(VV) {
      let GV = MM.d[0],
        FV = Math.abs(VV - GV);
      for (const kV of MM.d) {
        const iV = Math.abs(VV - kV);
        iV < FV && (GV = kV, FV = iV)
      }
      return GV
    }
    var rM = FV(5790),
      ZM = FV(5802),
      WM = FV(1841);
    class vM {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, ey.o)(uf.I, (VV => {
          this.onReply((0, Ry.h)(uf.I, VV), performance.now())
        }))
      }
      onFrame(VV, GV) {
        null === this.id ? this.id = VV : VV !== this.id && (this.id = VV, this.sentMs = document.hidden ? null : GV)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(VV, GV) {
        VV === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(GV - this.sentMs), (0, WM.k)(this.roundTripMs, GV), this.sentMs = null)
      }
      take() {
        const VV = this.roundTripMs;
        return this.roundTripMs = null, VV
      }
      stop() {
        this.stopReplies()
      }
    }
    var SM = FV(39176);
    class PM {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(VV, GV, FV, kV) {
        const iV = VV - this.sampled >>> 0,
          lV = GV - this.timed >>> 0,
          fV = FV - this.frameUs >>> 0,
          KV = this.primed;
        return this.sampled = VV, this.timed = GV, this.frameUs = FV, this.primed = !0, !(!KV || iV > SM.g || lV > SM.g) && (kV && fV <= lV * SM.f && (this.windowTimed += lV, this.windowUs += fV), kV && iV > 0)
      }
      reset() {}
      snapshotAndReset() {
        const VV = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: VV,
          submitToDoneMs: null
        }
      }
    }
    const HM = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class nM {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(VV, GV) {
        const FV = Math.min(4096, this.count + GV);
        this.samples.fill(VV, this.count, FV), this.count = FV
      }
      clear() {
        this.count = 0
      }
      take() {
        const VV = this.count;
        if (this.count = 0, VV < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const GV = this.samples.subarray(0, VV).sort(),
          FV = FV => GV[Math.min(VV - 1, Math.floor(FV * VV))];
        return {
          lagP50Ms: FV(.5),
          lagP90Ms: FV(.9)
        }
      }
    }
    class xM {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(VV) {
        "held" === VV ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const VV = this.held + this.drawn,
          GV = VV >= 60 ? this.held / VV : null;
        return this.clear(), GV
      }
    }
    class sM {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new nM, this.frames = new xM
      }
      onFrame(VV, GV, FV) {
        const kV = VV.headerWord(yf.S.Pacing),
          iV = VV.headerWord(yf.S.PacingLagUs),
          lV = (kV >>> yf.ib.LagsShift) - (this.word >>> yf.ib.LagsShift) & yf.ib.CountMask,
          fV = lV > 0 ? (iV - this.lagUs >>> 0) / lV / 1e3 : 0,
          KV = this.primed && lV <= 64 && fV <= 6e4;
        this.word = kV, this.lagUs = iV, this.primed = !0, GV && this.atDefault() && (KV && lV > 0 && this.lags.add(fV, lV), "paced" === FV ? this.frames.add("held") : "drawn" === FV && this.frames.add("drawn"))
      }
      onPeekHeld(VV) {
        VV && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & yf.ib.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(VV) {
        return VV ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), HM)
      }
    }
    var NM = FV(54027);
    const zM = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class bM {
      constructor(VV) {
        this.source = VV, this.now = {
          results: 0,
          workerMs: 0,
          tX: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          tX: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(VV, GV) {
        if (!this.source(this.now)) return this.beforeMs = -1, zM;
        const {
          now: FV,
          before: kV
        } = this, iV = VV - this.beforeMs, lV = this.beforeMs < 0;
        if (this.before = FV, this.now = kV, this.beforeMs = VV, this.generated ||= FV.results > 0, lV || iV <= 0 || !GV || !this.generated) return zM;
        const fV = VV => 6e4 * VV / iV,
          KV = (0, NM.e)(FV.tX, kV.tX),
          yV = (0, NM.e)(FV.replaced, kV.replaced),
          IV = KV + yV > 0;
        return {
          busyness: Math.min(1, (0, NM.e)(FV.workerMs, kV.workerMs) / iV),
          tasksPerMin: fV((0, NM.e)(FV.results, kV.results)),
          keptPerMin: IV ? fV(KV) : null,
          replacedPerMin: IV ? fV(yV) : null
        }
      }
    }
    var hM = FV(44150);
    class QM {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = VV, this.stalled = GV, this.lastBlockingLinkRead = FV, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new hM.e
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
      drawn(VV) {
        this.endGap(VV, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(VV) {
        this.lastDrawnMs >= 0 && this.endGap(VV, !0, !1), this.reset()
      }
      endGap(VV, GV) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const FV = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          kV = this.lastDrawnMs < 0 ? 0 : VV - this.lastDrawnMs;
        this.lastDrawnMs = VV, GV && this.firstDrawnMs < 0 && (this.firstDrawnMs = VV);
        const iV = !this.stallPending && kV > 5e3,
          lV = this.firstDrawnMs >= 0 && VV - this.firstDrawnMs <= 3e4,
          fV = iV ? this.gap.words(GV, VV, this.lastBlockingLinkRead(VV), lV) : "",
          KV = iV ? this.gap.seenTimers(VV) : null;
        this.gap.restart(VV), this.stallPending || (null !== KV ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(kV, FV.blockingSinceMark(), fV, KV)
        }), 0)) : FV.markFrame(VV))
      }
      stop() {
        this.gap.stop()
      }
    }
    var VL = FV(54032);
    class GL {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = VV => {
          this.cancel = null;
          const GV = !0 === VV.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let FV = !1;
          for (; this.steps.length > 0 && (VV.timeRemaining() >= 4 || !FV && GV) && (this.runStep(), FV = !0, (0, Fi.c)()););
          FV && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(VV) {
        this.drain(), this.steps = VV, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (VV) {
          queueMicrotask((() => {
            throw VV
          }))
        }
      }
      runStep() {
        const VV = this.steps,
          GV = VV.shift();
        if (void 0 !== GV) try {
          GV() || this.steps !== VV || VV.unshift(GV)
        } catch (FV) {
          throw this.steps = [], FV
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let VV = !1;
          const GV = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            FV = (0, Fi.d)((GV => {
              VV = !0, this.onIdle(GV)
            }), {
              timeoutMs: GV
            });
          VV || (this.cancel = FV)
        }
      }
      unschedule() {
        var VV;
        null === (VV = this.cancel) || void 0 === VV || VV.call(this), this.cancel = null
      }
    }
    var FL = FV(2208),
      kL = FV(1035),
      iL = FV(7854),
      lL = FV(44304);
    const fL = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class KL {
      constructor(VV) {
        this.deps = VV, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = VV.startedHiddenAtMs, this.hiddenFromStart = VV.startedHiddenAtMs >= 0
      }
      visibilityChanged(VV, GV) {
        if (VV) return this.end(GV, !0), this.hiddenAtMs = GV, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const FV = GV - this.hiddenAtMs,
          kV = this.hiddenFromStart,
          iV = kV ? lL.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(GV);
        const lV = this.deps.menuOpen(),
          fV = lV && !this.menuSeen;
        this.menuSeen ||= lV, !this.deps.sampled || FV < 1e3 || this.sent >= 5 || (this.show = {
          showMs: GV,
          hiddenMs: FV,
          showIndex: this.shows,
          hideCause: iV,
          startedHidden: kV,
          menuOpen: lV,
          firstMenuShow: fV,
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
      animationFrame(VV) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const GV = this.show;
        if (null !== GV) {
          if (GV.firstRafMs < 0) GV.firstRafMs = VV;
          else {
            const FV = VV - GV.lastRafMs;
            GV.firstGapMs < 0 && (GV.firstGapMs = FV), GV.longestGapMs = Math.max(GV.longestGapMs, FV)
          }
          GV.lastRafMs = VV, VV - GV.showMs >= 2e3 && this.end(VV, !1)
        }
      }
      frameRan(VV, GV) {
        const FV = this.show;
        null !== FV && ("skipped" === GV ? FV.frameSkipped = !0 : (0, iL.c)(GV) && FV.coreRenderUs < 0 && (FV.coreRenderUs = VV.headerWord(yf.S.RenderUs)))
      }
      stop() {
        var VV, GV;
        null === (VV = this.show) || void 0 === VV || null === (GV = VV.longFrames) || void 0 === GV || GV.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(VV, GV) {
        const FV = this.show;
        if (null === FV) return;
        this.show = null, this.sent++;
        const kV = {
          hidden_ms: Math.round(FV.hiddenMs),
          window_ms: Math.round(VV - FV.showMs),
          show_index: FV.showIndex
        };
        Number.isNaN(FV.hideCause.blurToHideMs) || (kV.blur_to_hide_ms = Math.round(FV.hideCause.blurToHideMs)), Number.isNaN(FV.hideCause.lockLossToHideMs) || (kV.lock_loss_to_hide_ms = Math.round(FV.hideCause.lockLossToHideMs)), FV.firstRafMs >= 0 && (kV.show_to_first_raf_ms = Math.round(Math.max(0, FV.firstRafMs - FV.showMs))), FV.firstGapMs >= 0 && (kV.first_gap_ms = Math.round(FV.firstGapMs), kV.longest_gap_2s_ms = Math.round(FV.longestGapMs)), null !== FV.longFrames && (kV.loaf_blocking_2s_ms = Math.round(FV.longFrames.blockingBetween(FV.showMs, Math.min(VV, FV.showMs + 2e3))), FV.longFrames.stop()), FV.coreRenderUs >= 0 && (kV.core_render_us = FV.coreRenderUs), this.deps.send({
          values: kV,
          context: {
            client: "wasm",
            renderer: fL[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== FV.lossesAtShow),
            frame_skipped: String(FV.frameSkipped),
            menu_open_at_show: String(FV.menuOpen),
            first_menu_show_this_page: String(FV.firstMenuShow),
            in_game: String(FV.inGame),
            rehid: String(GV),
            started_hidden: String(FV.startedHidden),
            hide_reason: FV.hideCause.reason
          }
        })
      }
    }

    function yL() {
      var VV, GV;
      if ("undefined" === typeof PerformanceObserver || null === (VV = null === (GV = PerformanceObserver.supportedEntryTypes) || void 0 === GV ? void 0 : GV.includes("long-animation-frame")) || void 0 === VV || !VV) return null;
      const FV = [],
        kV = VV => {
          FV.push(...VV)
        },
        iV = new PerformanceObserver((VV => {
          kV(VV.getEntries())
        }));
      return iV.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(VV, GV) {
          kV(iV.takeRecords());
          let lV = 0;
          for (const kV of FV) kV.startTime + kV.duration > VV && kV.startTime < GV && (lV += kV.blockingDuration);
          return lV
        },
        stop() {
          iV.disconnect()
        }
      }
    }
    var IL = FV(39179),
      dL = FV(44142);
    var XL = FV(6033),
      ML = FV(3940),
      LL = FV(846),
      jL = FV(931),
      RL = FV(983),
      eL = FV(989),
      gL = FV(6862),
      YL = FV(6837),
      wL = FV(813),
      oL = FV(5877),
      OL = FV(7327),
      tL = FV(42096),
      qL = FV(5795),
      AL = FV(41919),
      TL = FV(41866),
      cL = FV(39167);
    const pL = {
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
    class aL {
      constructor(VV) {
        this.update = VV, this.data = {}, this.fields = (BL ??= (0, ML.d)(), BL), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, gL.e)({
          refreshHz: VV.frame.refreshHz,
          msaa: VV.shell.msaa(),
          autoMsaaOff: (0, cL.e)()
        })
      }
      step(VV) {
        const GV = Math.min(this.fields.length, this.next + VV);
        for (; this.next < GV; this.next++) {
          const VV = this.fields[this.next].name;
          this.data[VV] = mL(VV, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let BL = null;

    function mL(VV, GV, FV) {
      var kV, iV, lV, fV, KV;
      const {
        shell: yV,
        frame: IV,
        pacing: dV,
        fps: XV,
        initialFps: MV,
        lightFailures: LV,
        colyseusPing: jV,
        page: RV,
        spotDrawn: eV,
        worn: gV,
        worldgen: YV
      } = GV, {
        canvas: wV
      } = yV;
      let oV;
      if ((0, LL.Tb)(VV)) oV = (0, rM.c)(VV);
      else if ((0, rM.g)(VV)) oV = RV[VV];
      else if ((0, gL.h)(VV)) oV = FV[VV];
      else switch (VV) {
        case "fps":
          oV = XV;
          break;
        case "Dy":
          oV = MV;
          break;
        case "uy":
          oV = (0, bX.A)((0, dL.f)().n);
          break;
        case "Zy":
          oV = Math.max(wV.width, wV.height);
          break;
        case "Wy":
          oV = Math.min(wV.width, wV.height);
          break;
        case "vy":
          oV = navigator.hardwareConcurrency || null;
          break;
        case "Sy":
          oV = (0, ty.getWebGpuSupported)();
          break;
        case "Py":
          oV = null === yV.fallbackReason ? null : pL[yV.fallbackReason];
          break;
        case "Hy":
          oV = IV.cpuFrameMs;
          break;
        case "ny":
          oV = IV.refreshHz;
          break;
        case "xy":
          oV = IV.cpuBottleneck;
          break;
        case "Ny":
          oV = IV.frameIntervalCv;
          break;
        case "zy":
          oV = IV.frameMs;
          break;
        case "hy":
          oV = IV.tickMs;
          break;
        case "iI":
          oV = IV.mainBusyShare;
          break;
        case "lI":
          oV = IV.mainProbeDelayMs;
          break;
        case "Qy":
          oV = IV.longAnimationFramesPerMin;
          break;
        case "VI":
          oV = IV.longAnimationFrameTimeShare;
          break;
        case "GI":
          oV = IV.longAnimationFrameScriptShare;
          break;
        case "FI":
          oV = IV.framesOver50msPerMin;
          break;
        case "kI":
          oV = IV.framesOver100msPerMin;
          break;
        case "fI":
          oV = IV.gpuPassMs;
          break;
        case "KI":
          oV = IV.gpuSubmitToDoneMs;
          break;
        case "yI":
          oV = dV.lagP50Ms;
          break;
        case "II":
          oV = dV.lagP90Ms;
          break;
        case "dI":
          oV = dV.heldShare;
          break;
        case "tI":
          oV = (0, MM.i)(LV);
          break;
        case "Ey":
          oV = jV;
          break;
        case "XI":
        case "MI":
        case "LI":
        case "jI":
        case "RI":
        case "eI":
        case "gI":
        case "YI":
        case "wI":
        case "oI":
        case "OI":
        case "pI":
        case "aI":
          oV = null;
          break;
        case "qI":
          oV = YV.busyness;
          break;
        case "AI":
          oV = YV.tasksPerMin;
          break;
        case "TI":
          oV = YV.keptPerMin;
          break;
        case "cI":
          oV = YV.replacedPerMin;
          break;
        case "BI":
          oV = gV.wearers;
          break;
        case "zI":
          oV = (0, ty.getPlatformType)();
          break;
        case "bI":
          oV = (0, ty.getGpuVendor)();
          break;
        case "hI":
          oV = AL.b[yV.backend];
          break;
        case "QI":
          oV = (0, wL.b)();
          break;
        case "Vd":
          oV = (0, ty.getOperatingSystem)();
          break;
        case "Gd":
          oV = (0, ty.getTrafficSource)();
          break;
        case "Fd":
          oV = null !== (kV = Sk.e.get("gameEntrySource")) && void 0 !== kV ? kV : jL.h;
          break;
        case "kd":
          oV = null !== (iV = IV.frameLimiter) && void 0 !== iV ? iV : jL.h;
          break;
        case "ld":
          oV = (0, RL.g)();
          break;
        case "fd":
          oV = null !== (lV = (0, eL.h)()) && void 0 !== lV ? lV : jL.h;
          break;
        case "Kd":
          oV = (0, RL.d)(wV.width, wV.height);
          break;
        case "yd":
          oV = (0, ML.h)(-(new Date).getTimezoneOffset());
          break;
        case "ed":
          oV = null !== (fV = yV.fallbackReason) && void 0 !== fV ? fV : jL.h;
          break;
        case "wd":
          oV = "ready";
          break;
        case "od":
          oV = (0, ty.getSoftwareRenderer)();
          break;
        case "dd":
          oV = (0, oL.e)();
          break;
        case "Xd":
          oV = (0, OL.e)().replayState;
          break;
        case "Md":
          oV = (0, OL.e)().replaySelection;
          break;
        case "Ld":
          oV = null !== yV.shaderPackReach() ? "true" : "false";
          break;
        case "jd":
          oV = tL.shaderPackPage.presetLabel(null !== yV.shaderPackReach());
          break;
        case "Rd": {
          const VV = yV.shaderPackImpl();
          oV = null === VV ? "none" : (0, TL.k)(VV, eV);
          break
        }
        case "Od":
          oV = null !== (KV = yV.shaderPackReach()) && void 0 !== KV && KV.sceneDepth ? "true" : "false";
          break;
        case "qd": {
          const VV = yV.shaderPackReach();
          oV = null !== VV && void 0 !== VV && VV.sunShadow ? "all" : null !== VV && void 0 !== VV && VV.airShadow ? "air" : "none";
          break
        }
        case "Ad":
          oV = (0, qL.c)();
          break;
        case "Td":
          oV = kL.I;
          break;
        case "Ed":
          oV = (0, rM.i)();
          break;
        case "ud":
          oV = YL.e;
          break;
        case "rd":
          oV = gV.shownBand;
          break;
        case "Zd":
          oV = gV.nearBand;
          break;
        case "Id": {
          const VV = yV.pH();
          oV = null === VV ? jL.h : String(VV);
          break
        }
        case "gd":
        case "Yd":
          oV = jL.h;
          break;
        default:
          throw new Error(`Unhandled field name: ${VV}`)
      }
      if (void 0 === oV) throw new Error(`Metric ${VV} has no value`);
      return oV
    }

    function DL(VV) {
      return new CL(VV)
    }
    class CL {
      constructor(VV) {
        var GV, kV, iV;
        this.shell = VV, this.tracker = new EM, this.gpu = new PM, this.pacing = new sM, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new GL, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new vM, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new QM(this.tracker, ((VV, GV, FV, kV) => {
          this.shell.mainStalled(VV, GV, FV, kV)
        }), (VV => this.shell.DH(VV))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = VV => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, VV.timeStamp), document.hidden && (this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.onPageHide = () => {
          this.sending.drain()
        }, this.showFrames = function(VV) {
          const GV = oM.thisPageLoadSampled;
          let FV = 0;
          GV && "webgpu" !== VV.backend && VV.canvas.addEventListener("webglcontextlost", (() => {
            FV++
          }));
          const kV = new lL.b,
            iV = new KL({
              sampled: GV,
              backend: VV.backend,
              menuOpen: FL.n,
              inGame: () => VV.inGame(),
              renderLosses: () => FV + kL.K.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: yL,
              hideCauses: kV,
              send: VV => {
                let {
                  values: GV,
                  context: FV
                } = VV;
                (0, oM.logClientMeasurement)("tab_show_frames", GV, FV)
              }
            });
          return GV && kV.listen(), iV
        }(VV), this.worldgen = new bM(VV.readWorldgenCounts), (0, IL.e)(VV.backend, VV.canvas, VV.adapterVendor), this.tracker.start((() => !VV.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), GV = "wasm", kV = () => {
          const {
            n: GV,
            sampleCount: FV
          } = (0, dL.f)();
          return `${VV.backend}, quality steps aim at up to ${XL.c.target.maxFps} fps, pixel n ${GV}, msaa ${FV}`
        }, iV = GV => {
          GV.setLoadCounts(VV.readLoadCounts), this.frameDebug = GV
        }, (0, Yi.o)("frame") && FV.e(44).then((() => FV(65237))).then((VV => {
          let {
            startFrameDebug: FV
          } = VV;
          iV(FV(GV, kV()))
        }), (VV => {
          console.error("[debug:frame] the frame topic didn't load", VV)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(VV) {
        var GV;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(VV), this.tracker.onAnimationFrame(VV), null === (GV = this.frameDebug) || void 0 === GV || GV.animationFrame()
      }
      sendsWent(VV, GV, FV) {
        this.ping.onFrame(VV.headerWord(yf.S.PingSent), GV), this.sendsStartMs = GV, this.sendsEndMs = FV
      }
      frameRan(VV, GV, FV, kV) {
        var iV;
        this.ping.onFrame(VV.headerWord(yf.S.PingSent), FV);
        const lV = this.tracker;
        this.pacing.onFrame(VV, lV.isSampling(), kV);
        const fV = VV.headerWord(yf.S.TickUs) / 1e3 + (0, Yf.F)();
        var KV;
        (lV.Jw(fV), this.showFrames.frameRan(VV, kV), null === (iV = this.frameDebug) || void 0 === iV || iV.wasmFrame(VV, GV, FV, kV, lV.isSampling(), fV), null !== this.game) && (null === (KV = this.frameDebug) || void 0 === KV || KV.inGame());
        const yV = this.sendsStartMs >= GV ? this.sendsEndMs - this.sendsStartMs : 0,
          IV = Math.max(0, FV - GV - fV - yV);
        if ("drawn" !== kV) return void("paced" === kV ? (this.pacedCpuMs += IV, this.mainStall.paced()) : "skipped" === kV && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(GV), lV.onFrameStart(GV);
        this.gpu.onFrame(VV.headerWord(yf.S.GpuSampled), VV.headerWord(yf.S.GpuTimed), VV.headerWord(yf.S.GpuFrameUs), lV.isSampling()) && lV.onGpuSampleStarted(), lV.onFrameCpu(IV + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(GV)
      }
      framePaced() {
        var VV;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (VV = this.frameDebug) || void 0 === VV || VV.wasmPeekPaced(this.tracker.isSampling())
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
        const VV = this.shell.joinedGame();
        if (VV !== this.game) {
          const FV = null === this.game;
          var GV;
          if (this.game = VV, null !== VV) null === (GV = this.frameDebug) || void 0 === GV || GV.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, FV ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== VV
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(VV) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = VV
        }
        this.fpsFrames++;
        const GV = VV - this.fpsSpanStartMs;
        if (!(GV < ZM.e)) {
          if (!document.hidden) {
            const FV = 1e3 * this.fpsFrames / GV;
            this.firstSpanFps ??= FV, this.initialFps = this.firstSpanFps, this.fpsOverTime = FV, (0, WM.g)({
              fps: FV,
              startMs: this.fpsSpanStartMs,
              endMs: VV
            })
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = VV
        }
      }
      flush() {
        this.sending.drain();
        const VV = this.followGame(),
          {
            cpuFrameMs: GV,
            refreshHz: FV,
            cpuBottleneck: kV,
            frameIntervalCv: iV,
            ...lV
          } = this.tracker.snapshotAndReset(),
          fV = this.shell.inGame(),
          KV = fV && this.inGameAtLastFlush,
          yV = KV ? lV : function(VV) {
            let {
              frameLimiter: GV
            } = VV;
            return {
              ...DM,
              frameLimiter: null === GV ? null : "unknown"
            }
          }(lV),
          IV = this.pacing.snapshotAndReset(KV),
          dV = (0, VL.k)();
        this.inGameAtLastFlush = fV;
        const XV = this.shell.canSend(),
          MV = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && XV);
        this.ranSinceFlush = !document.hidden && XV, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const LV = this.shell.shaderPackSpotFrames(),
          jV = this.spotFramesAtLastFlush,
          RV = null !== LV && null !== jV && LV !== jV && LV > 0;
        if (this.spotFramesAtLastFlush = LV, !VV || !XV) return;
        const eV = performance.now(),
          gV = (0, rM.s)((0, rM.p)(eV), this.unsentPage),
          wV = new aL({
            shell: this.shell,
            frame: {
              cpuFrameMs: GV,
              refreshHz: FV,
              cpuBottleneck: kV,
              frameIntervalCv: iV,
              ...yV
            },
            pacing: IV,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: gV,
            spotDrawn: RV,
            worn: dV,
            worldgen: MV
          }),
          oV = this.game;
        let OV = null,
          tV = !1;
        this.sending.start([() => wV.step(40), () => (OV = function(VV) {
          const GV = (0, TF.i)((0, Kl.i)(VV)),
            FV = new Uint8Array(YV.Od.BYTES + GV.length);
          return new DataView(FV.buffer).setUint16(0, Kl.e.AnalyticsUpdate, !0), FV.set(GV, YV.Od.BYTES), FV
        }(wV.data), !0), () => (tV = null !== OV && this.send(oV, gV, OV), !0), () => (tV && (0, rM.o)(wV.data, "wasm", eV), !0)]), document.hidden && this.sending.drain()
      }
      send(VV, GV, FV) {
        return this.shell.joinedGame() === VV && this.shell.canSend() ? function(VV, GV, FV) {
          return (0, ll.e)(), VV(YV.n.Send, GV, FV)
        }(this.shell.writeCmd, eV.Bd, FV) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, MM.h), !0) : (this.unsentPage = GV, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = GV, !1)
      }
    }
    var UL = FV(60),
      JL = FV(1909),
      EL = FV(1930),
      uL = FV(1274),
      rL = FV(862),
      ZL = FV(42346),
      WL = FV(7735);
    const vL = new Set(["forward", "backward", "left", "right"].flatMap((VV => UL.i[VV]))),
      SL = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class PL {
      constructor(VV) {
        this.deps = VV, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(VV, GV, FV) {
        const kV = HL(VV, GV);
        !this.reported && null !== kV && this.deps.inTouchLayout() && (this.held.add(kV), this.keys.add(`${VV||"none"}/${GV}`), this.since ??= FV)
      }
      keyUp(VV, GV) {
        const FV = HL(VV, GV);
        null !== FV && this.held.delete(FV), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(VV) {
        if (this.reported || null === this.since) return;
        const GV = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === GV) return void this.releaseAll();
        if (VV - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, GV)), this.padInHold ||= this.deps.padActive(), VV - this.since < 1500) return;
        const FV = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, FV || this.stillHolds++, (FV || this.stillHolds >= 3) && (this.reported = !0, this.deps.report({
          moved: FV,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (FV ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function HL(VV, GV) {
      if ("" !== VV) return vL.has(VV) ? VV : null;
      const FV = GV.toLowerCase();
      return SL.has(FV) ? FV : null
    }

    function nL() {
      const VV = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((VV => VV ? [VV.id.slice(0, 60)] : []));
      return VV.length > 0 ? VV.join(" | ") : "none"
    }

    function xL(VV) {
      const GV = VV.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, oM.logClientLineFromEveryPage)(GV, {
        ...(0, uL.c)(),
        client: "wasm",
        keys: VV.keys.slice(0, 120),
        holds: String(VV.holds),
        max_speed: VV.maxSpeed.toFixed(2),
        active_device: Sk.e.get("activeInputDevice"),
        pads: nL().slice(0, 160),
        pad_holds: String(VV.padHolds),
        focused: String(document.hasFocus()),
        site: rL.siteUsed,
        mobile: String((0, ty.isMobile)()),
        QI: (0, wL.b)(),
        android: String((0, EL.c)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, EL.h)(navigator.userAgent))
      })
    }

    function sL(VV) {
      const GV = new PL({
        speed: () => function(VV) {
          if (null === VV || void 0 === VV || !VV.isCoreRunning || !VV.localPlayerAlive()) return null;
          const GV = VV.api.apiView;
          return Math.hypot(YV.w.localVel(GV, 0, 0), YV.w.localVel(GV, 0, 2))
        }(VV()),
        inTouchLayout: () => Sk.e.get("isTouchScreen") && "inGame" === Sk.e.get("gameState") && !(0, FL.n)(),
        joystickPushed: ZL.h,
        padActive: JL.k,
        report: xL
      });
      let FV = 0;
      const kV = () => {
          window.clearInterval(FV), FV = 0
        },
        iV = VV => {
          VV.repeat || (0, WL.i)(VV.target) || (GV.keyDown(VV.code, VV.key, performance.now()), GV.timing && 0 === FV && (FV = window.setInterval((() => {
            GV.sample(performance.now()), GV.done ? KV() : GV.timing || kV()
          }), 100)))
        },
        lV = VV => {
          GV.keyUp(VV.code, VV.key)
        },
        fV = () => {
          GV.releaseAll()
        };
      window.addEventListener("keydown", iV, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", lV, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", fV);
      const KV = () => {
        kV(), window.removeEventListener("keydown", iV, {
          capture: !0
        }), window.removeEventListener("keyup", lV, {
          capture: !0
        }), window.removeEventListener("blur", fV)
      };
      return KV
    }
    var NL = FV(9831);
    const zL = (0, Fk.n)("Noticeboard"),
      bL = (0, Fk.n)("Standing Noticeboard|meta|rot4|lrud");

    function hL(VV) {
      return zL <= VV && VV <= bL
    }
    const QL = new Uint8Array(bL - zL + 1);
    for (let mj = zL; mj <= bL; mj++) QL[mj - zL] = (0, NL.q)(Fk.l[mj].meta.metaStr);
    const Vj = 64,
      Gj = Vj * Vj,
      [Fj, kj, ij, lj] = [0, 1, 2, 3];

    function fj(VV) {
      var GV, FV;
      return "string" === typeof(null === VV || void 0 === VV || null === (GV = VV.persisted) || void 0 === GV || null === (FV = GV.shared) || void 0 === FV ? void 0 : FV.text)
    }

    function Kj(VV, GV) {
      let [FV, , kV] = GV;
      const [iV, , lV] = NL.x[VV][kj];
      return FV * iV + kV * lV
    }

    function yj(VV, GV, FV) {
      return FV[1] - GV[1] || Kj(VV, GV) - Kj(VV, FV)
    }

    function Ij(VV, GV, FV, kV, iV) {
      var lV;
      let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV(GV[0], GV[1], GV[2]);
      if (!(QL[fV - zL] & 1 << FV)) return null;
      const [KV, yV, IV] = NL.x[iV][FV], dV = [GV[0] + KV, GV[1] + yV, GV[2] + IV], XV = VV(dV[0], dV[1], dV[2]), MV = null === (lV = Fk.l[XV]) || void 0 === lV ? void 0 : lV.meta;
      return (null === MV || void 0 === MV ? void 0 : MV.rootId) === kV && MV.rot === iV && QL[XV - zL] & 1 << (1 ^ FV) ? dV : null
    }

    function dj(VV, GV, FV, kV) {
      const iV = VV(GV, FV, kV);
      if (!hL(iV)) return null;
      const {
        rootId: lV,
        rot: fV
      } = Fk.l[iV].meta, KV = (GV, FV) => {
        let kV = GV,
          iV = 1;
        for (let KV = Ij(VV, kV, FV, lV, fV); KV && iV < Vj; KV = Ij(VV, kV, FV, lV, fV)) kV = KV, iV++;
        return {
          end: kV,
          cells: iV
        }
      }, yV = KV(KV([GV, FV, kV], Fj).end, ij).end, IV = KV(yV, kj).cells, [dV, , XV] = NL.x[fV][kj];
      let MV = 1;
      VV: for (; MV < Vj; MV++)
        for (let GV = 0; GV < IV; GV++)
          if (!Ij(VV, [yV[0] + dV * GV, yV[1] - MV + 1, yV[2] + XV * GV], lj, lV, fV)) break VV;
      return {
        anchor: yV,
        rootId: lV,
        rot: fV,
        width: IV,
        height: MV
      }
    }

    function Xj(VV, GV) {
      for (const FV of function(VV) {
          let {
            anchor: GV,
            rot: FV,
            width: kV,
            height: iV
          } = VV;
          const [lV, , fV] = NL.x[FV][kj], KV = [];
          for (let yV = 0; yV < iV; yV++)
            for (let VV = 0; VV < kV; VV++) KV.push([GV[0] + lV * VV, GV[1] - yV, GV[2] + fV * VV]);
          return KV
        }(VV))
        if (fj(GV(FV[0], FV[1], FV[2]))) return FV;
      return null
    }

    function Mj(VV, GV, FV, kV, iV) {
      const lV = VV(FV, kV, iV);
      if (!hL(lV)) return null;
      const {
        rootId: fV,
        rot: KV
      } = Fk.l[lV].meta, yV = [
        [FV, kV, iV]
      ], IV = new Set([yV[0].join()]);
      let dV = yV[0],
        XV = null;
      for (let MV = 0; MV < yV.length; MV++) {
        const FV = yV[MV];
        if (yj(KV, FV, dV) < 0 && (dV = FV), fj(GV(FV[0], FV[1], FV[2]))) {
          const GV = dj(VV, FV[0], FV[1], FV[2]);
          (!XV || yj(KV, GV.anchor, XV.anchor) < 0) && (XV = GV)
        }
        for (let GV = 0; GV < 4 && yV.length < Gj; GV++) {
          const kV = Ij(VV, FV, GV, fV, KV);
          kV && !IV.has(kV.join()) && (IV.add(kV.join()), yV.push(kV))
        }
      }
      return XV ??= dj(VV, dV[0], dV[1], dV[2]), {
        cells: yV,
        topLeft: dV,
        rect: XV,
        textCell: Xj(XV, GV)
      }
    }

    function Lj(VV, GV, FV) {
      const kV = new Map;
      return function(VV, GV, FV) {
        var kV, iV, lV, fV, KV, yV, IV;
        const dV = Mj(VV, GV, FV[0], FV[1], FV[2]),
          XV = dV ? null !== (kV = dV.textCell) && void 0 !== kV ? kV : dV.rect.anchor : FV,
          MV = GV(XV[0], XV[1], XV[2]);
        return {
          pos: [FV[0], FV[1], FV[2]],
          noticeboardSpan: dV && {
            width: dV.rect.width,
            height: dV.rect.height
          },
          text: null !== (iV = null === MV || void 0 === MV || null === (lV = MV.persisted) || void 0 === lV || null === (fV = lV.shared) || void 0 === fV ? void 0 : fV.text) && void 0 !== iV ? iV : "",
          textSize: null !== (KV = null === MV || void 0 === MV || null === (yV = MV.persisted) || void 0 === yV || null === (IV = yV.shared) || void 0 === IV ? void 0 : IV.textSize) && void 0 !== KV ? KV : null
        }
      }(((VV, FV, kV) => GV.Af(VV, FV, kV)), ((GV, FV, iV) => {
        const lV = `${GV},${FV},${iV}`;
        return kV.has(lV) || kV.set(lV, (0, Ni.e)(VV, GV, FV, iV)), kV.get(lV)
      }), FV)
    }

    function jj(VV) {
      if (VV === BK.d) return 0;
      const GV = (0, UK.b)(VV);
      if (void 0 !== GV && GV <= gf.MAX_BLOCK_ID) return GV;
      const FV = (0, UK.b)(VV.split("|")[0]);
      if (void 0 !== FV && FV <= gf.MAX_BLOCK_ID && (0, gf.rootMetaDescOf)(FV) === VV) return FV;
      throw new Error(`Invalid block name. You sent ${VV}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var Rj = FV(44135);

    function ej(VV) {
      const GV = null !== VV && 0 !== (YV.w.playerFlags(VV.api.apiView, 0) & YV.ud.CursorAim);
      GV !== (0, Rj.A)() && (0, Rj.T)(GV, null !== VV)
    }

    function gj(VV) {
      return (0, Ef.b)(uf.C, VV)
    }
    var Yj = FV(44326);
    const wj = new class {
      constructor(VV) {
        this.importGame = VV, this.loads = new Map, this.loaded = new Map
      }
      load(VV) {
        const GV = (0, fV.Ab)(VV);
        if (!KV.has(GV)) return Promise.resolve(void 0);
        let FV = this.loads.get(GV);
        return FV || (FV = this.importGame(GV).then((VV => {
          const FV = VV.default;
          if ("function" !== typeof FV) throw new Error(`${GV}'s client code has no default-exported factory`);
          return this.loaded.set(GV, FV), FV
        })).catch((VV => {
          throw this.loads.delete(GV), VV
        })), this.loads.set(GV, FV)), FV
      }
      loadedFactory(VV) {
        const GV = (0, fV.Ab)(VV);
        if (!KV.has(GV)) return;
        const FV = this.loaded.get(GV);
        if (!FV) throw new Error(`${GV}'s client code started before it loaded`);
        return FV
      }
    }((VV => FV(54036)(`./${VV}/${VV}Client`)));
    let oj = null,
      Oj = null;
    async function tj(VV) {
      oj ??= Promise.all([FV.e(128), FV.e(36)]).then((() => FV(65186))).then((VV => {
        Oj = VV.createDefaultClientPlugins
      }), (VV => {
        throw oj = null, VV
      })), await Promise.all([wj.load(VV), oj])
    }

    function qj(VV) {
      VV.load(new ni(gK, new oK, void 0, LK.f))
    }
    let Aj = !1;
    const Tj = new WeakMap;

    function cj(VV) {
      try {
        VV()
      } catch (GV) {
        console.error("[bloxd-wasm-client] a session-end step failed", GV)
      }
    }

    function pj(VV, GV) {
      ! function() {
        var VV, GV;
        Gi.Howler.volume();
        const FV = Gi.Howler;
        null === (VV = FV._autoResume) || void 0 === VV || VV.call(FV), null === (GV = FV._autoSuspend) || void 0 === GV || GV.call(FV)
      }();
      const FV = new AV(GV.core, GV.memory, GV.audio);
      let fV;
      try {
        fV = new SK(FV, GV.options)
      } catch (LV) {
        return VV.crash(HK.C, LV), null
      }(0, dV.d)(PK(FV, fV));
      const KV = new AX({
        running: VV,
        api: FV,
        core: GV.core,
        memory: GV.memory,
        staleOr: GV.staleOr,
        reportFault: GV.reportReplayFault,
        options: GV.options,
        sessionInfo: GV.sessionInfo,
        replayShaderPack: GV.replayShaderPack
      });
      (0, Yf.w)();
      const MV = new kK({
        api: FV,
        tables: fV,
        sessionInfo: GV.sessionInfo,
        gameFactory: VV => wj.loadedFactory(VV),
        defaultPlugins: (VV, GV, FV, kV) => {
          if (null === Oj) throw new Error("The default plugins started before they loaded");
          return Oj(VV, GV, FV, kV)
        },
        serverOptions: GV.options,
        onNetEvent: VV => {
          KV.netEvent(VV), GV.onNetEvent(VV)
        },
        playSound: (VV, FV, kV, iV, lV, fV, KV) => GV.audio.playGame(VV, FV, kV, iV, lV, fV, KV),
        preloadSounds: VV => {
          GV.audio.preload(ui(VV))
        },
        onSessionEnd: () => {
          cj(lV.m), cj(pK), cj((() => {
            iV.f.closeDialog()
          })), cj((() => {
            GV.audio.endSession()
          }))
        },
        beforeWrite: GV.beforeWrite,
        beforeOp: GV.beforeOp,
        cameraScreen: cK,
        showCameraFacing: aK,
        reportCameraFault: GV.reportCameraFault,
        onEventOverflow: GV.onEventOverflow,
        screenBandY: IV.l,
        replayEntities: KV.entityHooks,
        hasPackModel: GV.hasPackModel,
        connectionSuspended: GV.connectionSuspended,
        batchUpdates: VV => {
          (0, kV.unstable_batchedUpdates)(VV)
        }
      });
      return MV.attach(VV), Tj.set(MV, KV), KK(MV.items, GV.audio), GV.audio.preload(ui(MK)),
        function(VV) {
          VV.setClientFreeCameraGrant("isDev", !1);
          const GV = GV => {
            VV.setClientFreeCameraGrant("hasDeveloperRank", GV.playerHasRank("developer"))
          };
          Bj.set(VV, (0, yV.m)("userContextUpdated", GV))
        }(MV), Aj || (Aj = !0, (0, yV.m)("appManagerUpdated|menuStack", (VV => {
          0 === VV.length && (0, XV.q)().includes(XV.e) && (0, XV.u)(XV.e)
        }))), MV
    }

    function aj(VV) {
      try {
        VV.closeGame()
      } finally {
        var GV, FV;
        null === (GV = Tj.get(VV)) || void 0 === GV || GV.stop(), Tj.delete(VV), null === (FV = Bj.get(VV)) || void 0 === FV || FV(), Bj.delete(VV)
      }
    }
    const Bj = new WeakMap
  },
  53997: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => MV,
      i: () => KV
    });
    var kV = FV(9826),
      iV = FV(9799),
      lV = FV(169),
      fV = FV(6231);
    const KV = {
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
      ...yV("White"),
      ...yV("Orange"),
      ...yV("Magenta"),
      ...yV("Light Blue"),
      ...yV("Yellow"),
      ...yV("Lime"),
      ...yV("Pink"),
      ...yV("Gray"),
      ...yV("Light Gray"),
      ...yV("Cyan"),
      ...yV("Purple"),
      ...yV("Blue"),
      ...yV("Brown"),
      ...yV("Green"),
      ...yV("Red"),
      ...yV("Black"),
      ...yV("Draugr"),
      ...yV("Skull"),
      ...yV("Rainbow"),
      ...IV("Sheep"),
      ...IV("Cow"),
      ...IV("Pig"),
      ...IV("Horse"),
      ...IV("Camel"),
      ...IV("Wolf"),
      ...IV("Deer"),
      ...IV("Wildcat"),
      ...dV("Radar"),
      ...dV("Inactive Radar"),
      ...dV("Active Radar"),
      ...XV("Magenta"),
      ...XV("Light Gray"),
      ...XV("Red"),
      ...XV("White"),
      ...XV("Orange"),
      ...XV("Light Blue"),
      ...XV("Yellow"),
      ...XV("Lime"),
      ...XV("Pink"),
      ...XV("Gray"),
      ...XV("Cyan"),
      ...XV("Purple"),
      ...XV("Blue"),
      ...XV("Brown"),
      ...XV("Green"),
      ...XV("Black"),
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
        const VV = "Lunite Auto Miner";
        return {
          [VV]: {
            positions: [{
              block: VV,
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
          [`${VV}|meta|rot2`]: {
            positions: [{
              block: `${VV}|meta|rot2`,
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
          [`${VV}|meta|rot3`]: {
            positions: [{
              block: `${VV}|meta|rot3`,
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
          [`${VV}|meta|rot4`]: {
            positions: [{
              block: `${VV}|meta|rot4`,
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
        const VV = {
            1: VV => ({
              x: 0,
              z: VV
            }),
            2: VV => ({
              x: VV,
              z: 0
            }),
            3: VV => ({
              x: 0,
              z: -VV
            }),
            4: VV => ({
              x: -VV,
              z: 0
            })
          },
          GV = {};
        for (let FV = 1; FV <= 4; FV++) {
          const iV = 1 === FV ? "" : `|meta|rot${FV}`;
          GV[`${kV.b[0].block}${iV}`] = {
            positions: kV.b.map((GV => {
              let {
                block: kV,
                y: lV,
                z: fV
              } = GV;
              return {
                block: `${kV}${iV}`,
                y: lV,
                ...VV[FV](fV)
              }
            }))
          }
        }
        return GV
      }(),
      ... function() {
        const VV = {};
        for (let GV = 1; GV <= kV.n; GV++) {
          const FV = (0, kV.lc)(GV),
            iV = kV.p[GV - 1],
            lV = [{
              block: FV,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const VV of kV.h)
            for (let GV = 1; GV <= iV; GV++) {
              if ("southwest" === VV && 1 === GV) continue;
              const {
                x: FV,
                z: iV
              } = kV.l[VV];
              lV.push({
                block: (0, kV.kc)(VV, GV),
                x: FV,
                y: GV - 1,
                z: iV
              })
            }
          VV[FV] = {
            positions: lV
          }
        }
        return VV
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
        const VV = {};
        for (const GV in iV.l) {
          const {
            model: FV,
            meta: kV
          } = iV.l[GV];
          if ("door" === FV && !GV.includes("|") && !GV.startsWith("_") && GV === kV.rootName)
            for (let iV = 1; iV <= 4; iV++)
              for (const FV of [!1, !0]) {
                const kV = (0, fV.p)(GV, iV, FV);
                VV[kV] = {
                  positions: [{
                    block: kV,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, fV.p)(`_${GV} Top`, iV, FV),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return VV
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

    function yV(VV) {
      return {
        [`${VV} Banner`]: {
          positions: [{
            block: `${VV} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${VV} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${VV} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${VV} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${VV} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${VV} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${VV} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${VV} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${VV} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${VV} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${VV} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${VV} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${VV} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${VV} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function IV(VV) {
      const GV = (0, lV.Kb)(VV);
      return {
        [GV]: {
          positions: [{
            block: GV,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${GV} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${GV} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${GV} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${GV}|meta|rot2`]: {
          positions: [{
            block: `${GV}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${GV} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${GV} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${GV} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${GV}|meta|rot3`]: {
          positions: [{
            block: `${GV}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${GV} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${GV} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${GV} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${GV}|meta|rot4`]: {
          positions: [{
            block: `${GV}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${GV} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${GV} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${GV} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function dV(VV) {
      const GV = `_${VV} Back`,
        FV = `_${VV} Dish`;
      return {
        [VV]: {
          positions: [{
            block: VV,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: GV,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: FV,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${VV}|meta|rot2`]: {
          positions: [{
            block: `${VV}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${GV}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${FV}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${VV}|meta|rot3`]: {
          positions: [{
            block: `${VV}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${GV}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${FV}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${VV}|meta|rot4`]: {
          positions: [{
            block: `${VV}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${GV}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${FV}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function XV(VV) {
      const GV = `Small ${VV} Pod`;
      return {
        [GV]: {
          positions: [{
            block: GV,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${VV} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${VV} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const LV in KV) {
      for (const VV of KV[LV].positions)
        if (VV.id = iV.l[VV.block].id, LV === VV.block && (0 !== VV.x || 0 !== VV.y || 0 !== VV.z)) throw new Error(`Multiblock "${LV}" has main block "${VV.block}" at non-origin position (${VV.x}, ${VV.y}, ${VV.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      KV[iV.l[LV].id] = KV[LV]
    }
    const MV = {};
    for (const LV in KV)
      for (const {
          block: VV,
          x: GV,
          y: FV,
          z: kV
        }
        of KV[LV].positions) {
        const lV = {
          mainMultiblock: LV,
          compX: GV,
          compY: FV,
          compZ: kV
        };
        MV[VV] = lV, MV[iV.l[VV].id] = lV
      }
  },
  44028: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => iV
    });
    const kV = ["creative", "useCreativeInventory"];

    function iV(VV) {
      return Boolean(VV("creative")) || Boolean(VV("useCreativeInventory"))
    }
  },
  38858: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      f: () => KV,
      g: () => fV,
      i: () => iV,
      j: () => kV
    });
    const kV = {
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
      iV = "/textures/dayNight/sun.png",
      lV = "/textures/dayNight/moon.png",
      fV = "/textures/dayNight/stars",
      KV = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45286: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      d: () => lV,
      h: () => KV,
      j: () => fV,
      n: () => IV
    });
    const kV = 64,
      iV = 8e3,
      lV = 20,
      fV = 10,
      KV = 5e3,
      yV = KV + 3e3;

    function IV(VV, GV) {
      const FV = JSON.stringify(GV);
      return 0 === VV.length || VV.length > kV || FV.length > iV ? (console.error(`Not sending game message ${JSON.stringify(VV.slice(0,kV))}: its type must be 1-${kV} characters and its data's JSON at most ${iV} (${FV.length})`), null) : {
        RX: VV,
        eX: FV
      }
    }
  },
  44016: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => KV
    });
    var kV = FV(169),
      iV = FV(9874);
    const lV = new Set(iV.m),
      fV = new Map;

    function KV(VV, GV) {
      let FV = fV.get(GV);
      void 0 === FV && (FV = new Map, fV.set(GV, FV));
      let iV = FV.get(VV);
      return void 0 === iV && (iV = `${VV}${(0,kV.o)(GV)}`, FV.set(VV, iV)), iV
    }
  },
  54005: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV
    });
    const kV = {
      Yy: 1,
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
for (const VV in modules) Object.freeze(modules[VV]);
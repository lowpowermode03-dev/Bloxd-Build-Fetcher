export const id = 80;
export const ids = [80];
export const modules = {
  54227: (kk, mk, Gk) => {
    var Qk = {
      "./bedwars/bedwarsClient": [65354, 188, 143, 287, 227, 10],
      "./bridgeBattle/bridgeBattleClient": [65491, 11],
      "./buildAFactory2/buildAFactory2Client": [65494, 102, 101, 103, 99, 224, 12],
      "./carDash/carDashClient": [65557, 103, 13],
      "./classic/classicClient": [65561, 14],
      "./classic/smp2/smp2Client": [65569, 15],
      "./clutch/clutchClient": [65592, 16],
      "./containmentBreach/containmentBreachClient": [65600, 17],
      "./cooking/cookingClient": [65734, 18],
      "./defusal/defusalClient": [65737, 19],
      "./frontline/frontlineClient": [65740, 102, 101, 103, 99, 20],
      "./goalRush/goalRushClient": [65758, 21],
      "./greenville/greenvilleClient": [65765, 223, 177, 22],
      "./hideseek/hideseekClient": [65854, 23],
      "./luckyBedwars/luckyBedwarsClient": [65860, 188, 143, 287, 227, 24],
      "./murderMystery/murderMysteryClient": [65869, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [65876, 26],
      "./oneBlock/oneBlockClient": [65883, 27],
      "./plots/plotsClient": [65901, 224, 28],
      "./pvpCiv/pvpCivClient": [65966, 29],
      "./secretSanta/secretSantaClient": [65970, 223, 30],
      "./shooting/shootingClient": [65989, 143, 287, 31],
      "./skyIslands/skyIslandsClient": [65991, 32],
      "./skyblock/skyblockClient": [65995, 102, 321, 127, 177, 33],
      "./snowballForts/snowballFortsClient": [66073, 223, 34],
      "./tsunami/tsunamiClient": [66076, 35]
    };

    function hk(kk) {
      if (!Gk.o(Qk, kk)) return Promise.resolve().then((() => {
        var mk = new Error("Cannot find module '" + kk + "'");
        throw mk.code = "MODULE_NOT_FOUND", mk
      }));
      var mk = Qk[kk],
        hk = mk[0];
      return Promise.all(mk.slice(1).map(Gk.e)).then((() => Gk(hk)))
    }
    hk.keys = () => Object.keys(Qk), hk.id = 54227, kk.exports = hk
  },
  54224: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk,
      d: () => Jk,
      g: () => Xk,
      i: () => gk,
      m: () => ek
    });
    var Qk = Gk(898),
      hk = Gk(3881),
      ck = Gk(3305),
      xk = Gk(722);
    const Hk = Object.freeze({
      wearers: null,
      shownBand: Qk.l,
      nearBand: Qk.l
    });

    function Jk() {
      return {
        players: 0,
        aura: 0,
        pet: 0,
        cape: 0,
        other: 0
      }
    }

    function dk(kk) {
      for (const mk of hk.q) kk[mk] = 0
    }
    const Zk = {
      players: 0,
      aura: 0,
      pet: 0,
      cape: 0,
      other: 0
    };
    let jk = 0,
      Mk = 0;

    function nk(kk, mk) {
      var Gk, Qk;
      const hk = kk[mk];
      return void 0 !== hk && "default" !== (null !== (Gk = null === (Qk = (0, ck.h)(mk, hk)) || void 0 === Qk ? void 0 : Qk.cosmeticPack) && void 0 !== Gk ? Gk : "default")
    }

    function ek(kk, mk, Gk, Qk) {
      kk.players++, kk.aura += Gk ? 1 : 0, kk.pet += Qk ? 1 : 0, kk.cape += void 0 !== mk.cape && mk.cape !== xk.g ? 1 : 0, kk.other += nk(mk, "walk") || nk(mk, "hands") ? 1 : 0
    }

    function Xk(kk, mk) {
      for (const Gk of hk.q) Zk[Gk] += kk[Gk];
      jk += mk, Mk++
    }

    function Uk(kk, mk, Gk) {
      const Qk = Math.round(kk),
        hk = mk.findIndex((kk => Qk < kk));
      return Gk[hk < 0 ? mk.length : hk]
    }

    function gk() {
      if (0 === Mk) return Hk;
      const kk = {
        wearers: hk.q.map((kk => Zk[kk] / Mk)),
        shownBand: Uk(jk / Mk, [1, 4, 12], Qk.Y),
        nearBand: Uk(Zk.players / Mk, [2, 6, 16], Qk.I)
      };
      return dk(Zk), jk = 0, Mk = 0, kk
    }
  },
  45249: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      c: () => xk
    });
    var Qk = Gk(151),
      hk = Gk(39186);

    function ck(kk, mk) {
      return "pet" === kk || "aura" === kk ? (0, hk.c)(mk, kk) : null
    }

    function xk(kk, mk) {
      var Gk, ck, xk;
      return null !== (Gk = null !== (ck = (0, Qk.e)(kk, mk)) && void 0 !== ck ? ck : null === (xk = (0, hk.d)(mk)) || void 0 === xk ? void 0 : xk.ownInFirstPerson) && void 0 !== Gk && Gk
    }
  },
  10185: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      i: () => ck
    });
    var Qk = Gk(10170);
    let hk = {
      open: async () => {
        throw new Error(Qk.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ck(kk) {
      hk = kk
    }

    function xk() {
      return hk
    }
  },
  54215: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => hk
    });
    const Qk = new Map;

    function hk(kk, mk) {
      Qk.set(kk, mk)
    }

    function ck(kk) {
      return kk ? Qk.get(kk) : void 0
    }
  },
  10170: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => dk,
      k: () => Zk,
      n: () => Jk
    });
    var Qk = Gk(27);
    const hk = 1500,
      ck = 1e3,
      xk = {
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
      Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Jk(kk) {
      return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
    }

    function dk(kk) {
      Qk.l.Ij("hideBottomMessage", kk.text)
    }

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
      Qk.l.Ij("showBottomMessage", {
        message: kk.text,
        timeoutLength: Gk,
        type: kk.type
      })
    }
  },
  41974: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      h: () => Hk,
      i: () => dk,
      k: () => Jk,
      n: () => pk
    });
    var Qk = Gk(749),
      hk = Gk(2316),
      ck = Gk(7791);
    class xk {
      constructor(kk, mk) {
        this.width = kk, this.capacity = mk, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * mk)
      }
      push(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gk = this.data,
          Qk = this.next * this.width;
        for (let hk = 0; hk < this.width; hk++) Gk[Qk + hk] = kk[mk + hk];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Gk = [],
          Qk = (this.next - this.size + this.capacity) % this.capacity;
        for (let hk = 0; hk < this.size; hk++) {
          const ck = (Qk + hk) % this.capacity * this.width;
          this.data[ck + kk] >= mk && Gk.push(Array.from(this.data.subarray(ck, ck + this.width)))
        }
        return Gk
      }
      lines() {
        return this.rows().map((kk => kk.join(",")))
      }
    }
    const Hk = 16,
      Jk = {
        idle: 0,
        Sj: 1,
        cmk: 2,
        xmk: 3,
        Je: 4
      },
      dk = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Zk = {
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
      jk = 12e3,
      Mk = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      nk = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      ek = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Xk = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Uk = ["nowMs", "change", "count"];

    function gk(kk) {
      return "js" === kk ? Zk.jsClient : Zk.wasmClient
    }
    class lk {
      constructor() {
        this.steps = new xk(Hk, jk), this.events = new xk(nk.length, jk), this.frames = new xk(ek.length, jk), this.cameraSets = new xk(ck.s, 256), this.changes = new xk(Uk.length, 256)
      }
    }
    const pk = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(nk.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(kk, mk) {
        this.startedClient = kk, this.startedAtMs = performance.now(), null !== this.rings ? this.change(gk(kk)) : mk && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Zk.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new lk, null !== this.startedClient && this.changeAt(this.startedAtMs, gk(this.startedClient), 1))
      }
      step(kk, mk) {
        var Gk;
        kk[mk + 6] !== Jk.Je && (null === (Gk = this.rings) || void 0 === Gk || Gk.steps.push(kk, mk))
      }
      cameraSet(kk, mk) {
        var Gk;
        null === (Gk = this.rings) || void 0 === Gk || Gk.cameraSets.push(kk, mk)
      }
      mouseMove(kk, mk) {
        const Gk = this.rings;
        if (null === Gk) return;
        const Qk = this.sample;
        Qk[0] = kk.timeStamp, Qk[1] = performance.now(), Qk[2] = kk.movementX, Qk[3] = kk.movementY, Qk[4] = mk ? 1 : 0, Gk.events.push(Qk)
      }
      frame(kk, mk, Gk, Qk) {
        const hk = this.rings;
        if (null === hk || Qk === dk.none) return;
        const ck = this.sample;
        ck[0] = performance.now(), ck[1] = kk, ck[2] = mk, ck[3] = Gk, ck[4] = Qk, hk.frames.push(ck)
      }
      change(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), kk, mk)
      }
      changeAt(kk, mk, Gk) {
        const Qk = this.rings;
        if (null === Qk) return;
        const hk = this.sample;
        hk[0] = kk, hk[1] = mk, hk[2] = Gk, Qk.changes.push(hk)
      }
      dumpText() {
        var kk, mk;
        const Gk = this.rings;
        return [`look records (${this.startedClient}): ${Mk.join(",")}`, ...null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${nk.join(",")}`, ...null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.events.lines()) && void 0 !== mk ? mk : []].join("\n")
      }
      toJson(kk, mk) {
        var Gk;
        const hk = kk - 6e4,
          ck = this.rings,
          xk = function(kk, mk) {
            var Gk;
            let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ck = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.rows(Qk, hk)) && void 0 !== Gk ? Gk : [];
            return {
              columns: mk,
              fromMs: 0 === ck.length ? null : ck[0][Qk],
              rows: ck
            }
          };
        return {
          version: Qk.c,
          client: null !== (Gk = this.startedClient) && void 0 !== Gk ? Gk : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: kk,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          he: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...mk,
          outcomes: Jk,
          frameKinds: dk,
          changes: Zk,
          lookSteps: xk(null === ck || void 0 === ck ? void 0 : ck.steps, Mk),
          mouseMoves: xk(null === ck || void 0 === ck ? void 0 : ck.events, nk, 1),
          frames: xk(null === ck || void 0 === ck ? void 0 : ck.frames, ek),
          cameraSets: xk(null === ck || void 0 === ck ? void 0 : ck.cameraSets, Xk),
          pageChanges: xk(null === ck || void 0 === ck ? void 0 : ck.changes, Uk)
        }
      }
      save(kk) {
        const mk = JSON.stringify(this.toJson(performance.now(), kk));
        (0, hk.c)(new Blob([mk], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  45244: (kk, mk, Gk) => {
    function Qk(kk) {
      switch (kk.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    Gk.d(mk, {
      b: () => ck,
      f: () => xk,
      j: () => hk,
      k: () => Qk
    });
    const hk = 8,
      ck = 4,
      xk = 3
  },
  54220: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return mk < 0 || kk < mk ? kk : kk - mk
    }
    Gk.d(mk, {
      b: () => Qk
    })
  },
  13151: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk
    });
    var Qk = Gk(19),
      hk = Gk(1109),
      ck = Gk(110);

    function xk() {
      const kk = Qk.b.get("clientEscMenuOptions");
      return Qk.b.get("isTouchScreen") || (0, ck.isMobile)() ? (0, hk.s)(kk) : kk.mouseSensitivity
    }
  },
  12995: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => xk,
      k: () => Hk,
      m: () => Jk
    });
    var Qk = Gk(27);
    const hk = "touchSprintChanged";
    let ck = !0;

    function xk() {
      return ck
    }

    function Hk(kk) {
      kk !== ck && (ck = kk, Qk.l.Ij(hk, kk))
    }

    function Jk(kk, mk) {
      return null !== kk && null !== mk && kk > mk
    }
  },
  54213: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      f: () => hk
    });
    const Qk = ["recording", "freecam", "keyframe"];

    function hk() {
      const kk = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(kk[1]) << 32n | BigInt(kk[0])
    }
  },
  43988: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk,
      f: () => Jk,
      g: () => Hk
    });
    var Qk = Gk(1494),
      hk = Gk(43969);
    const ck = new TextDecoder,
      xk = new TextEncoder;

    function Hk(kk, mk) {
      const Gk = kk.queries.entityName(mk);
      if (Gk === hk.Hc) return;
      const xk = kk.memoryData(kk.scratch(), 4 + Gk, 4, "entity_name's answer");
      if (!xk) return;
      const Hk = xk.getUint32(0, !0),
        Jk = ck.decode(new Uint8Array(xk.buffer, xk.byteOffset + 4, Gk));
      return (0, Qk.c)(Jk, !1, Hk === hk.Ld ? null : Hk)
    }

    function Jk(kk, mk, Gk) {
      const Qk = xk.encode(Gk);
      if (Qk.length > hk.Gb) return !1;
      const ck = kk.memoryView(Uint8Array, kk.scratch(), Qk.length, "has_effect's name");
      return !!ck && (ck.set(Qk), 1 === kk.queries.hasEffect(mk, Qk.length))
    }

    function dk(kk, mk, Gk, Qk) {
      const xk = kk.queries.blockData(mk, Gk, Qk);
      if (xk === hk.Hc) return;
      const Hk = kk.memoryView(Uint8Array, kk.scratch(), xk, "block_data's answer");
      return Hk ? JSON.parse(ck.decode(Hk)) : void 0
    }
  },
  39041: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => Jk
    });
    var Qk = Gk(19);
    const hk = 24,
      ck = "farNametags",
      xk = 1e5;

    function Hk() {
      var kk;
      return null === (kk = Qk.b.get("showDistantNametags")) || void 0 === kk || kk
    }

    function Jk() {
      var kk;
      return null !== (kk = function() {
        const kk = new URLSearchParams(window.location.search).get(ck),
          mk = null === kk || "" === kk ? NaN : Number(kk);
        return Number.isFinite(mk) && mk >= 0 ? Math.min(mk, xk) : null
      }()) && void 0 !== kk ? kk : Hk() ? 0 : hk
    }
  },
  45242: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      blockIdOf: () => Me,
      clearWasmCameraScreen: () => RH,
      creativeItemIds: () => ex.creativeItemIds,
      decodeMapSettings: () => Xe,
      drainTextRerasters: () => oj.e,
      enchantmentPerksOf: () => ex.enchantmentPerksOf,
      endGameHost: () => ie,
      followCursorAim: () => ee,
      followMenuPrefs: () => LJ,
      loadAudio: () => Ce,
      loadClientGame: () => qe,
      loadTextIcons: () => oj.h,
      rasterText: () => Cj.b,
      readBoardToEdit: () => je,
      readDrawCensus: () => Ue.d,
      setTextHost: () => oj.m,
      setTextLocalPlayer: () => oj.p,
      showInCreativeInvenOf: () => ex.showInCreativeInvenOf,
      startGameHost: () => Le,
      startShellAnalytics: () => vn,
      startSkyFeed: () => hM,
      textChanged: () => oj.v,
      warmText: () => Cj.h,
      wasmCameraScreen: () => oH,
      watchTouchWalkKeys: () => Vn
    });
    var Qk = Gk(87),
      hk = (Gk(42118), Gk(1298)),
      ck = Gk(42469),
      xk = Gk(450);
    const Hk = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Jk = Gk(27),
      dk = Gk(6398),
      Zk = Gk(42463),
      jk = Gk(1542),
      Mk = Gk(732),
      nk = Gk(456),
      ek = Gk(741);
    const Xk = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...ek.k.map((kk => `${kk} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...nk.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"], "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"];
    var Uk = Gk(7786),
      gk = Gk(41746),
      lk = Gk(43969);
    const pk = lk.Mb / 4,
      qk = lk.m.PlaySound,
      Ck = lk.m.SoundReset,
      Rk = Uk.ob.ReplayFailed,
      Pk = Uk.ob.RecorderEvent;
    class Lk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = kk, this.memory = mk, this.audio = Gk, this.serverIds = new Int32Array(256).fill(lk._c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(lk.r.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new lk.X(kk, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Y5(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(kk, mk) {
        const Gk = this.eventView();
        return new Uint8Array(Gk.buffer, Gk.byteOffset + kk, mk)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return lk.r.localId(this.apiView, 0)
      }
      localDeaths() {
        return lk.r.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const kk = this.apiView,
          mk = lk.r.entRenderPtr(kk, 0),
          Gk = lk.r.entVisPtr(kk, 0),
          Qk = lk.r.entCapacity(kk, 0);
        if (mk !== this.renderPtr || Gk !== this.visPtr || Qk !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = mk, this.visPtr = Gk, this.capacity = Qk, this.renderBuffer = this.buffer;
          const kk = this.memoryView(Float32Array, mk, Qk * pk, "the render array"),
            hk = this.memoryView(Uint8Array, Gk, Qk, "the visibility array");
          this.renderCapacity = kk && hk ? Qk : 0, this.render = kk && hk ? kk : new Float32Array(0), this.vis = kk && hk ? hk : new Uint8Array(0)
        }
      }
      memoryView(kk, mk, Gk, Qk) {
        try {
          return (0, gk.r)(kk, this.memory().buffer, mk, Gk, Qk)
        } catch (hk) {
          return this.keepCorruption(hk), null
        }
      }
      memoryData(kk, mk, Gk, Qk) {
        try {
          return (0, gk.g)(this.memory().buffer, kk, mk, Gk, Qk)
        } catch (hk) {
          return this.keepCorruption(hk), null
        }
      }
      scratchData(kk, mk) {
        const Gk = this.scratch(),
          Qk = this.scratchView;
        return (null === Qk || void 0 === Qk ? void 0 : Qk.buffer) === this.memory().buffer && Qk.byteOffset === Gk && Qk.byteLength >= kk ? Qk : (this.scratchView = this.memoryData(Gk, kk, 8, mk), this.scratchView)
      }
      reportCorruption(kk) {
        this.keepCorruption(new gk.e(kk))
      }
      keepCorruption(kk) {
        if (!(kk instanceof gk.e)) throw kk;
        this.corruption ??= kk
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(kk, mk, Gk) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Qk,
          len: hk
        } = kk;
        this.eventsPtr = Qk, this.eventsLen = hk, this.eventsBuffer = null;
        const ck = this.eventView();
        for (let dk = 0; dk < hk;) {
          const kk = ck.getUint32(dk, !0),
            Gk = 65535 & kk,
            Qk = kk >>> 16,
            hk = dk + Uk.kb;
          if (Gk === lk.m.EntitySpawned) {
            var xk;
            if (Qk !== lk.Rb.BYTES) throw Sk(Gk, dk, Qk);
            const kk = lk.Rb.serverId(ck, hk);
            this.spawned(kk, lk.Rb.index(ck, hk), lk.Rb.kind(ck, hk)), null === (xk = mk.entityAdded) || void 0 === xk || xk.call(mk, kk)
          } else if ((Gk === lk.m.ChunkSlot || Gk === lk.m.EntityInfoChanged) && !(0, lk.ae)(Gk, ck, hk, Qk, mk)) throw Sk(Gk, dk, Qk);
          dk = hk + (0, Uk.Le)(Qk)
        }
        try {
          var Hk;
          null === (Hk = mk.afterPrescan) || void 0 === Hk || Hk.call(mk), this.throwCorruption(), !Gk() && this.dispatch(kk, mk, Gk) && (this.throwCorruption(), this.applyListener(), void 0 !== kk.afterWalkMs && (kk.afterWalkMs = performance.now()), mk.afterWalk(kk.kind)), this.throwCorruption()
        } catch (Jk) {
          throw Jk instanceof gk.e && (this.corruption ??= Jk), Jk
        } finally {
          Gk() || null !== this.corruption || this.applyDespawns(hk, mk)
        }
      }
      applyDespawns(kk, mk) {
        const Gk = this.eventView();
        for (let hk = 0; hk < kk;) {
          const kk = Gk.getUint32(hk, !0),
            ck = hk + Uk.kb;
          if ((65535 & kk) === lk.m.EntityDespawned && kk >>> 16 === lk.Rb.BYTES) {
            const kk = lk.Rb.serverId(Gk, ck);
            var Qk;
            if (this.despawned(kk, lk.Rb.index(Gk, ck))) null === (Qk = mk.entityRemoved) || void 0 === Qk || Qk.call(mk, kk)
          }
          hk = ck + (0, Uk.Le)(kk >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(kk, mk, Gk) {
        const {
          len: Qk,
          net: hk,
          netOffsets: ck
        } = kk;
        let xk = this.eventView(),
          Hk = 0;
        const Jk = mk.netBatch;
        for (let Lk = 0; Lk < Qk;) {
          const kk = xk.getUint32(Lk, !0),
            ik = 65535 & kk,
            Ik = kk >>> 16,
            Tk = Lk + Uk.kb,
            uk = Hk < hk.length && ck[Hk] === Lk;
          if (uk && null !== Jk && void 0 !== Jk && Jk.joins(hk[Hk])) {
            const kk = Hk;
            let dk = Tk + (0, Uk.Le)(Ik);
            for (Hk++; dk < Qk && Hk < hk.length && ck[Hk] === dk && Jk.joins(hk[Hk]);) dk += Uk.kb + (0, Uk.Le)(xk.getUint32(dk, !0) >>> 16), Hk++;
            const Zk = Hk;
            if (Jk.run((() => {
                for (let Qk = kk; Qk < Zk && !Gk(); Qk++) mk.netEvent(hk[Qk])
              })), Gk()) return !1;
            xk = this.eventView(), Lk = dk;
            continue
          }
          let Dk = !1;
          if (uk) mk.netEvent(hk[Hk]), Hk++, Dk = !0;
          else if (ik === Uk.ob.LocalPlayerBound) {
            var dk;
            if (Ik !== Uk.Yb) throw Sk(ik, Lk, Ik);
            null === (dk = mk.localPlayerBound) || void 0 === dk || dk.call(mk, xk.getInt32(Tk, !0)), Dk = !0
          } else if (ik === Uk.ob.LocalHurt) {
            var Zk;
            if (Ik !== Uk.Xb) throw Sk(ik, Lk, Ik);
            null === (Zk = mk.localHurt) || void 0 === Zk || Zk.call(mk, xk.getInt32(Tk, !0), xk.getFloat32(Tk + 4, !0), xk.getUint32(Tk + 8, !0)), Dk = !0
          } else if (ik === Uk.ob.AttackHit) {
            var jk;
            if (Ik !== Uk.o) throw Sk(ik, Lk, Ik);
            const kk = xk.getFloat32(Tk, !0),
              Gk = xk.getFloat32(Tk + 4, !0),
              Qk = xk.getFloat32(Tk + 8, !0),
              hk = xk.getUint32(Tk + 12, !0);
            null === (jk = mk.attackHit) || void 0 === jk || jk.call(mk, kk, Gk, Qk, 0 !== (hk & Uk.B.Crit), 0 !== (hk & Uk.B.HitSelf))
          } else if (ik === Uk.ob.PhysicsType) {
            var Mk;
            if (Ik !== Uk.yc) throw Sk(ik, Lk, Ik);
            null === (Mk = mk.physicsType) || void 0 === Mk || Mk.call(mk, xk.getUint32(Tk, !0), xk.getInt32(Tk + 4, !0)), Dk = !0
          } else if (ik === Uk.ob.VehicleEffect) {
            var nk;
            const kk = vk(xk, Tk, Ik);
            if (null === kk) throw Sk(ik, Lk, Ik);
            null === (nk = mk.vehicleEffect) || void 0 === nk || nk.call(mk, kk.op, kk.name, kk.icon, kk.level, kk.durationMs), Dk = !0
          } else if (ik === Uk.ob.ZoomChanged) {
            var ek;
            if (Ik !== Uk.ne) throw Sk(ik, Lk, Ik);
            null === (ek = mk.zoomChanged) || void 0 === ek || ek.call(mk, xk.getFloat32(Tk, !0), xk.getUint8(Tk + 4)), Dk = !0
          } else if (ik === Uk.ob.ZoomDisabled) {
            var Xk;
            if (0 !== Ik) throw Sk(ik, Lk, Ik);
            null === (Xk = mk.zoomDisabled) || void 0 === Xk || Xk.call(mk), Dk = !0
          } else if (ik === Uk.ob.BhopDisabled) {
            var gk;
            if (0 !== Ik) throw Sk(ik, Lk, Ik);
            null === (gk = mk.bhopDisabled) || void 0 === gk || gk.call(mk), Dk = !0
          } else if (ik === Uk.ob.GameCamera) {
            var pk;
            null === (pk = mk.gameCamera) || void 0 === pk || pk.call(mk, new Uint8Array(xk.buffer, xk.byteOffset + Tk, Ik).slice()), Dk = !0
          } else if (ik === lk.m.ChunkSlot || ik === lk.m.EntityInfoChanged);
          else if (ik >= qk && ik <= Ck) {
            if (this.audio && !this.audio.onAudioEvent(ik, xk, Tk, Ik)) throw Sk(ik, Lk, Ik)
          } else if (ik >= Rk && ik <= Pk) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(ik, xk, Tk, Ik)) throw Sk(ik, Lk, Ik);
              Dk = !0
            }
          } else if (ik >= lk.od && ik <= lk.qd && ik !== Uk.ob.EnvLighting) {
            if (!(0, lk.ae)(ik, xk, Tk, Ik, mk)) throw Sk(ik, Lk, Ik);
            Dk = !0
          }
          if (Dk) {
            if (Gk()) return !1;
            xk = this.eventView()
          }
          Lk = Tk + (0, Uk.Le)(Ik)
        }
        return !Gk()
      }
      applyListener() {
        var kk;
        if (!this.audio) return;
        const mk = lk.r.audioViewPtr(this.apiView, 0),
          Gk = this.memory().buffer;
        let Qk = this.audioView;
        (null === (kk = Qk) || void 0 === kk ? void 0 : kk.buffer) === Gk && Qk.byteOffset === mk || (Qk = (0, gk.g)(Gk, mk, lk.v.BYTES, 8, "the audio view"), this.audioView = Qk), Qk && this.audio.applyListener(Qk)
      }
      indexOf(kk) {
        return this.indexById.get("number" === typeof kk ? kk : +kk)
      }
      isLocal(kk) {
        return kk !== lk._c && kk === lk.r.localId(this.apiView, 0)
      }
      zC(kk) {
        const mk = [0, 0, 0];
        return this.readPosition("number" === typeof kk ? kk : +kk, mk) ? mk : null
      }
      readPosition(kk, mk) {
        const Gk = this.apiView;
        if (void 0 !== this.indexById.get(kk) && this.isLocal(kk)) {
          for (let kk = 0; kk < 3; kk++) mk[kk] = lk.r.localPos(Gk, 0, kk);
          return !0
        }
        return this.readDrawnPosition(kk, mk)
      }
      readDrawnPosition(kk, mk) {
        const Gk = this.apiView,
          Qk = this.indexById.get(kk);
        if (void 0 === Qk || Qk >= this.renderCapacity) return mk[0] = mk[1] = mk[2] = NaN, !1;
        const hk = Qk * pk;
        for (let ck = 0; ck < 3; ck++) mk[ck] = this.render[hk + ck] + lk.r.origin(Gk, 0, ck);
        return !0
      }
      checkValid(kk) {
        return void 0 !== this.indexOf(kk)
      }
      isAlive(kk) {
        const mk = this.indexOf(kk);
        if (void 0 === mk) return null;
        if (this.ensureViews(), mk >= this.renderCapacity) return null;
        const Gk = this.vis[mk];
        return 0 === Gk ? null : 0 !== (Gk & lk.Yd.Alive)
      }
      getEntityType(kk) {
        const mk = this.indexOf(kk);
        return void 0 === mk ? this.isLocal("number" === typeof kk ? kk : +kk) ? "Player" : null : Ik(this.kinds[mk])
      }
      spawned(kk, mk, Gk) {
        if (mk >= 1048576) throw new gk.e(`entity ${kk} spawned at index ${mk}`);
        this.ensureIndex(mk), this.serverIds[mk] === kk && null !== this.idStr[mk] || (this.idStr[mk] = String(kk)), this.serverIds[mk] = kk, this.kinds[mk] = Gk, this.indexById.set(kk, mk)
      }
      despawned(kk, mk) {
        let Gk = !1;
        return this.indexById.get(kk) === mk && (this.indexById.delete(kk), Gk = !0), mk < this.serverIds.length && this.serverIds[mk] === kk && (this.serverIds[mk] = lk._c, this.kinds[mk] = 0, this.idStr[mk] = null), Gk
      }
      ensureIndex(kk) {
        const mk = this.serverIds.length;
        if (kk < mk) return;
        let Gk = 2 * mk;
        for (; Gk <= kk;) Gk *= 2;
        const Qk = new Int32Array(Gk).fill(lk._c);
        Qk.set(this.serverIds), this.serverIds = Qk;
        const hk = new Uint16Array(Gk);
        hk.set(this.kinds), this.kinds = hk;
        for (let ck = mk; ck < Gk; ck++) this.idStr.push(null)
      }
      eventView() {
        const kk = this.memory().buffer;
        return kk !== this.eventsBuffer && (this.eventsBuffer = kk, this.events = new DataView(kk, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const kk = this.memory().buffer;
        this.buffer = kk, this.viewPtr < 0 && (this.viewPtr = this.core.Iy()), this.view = new DataView(kk, this.viewPtr, lk.r.BYTES), this.rereadDirectory()
      }
    }

    function ik(kk) {
      return kk >>> lk.d === lk.p.Item
    }

    function Ik(kk) {
      var mk, Gk;
      const Qk = kk & lk.e;
      switch (kk >>> lk.d) {
        case lk.p.Lifeform:
          return null !== (mk = Mk.g[Qk]) && void 0 !== mk ? mk : null;
        case lk.p.Throwable:
          return null !== (Gk = Xk[Qk]) && void 0 !== Gk ? Gk : null;
        case lk.p.Mesh:
          return "Mesh";
        case lk.p.Audio:
          return "AudioEntity";
        case lk.p.Item:
          return "Item";
        default:
          return null
      }
    }
    const Tk = new TextDecoder;

    function vk(kk, mk, Gk) {
      if (Gk < Uk.Yd.HEAD_BYTES) return null;
      const Qk = kk.getUint32(mk, !0),
        hk = kk.getUint32(mk + 20, !0),
        ck = kk.getUint32(mk + 24, !0),
        xk = Uk.Yd.HEAD_BYTES + (0, Uk.Le)(hk);
      if (Qk !== Uk.Yd.UPDATE && Qk !== Uk.Yd.REMOVE || hk > Gk || xk + ck > Gk) return null;
      const Hk = (Gk, Qk) => Tk.decode(new Uint8Array(kk.buffer, kk.byteOffset + mk + Gk, Qk)),
        Jk = kk.getFloat64(mk + 12, !0);
      return {
        op: Qk,
        level: kk.getFloat64(mk + 4, !0),
        durationMs: Number.isNaN(Jk) ? null : Jk,
        name: Hk(Uk.Yd.HEAD_BYTES, hk),
        icon: Hk(xk, ck)
      }
    }

    function Sk(kk, mk, Gk) {
      return new gk.e(`event ${kk} at ${mk} of ${Gk} bytes`)
    }
    var uk = Gk(42649),
      Dk = Gk(434);
    var ak = Gk(38854),
      wk = Gk(42489),
      Ek = Gk(2590),
      Yk = Gk(12781),
      Ok = Gk(44323),
      Kk = Gk(2542),
      bk = Gk(42382);
    const tk = ["linear", "easeIn", "easeOut", "easeInOut"],
      Bk = ["feet", "eye"],
      Nk = ["movement", "camera", "cursor"],
      Wk = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud", "switchSeq"];

    function Vk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (kk === mk || Number.isNaN(kk) && Number.isNaN(mk)) return !0;
      if ("object" !== typeof kk || "object" !== typeof mk || null === kk || null === mk || Array.isArray(kk) !== Array.isArray(mk)) return !1;
      const Qk = kk,
        hk = mk;
      for (const ck of new Set([...Object.keys(Qk), ...Object.keys(hk)]))
        if (!Gk.includes(ck) && !Vk(Qk[ck], hk[ck])) return !1;
      return !0
    }
    const zk = 1e4,
      Ak = 10,
      yk = 120,
      Fk = 128,
      fk = 5e3,
      rk = 1e4,
      sk = 5e3,
      km = 200,
      mm = 333,
      Gm = 180,
      Qm = 64,
      hm = 6e5,
      cm = 64,
      xm = 128,
      Hm = 360,
      Jm = 90,
      dm = 1e6,
      Zm = 1e-6,
      jm = -1,
      Mm = 2,
      nm = "#000000";
    var em = Gk(42704);

    function Xm(kk, mk, Gk, Qk) {
      if (!(Qk > 0)) return mk;
      const hk = mk > kk ? Math.min(mk, kk + Gk / Qk) : Math.max(mk, kk - Gk / Qk);
      return Math.abs(mk - hk) < 1e-9 ? mk : hk
    }
    class Um {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pY = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: nm,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(kk) {
        !this.isGoingOut() && this.sinceTurnMs < mm ? this.waiting = {
          turn: "out",
          transition: kk
        } : (this.waiting = null, this.startOut(kk))
      }
      fadeIn(kk) {
        this.isGoingOut() ? this.sinceTurnMs < mm ? this.waiting = {
          turn: "in",
          minMs: kk
        } : (this.waiting = null, this.startIn(kk)) : this.waiting = null
      }
      advance(kk) {
        const mk = this.waiting;
        if (null === mk) return this.step(kk);
        const Gk = mm - this.sinceTurnMs;
        if (Gk > kk) return this.step(kk);
        const Qk = this.step(Gk);
        return this.waiting = null, "out" === mk.turn ? this.startOut(mk.transition) : this.startIn(mk.minMs), this.step(kk - Gk) || Qk
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(kk) {
        ("in" === this.phase || null === this.phase && this.clearMs < mm) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = kk.colour), this.outMs = kk.outMs, this.holdMs = kk.holdMs, this.inMs = kk.inMs
      }
      startIn(kk) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(kk, this.inMs)
      }
      step(kk) {
        const mk = this.screen;
        this.sinceTurnMs += kk, null === this.phase && (this.clearMs += kk);
        let Gk = !1,
          Qk = kk;
        if ("out" === this.phase) {
          const hk = (1 - mk.alpha) * this.outMs;
          if (mk.alpha = Xm(mk.alpha, 1, kk, this.outMs), mk.alpha < 1) return !1;
          this.phase = "hold", this.pY = 0, Qk = Math.max(0, kk - hk), Gk = !0
        }
        let hk = kk;
        if ("hold" === this.phase) {
          this.pY += Qk;
          const kk = Math.min(this.pY - this.holdMs, this.sinceTurnMs - mm);
          if (kk < 0 || Gk) return Gk;
          this.phase = "in", this.sinceTurnMs = kk, hk = kk
        }
        return "in" === this.phase && (mk.alpha = Xm(mk.alpha, 0, hk, this.inMs), mk.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Gk
      }
    }
    const gm = {
      mY: 0,
      ZY: 0
    };

    function lm(kk, mk) {
      return mk[0] = kk[0], mk[1] = kk[1], mk[2] = kk[2], mk
    }

    function pm(kk, mk) {
      return lm(kk.position, mk.position), mk.heading = kk.heading, mk.pitch = kk.pitch, mk.fov = kk.fov, mk
    }

    function qm(kk, mk) {
      return Array.isArray(kk) && kk.length === mk && kk.every(Number.isFinite)
    }

    function Cm(kk) {
      return qm(kk.position, 3) && Number.isFinite(kk.heading) && Number.isFinite(kk.pitch) && Number.isFinite(kk.fov)
    }
    const om = tk,
      Rm = Nk,
      Pm = Bk;

    function Lm(kk, mk, Gk, Qk) {
      return Number.isFinite(kk) ? Math.min(Gk, Math.max(mk, kk)) : Qk
    }

    function im(kk, mk, Gk) {
      return void 0 !== kk && Number.isFinite(kk) ? Math.min(Gk, Math.max(mk, kk)) : void 0
    }

    function Im(kk) {
      const mk = dm;
      return [Math.min(mk, Math.max(-mk, kk[0])), Math.min(mk, Math.max(-mk, kk[1])), Math.min(mk, Math.max(-mk, kk[2]))]
    }

    function Tm(kk) {
      return "string" === typeof kk ? kk : qm(kk, 3) ? Im(kk) : void 0
    }
    const Sm = new RegExp("^-[1-9][0-9]*$");

    function um(kk) {
      return "string" === typeof kk && Sm.test(kk)
    }

    function Dm(kk) {
      const mk = [];
      if (!Array.isArray(kk)) return mk;
      for (const Gk of kk.slice(0, cm)) {
        const kk = Tm(Gk);
        void 0 === kk || "string" === typeof kk && !um(kk) || mk.push(kk)
      }
      return mk
    }

    function am(kk) {
      if (!qm(kk, 3)) return;
      const mk = Math.max(Math.abs(kk[0]), Math.abs(kk[1]), Math.abs(kk[2])),
        Gk = Math.hypot(kk[0] / mk, kk[1] / mk, kk[2] / mk);
      return 0 === mk || mk * Gk < Zm ? void 0 : [kk[0] / mk / Gk, kk[1] / mk / Gk, kk[2] / mk / Gk]
    }

    function wm(kk) {
      if (void 0 !== kk) return "string" === typeof kk ? om.includes(kk) ? kk : void 0 : qm(kk, 4) ? [Lm(kk[0], 0, 1, 0), Lm(kk[1], jm, Mm, 0), Lm(kk[2], 0, 1, 1), Lm(kk[3], jm, Mm, 1)] : "linear"
    }

    function Em(kk) {
      if (kk) return {
        maxYaw: Lm(kk.maxYaw, 0, Gm, 0),
        maxPitch: Lm(kk.maxPitch, 0, Gm, 0),
        returnMs: im(kk.returnMs, 0, rk)
      }
    }
    const Ym = new RegExp("^#[0-9a-fA-F]{6}$");

    function Om(kk) {
      var mk;
      if ("object" !== typeof kk || null === kk) return;
      const Gk = sk,
        Qk = km;
      return {
        colour: "string" === typeof kk.colour && Ym.test(kk.colour) ? kk.colour : nm,
        outMs: Lm(kk.outMs, Qk, Gk, Qk),
        holdMs: Lm(null !== (mk = kk.holdMs) && void 0 !== mk ? mk : 0, 0, Gk, 0),
        inMs: Lm(kk.inMs, Qk, Gk, Qk)
      }
    }

    function Km(kk) {
      return !0 === kk || void 0
    }

    function bm(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const mk = kk.lookAt;
      return Number.isFinite(kk.timeMs) && qm(kk.position, 3) && (void 0 === mk || "string" === typeof mk || qm(mk, 3))
    }

    function tm(kk) {
      return {
        ...kk,
        timeMs: Lm(kk.timeMs, 0, hm, 0),
        position: Im(kk.position),
        lookAt: Tm(kk.lookAt),
        lookDirection: am(kk.lookDirection),
        fov: im(kk.fov, Ak, yk),
        easing: wm(kk.easing)
      }
    }

    function Bm(kk) {
      const mk = [];
      if (!Array.isArray(kk)) return mk;
      for (const Gk of kk.slice(0, Qm)) {
        if (!bm(Gk)) continue;
        const kk = tm(Gk);
        (0 === mk.length || kk.timeMs > mk[mk.length - 1].timeMs) && mk.push(kk)
      }
      return mk
    }
    var Nm = Gk(42706),
      Wm = Gk(42199);

    function Vm(kk, mk) {
      for (let Gk = 0; Gk < mk.length; Gk++) mk[Gk] = kk[Gk]
    }

    function zm(kk, mk) {
      var Gk;
      return null !== (Gk = kk.fov) && void 0 !== Gk ? Gk : mk.getDefaultFov()
    }

    function Am(kk, mk, Gk, Qk, hk) {
      const ck = 2 / Qk,
        xk = Math.exp(-ck * hk);
      for (let Hk = 0; Hk < kk.length; Hk++) {
        const Qk = kk[Hk] - Gk[Hk],
          Jk = (mk[Hk] + ck * Qk) * hk;
        kk[Hk] = Gk[Hk] + (Qk + Jk) * xk, mk[Hk] = (mk[Hk] - ck * Jk) * xk
      }
    }
    class ym {
      constructor(kk, mk, Gk, Qk) {
        var hk, ck, xk, Hk, Jk;
        this.settings = kk, this.hM = mk, this.targets = Gk, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.qD = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, bk.u)((0, Kk.j)(null !== (hk = kk.viewHeading) && void 0 !== hk ? hk : 0)),
          pitch: (0, bk.i)((0, Kk.j)(null !== (ck = kk.viewElevation) && void 0 !== ck ? ck : 45))
        }, this.closestDistance = null !== (xk = kk.closestDistance) && void 0 !== xk ? xk : Math.min(6, null !== (Hk = kk.furthestDistance) && void 0 !== Hk ? Hk : 1 / 0), this.furthestDistance = null !== (Jk = kk.furthestDistance) && void 0 !== Jk ? Jk : Math.max(64, this.closestDistance);
        const dk = (0, bk.e)(this.base.heading, this.base.pitch, this.forward),
          Zk = Qk.position,
          jk = this.closestDistance;
        this.goal = [Zk[0] + dk[0] * jk, Zk[1] + dk[1] * jk, Zk[2] + dk[2] * jk, jk, this.base.heading, this.base.pitch]
      }
      update(kk, mk, Gk) {
        var Qk, hk;
        this.placeGoal(null !== (Qk = this.settings.fov) && void 0 !== Qk ? Qk : this.hM.getBaseFov()), this.goal[4] = (0, bk.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const ck = null !== (hk = this.settings.smoothMs) && void 0 !== hk ? hk : 400;
        !this.started || ck < 1 ? (Vm(this.goal, this.smoothed), this.qD.fill(0), this.started = !0) : Am(this.smoothed, this.qD, this.goal, ck, kk), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, bk.i)(this.smoothed[5]), mk.apply(this.angles, Gk);
        const xk = (0, bk.e)(Gk.heading, Gk.pitch, this.forward);
        for (let Hk = 0; Hk < 3; Hk++) Gk.position[Hk] = this.smoothed[Hk] - xk[Hk] * this.smoothed[3];
        Gk.fov = zm(this.settings, this.hM)
      }
      continueFrom(kk) {
        kk instanceof ym && (Vm(kk.goal, this.goal), Vm(kk.smoothed, this.smoothed), Vm(kk.qD, this.qD), this.framedTargets = kk.framedTargets, this.started = kk.started)
      }
      reset() {
        this.qD.fill(0), this.started = !1
      }
      placeGoal(kk) {
        var mk;
        let Gk = 0;
        for (const dk of this.settings.targets) {
          const kk = this.targets.currentAimPoint(dk);
          kk && lm(kk, this.pointAt(Gk++))
        }
        if (Gk > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const kk = this.targets.aimPoint(this.hM.localPlayerId);
          kk && lm(kk, this.pointAt(Gk++))
        }
        const Qk = this.goal;
        if (0 === Gk) return void(Qk[3] = this.withinDistances(Qk[3]));
        for (let dk = 0; dk < 3; dk++) {
          let kk = 1 / 0,
            mk = -1 / 0;
          for (let Qk = 0; Qk < Gk; Qk++) kk = Math.min(kk, this.points[Qk][dk]), mk = Math.max(mk, this.points[Qk][dk]);
          Qk[dk] = (kk + mk) / 2
        }
        let hk = 0;
        for (let dk = 0; dk < Gk; dk++) {
          const kk = this.points[dk];
          hk = Math.max(hk, Math.hypot(kk[0] - Qk[0], kk[1] - Qk[1], kk[2] - Qk[2]))
        }
        const ck = Math.tan((0, Kk.j)(kk) / 2),
          xk = Math.atan(ck * (!0 === this.settings.letterbox ? Wm.i : 1)),
          Hk = Math.atan(ck * this.hM.getAspectRatio()),
          Jk = (hk + (null !== (mk = this.settings.padding) && void 0 !== mk ? mk : 2)) / Math.sin(Math.min(xk, Hk));
        Qk[3] = this.withinDistances(Jk)
      }
      withinDistances(kk) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, kk))
      }
      pointAt(kk) {
        return kk === this.points.length && this.points.push([0, 0, 0]), this.points[kk]
      }
    }
    class Fm {
      constructor(kk) {
        this.limits = kk, this.yawOffset = 0, this.pitchOffset = 0, this.jK = 0, this.pointedAt = null
      }
      continueFrom(kk) {
        this.limits && (this.yawOffset = kk.yawOffset, this.pitchOffset = kk.pitchOffset, this.jK = kk.jK)
      }
      update(kk, mk) {
        const Gk = this.limits;
        if (!Gk) return;
        const Qk = Number.isFinite(mk.mY) ? mk.mY : 0,
          hk = Number.isFinite(mk.ZY) ? mk.ZY : 0;
        if (mk.pointedAt) this.jK = 0, this.pointedAt = {
          heading: mk.pointedAt.heading,
          pitch: mk.pointedAt.pitch
        };
        else if (0 !== Qk || 0 !== hk) this.jK = 0, this.yawOffset += Qk, this.pitchOffset += hk;
        else {
          const mk = Math.max(0, this.jK + kk - 200) - Math.max(0, this.jK - 200);
          if (this.jK += kk, void 0 !== Gk.returnMs && mk > 0) {
            const kk = Gk.returnMs > 0 ? Math.exp(-3 * mk / Gk.returnMs) : 0;
            this.yawOffset *= kk, this.pitchOffset *= kk
          }
        }
        this.clampOffsets(Gk)
      }
      clampOffsets(kk) {
        if (kk.maxYaw >= 180) this.yawOffset = (0, bk.y)(0, this.yawOffset);
        else {
          const mk = (0, Kk.j)(kk.maxYaw);
          this.yawOffset = Math.max(-mk, Math.min(mk, this.yawOffset))
        }
        const mk = (0, Kk.j)(kk.maxPitch);
        this.pitchOffset = Math.max(-mk, Math.min(mk, this.pitchOffset))
      }
      apply(kk, mk) {
        this.pointedAt && this.limits && (this.yawOffset = (0, bk.y)(kk.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - kk.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const Gk = (0, bk.i)(kk.pitch + this.pitchOffset);
        this.pitchOffset = Gk - kk.pitch, mk.heading = (0, bk.u)(kk.heading + this.yawOffset), mk.pitch = Gk
      }
      unapply(kk, mk) {
        mk.heading = (0, bk.u)(kk.heading - this.yawOffset), mk.pitch = (0, bk.i)(kk.pitch - this.pitchOffset)
      }
    }
    const fm = 1e-6;

    function rm(kk) {
      return Math.sqrt(kk[0] * kk[0] + kk[1] * kk[1] + kk[2] * kk[2])
    }

    function sm(kk, mk, Gk, Qk, hk) {
      const ck = hk * hk,
        xk = ck * hk;
      return (2 * xk - 3 * ck + 1) * kk + (xk - 2 * ck + hk) * mk + (-2 * xk + 3 * ck) * Gk + (xk - ck) * Qk
    }

    function kG(kk, mk, Gk, Qk, hk) {
      const ck = hk * hk;
      return (6 * ck - 6 * hk) * kk + (3 * ck - 4 * hk + 1) * mk + (-6 * ck + 6 * hk) * Gk + (3 * ck - 2 * hk) * Qk
    }

    function mG(kk, mk) {
      const Gk = mk[0] - kk[0],
        Qk = mk[1] - kk[1],
        hk = mk[2] - kk[2];
      return Math.sqrt(Gk * Gk + Qk * Qk + hk * hk)
    }

    function GG(kk, mk, Gk, Qk, hk, ck) {
      for (let xk = 0; xk < 3; xk++) ck[xk] = hk ? kk[xk] * Qk : Gk[xk] - mk[xk];
      return hk && function(kk, mk) {
        const Gk = rm(kk);
        if (Gk > mk) {
          const Qk = mk / Gk;
          kk[0] *= Qk, kk[1] *= Qk, kk[2] *= Qk
        }
      }(ck, 3 * mG(mk, Gk)), ck
    }

    function QG(kk, mk, Gk, Qk) {
      for (let hk = 0; hk < 3; hk++) Qk[hk] = 6 * (mk[hk] - kk[hk]) - 2 * Gk[hk];
      if (rm(Qk) < fm)
        for (let hk = 0; hk < 3; hk++) Qk[hk] = mk[hk] - kk[hk];
      return Qk
    }

    function hG(kk, mk) {
      return [2 * mk[0] - kk[0], 2 * mk[1] - kk[1], 2 * mk[2] - kk[2]]
    }

    function cG(kk, mk, Gk, Qk, hk, ck, xk) {
      if (!ck && !xk) return 0;
      const Hk = ck ? kk : 2 * mk - Gk,
        Jk = xk ? Gk : 2 * mk - kk,
        dk = ck ? Qk : hk,
        Zk = xk ? hk : Qk,
        jk = (mk - Hk) / dk,
        Mk = (Jk - mk) / Zk;
      if (jk * Mk <= 0) return 0;
      const nk = (Jk - Hk) / (dk + Zk),
        ek = 3 * Math.min(Math.abs(jk), Math.abs(Mk));
      return Math.max(-ek, Math.min(ek, nk))
    }

    function xG(kk, mk, Gk, Qk, hk, ck, xk) {
      const {
        u: Hk,
        segmentMs: Jk
      } = kk;
      if (!kk.curved) return Gk + (Qk - Gk) * Hk;
      return sm(Gk, cG(mk, Gk, Qk, kk.beforeMs, Jk, ck, !0) * Jk, Qk, cG(Gk, Qk, hk, Jk, kk.afterMs, !0, xk) * Jk, Hk)
    }

    function HG(kk) {
      return Math.abs(kk.pitch) >= bk.c
    }
    class JG {
      constructor(kk, mk, Gk, Qk, hk) {
        this.nodes = kk, this.prevNodes = Gk, this.nextNodes = Qk, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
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
        }, this.tangents = kk.map(((kk, Gk) => this.nodeTangent(mk, hk, Gk)))
      }
      sample(kk, mk, Gk) {
        const {
          index: Qk,
          toIndex: hk,
          segmentMs: ck,
          curved: xk
        } = kk, Hk = this.fromAngles, Jk = this.toAngles, dk = this.nodeAngles(Qk, Gk.position, mk, Hk), Zk = this.nodeAngles(hk, Gk.position, mk, Jk);
        if (ck > 0 && "aim" !== dk && "aim" !== Zk && this.liveTangent(kk, Hk)) return Gk.heading = (0, bk.u)(Hk.heading), void(Gk.pitch = Hk.pitch);
        if ("none" === dk && "none" === Zk) return;
        !xk && ck > 0 && ("tangent" === dk && this.liveTangent(kk, Hk), "tangent" === Zk && this.liveTangent(kk, Jk)), "none" === dk ? (0, bk.l)(Jk, Hk) : "none" === Zk && (0, bk.l)(Hk, Jk);
        const jk = xk && kk.beforeIndex >= 0 && "none" !== this.nodeAngles(kk.beforeIndex, Gk.position, mk, this.beforeAngles),
          Mk = xk && kk.afterIndex >= 0 && "none" !== this.nodeAngles(kk.afterIndex, Gk.position, mk, this.afterAngles),
          nk = (0, bk.A)(Hk.heading, Jk.heading),
          ek = xG(kk, jk ? (0, bk.A)(Hk.heading, this.beforeAngles.heading) : 0, Hk.heading, nk, Mk ? (0, bk.A)(nk, this.afterAngles.heading) : 0, jk, Mk);
        Gk.heading = (0, bk.u)(ek), Gk.pitch = (0, bk.i)(xG(kk, this.beforeAngles.pitch, Hk.pitch, Jk.pitch, this.afterAngles.pitch, jk, Mk))
      }
      nodeAngles(kk, mk, Gk, Qk) {
        const hk = this.rawNodeAngles(kk, mk, Gk, Qk);
        return "none" !== hk && HG(Qk) && !this.borrowHeading(this.prevNodes[kk], mk, Gk, Qk) && this.borrowHeading(this.nextNodes[kk], mk, Gk, Qk), hk
      }
      borrowHeading(kk, mk, Gk, Qk) {
        const hk = this.borrowedAngles;
        return !(kk < 0 || "none" === this.rawNodeAngles(kk, mk, Gk, hk) || HG(hk)) && (Qk.heading = hk.heading, !0)
      }
      rawNodeAngles(kk, mk, Gk, Qk) {
        const hk = this.nodes[kk].keyframe;
        if (hk.lookDirection) return (0, bk.m)(hk.lookDirection, Qk), "aim";
        if (void 0 !== hk.lookAt) {
          const kk = Gk(hk.lookAt);
          if (kk) return (0, bk.q)(mk, kk, Qk), "aim"
        }
        const ck = this.tangents[kk];
        return ck ? ((0, bk.l)(ck, Qk), "tangent") : "none"
      }
      liveTangent(kk, mk) {
        const Gk = this.nodes[kk.index].position,
          Qk = this.nodes[kk.toIndex].position,
          hk = this.derivative;
        for (let ck = 0; ck < 3; ck++) hk[ck] = kG(Gk[ck], kk.fromTangent[ck], Qk[ck], kk.toTangent[ck], kk.u);
        return rm(hk) > 1e-9 ? ((0, bk.m)(hk, mk), !0) : !(mG(Gk, Qk) < fm) && ((0, bk.m)(QG(Gk, Qk, kk.u < .5 ? kk.toTangent : kk.fromTangent, hk), mk), !0)
      }
      nodeTangent(kk, mk, Gk) {
        var Qk;
        const hk = kk[Gk];
        if (rm(hk) > 1e-9) return (0, bk.m)(hk, {
          heading: 0,
          pitch: 0
        });
        const ck = null !== (Qk = this.restDirectionTo(Gk, Gk + 1, kk, mk)) && void 0 !== Qk ? Qk : this.restDirectionTo(Gk, Gk - 1, kk, mk);
        return ck ? (0, bk.m)(ck, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(kk, mk, Gk, Qk) {
        const hk = this.nodes[kk],
          ck = this.nodes[mk];
        if (!ck || mG(hk.position, ck.position) < fm) return null;
        const [xk, Hk] = mk > kk ? [hk, ck] : [ck, hk], Jk = GG(Gk[mk], xk.position, Hk.position, Hk.timeMs - xk.timeMs, Qk, [0, 0, 0]);
        return QG(xk.position, Hk.position, Jk, [0, 0, 0])
      }
    }

    function dG(kk, mk) {
      const Gk = kk.lookDirection || mk.lookDirection ? function(kk, mk) {
        if (!kk || !mk) return kk === mk;
        const Gk = rm(kk),
          Qk = rm(mk);
        return Math.hypot(kk[0] / Gk - mk[0] / Qk, kk[1] / Gk - mk[1] / Qk, kk[2] / Gk - mk[2] / Qk) < fm
      }(kk.lookDirection, mk.lookDirection) : (Qk = kk.lookAt, hk = mk.lookAt, "object" !== typeof Qk || "object" !== typeof hk ? Qk === hk : mG(Qk, hk) < fm);
      var Qk, hk;
      return mG(kk.position, mk.position) < fm && kk.fov === mk.fov && Gk
    }
    class ZG {
      constructor(kk, mk, Gk) {
        if (this.smooth = mk, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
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
          }, 0 === kk.length) throw new Error("A camera path needs at least one keyframe");
        for (let xk = 1; xk < kk.length; xk++)
          if (!(kk[xk].timeMs > kk[xk - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = kk.map((kk => {
          var mk;
          return {
            timeMs: kk.timeMs,
            position: [...kk.position],
            keyframe: kk,
            easing: (0, em.v)(null !== (mk = kk.easing) && void 0 !== mk ? mk : "linear")
          }
        }));
        const Qk = this.nodes[0],
          hk = this.nodes[this.nodes.length - 1],
          ck = Gk && this.nodes.length > 1;
        ck && !dG(Qk.keyframe, hk.keyframe) && this.nodes.push({
          ...Qk,
          timeMs: hk.timeMs + (hk.timeMs - Qk.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = ck ? this.nodes[this.nodes.length - 1].timeMs - Qk.timeMs : 0, this.prevNodes = this.nodes.map(((kk, mk) => this.neighbour(mk, -1))), this.nextNodes = this.nodes.map(((kk, mk) => this.neighbour(mk, 1))), this.prevGaps = this.prevNodes.map(((kk, mk) => kk >= 0 ? this.gapMs(mk, -1) : 0)), this.nextGaps = this.nextNodes.map(((kk, mk) => kk >= 0 ? this.gapMs(mk, 1) : 0)), this.velocities = this.nodes.map(((kk, mk) => {
          const Gk = this.prevNodes[mk],
            Qk = this.nextNodes[mk];
          return function(kk, mk, Gk, Qk, hk, ck) {
            if (ck[0] = 0, ck[1] = 0, ck[2] = 0, !kk && !Gk) return ck;
            const xk = null !== kk && void 0 !== kk ? kk : hG(null !== Gk && void 0 !== Gk ? Gk : mk, mk),
              Hk = null !== Gk && void 0 !== Gk ? Gk : hG(null !== kk && void 0 !== kk ? kk : mk, mk),
              Jk = kk ? Qk : hk,
              dk = Gk ? hk : Qk,
              Zk = mG(xk, mk),
              jk = mG(mk, Hk);
            if (Zk < fm || jk < fm) return ck;
            const Mk = Math.sqrt(Zk),
              nk = Math.sqrt(jk),
              ek = (Mk + nk) / (Jk + dk);
            for (let Xk = 0; Xk < 3; Xk++) {
              const kk = (mk[Xk] - xk[Xk]) / Mk - (Hk[Xk] - xk[Xk]) / (Mk + nk) + (Hk[Xk] - mk[Xk]) / nk;
              ck[Xk] = kk * ek
            }
            return ck
          }(Gk >= 0 ? this.nodes[Gk].position : null, kk.position, Qk >= 0 ? this.nodes[Qk].position : null, this.prevGaps[mk], this.nextGaps[mk], [0, 0, 0])
        })), this.aim = new JG(this.nodes, this.velocities, this.prevNodes, this.nextNodes, mk)
      }
      sample(kk, mk, Gk, Qk) {
        const hk = this.findSegment(this.pathTime(kk));
        this.samplePosition(hk, Qk.position), this.aim.sample(hk, mk, Qk);
        const {
          beforeIndex: ck,
          afterIndex: xk
        } = hk;
        Qk.fov = xG(hk, ck >= 0 ? this.fovAt(ck, Gk) : 0, this.fovAt(hk.index, Gk), this.fovAt(hk.toIndex, Gk), xk >= 0 ? this.fovAt(xk, Gk) : 0, ck >= 0, xk >= 0)
      }
      pathTime(kk) {
        const mk = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || kk <= mk) return kk;
        const Gk = kk - mk;
        return mk + Gk - this.loopMs * Math.floor(Gk / this.loopMs)
      }
      findSegment(kk) {
        const mk = this.nodes,
          Gk = this.segment;
        let Qk = Gk.index;
        for (kk < mk[Qk].timeMs && (Qk = 0); Qk < mk.length - 2 && mk[Qk + 1].timeMs <= kk;) Qk++;
        const hk = Math.min(Qk + 1, mk.length - 1),
          ck = mk[hk].timeMs - mk[Qk].timeMs;
        return Gk.index = Qk, Gk.toIndex = hk, Gk.segmentMs = ck, Gk.u = ck > 0 ? (0, em.s)((kk - mk[Qk].timeMs) / ck, mk[Qk].easing) : 1, Gk.curved = this.smooth && ck > 0, Gk.beforeIndex = this.prevNodes[Qk], Gk.afterIndex = this.nextNodes[hk], Gk.beforeMs = this.prevGaps[Qk], Gk.afterMs = this.nextGaps[hk], Gk
      }
      samplePosition(kk, mk) {
        const {
          fromTangent: Gk,
          toTangent: Qk,
          curved: hk
        } = kk, ck = this.nodes[kk.index].position, xk = this.nodes[kk.toIndex].position;
        GG(this.velocities[kk.index], ck, xk, kk.segmentMs, hk, Gk), GG(this.velocities[kk.toIndex], ck, xk, kk.segmentMs, hk, Qk);
        const Hk = kk.u;
        for (let Jk = 0; Jk < 3; Jk++) mk[Jk] = hk ? sm(ck[Jk], Gk[Jk], xk[Jk], Qk[Jk], Hk) : ck[Jk] + (xk[Jk] - ck[Jk]) * Hk
      }
      fovAt(kk, mk) {
        var Gk;
        return null !== (Gk = this.nodes[kk].keyframe.fov) && void 0 !== Gk ? Gk : mk
      }
      neighbour(kk, mk) {
        const Gk = this.nodes.length - 1,
          Qk = kk + mk;
        return Qk >= 0 && Qk <= Gk ? Qk : this.loopMs <= 0 || Gk < 2 ? -1 : Qk < 0 ? Gk - 1 : 1
      }
      gapMs(kk, mk) {
        const Gk = this.nodes.length - 1;
        if (1 === mk) {
          const mk = kk === Gk ? 0 : kk;
          return this.nodes[mk + 1].timeMs - this.nodes[mk].timeMs
        }
        const Qk = 0 === kk ? Gk : kk;
        return this.nodes[Qk].timeMs - this.nodes[Qk - 1].timeMs
      }
    }

    function jG(kk, mk, Gk) {
      return null !== Gk && Number.isFinite(Gk) ? (kk.set(mk, Gk), Gk) : kk.get(mk)
    }
    class MG {
      constructor(kk) {
        this.hM = kk, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = mk => kk.getEntityPosition(mk), this.readAimPoint = mk => kk.getEntityAimPoint(mk)
      }
      aimPoint(kk) {
        return "string" !== typeof kk ? qm(kk, 3) ? kk : null : this.resolve(kk, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(kk) {
        const mk = "string" === typeof kk ? this.hM.getEntityAimPoint(kk) : kk;
        return mk && qm(mk, 3) ? mk : null
      }
      feetPosition(kk) {
        return this.resolve(kk, this.readFeet, this.lastFeet)
      }
      heading(kk) {
        const mk = jG(this.lastHeadings, kk, this.hM.getEntityHeading(kk));
        return void 0 !== mk ? mk : kk === this.hM.localPlayerId ? 0 : this.heading(this.hM.localPlayerId)
      }
      pitch(kk) {
        var mk;
        return null !== (mk = jG(this.lastPitches, kk, this.hM.getEntityPitch(kk))) && void 0 !== mk ? mk : 0
      }
      lookHeading(kk) {
        var mk;
        return null !== (mk = jG(this.lastLookHeadings, kk, this.hM.getEntityLookHeading(kk))) && void 0 !== mk ? mk : this.heading(kk)
      }
      resolve(kk, mk, Gk) {
        const Qk = mk(kk);
        let hk = Gk.get(kk);
        return Qk && qm(Qk, 3) ? (hk || (hk = [0, 0, 0], Gk.set(kk, hk)), hk[0] = Qk[0], hk[1] = Qk[1], hk[2] = Qk[2], hk) : hk || (kk === this.hM.localPlayerId ? null : this.resolve(this.hM.localPlayerId, mk, Gk))
      }
    }
    const nG = 20 * Math.PI / 180,
      eG = Math.cos(nG);
    class XG {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(kk, mk, Gk, Qk) {
        this.advance(Qk);
        const hk = this.slice;
        kk < mk && (kk < this.nearest[hk] || !this.holdsAlong(hk, Gk)) && (this.nearest[hk] = kk, this.nearestDir.set(Gk, 3 * hk));
        let ck = Math.min(kk, mk);
        for (let Jk = 0; Jk < 8; Jk++) this.nearest[Jk] < ck && this.holdsAlong(Jk, Gk) && (ck = this.nearest[Jk]);
        const xk = this.distance,
          Hk = xk < 0 || ck <= xk ? ck : ck + (xk - ck) * Math.exp(-Qk / 150);
        return mk - Hk < .001 ? (this.reset(), mk) : (this.distance = Hk, Hk)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      Hmk(kk) {
        this.distance = kk.distance, this.nearest.set(kk.nearest), this.nearestDir.set(kk.nearestDir), this.slice = kk.slice, this.sliceLeftMs = kk.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(kk, mk) {
        const Gk = 3 * kk;
        return mk[0] * this.nearestDir[Gk] + mk[1] * this.nearestDir[Gk + 1] + mk[2] * this.nearestDir[Gk + 2] >= eG
      }
      advance(kk) {
        if (kk >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= kk; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function UG(kk) {
      return {
        heading: kk.heading,
        pitch: kk.pitch
      }
    }

    function gG(kk, mk) {
      Number.isFinite(kk.heading) && Number.isFinite(kk.pitch) || (0, bk.l)(mk, kk)
    }

    function lG(kk, mk, Gk, Qk, hk) {
      if (mk) return void(0, bk.m)(mk, hk);
      const ck = Qk.aimPoint(Gk);
      ck && (0, bk.q)(kk, ck, hk)
    }
    class pG {
      constructor(kk, mk, Gk, Qk) {
        this.settings = kk, this.hM = mk, this.targets = Gk, this.base = void 0, this.base = UG(Qk)
      }
      update(kk, mk, Gk) {
        var Qk;
        const hk = this.settings;
        lm(hk.position, Gk.position), lG(hk.position, hk.lookDirection, null !== (Qk = hk.lookAt) && void 0 !== Qk ? Qk : this.hM.localPlayerId, this.targets, this.base), mk.apply(this.base, Gk), Gk.fov = zm(hk, this.hM)
      }
      continueFrom(kk) {
        kk instanceof pG && (0, bk.l)(kk.base, this.base)
      }
      reset(kk) {
        gG(this.base, kk)
      }
    }
    class qG {
      constructor(kk, mk, Gk, Qk) {
        this.settings = kk, this.hM = mk, this.targets = Gk, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.qD = [0, 0, 0], this.started = !1, this.pull = new XG, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new Nm.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = UG(Qk), this.goal = [...Qk.position]
      }
      update(kk, mk, Gk, Qk) {
        var hk, ck;
        const xk = this.settings,
          Hk = null !== (hk = xk.target) && void 0 !== hk ? hk : this.hM.localPlayerId,
          Jk = this.targets.feetPosition(Hk),
          dk = "eye" === xk.anchor,
          Zk = dk && !xk.lookDirection && void 0 === xk.lookAt;
        this.drag.update(Qk);
        let jk = !1;
        var Mk, nk;
        Jk && (jk = this.foundFeet && mG(this.lastFeet, Jk) > 32 + .1 * kk, lm(Jk, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Mk = dk ? this.targets.aimPoint(Hk) : null) && void 0 !== Mk ? Mk : Jk, Hk), Zk || this.drag.orbit(this.goal, null !== (nk = this.targets.aimPoint(Hk)) && void 0 !== nk ? nk : Jk));
        const ek = null !== (ck = xk.smoothMs) && void 0 !== ck ? ck : 0;
        !this.started || ek < 1 || jk ? (lm(this.goal, this.smoothed), this.qD.fill(0), this.started = !0) : Am(this.smoothed, this.qD, this.goal, ek, kk), jk && this.pull.reset(), lm(this.smoothed, Gk.position);
        const Xk = !0 === xk.avoidTerrain ? this.pullIn(Hk, kk, Gk) : 1;
        let Uk = this.goal;
        if ("target" === xk.offsetSpace) Uk = Gk.position;
        else if (Xk < 1) {
          Uk = this.aimOrigin;
          for (let kk = 0; kk < 3; kk++) Uk[kk] = Gk.position[kk] + (this.goal[kk] - this.smoothed[kk]) * Xk
        }
        if (Zk) {
          const mk = this.targets.lookHeading(Hk),
            Gk = this.targets.pitch(Hk),
            Qk = 1 - Math.exp(-kk / 50),
            hk = (0, bk.u)(this.eyeHeading + (0, bk.y)(this.eyeHeading, mk) * Qk),
            ck = this.eyePitch + (Gk - this.eyePitch) * Qk,
            xk = Hk !== this.hM.localPlayerId && Number.isFinite(hk) && Number.isFinite(ck) && !jk;
          this.eyeHeading = xk ? hk : (0, bk.u)(mk), this.eyePitch = xk ? ck : Gk, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var gk;
          this.eyeHeading = NaN, this.eyePitch = NaN, lG(Uk, xk.lookDirection, null !== (gk = xk.lookAt) && void 0 !== gk ? gk : Hk, this.targets, this.base)
        }
        mk.apply(Zk && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Gk), Gk.fov = zm(xk, this.hM)
      }
      continueFrom(kk) {
        kk instanceof qG && Vk(kk.settings.target, this.settings.target) && ((0, bk.l)(kk.base, this.base), lm(kk.goal, this.goal), lm(kk.lastFeet, this.lastFeet), this.foundFeet = kk.foundFeet, lm(kk.smoothed, this.smoothed), lm(kk.qD, this.qD), this.started = kk.started, this.eyeHeading = kk.eyeHeading, this.eyePitch = kk.eyePitch, kk.settings.anchor === this.settings.anchor && this.drag.Hmk(kk.drag), !0 === kk.settings.avoidTerrain && this.pull.Hmk(kk.pull))
      }
      reset(kk) {
        gG(this.base, kk), this.qD.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(kk, mk, Gk) {
        const Qk = this.targets.aimPoint(kk),
          hk = Gk.position,
          ck = Qk ? mG(Qk, hk) : NaN;
        if (!Qk || !(ck > 0)) return this.pull.reset(), 1;
        const xk = this.toCamera;
        for (let Jk = 0; Jk < 3; Jk++) xk[Jk] = (hk[Jk] - Qk[Jk]) / ck;
        const Hk = this.pull.update(function(kk, mk, Gk, Qk) {
          const hk = kk.raycastTerrain(mk, Gk, Qk);
          return null !== hk && Number.isFinite(hk) ? Math.min(Qk, Math.max(0, hk - .2)) : Qk
        }(this.hM, Qk, xk, ck), ck, xk, mk);
        if (Hk >= ck) return 1;
        for (let Jk = 0; Jk < 3; Jk++) hk[Jk] = Qk[Jk] + xk[Jk] * Hk;
        return Hk / ck
      }
      placeGoal(kk, mk) {
        const Gk = this.settings.offset;
        let Qk = Gk[0],
          hk = Gk[2];
        if ("target" === this.settings.offsetSpace) {
          const kk = this.targets.heading(mk),
            ck = Math.cos(kk),
            xk = Math.sin(kk);
          Qk = Gk[0] * ck + Gk[2] * xk, hk = -Gk[0] * xk + Gk[2] * ck
        }
        this.goal[0] = kk[0] + Qk, this.goal[1] = kk[1] + Gk[1], this.goal[2] = kk[2] + hk
      }
    }
    class CG {
      constructor(kk, mk, Gk, Qk) {
        var hk, ck;
        this.settings = kk, this.hM = mk, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = kk.keyframes.length > 0 ? new ZG(kk.keyframes, null === (hk = kk.smooth) || void 0 === hk || hk, null !== (ck = kk.loop) && void 0 !== ck && ck) : null, this.base = pm(Qk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = kk => Gk.aimPoint(kk)
      }
      update(kk, mk, Gk) {
        this.elapsedMs += kk;
        const Qk = zm(this.settings, this.hM);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Qk, this.base) : this.base.fov = Qk, lm(this.base.position, Gk.position), Gk.fov = this.base.fov, mk.apply(this.base, Gk)
      }
      continueFrom(kk) {
        kk instanceof CG && Vk(kk.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = kk.elapsedMs, pm(kk.base, this.base))
      }
      reset(kk) {
        gG(this.base, kk), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function oG(kk, mk) {
      return function(kk, mk) {
        return Vk(kk, mk, Wk)
      }(kk, mk)
    }
    class RG {
      constructor(kk, mk, Gk) {
        var Qk;
        this.settings = kk, this.hM = mk, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const hk = null !== Gk && Gk.settings.mode === kk.mode,
          ck = hk ? Gk.pose : mk.getDefaultPose();
        this.pose = pm(ck, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = pm(hk ? Gk.lastGoodPose : ck, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new Fm(kk.playerLook), this.targets = null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.targets) && void 0 !== Qk ? Qk : new MG(mk);
        const xk = pm(ck, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        hk && Gk.look.unapply(xk, xk), this.mode = function(kk, mk, Gk, Qk) {
          switch (kk.mode) {
            case "fixed":
              return new pG(kk, mk, Gk, Qk);
            case "follow":
              return new qG(kk, mk, Gk, Qk);
            case "path":
              return new CG(kk, mk, Gk, Qk);
            case "frame":
              return new ym(kk, mk, Gk, Qk)
          }
        }(kk, mk, this.targets, xk), hk && (this.look.continueFrom(Gk.look), this.mode.continueFrom(Gk.mode))
      }
      update(kk, mk) {
        return this.look.update(kk, mk), this.mode.update(kk, this.look, this.pose, mk), Cm(this.pose) ? pm(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), pm(this.lastGoodPose, this.pose), this.mode.reset(Cm(this.lastGoodPose) ? this.lastGoodPose : this.hM.getDefaultPose())), this.pose
      }
    }

    function PG(kk) {
      return [0, 0, kk[2], kk[3]]
    }
    class LG {
      constructor(kk) {
        this.hM = kk, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new Um, this.shot = null, this.blend = null, this.mixed = {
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
      setSettings(kk) {
        const mk = function(kk) {
          if ("object" !== typeof kk || null === kk) return {
            mode: "default"
          };
          const mk = {
              blendInMs: im(kk.blendInMs, 0, zk),
              blendEasing: wm(kk.blendEasing),
              transition: Om(kk.transition),
              letterbox: Km(kk.letterbox),
              hideHud: Km(kk.hideHud)
            },
            Gk = {
              mode: "default",
              ...mk
            };
          if ("default" === kk.mode || "fixed" === kk.mode && !qm(kk.position, 3)) return Gk;
          const Qk = {
            ...mk,
            fov: im(kk.fov, Ak, yk),
            playerFacing: (hk = kk.playerFacing, Rm.includes(hk) ? hk : void 0),
            playerLook: Em(kk.playerLook)
          };
          var hk, ck, xk;
          switch (kk.mode) {
            case "fixed":
              return {
                ...kk, ...Qk, position: Im(kk.position), lookAt: Tm(kk.lookAt), lookDirection: am(kk.lookDirection)
              };
            case "follow":
              return {
                ...kk, ...Qk, target: "string" === typeof kk.target ? kk.target : void 0, anchor: (xk = kk.anchor, Pm.includes(xk) ? xk : void 0), lookAt: Tm(kk.lookAt), offset: (ck = kk.offset, Array.isArray(ck) ? [Lm(ck[0], -Fk, Fk, 0), Lm(ck[1], -Fk, Fk, 0), Lm(ck[2], -Fk, Fk, 0)] : [0, 0, 0]), lookDirection: am(kk.lookDirection), smoothMs: im(kk.smoothMs, 0, fk)
              };
            case "path":
              return {
                ...kk, ...Qk, keyframes: Bm(kk.keyframes)
              };
            case "frame":
              return {
                ...kk, ...Qk, targets: Dm(kk.targets), viewHeading: im(kk.viewHeading, -Hm, Hm), viewElevation: im(kk.viewElevation, 0, Jm), padding: im(kk.padding, 0, xm), closestDistance: im(kk.closestDistance, 0, xm), furthestDistance: im(kk.furthestDistance, 0, xm), smoothMs: im(kk.smoothMs, 0, fk)
              };
            default:
              return Gk
          }
        }(kk);
        if (Vk(mk, this.pending ? this.pending.settings : this.settings)) return;
        const Gk = oG(this.settings, mk);
        if (void 0 !== mk.transition && !Gk) return this.pending = {
          settings: mk,
          shot: "default" === mk.mode ? null : new RG(mk, this.hM, null)
        }, void this.fade.fadeOut(mk.transition);
        const Qk = null !== this.pending;
        this.pending = null, !Qk && Gk || this.fade.fadeIn(km), this.show(mk, !1)
      }
      show(kk, mk) {
        var Gk, Qk;
        if (Vk(kk, this.settings)) return;
        const hk = !mk && oG(this.settings, kk);
        this.settings = kk;
        const ck = null !== this.blend && this.blend.elapsedMs > 0,
          xk = pm(this.hasOutput ? this.output : this.hM.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === kk.mode ? null : new RG(kk, this.hM, mk ? null : this.shot), hk) return;
        const Hk = mk || !this.shot && !this.hasOutput ? 0 : null !== (Gk = kk.blendInMs) && void 0 !== Gk ? Gk : 0;
        if (Hk <= 0) return void(this.blend = null);
        const Jk = (0, em.v)(null !== (Qk = kk.blendEasing) && void 0 !== Qk ? Qk : "easeInOut");
        this.blend = {
          from: xk,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Hk,
          easing: ck ? PG(Jk) : Jk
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
      update(kk, mk) {
        const Gk = Number.isFinite(kk) && kk > 0 ? kk : 0;
        if (this.fade.advance(Gk) && null !== this.pending) {
          const {
            settings: kk
          } = this.pending;
          this.pending = null, this.show(kk, !0)
        }
        this.loadingPositions.length = 0;
        const Qk = this.pending;
        if (null !== Qk && void 0 !== Qk && Qk.shot) {
          const kk = "path" === Qk.settings.mode ? 0 : Gk;
          this.noteLoadingPosition(Qk.shot.update(kk, gm).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const hk = this.shot ? this.shot.update(Gk, mk) : this.hM.getDefaultPose();
        this.shot && this.noteLoadingPosition(hk.position);
        const ck = this.blend;
        if (!ck) return this.writeOutput(hk);
        ck.elapsedMs += Gk;
        const xk = Math.min(1, ck.elapsedMs / ck.durationMs);
        if (ck.headingDelta = Number.isFinite(ck.headingDelta) ? (0, bk.A)(ck.headingDelta, hk.heading - ck.from.heading) : (0, bk.y)(ck.from.heading, hk.heading), function(kk, mk, Gk, Qk, hk) {
            for (let ck = 0; ck < 3; ck++) hk.position[ck] = kk.position[ck] + (mk.position[ck] - kk.position[ck]) * Qk;
            hk.heading = (0, bk.u)(kk.heading + Gk * Qk), hk.pitch = kk.pitch + (mk.pitch - kk.pitch) * Qk, hk.fov = kk.fov + (mk.fov - kk.fov) * Qk
          }(ck.from, hk, ck.headingDelta, (0, em.s)(xk, ck.easing), this.mixed), xk >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else ck.fromScripted && this.noteLoadingPosition(ck.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(kk) {
        if (kk.every(Number.isFinite)) {
          const mk = this.loadingPositions;
          mk.push(lm(kk, this.loadingSlots[mk.length]))
        }
      }
      writeOutput(kk) {
        const mk = this.output;
        Cm(kk) ? pm(kk, mk) : this.hasOutput || pm(this.hM.getDefaultPose(), mk), mk.pitch = (0, bk.i)(mk.pitch);
        const Gk = this.hM.getDefaultFov(),
          Qk = Number.isFinite(Gk) && Gk > 0 && Gk < 180,
          hk = Qk ? Math.min(Ak, Gk) : Ak,
          ck = Qk ? Math.max(yk, Gk) : yk;
        return mk.fov = Number.isFinite(mk.fov) ? Math.min(ck, Math.max(hk, mk.fov)) : ck, this.hasOutput = !0, mk
      }
    }
    var iG = Gk(44004),
      IG = Gk(4216),
      TG = Gk(439);

    function vG(kk, mk) {
      switch (kk) {
        case TG.s.next:
          return 1;
        case TG.s.previous:
          return -1;
        case TG.s.view:
          return mk.viewClickSwitches ? 1 : 0;
        default:
          return null
      }
    }
    class SG {
      constructor(kk, mk) {
        this.now = kk, this.core = mk, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !1, this.predicted = null
      }
      shown() {
        var kk, mk;
        return null !== (kk = null === (mk = this.predicted) || void 0 === mk ? void 0 : mk.settings) && void 0 !== kk ? kk : null
      }
      serverCamera(kk) {
        const mk = this.afterReset || null === kk || void 0 === kk ? void 0 : kk.switchSeq;
        this.afterReset = !1;
        const Gk = "number" === typeof mk && Number.isInteger(mk) && mk >= 0 ? mk : void 0,
          Qk = this.serverSeq;
        if (this.serverSeq = Gk, void 0 === Gk || void 0 !== Qk && Gk < Qk) return this.sent = null !== Gk && void 0 !== Gk ? Gk : 0, this.drop(), !0;
        this.sent = Math.max(this.sent, Gk);
        const hk = this.predicted;
        return null === hk || ("follow" !== (null === kk || void 0 === kk ? void 0 : kk.mode) ? (this.drop(), !0) : !(Gk < hk.seq) && (this.predicted = null, !0))
      }
      click(kk, mk, Gk, Qk) {
        var hk, ck;
        if (!mk || null === vG(kk, mk) || void 0 === this.serverSeq) return null;
        const xk = this.now();
        xk - this.lastClickAt > 1500 && (this.drop(), this.sent = this.serverSeq), this.lastClickAt = xk;
        const Hk = ++this.sent,
          Jk = function(kk, mk, Gk, Qk) {
            const hk = vG(kk, mk),
              {
                order: ck
              } = mk;
            if (null === hk || 0 === hk || "follow" !== Gk.mode || void 0 === Gk.target) return null;
            const xk = (0, TG.Ac)(ck, Gk.target, hk);
            if (null === xk || xk === Gk.target) return null;
            const Hk = Qk(xk);
            if (null === Hk) return null;
            const [Jk, dk, Zk] = Hk, jk = ck.includes(Gk.target) ? Qk(Gk.target) : null, Mk = null !== jk && Math.hypot(jk[0] - Jk, jk[1] - dk, jk[2] - Zk) <= TG.t;
            return {
              ...Gk,
              target: xk,
              blendInMs: Mk ? TG.u : 0
            }
          }(kk, mk, null !== (hk = null === (ck = this.predicted) || void 0 === ck ? void 0 : ck.settings) && void 0 !== hk ? hk : Gk, Qk);
        if ("follow" !== (null === Jk || void 0 === Jk ? void 0 : Jk.mode) || void 0 === Jk.target) return null;
        this.predicted = {
          seq: Hk,
          settings: Jk
        };
        const dk = Number(Jk.target);
        var Zk;
        Number.isInteger(dk) && (null === (Zk = this.core) || void 0 === Zk || Zk.predict(dk, Hk));
        return Jk
      }
      expire() {
        return !(null === this.predicted || this.now() - this.lastClickAt <= 1500) && (this.drop(), !0)
      }
      reset() {
        this.predicted = null, this.serverSeq = void 0, this.sent = 0, this.lastClickAt = -1 / 0, this.afterReset = !0
      }
      drop() {
        var kk;
        null !== this.predicted && (this.predicted = null, null === (kk = this.core) || void 0 === kk || kk.clear())
      }
    }

    function uG(kk) {
      if (!um(kk)) return null;
      const mk = Number(kk);
      return (0 | mk) === mk ? mk : null
    }
    class DG {
      constructor(kk) {
        this.api = kk, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.vc = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = lk._c, this.localName = String(lk._c)
      }
      readView() {
        this.defaultPoseRead = !1, this.vc = null;
        const kk = this.api.queries.directorView() >= lk.Bb.BYTES ? this.api.scratchData(lk.Bb.BYTES, "the director's view") : null;
        null !== kk && (this.defaultFov = (0, Kk.s)(lk.Bb.fov(kk, 0)), this.baseFov = (0, Kk.s)(lk.Bb.baseFov(kk, 0)), this.aspect = lk.Bb.aspect(kk, 0), this.bodyHeading = lk.Bb.bodyHeading(kk, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(kk) {
        this.viewHeading = kk
      }
      get localPlayerId() {
        const kk = lk.r.localId(this.api.apiView, 0);
        return kk !== this.localId && (this.localId = kk, this.localName = String(kk)), this.localName
      }
      getEntityPosition(kk) {
        return this.readEntity(kk) ? this.entityFeet : null
      }
      getEntityAimPoint(kk) {
        return this.readEntity(kk) ? this.entityAim : null
      }
      getEntityHeading(kk) {
        const mk = uG(kk);
        if (null === mk) return null;
        const Gk = lk.r.localId(this.api.apiView, 0);
        return mk === Gk && Gk !== lk._c ? this.viewHeading : this.readEntity(kk) ? this.entityHeading : null
      }
      getEntityPitch(kk) {
        return this.readEntity(kk) ? this.entityPitch : null
      }
      getEntityLookHeading(kk) {
        return this.readEntity(kk) ? this.entityLookHeading : null
      }
      raycastTerrain(kk, mk, Gk) {
        const Qk = this.api.queries.cameraSweep(kk[0], kk[1], kk[2], mk[0], mk[1], mk[2], Gk);
        return Qk < Gk - 1e-6 ? Qk : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const kk = this.defaultPose;
        kk.fov = this.defaultFov;
        const mk = this.api.queries.directorDefaultPose() >= lk.tb.BYTES ? this.api.scratchData(lk.tb.BYTES, "the director's default pose") : null;
        if (null === mk) return kk;
        for (let Gk = 0; Gk < 3; Gk++) kk.position[Gk] = lk.tb.eye(mk, 0, Gk);
        return kk.heading = lk.tb.heading(mk, 0), kk.pitch = lk.tb.pitch(mk, 0), kk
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
      readEntity(kk) {
        const mk = uG(kk);
        if (null === mk) return !1;
        if (mk === this.vc) return this.entityLive;
        this.vc = mk;
        const Gk = this.api.queries.directorEntity(mk) >= lk.vb.BYTES ? this.api.scratchData(lk.vb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Gk, null === Gk) return !1;
        for (let ck = 0; ck < 3; ck++) this.entityFeet[ck] = lk.vb.feet(Gk, 0, ck), this.entityAim[ck] = this.entityFeet[ck];
        this.entityAim[1] += lk.vb.eyeHeight(Gk, 0), this.entityHeading = lk.vb.heading(Gk, 0);
        const Qk = lk.vb.pitch(Gk, 0);
        this.entityPitch = Number.isNaN(Qk) ? null : Qk;
        const hk = lk.vb.lookHeading(Gk, 0);
        return this.entityLookHeading = Number.isNaN(hk) ? null : hk, !0
      }
    }
    const aG = {
        mode: "default"
      },
      wG = {
        show: () => {},
        clear: () => {}
      };

    function EG() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class YG {
      constructor(kk) {
        this.options = kk, this.hM = void 0, this.director = void 0, this.latest = aG, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          mY: 0,
          ZY: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = lk.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Gw = new Int32Array(3 * lk.Kd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * lk.Kd), this.switchPrediction = void 0, this.hM = new DG(kk.api), this.director = new LG(this.hM), this.switchPrediction = new SG((() => this.now()), kk.watched)
      }
      settingsChanged(kk) {
        let mk = aG;
        if (kk.length > 0) try {
          mk = (0, iG.e)(kk)
        } catch {}
        this.latest = mk, this.switchPrediction.serverCamera(mk) && (this.pending = mk)
      }
      predictSpectatorSwitch(kk, mk) {
        const Gk = this.switchPrediction.click(kk, mk, this.latest, (kk => this.hM.getEntityPosition(kk)));
        null !== Gk && (this.pending = Gk)
      }
      call(kk, mk, Gk, Qk, hk, ck) {
        var xk, Hk;
        this.holding = !1;
        const Jk = this.answeredPose && 0 === (Qk & lk.xb.Held);
        let dk;
        try {
          dk = this.answer(kk, mk, Gk, Qk, hk, ck), this.threw = !1
        } catch (Zk) {
          this.options.reportError(Zk);
          dk = !this.threw && this.answeredPose && !Jk ? this.sendLastPose() : lk.qb.None, this.threw = !0
        }
        return this.answeredPose = dk !== lk.qb.None, this.holding = this.answeredPose && !Jk, null === (xk = (Hk = this.options).showFacing) || void 0 === xk || xk.call(Hk, this.holding ? this.facing : null), dk
      }
      holdsView() {
        return this.holding
      }
      answer(kk, mk, Gk, Qk, hk, ck) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          hM: xk
        } = this;
        xk.readView();
        if (0 !== (Qk & lk.xb.Held) || xk.setViewHeading((0, bk.u)(xk.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
          const kk = this.pending;
          this.pending = void 0, this.director.setSettings(kk), this.syncShownSettings()
        }
        this.readLook((0, IG.b)(mk), (0, IG.b)(Gk), Qk, (0, IG.b)(hk), (0, IG.b)(ck));
        const Hk = this.director.update(kk / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Hk) return lk.qb.None;
        const Jk = this.lastPose;
        return lm(Hk.position, Jk.position), Jk.heading = (0, bk.u)(Hk.heading), Jk.pitch = (0, bk.i)(Hk.pitch), Jk.fovRadians = (0, Kk.j)(Hk.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return lk.qb.Pose;
        switch (this.facing) {
          case "camera":
            return lk.qb.FaceCamera;
          case "cursor":
            return lk.qb.FaceCursor;
          default:
            return lk.qb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: kk,
          heading: mk,
          pitch: Gk,
          fovRadians: Qk
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(kk[0], kk[1], kk[2], mk, Gk, Qk) ? lk.qb.None : this.lastAnswer
      }
      afterFrame(kk) {
        kk ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = aG, this.switchPrediction.reset(), this.idle()
      }
      restart() {
        const kk = this.holding;
        this.idle(), this.holding = kk
      }
      idle() {
        var kk, mk, Gk;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new LG(this.hM), this.pending = null !== (kk = this.switchPrediction.shown()) && void 0 !== kk ? kk : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (mk = (Gk = this.options).showFacing) || void 0 === mk || mk.call(Gk, null), this.setCentres(0)
      }
      syncShownSettings() {
        const kk = this.director.getSettings();
        if (kk === this.shownSettings) return;
        this.shownSettings = kk;
        const mk = function(kk) {
          var mk;
          const Gk = "default" === kk.mode ? "movement" : null !== (mk = kk.playerFacing) && void 0 !== mk ? mk : "movement";
          return "cursor" === Gk ? {
            facing: Gk,
            mouseTurns: null
          } : {
            facing: Gk,
            mouseTurns: "default" !== kk.mode && void 0 !== kk.playerLook ? "look" : "view"
          }
        }(kk);
        this.facing = mk.facing, this.mouseTurns = mk.mouseTurns
      }
      readLook(kk, mk, Gk, Qk, hk) {
        const ck = this.look;
        (0, Nm.i)(ck);
        const xk = 0 !== (Gk & lk.xb.LookPointed);
        if (null === this.mouseTurns && !xk) return ck.mY = 0, ck.ZY = 0, void(ck.pointedAt = void 0);
        let Hk;
        xk && (this.pointedAt.heading = Qk, this.pointedAt.pitch = hk, Hk = this.pointedAt);
        const {
          hM: Jk
        } = this;
        Jk.setViewHeading(function(kk, mk, Gk, Qk, hk, ck) {
          return ck.mY = 0, ck.ZY = 0, ck.pointedAt = void 0, void 0 !== Qk ? hk ? (ck.pointedAt = Qk, kk) : (0, bk.u)(Qk.heading) : hk ? (ck.mY = mk, ck.ZY = Gk, kk) : (0, bk.u)(kk + mk)
        }(Jk.getViewHeading(), kk, mk, Hk, "look" === this.mouseTurns, ck))
      }
      writeCentres(kk) {
        const mk = this.next,
          Gk = Math.min(kk.length, lk.Kd);
        for (let Qk = 0; Qk < Gk; Qk++)
          for (let Gk = 0; Gk < 3; Gk++) mk[3 * Qk + Gk] = Math.floor(kk[Qk][Gk] / lk.E);
        this.setCentres(Gk)
      }
      setCentres(kk) {
        const {
          Gw: mk,
          next: Gk
        } = this;
        let Qk = kk === this.centresLen;
        for (let hk = 0; Qk && hk < 3 * kk; hk++) Qk = mk[hk] === Gk[hk];
        Qk || (mk.fill(0), mk.set(Gk.subarray(0, 3 * kk)), this.centresLen = kk, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const kk = this.options.cmd();
        null !== kk && (0, lk.Jf)(kk, 0, this.Gw, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var kk, mk, Gk;
        return null !== (kk = null === (mk = (Gk = this.options).screen) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : wG
      }
      hidden() {
        var kk;
        return (null !== (kk = this.options.isPageHidden) && void 0 !== kk ? kk : EG)()
      }
      now() {
        var kk, mk, Gk;
        return null !== (kk = null === (mk = (Gk = this.options).now) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : performance.now()
      }
    }
    var OG = Gk(906);
    var KG = Gk(41761);
    const bG = lk.E * lk.E * lk.E,
      tG = Math.log2(lk.E),
      BG = lk.E - 1,
      NG = 65535,
      WG = lk.S.BYTES / 4,
      VG = new Uint16Array(bG);

    function zG(kk, mk, Gk) {
      return kk * lk.E * lk.E + mk * lk.E + Gk
    }
    class AG {
      constructor(kk) {
        this.chunk = kk
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(kk, mk, Gk) {
        return zG(kk, mk, Gk)
      }
    }
    class yG {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class FG {
      constructor(kk, mk, Gk, Qk) {
        this.table = kk, this.slot = mk, this.generation = Gk, this.epoch = Qk, this.Yn = new AG(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = VG, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Mmk() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Jmk() {
        const kk = this.gameVoxels(),
          mk = this.layers ??= new Uint16Array(lk.E);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Gk = 0; 0 !== this.staleLayers; Gk++) {
          const Qk = 1 << Gk;
          0 !== (this.staleLayers & Qk) && (this.staleLayers &= ~Qk, mk[Gk] = fG(kk, Gk))
        }
        return mk
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const kk = this.voxelData(),
          mk = this.writes;
        if (null === mk || 0 === mk.ids.size) return kk;
        if (mk.from !== kk) {
          const Gk = mk.patched ??= new Uint16Array(bG);
          Gk.set(kk);
          for (const [kk, Qk] of mk.ids) Gk[kk] = Qk;
          mk.from = kk
        }
        return mk.patched
      }
      written(kk) {
        var mk;
        return null === (mk = this.writes) || void 0 === mk ? void 0 : mk.ids.get(kk)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(kk, mk, Gk) {
        const Qk = this.writes ??= new yG;
        Qk.ids.set(kk, mk), Gk && Qk.cleared.add(kk), null !== Qk.from && (Qk.patched[kk] = mk);
        const hk = 1 << (kk >> tG & BG);
        Qk.layers |= hk, this.staleLayers |= hk, this.writeCount++
      }
      clearWrites() {
        const kk = this.writes;
        null !== kk && (this.staleLayers |= kk.layers, kk.ids.clear(), kk.cleared.clear(), kk.layers = 0, kk.from = null)
      }
      dataCleared(kk) {
        var mk;
        return !0 === (null === (mk = this.writes) || void 0 === mk ? void 0 : mk.cleared.has(kk))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const kk = this.table.slotWords(),
          mk = this.slot * WG;
        if (this.epoch !== this.table.epoch || mk + WG > kk.length || 0 === kk[mk + 3] || kk[mk + 2] !== this.generation) return this.data = VG, this.dataPtr = 0, VG;
        this.version = kk[mk + 1];
        const Gk = kk[mk + 0],
          Qk = kk.buffer;
        return Gk === this.dataPtr && Qk === this.dataBuffer || (this.dataPtr = Gk, this.dataBuffer = Qk, this.data = this.table.voxelsAt(Qk, Gk)), this.data
      }
    }

    function fG(kk, mk) {
      const Gk = kk[mk * lk.E];
      for (let Qk = 0; Qk < lk.E; Qk++) {
        const hk = zG(Qk, mk, 0);
        for (let mk = 0; mk < lk.E; mk++)
          if (kk[hk + mk] !== Gk) return NG
      }
      return Gk
    }
    const rG = new Uint32Array(0);

    function sG(kk, mk, Gk) {
      return zG(kk & BG, mk & BG, Gk & BG)
    }
    class kQ {
      constructor(kk, mk) {
        this.memory = kk, this.apiView = mk, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = rG, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = rG, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(kk, mk, Gk, Qk, hk, ck) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ck === lk.U.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (ck !== lk.U.Stored && ck !== lk.U.Unloaded) throw new gk.e(`ChunkSlot flags ${ck}`);
        const xk = (0, KG.c)(kk, mk, Gk);
        if (xk < 0) return null;
        if (ck === lk.U.Unloaded) return this.chunks.delete(xk), null;
        const Hk = this.chunks.get(xk);
        return (null === Hk || void 0 === Hk ? void 0 : Hk.slot) === Qk && Hk.generation === hk || this.chunks.set(xk, new FG(this, Qk, hk, this.epoch)), void 0 === Hk ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const kk = this.apiView(),
          mk = lk.r.chunkSlotsPtr(kk, 0),
          Gk = lk.r.chunkSlotsLen(kk, 0);
        mk === this.slotsPtr && Gk === this.slotsLen || (this.slotsPtr = mk, this.slotsLen = Gk, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const kk = this.apiView(),
          mk = lk.r.walkThroughPtr(kk, 0),
          Gk = lk.r.walkThroughLen(kk, 0);
        mk === this.walkPtr && Gk === this.walkLen || (this.walkPtr = mk, this.walkLen = Gk, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const kk of this.written) kk.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const kk = this.memory().buffer;
        var mk;
        kk !== this.slotsBuffer && (this.slotsBuffer = kk, this.slots = null !== (mk = (0, gk.r)(Uint32Array, kk, this.slotsPtr, this.slotsLen * WG, "the chunk directory")) && void 0 !== mk ? mk : rG);
        return this.slots
      }
      voxelsAt(kk, mk) {
        try {
          var Gk;
          return null !== (Gk = (0, gk.r)(Uint16Array, kk, mk, bG, "a chunk's voxels")) && void 0 !== Gk ? Gk : VG
        } catch (Qk) {
          if (!(Qk instanceof gk.e)) throw Qk;
          return this.corruption ??= Qk, VG
        }
      }
      chunk(kk, mk, Gk) {
        var Qk;
        return null !== (Qk = this.chunks.get((0, KG.c)(kk, mk, Gk))) && void 0 !== Qk ? Qk : null
      }
      isLoaded(kk, mk, Gk) {
        return void 0 !== this.chunkAt(Math.floor(kk), Math.floor(mk), Math.floor(Gk))
      }
      vH(kk, mk, Gk) {
        var Qk;
        const hk = Math.floor(kk),
          ck = Math.floor(mk),
          xk = Math.floor(Gk),
          Hk = this.chunkAt(hk, ck, xk);
        if (!Hk) return 0;
        const Jk = sG(hk, ck, xk);
        return null !== (Qk = Hk.written(Jk)) && void 0 !== Qk ? Qk : Hk.voxelData()[Jk]
      }
      setOverlay(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ck = this.chunkAt(kk, mk, Gk);
        return !!ck && (ck.hasWrites() || this.written.push(ck), ck.write(sG(kk, mk, Gk), Qk, hk), !0)
      }
      version(kk, mk, Gk) {
        var Qk, hk;
        return null !== (Qk = null === (hk = this.chunks.get((0, KG.c)(kk, mk, Gk))) || void 0 === hk ? void 0 : hk.Mmk) && void 0 !== Qk ? Qk : null
      }
      scan(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
        const Jk = lk.E;
        let dk = 0;
        for (let Zk = Math.floor(mk / Jk); Zk * Jk < hk; Zk++) {
          const jk = Zk * Jk,
            Mk = Math.min(hk - jk, Jk);
          for (let hk = Math.floor(kk / Jk); hk * Jk < Qk; hk++) {
            const nk = hk * Jk,
              ek = Math.min(Qk - nk, Jk);
            for (let Qk = Math.floor(Gk / Jk); Qk * Jk < ck; Qk++) {
              const Xk = this.chunks.get((0, KG.c)(hk, Zk, Qk));
              if (!Xk) continue;
              const Uk = Qk * Jk,
                gk = Math.max(Gk - Uk, 0),
                lk = Math.min(ck - Uk, Jk),
                pk = Xk.Jmk,
                qk = Xk.gameVoxels();
              for (let Gk = Math.max(mk - jk, 0); Gk < Mk; Gk++) {
                const mk = pk[Gk];
                if (mk === NG || 0 !== xk[mk]) {
                  dk++;
                  for (let mk = Math.max(kk - nk, 0); mk < ek; mk++) {
                    const kk = zG(mk, Gk, 0);
                    for (let Qk = gk; Qk < lk; Qk++) {
                      const hk = qk[kk + Qk];
                      0 !== xk[hk] && Hk.push(nk + mk, jk + Gk, Uk + Qk, hk)
                    }
                  }
                }
              }
            }
          }
        }
        return dk
      }
      columnTops(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        ! function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk) {
          const jk = OG.f.Nj,
            Mk = hk - Gk;
          let nk = Mk * (ck - Qk);
          dk.fill(0, 0, nk);
          for (let ek = Math.floor((Hk - 1) / jk);
            (ek + 1) * jk > xk; ek--) {
            const Xk = ek * jk;
            for (let Uk = Math.floor(Gk / jk); Uk * jk < hk; Uk++) {
              const gk = Uk * jk,
                lk = Math.max(Gk - gk, 0),
                pk = Math.min(hk - gk, jk);
              for (let hk = Math.floor(Qk / jk); hk * jk < ck; hk++) {
                const qk = kk(Uk, ek, hk);
                if (!qk) continue;
                const Ck = hk * jk,
                  Rk = Math.max(Qk - Ck, 0),
                  Pk = Math.min(ck - Ck, jk),
                  Lk = qk.Jmk,
                  ik = qk.Yn,
                  Ik = ik.data;
                for (let kk = Math.min(Hk - 1 - Xk, jk - 1); kk >= Math.max(xk - Xk, 0); kk--) {
                  const hk = Lk[kk],
                    ck = hk === mk;
                  if (ck || 0 !== Jk[hk]) {
                    for (let mk = lk; mk < pk; mk++)
                      for (let xk = Rk; xk < Pk; xk++) {
                        const Hk = (Ck + xk - Qk) * Mk + gk + mk - Gk;
                        if (0 !== dk[Hk]) continue;
                        const jk = ck ? Ik[ik.index(mk, kk, xk)] : hk;
                        0 !== Jk[jk] && (dk[Hk] = jk, Zk[Hk] = Xk + kk, nk--)
                      }
                    if (0 === nk) return
                  }
                }
              }
            }
          }
        }(((kk, mk, Gk) => {
          var Qk;
          return null !== (Qk = this.chunks.get((0, KG.c)(kk, mk, Gk))) && void 0 !== Qk ? Qk : null
        }), NG, kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk)
      }
      dataCleared(kk, mk, Gk) {
        var Qk;
        const hk = Math.floor(kk),
          ck = Math.floor(mk),
          xk = Math.floor(Gk);
        return !0 === (null === (Qk = this.chunkAt(hk, ck, xk)) || void 0 === Qk ? void 0 : Qk.dataCleared(sG(hk, ck, xk)))
      }
      isWalkThrough(kk) {
        if (!Number.isInteger(kk) || kk < 0 || kk > 65535) return !1;
        const mk = this.walkWords(),
          Gk = kk >>> 5;
        return Gk < mk.length && 1 === (mk[Gk] >>> (31 & kk) & 1)
      }
      walkWords() {
        const kk = this.memory().buffer;
        var mk;
        kk !== this.walkBuffer && (this.walkBuffer = kk, this.walk = null !== (mk = (0, gk.r)(Uint32Array, kk, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== mk ? mk : rG);
        return this.walk
      }
      chunkAt(kk, mk, Gk) {
        if ((0 | kk) !== kk || (0 | mk) !== mk || (0 | Gk) !== Gk) return;
        const Qk = (0, KG.c)(kk >> tG, mk >> tG, Gk >> tG);
        return Qk !== this.lastKey && (this.lastKey = Qk, this.lastChunk = this.chunks.get(Qk)), this.lastChunk
      }
    }
    var mQ = Gk(45244),
      GQ = Gk(54200),
      QQ = Gk(9761),
      hQ = Gk(54207);
    const cQ = {
        ZJ: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(xk.cc.map((kk => [kk, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(xk.cc.map((kk => [kk, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      xQ = {
        [uk.d.WOOD]: {},
        [uk.d.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [uk.d.SPEED]: {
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
      HQ = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      JQ = {
        ZJ: 2.5,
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
        steering: HQ
      },
      dQ = {
        ...HQ,
        gripStrength: 5,
        turnRate: 2.2
      },
      ZQ = {
        ZJ: 3,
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
        steering: dQ,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function jQ(kk, mk) {
      return {
        ...ZQ,
        speedMultiplier: mk,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: kk
        },
        horizontalBounciness: 0,
        steering: {
          ...dQ,
          turnRate: 1.65
        }
      }
    }
    const MQ = {
      [uk.h.KART]: {},
      [uk.h.OFF_ROADER]: ZQ,
      [uk.h.CAR]: {
        ZJ: 2.75,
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
          ...HQ,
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
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((kk => [kk, .6])))
      },
      [uk.h.GOLD_MINING_DRILL]: jQ("Gold Mining Drill", 5),
      [uk.h.IRON_MINING_DRILL]: jQ("Iron Mining Drill", 4),
      [uk.h.DIAMOND_MINING_DRILL]: jQ("Diamond Mining Drill", 6),
      [uk.h.MOONSTONE_MINING_DRILL]: jQ("Moonstone Mining Drill", 7),
      [uk.h.ARMORED_CAR]: {
        ZJ: 4.5,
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
          ...HQ,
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

    function nQ(kk) {
      return {
        model: "cameraDirection",
        maxSpeed: kk,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const eQ = {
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
          activeMovementType: uk.l.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: nQ(13)
      },
      XQ = {
        [uk.j.WOOD]: {},
        [uk.j.IRON]: {
          airborneMovement: nQ(17)
        },
        [uk.j.GOLD]: {
          airborneMovement: nQ(21)
        },
        [uk.j.DIAMOND]: {
          airborneMovement: nQ(25)
        }
      },
      UQ = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...lQ("Red"),
        airborneMode: {
          activeMovementType: uk.l.FLOATING,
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
      gQ = {
        [uk.b.YELLOW]: lQ("Yellow"),
        [uk.b.WHITE]: lQ("White"),
        [uk.b.RED]: lQ("Red"),
        [uk.b.PURPLE]: lQ("Purple"),
        [uk.b.PINK]: lQ("Pink"),
        [uk.b.ORANGE]: lQ("Orange"),
        [uk.b.MAGENTA]: lQ("Magenta"),
        [uk.b.LIME]: lQ("Lime"),
        [uk.b.LIGHT_GRAY]: lQ("Light Gray"),
        [uk.b.LIGHT_BLUE]: lQ("Light Blue"),
        [uk.b.GREEN]: lQ("Green"),
        [uk.b.GRAY]: lQ("Gray"),
        [uk.b.CYAN]: lQ("Cyan"),
        [uk.b.BROWN]: lQ("Brown"),
        [uk.b.BLUE]: lQ("Blue"),
        [uk.b.BLACK]: lQ("Black")
      };

    function lQ(kk) {
      return {
        effect: {
          name: "Floating",
          icon: `${kk} Balloon`,
          duration: 16e3
        }
      }
    }
    const pQ = {
      [uk.r.ROTATION_1]: {
        fixedHeading: 0
      },
      [uk.r.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [uk.r.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [uk.r.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var qQ = function(kk) {
      return kk[kk.Unset = 0] = "Unset", kk[kk.Off = 1] = "Off", kk[kk.On = 2] = "On", kk
    }(qQ || {});
    class CQ {
      constructor(kk, mk) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...hQ.e,
          ...kk
        };
        const Gk = {};
        for (const Jk in mk) {
          const kk = Number(Jk);
          Gk[kk] = {
            ...this.baseSettings,
            ...mk[kk]
          }
        }
        this.tierSettings = {
          ...Gk
        };
        const Qk = {},
          hk = {};
        for (const Jk in this.baseSettings) {
          const kk = this.baseSettings[Jk];
          if ("number" !== typeof kk) continue;
          let mk = kk,
            Gk = kk;
          for (const Qk in this.tierSettings) {
            const kk = this.tierSettings[Qk][Jk];
            "number" === typeof kk && (kk > Gk && (Gk = kk), kk < mk && (mk = kk))
          }
          Qk[Jk] = mk, hk[Jk] = Gk
        }
        this.minSettings = {
          ...Qk
        }, this.maxSettings = {
          ...hk
        };
        const ck = this.buildTierLookups((kk => kk.speedMultiplierByBlock), oQ),
          xk = this.buildTierLookups((kk => kk.canAutoStepByBlock), RQ);
        this.baseBlockLookups = {
          speedMultiplier: ck.base,
          canAutoStep: xk.base
        };
        const Hk = {};
        for (const Jk in this.tierSettings) {
          const kk = Number(Jk);
          Hk[kk] = {
            speedMultiplier: ck.tiers[kk],
            canAutoStep: xk.tiers[kk]
          }
        }
        this.tierBlockLookups = Hk
      }
      getAllSettingsForTier(kk) {
        return null === kk ? this.baseSettings : this.tierSettings[kk]
      }
      getBlockLookupsForTier(kk) {
        return null === kk ? this.baseBlockLookups : this.tierBlockLookups[kk]
      }
      getMinSetting(kk) {
        return this.minSettings[kk]
      }
      getMaxSetting(kk) {
        return this.maxSettings[kk]
      }
      buildTierLookups(kk, mk) {
        const Gk = kk(this.baseSettings),
          Qk = mk(Gk),
          hk = {};
        for (const ck in this.tierSettings) {
          const xk = Number(ck),
            Hk = kk(this.tierSettings[xk]);
          hk[xk] = Hk === Gk ? Qk : mk(Hk)
        }
        return {
          base: Qk,
          tiers: hk
        }
      }
    }

    function oQ(kk) {
      return (0, xk.ic)(kk) ? null : (0, xk.P)(QQ.j, (mk => {
        var Gk;
        return null !== (Gk = kk[(0, QQ.f)(mk)]) && void 0 !== Gk ? Gk : 1
      }), Float64Array)
    }

    function RQ(kk) {
      return (0, xk.ic)(kk) ? null : (0, xk.P)(QQ.j, (mk => {
        const Gk = kk[(0, QQ.f)(mk)];
        return void 0 === Gk ? qQ.Unset : Gk ? qQ.On : qQ.Off
      }), Uint8Array)
    }
    const PQ = {
      [uk.o.DEFAULT]: new CQ(hQ.e, {}),
      [uk.o.BOAT]: new CQ(cQ, xQ),
      [uk.o.GLIDER]: new CQ(eQ, XQ),
      [uk.o.BALLOON]: new CQ(UQ, gQ),
      [uk.o.SLEEPING]: new CQ({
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
      }, pQ),
      [uk.o.RIDING_MOB]: new CQ({
        ZJ: 1,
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
      [uk.o.CAR]: new CQ(JQ, MQ),
      [uk.o.HOVERCRAFT]: new CQ({
        ZJ: .5,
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
    const LQ = (0, QQ.h)("Water"),
      iQ = (0, QQ.h)("Lava"),
      IQ = ((0, QQ.h)("Air"), (0, QQ.h)("River Water"), {
        physicsState: {
          type: uk.o.CAR,
          tier: uk.h.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      }),
      TQ = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function vQ(kk, mk, Gk) {
      return {
        meshItemName: `INTERNAL_MESH_${kk}`,
        physicsState: {
          type: uk.o.CAR,
          tier: mk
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
            icon: kk
          },
          ...Gk
        }
      }
    }
    const SQ = (uQ = uk.o.CAR, DQ = uk.h.OFF_ROADER, PQ[uQ].getAllSettingsForTier(DQ));
    var uQ, DQ;
    const aQ = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: uk.o.BOAT,
          tier: uk.d.WOOD
        },
        validBlockIds: [LQ, iQ],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: uk.o.BOAT,
          tier: uk.d.OBSIDIAN
        },
        validBlockIds: [LQ, iQ],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: uk.o.BOAT,
          tier: uk.d.SPEED
        },
        validBlockIds: [LQ],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: uk.o.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...IQ,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: uk.o.CAR,
          tier: uk.h.OFF_ROADER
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
        ...TQ,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: uk.o.CAR,
          tier: uk.h.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...TQ,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: uk.o.CAR,
          tier: uk.h.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...TQ,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: uk.o.CAR,
          tier: uk.h.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...TQ,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: uk.o.CAR,
          tier: uk.h.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: uk.o.CAR,
          tier: uk.h.ARMORED_CAR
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
          type: uk.o.CAR,
          tier: uk.h.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": vQ("City Mini", uk.h.CAR),
      "Muscle Car": vQ("Muscle Car", uk.h.CAR),
      "Police Car": vQ("Police Car", uk.h.CAR),
      "F1 Racer": vQ("F1 Racer", uk.h.KART),
      Truck: vQ("Truck", uk.h.ARMORED_CAR),
      "Monster Truck": vQ("Monster Truck", uk.h.OFF_ROADER),
      "Amphibious Buggy": {
        ...vQ("Amphibious Buggy", uk.h.OFF_ROADER, {
          ZJ: .5,
          jumpMultiplier: .5 * SQ.jumpMultiplier / SQ.ZJ,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...SQ.steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: vQ("Motorcycle", uk.h.KART)
    };
    Object.values(aQ).map((kk => kk.meshItemName));
    const wQ = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      EQ = {
        "Yellow Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.YELLOW
          }
        },
        "White Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.WHITE
          }
        },
        "Red Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.RED
          }
        },
        "Purple Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.PURPLE
          }
        },
        "Pink Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.PINK
          }
        },
        "Orange Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.ORANGE
          }
        },
        "Magenta Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.MAGENTA
          }
        },
        "Lime Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.LIME
          }
        },
        "Light Gray Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.GREEN
          }
        },
        "Gray Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.GRAY
          }
        },
        "Cyan Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.CYAN
          }
        },
        "Brown Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.BROWN
          }
        },
        "Blue Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.BLUE
          }
        },
        "Black Balloon": {
          ...wQ,
          physicsState: {
            type: uk.o.BALLOON,
            tier: uk.b.BLACK
          }
        }
      };
    const YQ = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      OQ = {
        "Wood Hang Glider": {
          ...YQ,
          physicsState: {
            type: uk.o.GLIDER,
            tier: uk.j.WOOD
          }
        },
        "Iron Hang Glider": {
          ...YQ,
          physicsState: {
            type: uk.o.GLIDER,
            tier: uk.j.IRON
          }
        },
        "Gold Hang Glider": {
          ...YQ,
          physicsState: {
            type: uk.o.GLIDER,
            tier: uk.j.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...YQ,
          physicsState: {
            type: uk.o.GLIDER,
            tier: uk.j.DIAMOND
          }
        }
      };
    const KQ = new Set(Object.values(EQ).map((kk => kk.physicsState.type))),
      bQ = new Set(Object.values(OQ).map((kk => kk.physicsState.type)));

    function tQ(kk) {
      return kk === uk.o.DEFAULT || function(kk) {
        return KQ.has(kk) || bQ.has(kk)
      }(kk)
    }
    var BQ = Gk(19),
      NQ = Gk(45249),
      WQ = Gk(42366),
      VQ = Gk(39059),
      zQ = Gk(45253);
    const AQ = {
        now: () => performance.now(),
        after: (kk, mk) => {
          const Gk = setTimeout(mk, kk);
          return () => {
            clearTimeout(Gk)
          }
        }
      },
      yQ = zQ.g / zQ.l * 1e3 + 200;
    class FQ {
      constructor(kk, mk, Gk) {
        this.send = kk, this.isSuspended = mk, this.clock = Gk, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(kk, mk) {
        const Gk = (0, zQ.n)(kk, mk);
        null !== Gk && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(kk)}: 100 are already waiting to be sent`) : (this.held.push({
          message: Gk,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(Gk))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < zQ.g || this.clock.now() - this.sentAt[0] >= yQ
      }
      sendNow(kk) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > zQ.g && this.sentAt.shift(), this.send(kk)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= zQ.i) return;
        const kk = this.held.map((kk => {
          let {
            message: mk
          } = kk;
          return mk.YJ
        }));
        this.held.length = 0, console.warn(`Dropping ${kk.length} game messages, the oldest held over ${zQ.i} ms: ${JSON.stringify(kk)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const kk = this.isSuspended() ? 250 : this.sentAt[0] + yQ - this.clock.now();
        this.cancelFlush = this.clock.after(kk, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const kk = this.held[0];
            this.held.shift(), this.sendNow(kk.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var fQ = Gk(4338),
      rQ = Gk.n(fQ);
    const sQ = [1, 1, 1];

    function kh(kk) {
      if (!kk) return [...sQ];
      try {
        const [mk, Gk, Qk] = rQ()(kk).rgb().array();
        return [mk / 255, Gk / 255, Qk / 255]
      } catch (mk) {
        return console.warn(`Invalid groundArrowPath colour "${kk}":`, mk), [...sQ]
      }
    }
    var mh = Gk(7847),
      Gh = Gk(932);
    const Qh = {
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
      hh = new Map,
      ch = new WeakMap;

    function xh(kk, mk) {
      let {
        howl: Gk,
        id: Qk,
        restore: hk,
        input: ck,
        masterGain: xk
      } = mk;
      Gk.off("stop", hk, Qk), Gk.off("end", hk, Qk), ch.delete(kk), kk.disconnect(ck), kk.connect(xk)
    }

    function Hh(kk, mk, Gk) {
      const Qk = hh.get(Gk);
      if ((null === Qk || void 0 === Qk ? void 0 : Qk.context) === kk) return Qk;
      const {
        hz: hk,
        dry: ck,
        wet: xk
      } = Qh[Gk], Hk = kk.createBiquadFilter();
      Hk.type = "lowpass", Hk.frequency.value = hk;
      const Jk = kk.createGain();
      if (Jk.gain.value = ck, Hk.connect(Jk).connect(mk), xk > 0) {
        const Gk = kk.createConvolver();
        Gk.buffer = function(kk) {
          const mk = Math.round(2.2 * kk.sampleRate),
            Gk = kk.createBuffer(2, mk, kk.sampleRate);
          for (let Qk = 0; Qk < 2; Qk++) {
            const kk = Gk.getChannelData(Qk);
            for (let Gk = 0; Gk < mk; Gk++) kk[Gk] = (2 * Math.random() - 1) * (1 - Gk / mk) ** 3
          }
          return Gk
        }(kk);
        const Qk = kk.createGain();
        Qk.gain.value = xk, Hk.connect(Gk).connect(Qk).connect(mk)
      }
      return hh.set(Gk, Hk), Hk
    }
    var Jh = Gk(38871);
    const dh = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Zh = [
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
      jh = Zh.map((kk => {
        let [mk] = kk;
        return mk
      })),
      Mh = Uint8Array.from(Zh, (kk => {
        let [, mk] = kk;
        return mk
      })),
      nh = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      eh = 8,
      Xh = [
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
    var Uh = Gk(13473),
      gh = Gk(38841),
      lh = Gk(1612),
      ph = Gk(42387);
    const qh = "waterEnter",
      Ch = "waterDive",
      oh = "waterSwim",
      Rh = "waterUnder",
      Ph = "waterMove",
      Lh = "waterBubble",
      ih = [Rh, Ph],
      Ih = [qh, Ch, oh, Lh, ...ih];

    function Th(kk, mk) {
      const Gk = kk.getDurationMs();
      return Gk > 0 ? kk.loudness * Math.max(0, 1 - (mk - kk.startMs) / Gk) : 0
    }
    class vh {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = kk, this.maxPerGroup = mk, this.voices = []
      }
      admit(kk) {
        if (this.voices = this.voices.filter((kk => kk.isAlive())), null !== kk.group) {
          const mk = this.voices.filter((mk => mk.group === kk.group));
          if (mk.length >= this.maxPerGroup && !this.dropLeastWorth(mk, kk)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, kk)) && (this.voices.push(kk), !0)
      }
      dropLeastWorth(kk, mk) {
        let Gk = null,
          Qk = 1 / 0;
        for (const hk of kk) {
          if (!hk.canStop()) continue;
          const kk = Th(hk, mk.startMs);
          kk < Qk && (Gk = hk, Qk = kk)
        }
        return !(!Gk || mk.loudness < Qk) && (this.voices.splice(this.voices.indexOf(Gk), 1), Gk.stop(), !0)
      }
    }
    class Sh {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gh.h;
        this.sound = kk, this.onError = mk, this.idle = Gk, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = kk => {
          this.cancelIdle = null;
          try {
            if (kk.timeRemaining() >= 1) {
              let kk = this.queue.shift();
              for (; void 0 !== kk && !this.load(kk);) kk = this.queue.shift()
            }
          } catch (mk) {
            this.onError(mk)
          } finally {
            this.schedule()
          }
        }
      }
      preload(kk) {
        const mk = [...kk].sort(((kk, mk) => kk - mk));
        for (const Gk of mk) this.asked.has(Gk) || (this.asked.add(Gk), this.queue.push(Gk));
        this.schedule()
      }
      cancel() {
        var kk;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(kk) {
        const mk = this.sound(kk, !1),
          Gk = this.sound(kk, !0),
          [Qk, hk] = "unloaded" === mk.state() && "unloaded" !== Gk.state() ? [Gk, mk] : [mk, Gk],
          ck = this.gen,
          xk = () => {
            try {
              ck === this.gen && "unloaded" === hk.state() && hk.load()
            } catch (kk) {
              this.onError(kk)
            }
          },
          Hk = Qk.state();
        return "unloaded" === Hk ? (Qk.once("load", xk), Qk.load(), !0) : "unloaded" === hk.state() && ("loading" === Hk ? (Qk.once("load", xk), !1) : (hk.load(), !0))
      }
    }
    var uh = Gk(44162);

    function Dh(kk) {
      var mk;
      const Gk = function(kk) {
        let mk = 0,
          Gk = jh.length;
        for (; mk < Gk;) {
          const Qk = mk + Gk >>> 1;
          jh[Qk] < kk ? mk = Qk + 1 : Gk = Qk
        }
        return mk
      }(kk);
      if ("" === kk || null === (mk = jh[Gk]) || void 0 === mk || !mk.startsWith(kk)) return null;
      if (jh[Gk] === kk) return [Gk, 1];
      let Qk = Gk + 1;
      for (; Qk < jh.length && jh[Qk].startsWith(kk);) Qk++;
      return [Gk, Qk - Gk]
    }

    function ah(kk) {
      let [mk, Gk] = kk, Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Gk ? mk : mk + Math.floor(Qk() * Gk)
    }

    function wh(kk) {
      for (const mk of Xh)
        if (mk[0] <= kk && kk < mk[0] + mk[1]) return mk;
      return null
    }

    function Eh(kk) {
      const mk = [];
      for (const Gk of kk) {
        const kk = Dh(Gk);
        if (null !== kk)
          for (let Gk = kk[0]; Gk < kk[0] + kk[1]; Gk++) mk.push(Gk)
      }
      return mk
    }

    function Yh(kk) {
      const mk = [];
      for (let Gk = 0; Gk < Mh.length; Gk++) Mh[Gk] === kk && mk.push(Gk);
      return mk
    }
    const Oh = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Kh = OG.f.Ze * OG.f.playerEyeToHeightRatio,
      bh = [0, 0, -1, 0, 1, 0],
      th = dh.indexOf("note");

    function Bh(kk) {
      return kk >= 0 ? Math.min(1, kk) : 0
    }
    class Nh {
      constructor(kk, mk, Gk, Qk, hk) {
        this.group = kk, this.loudness = mk, this.startMs = Gk, this.howl = Qk, this.host = hk, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const kk = this.host.alive(this.id);
        return kk ? 1e3 * this.howl.duration(this.id) / kk.rate : 0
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
    class Wh {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Qk = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = kk, this.listener = mk, this.now = Gk, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new vh, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: kk => this.aliveVoice(kk),
          started: kk => this.started.has(kk),
          drop: kk => {
            var mk;
            null === (mk = this.live.get(kk)) || void 0 === mk || mk.howl.stop(kk), this.forget(kk)
          }
        }, this.handlers = {
          playSound: (kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) => {
            if (Qk >= jh.length) return;
            const dk = 0 !== (hk & lk.Td.Loop);
            (0, lh.u)("audio") && jh[Qk].startsWith("water") && (0, lh.m)("audio", `water: play ${jh[Qk]} volume ${xk.toFixed(2)}${dk?" loop":""}${hk&lk.Td.TwoD?"":" spatial (not the local player's)"}`), hk & lk.Td.TwoD ? this.start(Qk, !1, xk, ck, Hk, dk, wh(Qk)) : this.startSpatial(Qk, xk, ck, Hk, dk, kk, mk, Gk, Jk, this.earDistSq(kk, mk, Gk), wh(Qk))
          },
          soundPos: (kk, mk, Gk, Qk) => {
            const hk = this.core.get(Qk);
            var ck;
            void 0 !== hk && (null === (ck = this.live.get(hk)) || void 0 === ck || ck.howl.pos(Gk, mk, kk, hk))
          },
          soundSet: (kk, mk, Gk, Qk) => {
            const hk = this.core.get(kk),
              ck = void 0 === hk ? void 0 : this.live.get(hk);
            void 0 !== hk && ck && (this.setRel(hk, mk), ck.rate = Gk, ck.howl.rate(Gk, hk), ck.spatial && ck.howl.pannerAttr({
              refDistance: Qk
            }, hk))
          },
          soundFade: (kk, mk, Gk, Qk) => {
            const hk = this.core.get(kk);
            void 0 !== hk && this.fade(hk, mk, Gk, 0 !== (Qk & lk.Rd.StopAfter))
          },
          soundStop: kk => {
            const mk = this.core.get(kk);
            var Gk;
            void 0 !== mk && (null === (Gk = this.live.get(mk)) || void 0 === Gk || Gk.howl.stop(mk), this.forget(mk))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Sh(((kk, mk) => this.howl(kk, mk)), (kk => {
          this.errors++, console.error("Audio preload failed", kk)
        }), Qk)
      }
      preload(kk) {
        this.loader.preload(kk)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let kk = 0; kk < jh.length; kk++) {
          if (gh.b.has(dh[Mh[kk]])) continue;
          const mk = [];
          for (const Gk of [!1, !0]) {
            const Qk = Vh(kk, Gk),
              hk = this.howls.get(Qk);
            void 0 !== hk && "loading" !== hk.state() && mk.push({
              key: Qk,
              howl: hk
            })
          }
          if (mk.some((kk => {
              let {
                howl: mk
              } = kk;
              return "loaded" === mk.state()
            })))
            for (const {
                key: kk,
                howl: Gk
              }
              of mk) this.howls.delete(kk), "loaded" === Gk.state() ? (0, Uh.g)(Gk) : Gk.unload()
        }
      }
      onAudioEvent(kk, mk, Gk, Qk) {
        if (kk < lk.m.PlaySound || kk > lk.m.SoundReset) return !1;
        try {
          return (0, lk.ae)(kk, mk, Gk, Qk, this.handlers)
        } catch (hk) {
          return this.errors++, console.error("Audio event failed", hk), !0
        }
      }
      applyListener(kk) {
        const mk = 0 !== lk.v.underwater(kk, 0);
        mk !== this.underwater && (this.underwater = mk, this.listener.muffle(mk));
        const Gk = 0 !== lk.v.waterNear(kk, 0);
        if (Gk !== this.waterNear && (this.waterNear = Gk, Gk)) try {
          for (const kk of Eh(ih)) {
            const mk = this.howl(kk, !1);
            "unloaded" === mk.state() && mk.load()
          }
        } catch (ck) {
          this.errors++, console.error("Audio preload failed", ck)
        }
        const Qk = this.nextPose;
        for (let xk = 0; xk < 3; xk++) Qk[2 - xk] = lk.v.listener(kk, 0, xk), Qk[5 - xk] = lk.v.forward(kk, 0, xk), Qk[8 - xk] = lk.v.up(kk, 0, xk);
        0 === Qk[3] && 0 === Qk[4] && 0 === Qk[5] && Qk.set(this.posed ? this.pose.subarray(3) : bh, 3);
        for (let xk = 0; xk < 9; xk++)
          if (!Number.isFinite(Qk[xk])) return;
        const hk = this.pose;
        if (this.posed) {
          let kk = !0;
          for (let mk = 0; mk < 9 && kk; mk++) kk = Qk[mk] === hk[mk];
          if (kk) return
        }
        this.listener.apply(Qk) && (hk.set(Qk), this.posed = !0)
      }
      playGame(kk, mk, Gk, Qk, hk, ck, xk) {
        const Hk = Dh(kk);
        if (null === Hk) return uh.b;
        const Jk = ah(Hk),
          dk = Hk[1] > 1 ? Hk : null;
        if (!Gk) {
          const {
            howl: kk,
            id: Gk
          } = this.start(Jk, !1, mk, 0, 1, xk, dk);
          return this.gameSound(kk, Gk, !1)
        }
        const Zk = Gk[0],
          jk = Gk[1] + Kh,
          Mk = Gk[2];
        if (!Number.isFinite(Zk) || !Number.isFinite(jk) || !Number.isFinite(Mk)) return uh.b;
        let nk;
        if (Qk) {
          const kk = Zk - Qk[0],
            mk = jk - Qk[1],
            Gk = Mk - Qk[2];
          if (nk = kk * kk + mk * mk + Gk * Gk, nk > hk * hk) return uh.b
        } else nk = this.earDistSq(Zk, jk, Mk);
        const ek = this.startSpatial(Jk, mk, 0, 1, xk, Zk, jk, Mk, ck, nk, dk);
        return ek ? this.gameSound(ek.howl, ek.id, !0) : uh.b
      }
      setMaster(kk, mk) {
        this.level = Bh(kk);
        const Gk = mk ? this.level : 0;
        if (Gk !== this.master) {
          this.master = Gk;
          for (const [kk, mk] of this.live) mk.fadeMs = 0, mk.gain = mk.rel * this.master, (0, Uh.e)(mk.howl, mk.gain, kk)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const mk of [...this.core.values()]) {
          var kk;
          null === (kk = this.live.get(mk)) || void 0 === kk || kk.howl.stop(mk)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [kk, mk] of [...this.live]) mk.howl.stop(kk), this.forget(kk);
        this.core.clear()
      }
      gameSound(kk, mk, Gk) {
        const Qk = {
          stop: () => (this.live.has(mk) && kk.stop(mk), Qk),
          fade: (kk, Gk, hk) => {
            var ck, xk;
            const Hk = this.level > 0 ? Gk / this.level : Gk > 0 && null !== (ck = null === (xk = this.live.get(mk)) || void 0 === xk ? void 0 : xk.rel) && void 0 !== ck ? ck : 0;
            return this.fade(mk, Hk, hk, !1), Qk
          },
          rate: Gk => {
            const hk = this.live.get(mk);
            return hk && (hk.rate = function(kk) {
              return kk > 0 && kk < 1 / 0 ? kk : 1
            }(Gk), kk.rate(hk.rate, mk)), Qk
          },
          getVolume: () => {
            var kk, Gk;
            return (null !== (kk = null === (Gk = this.live.get(mk)) || void 0 === Gk ? void 0 : Gk.rel) && void 0 !== kk ? kk : 0) * this.level
          },
          getRelativeVolume: () => {
            var kk, Gk;
            return null !== (kk = null === (Gk = this.live.get(mk)) || void 0 === Gk ? void 0 : Gk.rel) && void 0 !== kk ? kk : 0
          },
          setRelativeVolume: kk => (this.setRel(mk, kk), Qk),
          setPannerAttr: hk => {
            if (Gk && this.live.has(mk)) {
              const Gk = {
                ...Oh,
                refDistance: 3
              };
              for (const [kk, mk] of Object.entries(hk)) "number" !== typeof mk && "string" !== typeof mk || (Gk[kk] = mk);
              kk.pannerAttr({
                coneOuterAngle: Gk.coneOuterAngle
              }, mk), kk.pannerAttr(Gk, mk)
            }
            return Qk
          },
          setPosition: hk => (Gk && this.live.has(mk) && Number.isFinite(hk[0] + hk[1] + hk[2]) && kk.pos(hk[2], hk[1], hk[0], mk), Qk),
          setMuffle: Gk => (this.live.has(mk) && this.listener.muffleSound(kk, mk, Gk), Qk)
        };
        return Qk
      }
      startSpatial(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk) {
        const jk = this.howl(kk, !0);
        let Mk = null;
        if (!hk) {
          if (this.failed.has(jk)) return null;
          const Gk = Mh[kk] === th ? null : (nk = jh[kk]).replace(/[_\-\s]*\d+$/, "") || nk,
            Qk = function(kk, mk, Gk) {
              return Gk <= 0 ? 0 : kk * Gk / Math.max(mk, Gk)
            }(Bh(mk), Math.sqrt(dk), Jk);
          if (Mk = new Nh(Gk, Qk, this.now(), jk, this.voiceHost), !this.voices.admit(Mk)) return null
        }
        var nk;
        this.loadOnFirstPlay(jk, Zk, !0);
        const ek = function(kk, mk, Gk, Qk, hk) {
          if ("loaded" !== kk.state() || 0 !== kk._queue.length || !Number.isFinite(mk + Gk + Qk)) return hk();
          kk._pos = [Qk, Gk, mk];
          try {
            return hk()
          } finally {
            kk._pos = null
          }
        }(jk, ck, xk, Hk, (() => this.start(kk, !0, mk, Gk, Qk, hk, Zk)));
        return Mk && (Mk.id = ek.id, Mk.direct = "loaded" === jk.state() && !jk._playLock), jk.pannerAttr({
          coneOuterAngle: 360
        }, ek.id), jk.pannerAttr({
          ...Oh,
          refDistance: Jk
        }, ek.id), jk.pos(Hk, xk, ck, ek.id), !hk && this.posed && (0, ph.l)() && (0, ph.h)(dh[Mh[kk]], jh[kk], ck - this.pose[2], Hk - this.pose[0]), ek
      }
      aliveVoice(kk) {
        const mk = this.live.get(kk);
        if (!mk) return;
        const Gk = mk.howl._soundById(kk);
        if (Gk && !Gk._ended) return mk;
        this.forget(kk)
      }
      earDistSq(kk, mk, Gk) {
        if (!this.posed) return 0;
        const Qk = kk - this.pose[2],
          hk = mk - this.pose[1],
          ck = Gk - this.pose[0];
        return Qk * Qk + hk * hk + ck * ck
      }
      start(kk, mk, Gk, Qk, hk, ck, xk) {
        const Hk = Bh(Gk),
          Jk = this.howl(kk, mk);
        this.loadOnFirstPlay(Jk, xk, mk);
        const dk = Jk.play(Uh.c),
          Zk = Hk * this.master;
        return (0, Uh.e)(Jk, Zk, dk), this.live.set(dk, {
          howl: Jk,
          rel: Hk,
          gain: Zk,
          fadeFrom: Zk,
          fadeAt: 0,
          fadeMs: 0,
          rate: hk,
          handle: Qk,
          spatial: mk,
          stopTimer: void 0
        }), 0 !== Qk && this.core.set(Qk, dk), 1 !== hk && Jk.rate(hk, dk), ck && Jk.loop(!0, dk), {
          howl: Jk,
          id: dk
        }
      }
      loadOnFirstPlay(kk, mk, Gk) {
        "unloaded" === kk.state() && (kk.load(), null !== mk && this.loadPick(mk, Gk))
      }
      loadPick(kk, mk) {
        let [Gk, Qk] = kk;
        for (let ck = Gk; ck < Gk + Qk; ck++) {
          var hk;
          const kk = this.howl(ck, mk);
          "unloaded" === kk.state() && "loading" !== (null === (hk = this.howls.get(Vh(ck, !mk))) || void 0 === hk ? void 0 : hk.state()) && kk.load()
        }
      }
      howl(kk, mk) {
        const Gk = Vh(kk, mk);
        let Qk = this.howls.get(Gk);
        if (!Qk) {
          const hk = this.createHowl(jh[kk], mk);
          hk.on("end", (kk => {
            hk.loop(kk) || this.forget(kk)
          })), hk.on("stop", (kk => {
            this.forget(kk)
          })), hk.on("play", (kk => {
            this.live.has(kk) && this.started.add(kk)
          })), hk.on("loaderror", (kk => {
            if ("loaded" !== hk.state()) {
              this.failed.add(hk);
              for (const [kk, mk] of this.live) mk.howl === hk && this.forget(kk)
            } else "number" === typeof kk && this.forget(kk)
          })), this.howls.set(Gk, hk), Qk = hk
        }
        return Qk
      }
      setRel(kk, mk) {
        const Gk = this.live.get(kk);
        Gk && (zh(Gk), Gk.fadeMs = 0, Gk.rel = Bh(mk), Gk.gain = Gk.rel * this.master, (0, Uh.e)(Gk.howl, Gk.gain, kk))
      }
      fade(kk, mk, Gk, Qk) {
        const hk = this.live.get(kk);
        if (!hk) return;
        zh(hk);
        const {
          howl: ck
        } = hk, xk = this.gainNow(hk);
        hk.rel = Bh(mk), hk.gain = hk.rel * this.master;
        const Hk = Gk > 0 ? Math.min(Gk, 65535) : 0,
          Jk = "loaded" !== ck.state() || ck._playLock,
          dk = 0 === Hk || xk === hk.gain || Jk && ck._queue.some((kk => "fade" === kk.event));
        hk.fadeMs = dk ? 0 : Hk, dk ? (0, Uh.e)(ck, hk.gain, kk) : (hk.fadeFrom = xk, hk.fadeAt = this.now(), ck.fade(xk, hk.gain, Hk, kk)), Qk && (dk ? ck.stop(kk) : hk.stopTimer = setTimeout((() => {
          hk.stopTimer = void 0, ck.stop(kk)
        }), Hk))
      }
      gainNow(kk) {
        if (kk.fadeMs > 0) {
          const mk = (this.now() - kk.fadeAt) / kk.fadeMs;
          if (mk < 1) return kk.fadeFrom + (kk.gain - kk.fadeFrom) * Math.max(0, mk);
          kk.fadeMs = 0
        }
        return kk.gain
      }
      forget(kk) {
        this.started.delete(kk);
        const mk = this.live.get(kk);
        mk && (zh(mk), this.live.delete(kk), 0 !== mk.handle && this.core.get(mk.handle) === kk && this.core.delete(mk.handle))
      }
    }

    function Vh(kk, mk) {
      return 2 * kk + (mk ? 1 : 0)
    }

    function zh(kk) {
      void 0 !== kk.stopTimer && (clearTimeout(kk.stopTimer), kk.stopTimer = void 0)
    }
    var Ah = Gk(43988);

    function yh(kk, mk) {
      return mk.set(kk), mk
    }
    class Fh {
      constructor(kk, mk, Gk, Qk) {
        this.key = kk, this.model = mk, this.host = Qk, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.VY = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Xe = !1, this.capacity = Math.max(1, Math.ceil(Gk)), this.records = new Float32Array(this.capacity * mQ.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * lk.uc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Qk.cmd())
      }
      setOrigin(kk, mk, Gk) {
        this.origin[0] = kk, this.origin[1] = mk, this.origin[2] = Gk
      }
      markDirty(kk) {
        !this.Xe && kk >= 0 && kk < this.capacity && kk < lk.uc.Max && this.kE(kk, kk + 1)
      }
      commit(kk) {
        if (this.Xe) return;
        (kk = Math.min(Math.max(Math.floor(kk), 0), this.capacity, lk.uc.Max)) > this.count && this.kE(this.count, kk), this.count = kk;
        const {
          origin: mk,
          sentOrigin: Gk,
          dirtyList: Qk
        } = this, hk = this.VY !== kk, ck = Gk[0] !== mk[0] || Gk[1] !== mk[1] || Gk[2] !== mk[2];
        if (0 === Qk.length && !hk && !ck) return;
        const xk = this.host.cmd();
        if (!xk || !this.make(xk)) return;
        const Hk = Qk.length,
          {
            records: Jk,
            tailView: dk
          } = this;
        for (let Zk = 0; Zk < Hk; Zk++) {
          const kk = Qk[Zk],
            mk = kk * mQ.b,
            Gk = Zk * lk.uc.Bytes,
            hk = 0 !== Jk[mk + mQ.f] ? lk.uc.Hidden : 0;
          dk.setUint32(Gk, (kk | hk) >>> 0, !0), dk.setFloat32(Gk + 4, Jk[mk], !0), dk.setFloat32(Gk + 8, Jk[mk + 1], !0), dk.setFloat32(Gk + 12, Jk[mk + 2], !0)
        }
        if ((0, lk.De)(xk, 0, this.key, kk, mk, Hk, this.tailOf(Hk))) {
          for (let kk = 0; kk < Hk; kk++) this.isDirty[Qk[kk]] = 0;
          Qk.length = 0, this.VY = kk, Gk[0] = mk[0], Gk[1] = mk[1], Gk[2] = mk[2]
        }
      }
      grow(kk) {
        (kk = Math.ceil(kk)) <= this.capacity || this.Xe || (this.records = yh(this.records, new Float32Array(kk * mQ.b)), this.isDirty = yh(this.isDirty, new Uint8Array(kk)), this.tail = new Uint8Array(kk * lk.uc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = kk)
      }
      dispose() {
        this.Xe || (this.Xe = !0, this.host.Xe(this, this.made ? this.key : null))
      }
      make(kk) {
        if (!this.made && kk) {
          const {
            item: mk,
            scale: Gk,
            yaw: Qk
          } = this.model;
          this.made = (0, lk.Je)(kk, 0, this.key, mk, Gk, Qk)
        }
        return this.made
      }
      tailOf(kk) {
        const mk = kk * lk.uc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === mk || (this.tailCut = this.tail.subarray(0, mk)), this.tailCut
      }
      kE(kk, mk) {
        const {
          dirtyList: Gk,
          isDirty: Qk
        } = this;
        for (let hk = kk; hk < mk; hk++) 0 === Qk[hk] && (Qk[hk] = 1, Gk.push(hk))
      }
    }
    var fh = Gk(45258);
    const rh = new TextEncoder,
      sh = new Uint8Array(0),
      kc = [0, 0, 0];
    class mc {
      constructor(kk, mk) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: kk,
          serverId: mk,
          owes: kk => {
            this.owing.add(kk)
          },
          settled: (kk, mk) => {
            this.owing.delete(kk), mk && this.live.delete(kk)
          }
        }
      }
      create(kk, mk) {
        return function(kk) {
          return ek.i.includes(kk)
        }(kk) ? this.add({
          lifeform: Mk.g.indexOf(kk)
        }, mk) : null
      }
      createCosmetic(kk, mk) {
        const Gk = fh.COSMETIC_MODEL_KEYS.get(kk);
        return void 0 === Gk ? null : this.add({
          attachment: Gk
        }, mk)
      }
      add(kk, mk) {
        const Gk = new Gc(++this.keys, kk, mk, this.host);
        return this.live.add(Gk), Gk
      }
      disposeAll() {
        for (const kk of [...this.live]) kk.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const kk = this.host.cmd();
        for (const mk of this.owing)
          if (!mk.sync(kk)) return
      }
    }
    class Gc {
      constructor(kk, mk, Gk, Qk) {
        this.key = kk, this.source = mk, this.scale = Gk, this.host = Qk, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = sh, this.perch = null, this.opacity = 1, this.owed = 1, this.Xe = !1, this.sync()
      }
      setPose(kk, mk) {
        this.Xe || (this.feet[0] = kk[0], this.feet[1] = kk[1], this.feet[2] = kk[2], this.yaw = mk, this.owed |= 2, this.sync())
      }
      setVisible(kk) {
        this.Xe || kk === this.visible || (this.visible = kk, this.owed |= 4, this.sync())
      }
      setClip(kk) {
        this.Xe || kk === this.clip || (this.clip = kk, this.clipBytes = null === kk ? sh : rh.encode(kk), this.owed |= 16, this.sync())
      }
      setPerch(kk) {
        this.Xe || (this.perch = kk, this.owed |= 32, this.sync())
      }
      setOpacity(kk) {
        !this.Xe && kk !== this.opacity && Number.isFinite(kk) && (this.opacity = kk, this.owed |= 64, this.sync())
      }
      dispose() {
        this.Xe || (this.Xe = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(kk) ? (this.host.settled(this, this.Xe), !0) : (this.host.owes(this), !1)
      }
      write(kk) {
        if (!kk) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, lk.Te)(kk, 0, this.key, this.source.lifeform, this.scale) : (0, lk.me)(kk, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: mk,
          perch: Gk
        } = this, Qk = (2 & mk ? lk.Rc.Pose : 0) | (4 & mk ? lk.Rc.Visible : 0) | (16 & mk ? lk.Rc.Clip : 0) | (32 & mk ? lk.Rc.Perch : 0) | (64 & mk ? lk.Rc.Opacity : 0);
        if (0 !== Qk) {
          var hk, ck;
          if (!(0, lk.Pe)(kk, 0, this.key, Qk, this.visible ? 1 : 0, Gk ? 1 : 0, this.feet, this.yaw, Gk ? this.host.serverId(Gk.vc) : 0, null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.offset) && void 0 !== hk ? hk : kc, null !== (ck = null === Gk || void 0 === Gk ? void 0 : Gk.yaw) && void 0 !== ck ? ck : 0, this.opacity, 16 & mk ? this.clipBytes : sh)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, lk.Me)(kk, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Qc = Gk(44306);

    function hc(kk, mk, Gk, Qk) {
      return (0, Qc.c)(), (0, lk.Kf)(kk, mk, Gk, Qk)
    }
    var cc = Gk(43975),
      xc = Gk(44317);
    const Hc = [0, 0, 0],
      Jc = [0, 0, 0],
      dc = [0, 0, 0],
      Zc = [0, 0, 0],
      jc = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Mc = [0, 0, 0],
      nc = [0, 0],
      ec = [1, 1, 1],
      Xc = 1 / 3;
    const Uc = GQ.e;

    function gc(kk) {
      const mk = GQ.d[kk],
        Gk = mk && GQ.e[mk.mainMultiblock];
      return Gk && {
        main: Gk,
        x: mk.compX,
        y: mk.compY,
        z: mk.compZ
      }
    }

    function lc(kk) {
      if (null === kk || void 0 === kk) return lk._c;
      const mk = +kk;
      return Number.isInteger(mk) && mk >= -2147483648 && mk <= 2147483647 && String(mk) === String(kk) ? mk : lk._c
    }

    function pc(kk, mk, Gk) {
      return (0, lk.Qf)(kk, 0, mk, null !== Gk && void 0 !== Gk ? Gk : Number.NaN)
    }
    class qc {
      constructor(kk) {
        this.deps = kk, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new mc((() => this.deps.cmd()), lc), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * mQ.j), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new FQ((kk => {
          const mk = this.deps.sendCmd();
          null !== mk && hc(mk, 0, cc.b.GameCodeMessage, (0, iG.h)((0, cc.u)(kk)))
        }), (() => this.deps.connectionSuspended()), AQ), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Xe: (kk, mk) => {
            this.livePools.delete(kk), null !== mk && (this.owedFrees.push(mk), this.flushOwed())
          }
        }, this.api = kk.api, this.live = kk.live, this.chunks = kk.chunks, this.items = kk.items, this.tables = kk.tables
      }
      isLocal(kk) {
        return null !== kk && void 0 !== kk && +kk === this.api.localId
      }
      assertLocal(kk, mk) {
        if (!this.isLocal(kk)) throw new Error(`Attempted to ${mk} for a player that is not the local player`)
      }
      zC(kk) {
        const mk = this.api.zC(kk);
        if (!mk) throw new Error(`Entity ${kk} has no replicated position`);
        return mk
      }
      checkValid(kk) {
        return !!this.deps.isSessionLive() && (null === kk || void 0 === kk || this.api.checkValid(kk))
      }
      isAlive(kk) {
        return !1 !== this.api.isAlive(kk)
      }
      getItemStat(kk, mk, Gk) {
        return this.isLocal(kk) || null !== kk && "Player" === this.api.getEntityType(kk) ? this.tables.getItemStat(mk, Gk) : this.tables.getDefaultItemStat(mk, Gk)
      }
      getClientOption(kk, mk) {
        return this.assertLocal(kk, "get a client option"), this.tables.getClientOption(mk)
      }
      openShop(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(kk, "open shop"), Jk.l.Ij("showShopFromServer", {
          toggle: mk,
          fk: Gk
        }, !0)
      }
      sendMessage(kk, mk, Gk) {
        this.assertLocal(kk, "send a message");
        const Qk = "string" === typeof mk ? [{
          str: mk,
          style: Gk
        }] : mk;
        Jk.l.Ij("chat", {
          content: Qk
        }, !0)
      }
      getEntityType(kk) {
        return this.api.getEntityType(kk)
      }
      getEntityName(kk) {
        const mk = lc(kk);
        return mk === lk._c ? void 0 : (0, Ah.g)(this.api, mk)
      }
      hasEffect(kk, mk) {
        const Gk = lc(kk);
        return Gk !== lk._c && (0, Ah.f)(this.api, Gk, mk)
      }
      getMetaInfo(kk) {
        return this.tables.getMetaInfo(kk)
      }
      getPlayerDbId(kk) {
        return this.assertLocal(kk, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(kk, mk, Gk) {
        if (!this.chunks.dataCleared(kk, mk, Gk)) return (0, Ah.d)(this.api, kk, mk, Gk)
      }
      IM(kk, mk, Gk, Qk) {
        this.setBlockId(kk, mk, Gk, this.tables.getItemId(Qk))
      }
      setOtherEntitySetting(kk, mk, Gk, Qk) {
        if (!this.isLocal(kk)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(lk.ld, Gk)) throw new Error(`Unknown other-entity setting ${Gk}`);
        const hk = lk.ld[Gk],
          ck = lc(mk);
        if (ck === lk._c || !this.deps.beforeWrite()) return;
        const xk = (0, iG.h)(Qk);
        if (xk.length > 16384) throw new Error(`The other-entity setting ${Gk}'s value is over 16384 bytes`);
        const Hk = this.api.memoryView(Uint8Array, this.api.scratch(), xk.length, "set_other_entity_setting's value");
        Hk && (Hk.set(xk), this.api.queries.setOtherEntitySetting(ck, hk, xk.length))
      }
      getPositionView(kk) {
        return this.live.position(+kk)
      }
      readDrawnPosition(kk, mk) {
        return this.api.readDrawnPosition(lc(kk), mk)
      }
      getDrawnHeading(kk) {
        const mk = this.drawnEntity(kk);
        if (!mk) return null;
        if (1 === lk.vb.headingIsDrawn(mk, 0)) return lk.vb.heading(mk, 0);
        const Gk = this.api.apiView;
        return this.isLocal(kk) && 0 === (lk.r.playerFlags(Gk, 0) & lk.Dd.FreeCam) ? lk.r.heading(Gk, 0) : null
      }
      getDrawnEyeHeight(kk) {
        const mk = this.drawnEntity(kk),
          Gk = mk ? lk.vb.eyeHeight(mk, 0) : 0;
        return Gk > 0 ? Gk : null
      }
      getServerOpacity(kk) {
        const mk = this.drawnEntity(kk);
        return mk ? lk.vb.opacity(mk, 0) : 1
      }
      isArmourPartWorn(kk, mk) {
        const Gk = this.drawnEntity(kk);
        return null !== Gk && 0 !== (lk.vb.armourWorn(Gk, 0) & 1 << Mk.e.indexOf(mk))
      }
      drawnEntity(kk) {
        const mk = lc(kk);
        return mk === lk._c || this.api.queries.directorEntity(mk) < lk.vb.BYTES ? null : this.api.scratchData(lk.vb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(kk) {
        const mk = lc(kk);
        return mk !== lk._c && 1 === this.api.queries.entityDrawn(mk)
      }
      getPlayerIds() {
        return xc.h.ids()
      }
      getPlayerCosmetics(kk) {
        var mk;
        return null !== (mk = (0, xc.i)(kk)) && void 0 !== mk ? mk : null
      }
      getLocalPlayerMovement() {
        const kk = lk.r.playerFlags(this.api.apiView, 0);
        return 0 === (kk & lk.Dd.Replay) && this.api.readDrawnPosition(this.api.localId, dc) ? {
          onGround: 0 !== (kk & lk.Dd.OnGround),
          jumpHeld: 0 !== (kk & lk.Dd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return !tQ(kk = this.deps.localPhysicsType()) && kk !== uk.o.SLEEPING;
        var kk
      }
      zK(kk) {
        return this.isLocal(kk) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var kk, mk;
        return "Gun" === (null === (kk = this.aliveHeld()) || void 0 === kk || null === (mk = kk.typeObj) || void 0 === mk ? void 0 : mk.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var kk, mk;
        const Gk = (0, WQ.b)(BQ.b.get("crosshairGameView"), BQ.b.get("crosshairShownOverride"));
        if (null !== Gk) return Gk;
        const Qk = null === (kk = this.aliveHeld()) || void 0 === kk ? void 0 : kk.typeObj,
          hk = "Gun" === (null === Qk || void 0 === Qk ? void 0 : Qk.type),
          ck = hk || !0 === (null === Qk || void 0 === Qk ? void 0 : Qk.showsAimingUi),
          xk = 0 === (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.ZoomFirstPerson),
          Hk = null !== (mk = this.tables.getClientOption("gunshotOrigin")) && void 0 !== mk ? mk : null;
        return (0, WQ.h)({
          gun: hk,
          aimable: ck
        }, xk, (0, VQ.e)(), Hk)
      }
      setCrosshairShown(kk) {
        BQ.b.set({
          crosshairShownOverride: kk
        })
      }
      getInventoryFreeSlotCount(kk) {
        return this.isLocal(kk) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(kk) {
        return this.isLocal(kk) ? this.items.selectedSlot : null
      }
      getItemSlot(kk, mk) {
        return this.isLocal(kk) ? this.items.slot(mk) : null
      }
      swapInventorySlots(kk, mk) {
        return this.items.swap(kk, mk)
      }
      isPlayerCrouching(kk) {
        if (this.isLocal(kk)) return 0 !== (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.Crouching);
        const mk = lc(kk);
        return mk !== lk._c && 1 === this.api.queries.entityCrouching(mk)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.jB()
      }
      getActionRay() {
        const kk = this.api.apiView;
        for (let mk = 0; mk < 3; mk++) jc.origin[mk] = lk.r.emk(kk, 0, mk), jc.direction[mk] = lk.r.actionDir(kk, 0, mk);
        return jc
      }
      canModifyBlockAt(kk, mk, Gk) {
        return 1 === this.api.queries.canModify(kk, mk, Gk)
      }
      isSolidToPlayerBlockId(kk) {
        return this.tables.isSolidBlockId(kk) && !this.chunks.isWalkThrough(kk)
      }
      blockNameToBlockId(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(kk, mk)
      }
      blockIdToBlockName(kk) {
        return this.tables.nameOfId(kk)
      }
      Xmk(kk, mk, Gk, Qk, hk) {
        return 1 === this.api.queries.terrainBlocked(Qk, kk, mk, Gk, lc(null !== hk && void 0 !== hk ? hk : null))
      }
      getChunkVersion(kk, mk, Gk) {
        return this.chunks.version(kk, mk, Gk)
      }
      scanBlocks(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
        return this.chunks.scan(kk, mk, Gk, Qk, hk, ck, xk, Hk)
      }
      readColumnTops(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        this.chunks.columnTops(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(kk, mk, Gk) {
        return this.chunks.isLoaded(kk, mk, Gk)
      }
      getBlockId(kk, mk, Gk) {
        return this.chunks.vH(kk, mk, Gk)
      }
      playSound(kk, mk, Gk, Qk, hk) {
        let ck = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(kk)) return null;
        const xk = this.playSoundFrom(mk, Gk, hk, ck);
        return 1 === Qk ? xk : xk.rate(Qk)
      }
      preloadSounds(kk) {
        var mk, Gk;
        null === (mk = (Gk = this.deps).preloadSounds) || void 0 === mk || mk.call(Gk, kk)
      }
      prepareSoundMuffle(kk) {
        ! function(kk) {
          (0, mh.whenAudioOutput)((() => {
            (0, Gh.h)((() => {
              const {
                ctx: mk,
                masterGain: Gk
              } = mh.howlerOutput;
              mk && Gk && Hh(mk, Gk, kk)
            }))
          }))
        }(kk)
      }
      setLavaMuffle(kk) {
        (0, Jh.h)(kk)
      }
      playSoundFrom(kk, mk, Gk, Qk) {
        var hk, ck;
        const xk = this.deps.playSound;
        if (!xk) return uh.b;
        const Hk = null === Gk || void 0 === Gk ? void 0 : Gk.Ek,
          Jk = null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.maxHearDist) && void 0 !== hk ? hk : 15,
          dk = null !== (ck = null === Gk || void 0 === Gk ? void 0 : Gk.refDistance) && void 0 !== ck ? ck : 3;
        let Zk = null;
        if (Array.isArray(Hk)) Hc[0] = Hk[0], Hc[1] = Hk[1], Hc[2] = Hk[2], Zk = Hc;
        else if (void 0 !== Hk && null !== Hk) {
          const kk = lc(Hk);
          if (!this.api.isLocal(kk)) {
            if (!this.api.readPosition(kk, Hc)) return uh.b;
            Zk = Hc
          }
        }
        return xk(kk, mk, Zk, Zk && this.ear(), Jk, dk, Qk)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Jc)) Jc[1] += Kh;
        else {
          const kk = this.api.apiView;
          if (0 === lk.r.viewProj(kk, 0, 3) && 0 === lk.r.viewProj(kk, 0, 7) && 0 === lk.r.viewProj(kk, 0, 11)) return null;
          for (let mk = 0; mk < 3; mk++) Jc[mk] = lk.r.eye(kk, 0, mk)
        }
        return Number.isFinite(Jc[0] + Jc[1] + Jc[2]) ? Jc : null
      }
      setBlockId(kk, mk, Gk, Qk) {
        if (!Number.isInteger(Qk) || Qk < 0 || Qk > 65535) throw new Error(`Invalid block id ${Qk}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(kk, mk, Gk)) return;
        const hk = Math.floor(kk),
          ck = Math.floor(mk),
          xk = Math.floor(Gk),
          Hk = this.predictedCells(hk, ck, xk, Qk);
        if (1 === this.api.queries.IM(hk, ck, xk, Qk)) {
          for (let kk = 0; kk < Hk.length; kk += 5) this.chunks.setOverlay(Hk[kk], Hk[kk + 1], Hk[kk + 2], Hk[kk + 3], 1 === Hk[kk + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(kk) {
        return (0, NQ.c)(BQ.b.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, kk)
      }
      createParticles(kk, mk) {
        return this.deps.particles.create(kk, mk)
      }
      playParticleEffect(kk) {
        this.deps.particles.playEffect(kk)
      }
      burstParticlePreset(kk, mk, Gk) {
        this.deps.particles.burstPreset(kk, mk, Gk)
      }
      createGameMesh(kk, mk, Gk) {
        const Qk = ++this.meshKeys,
          hk = this.deps.cmd();
        if (!hk) return Qk;
        const {
          look: ck,
          colour: xk
        } = function(kk) {
          switch (kk.kind) {
            case void 0:
            case "flatEmissive":
              return kk.onTop ? {
                look: lk.$b.FlatOnTop,
                colour: [...kk.rgb, kk.alpha]
              } : kk.opaque ? {
                look: lk.$b.FlatOpaque,
                colour: [...kk.rgb, 1]
              } : {
                look: lk.$b.Flat,
                colour: [...kk.rgb, kk.alpha]
              };
            case "chevronPath":
              return {
                look: lk.$b.Chevrons, colour: [...kh(kk.colour), kk.alpha]
              };
            case "furnaceFire":
              return {
                look: lk.$b.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(mk), Hk = Math.floor(kk.positions.length / 3), Jk = function(kk, mk) {
          const Gk = Math.floor(kk.positions.length / 3),
            Qk = kk.indices.length,
            hk = Gk * (mk ? 5 : 3),
            ck = new Uint8Array(4 * (hk + Qk)),
            xk = new DataView(ck.buffer);
          for (let dk = 0; dk < 3 * Gk; dk++) xk.setFloat32(4 * dk, kk.positions[dk], !0);
          if (mk) {
            var Hk;
            const mk = null !== (Hk = kk.uvs) && void 0 !== Hk ? Hk : [];
            for (let kk = 0; kk < 2 * Gk; kk++) {
              var Jk;
              xk.setFloat32(4 * (3 * Gk + kk), null !== (Jk = mk[kk]) && void 0 !== Jk ? Jk : 0, !0)
            }
          }
          for (let dk = 0; dk < Qk; dk++) xk.setUint32(4 * (hk + dk), kk.indices[dk], !0);
          return ck
        }(kk, (0, mQ.k)(mk));
        return (0, lk.te)(hk, 0, Qk, ck, xk, Gk, Hk, kk.indices.length, Jk) && this.liveMeshes.add(Qk), Qk
      }
      setGameMesh(kk, mk) {
        var Gk;
        const Qk = this.deps.cmd();
        if (!Qk) return;
        let hk = 0;
        mk.anchor && (hk |= lk.cc.Anchor, Mc[0] = mk.anchor[0], Mc[1] = mk.anchor[1], Mc[2] = mk.anchor[2]), void 0 !== mk.visible && (hk |= lk.cc.Visible), mk.uvOffset && (hk |= lk.cc.UvOffset, nc[0] = mk.uvOffset[0], nc[1] = mk.uvOffset[1]);
        const ck = null !== (Gk = mk.visibility) && void 0 !== Gk ? Gk : 1;
        void 0 !== mk.visibility && (hk |= lk.cc.Visibility), mk.scale && (hk |= lk.cc.Scale, ec[0] = mk.scale[0], ec[1] = mk.scale[1], ec[2] = mk.scale[2]), 0 !== hk && (0, lk.we)(Qk, 0, kk, hk, mk.visible ? 1 : 0, Mc, nc, ck, ec)
      }
      disposeGameMesh(kk) {
        const mk = this.deps.cmd();
        mk && !(0, lk.ue)(mk, 0, kk) || this.liveMeshes.delete(kk)
      }
      hasPackModel(kk) {
        var mk, Gk, Qk;
        return null !== (mk = null === (Gk = (Qk = this.deps).hasPackModel) || void 0 === Gk ? void 0 : Gk.call(Qk, kk)) && void 0 !== mk && mk
      }
      disposeGameOutput() {
        const kk = kk => {
          try {
            kk()
          } catch (mk) {
            console.error("Error freeing client game output", mk)
          }
        };
        for (const mk of [...this.liveMeshes]) kk((() => {
          this.disposeGameMesh(mk)
        }));
        for (const mk of [...this.livePools]) kk((() => {
          mk.dispose()
        }));
        kk((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), kk((() => {
          this.setGroundArrowStyle(null)
        })), kk((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), kk((() => {
          this.setCrosshairShown(null)
        })), kk((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), kk((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(kk, mk) {
        const Gk = this.tables.idOf(kk.item);
        if (void 0 === Gk) return null;
        const Qk = new Fh(++this.poolKeys, {
          item: Gk,
          scale: kk.scale,
          yaw: kk.yaw
        }, mk, this.poolHost);
        return this.livePools.add(Qk), Qk
      }
      createMobModel(kk, mk) {
        return this.mobModels.create(kk, mk)
      }
      createCosmeticModel(kk, mk) {
        return this.mobModels.createCosmetic(kk, mk)
      }
      setRouteChevrons(kk) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !kk || 0 === kk.cells.length) return;
        const mk = `${kk.colour} ${kk.alpha}`;
        mk !== this.routeLook && (this.routeLook = mk, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(kk) {
          const [mk, Gk, Qk] = kk[0].pos, hk = [], ck = [], xk = [];
          return kk.forEach(((kk, Hk) => {
            let {
              pos: Jk,
              way: [dk, Zk]
            } = kk;
            const jk = Jk[0] - mk + .5,
              Mk = Jk[1] - Gk + .04,
              nk = Jk[2] - Qk + .5,
              [ek, Xk] = [.35 * -Zk, .35 * dk],
              [Uk, gk] = [Hk * Xc, (Hk + 1) * Xc],
              lk = hk.length / 3;
            hk.push(jk - .5 * dk + ek, Mk, nk - .5 * Zk + Xk), hk.push(jk - .5 * dk - ek, Mk, nk - .5 * Zk - Xk), hk.push(jk + .5 * dk + ek, Mk, nk + .5 * Zk + Xk), hk.push(jk + .5 * dk - ek, Mk, nk + .5 * Zk - Xk), ck.push(0, Uk, 1, Uk, 0, gk, 1, gk), xk.push(lk, lk + 1, lk + 2, lk + 1, lk + 3, lk + 2)
          })), {
            positions: hk,
            uvs: ck,
            indices: xk
          }
        }(kk.cells), {
          kind: "chevronPath",
          colour: kk.colour,
          alpha: kk.alpha
        }, kk.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(kk) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(kk, 250) / 1e3 * 1.2 * Xc) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(kk) {
        this.pendingStyle = kk, this.flushOwed()
      }
      setLavaLights(kk, mk) {
        const Gk = 4 * Math.max(0, Math.min(mk, mQ.j));
        for (let Qk = 0; Qk < this.pendingLava.length; Qk++) this.pendingLava[Qk] = Qk < Gk ? kk[Qk] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const kk = this.owedFrees;
        if (0 === kk.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const mk = this.deps.cmd();
        if (!mk) return kk.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let Gk = 0;
        for (; Gk < kk.length && (0, lk.He)(mk, 0, kk[Gk]);) Gk++;
        kk.splice(0, Gk);
        const Qk = this.pendingStyle;
        if (void 0 !== Qk) {
          (Qk ? (0, lk.Sf)(mk, 0, Qk.width, Qk.alpha, 1, Qk.endAtSolidFace ? 1 : 0) : (0, lk.Sf)(mk, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const hk = this.pendingFar;
        void 0 !== hk && (0, lk.Nf)(mk, 0, null !== hk && void 0 !== hk ? hk : 0, null === hk ? 1 : 0) && (this.pendingFar = void 0);
        const ck = this.pendingTurn;
        void 0 !== ck && (0, lk.ge)(mk, 0, ck.direction, ck.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, lk.Wf)(mk, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(kk, mk) {
        const Gk = this.deps.cmd(),
          Qk = lc(kk);
        Gk && Qk !== lk._c && (0, lk.bg)(Gk, 0, Qk, mk)
      }
      setFacingTolerance(kk, mk) {
        const Gk = this.deps.cmd(),
          Qk = lc(kk);
        Gk && Qk !== lk._c && pc(Gk, Qk, mk)
      }
      forEachEntity(kk) {
        const {
          api: mk
        } = this;
        for (let Gk = 0; Gk < mk.idStr.length; Gk++) {
          const Qk = mk.idStr[Gk];
          null === Qk || ik(mk.kinds[Gk]) || kk(Qk)
        }
      }
      getEntityInfo(kk) {
        return this.deps.entityInfo.get(kk)
      }
      isEntityInteractable(kk) {
        const mk = lc(kk);
        return mk !== lk._c && 1 === this.api.queries.entityInteractable(mk)
      }
      isLocalPlayer(kk) {
        return this.isLocal(kk)
      }
      getLineOwner(kk) {
        var mk;
        const Gk = null === (mk = this.deps.entityInfo.get(kk)) || void 0 === mk ? void 0 : mk.meshOpts;
        if (!Gk) return null;
        try {
          const {
            lineToEId: kk
          } = JSON.parse(Gk);
          return null !== kk && void 0 !== kk ? kk : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const kk = this.api.apiView;
        return Zc[0] = lk.r.eye(kk, 0, 0), Zc[1] = lk.r.eye(kk, 0, 1), Zc[2] = lk.r.eye(kk, 0, 2), Zc
      }
      getCameraFar() {
        return lk.r.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(kk) {
        null !== kk && (this.farSet = !0), this.pendingFar = kk, this.flushOwed()
      }
      turnCamera(kk, mk) {
        this.writeTurn({
          direction: [kk[0], kk[1], kk[2]],
          ms: mk
        })
      }
      writeTurn(kk) {
        const mk = this.deps.cmd();
        this.pendingTurn = mk && !(0, lk.ge)(mk, 0, kk.direction, kk.ms) ? kk : void 0
      }
      clearPickupDelay(kk) {
        const mk = this.deps.cmd(),
          Gk = lc(kk);
        mk && Gk !== lk._c && (0, lk.ie)(mk, 0, Gk)
      }
      sendChat(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gk = this.deps.sendCmd();
        return null !== Gk && hc(Gk, 0, cc.b.Chat, (0, iG.h)((0, cc.j)({
          ej: kk,
          Xj: mk
        })))
      }
      sendMessageToServer(kk, mk) {
        this.gameMessages.push(kk, mk)
      }
      predictedCells(kk, mk, Gk, Qk) {
        const hk = this.chunks,
          ck = [],
          xk = (kk, mk, Gk, Qk, hk) => {
            ck.push(kk, mk, Gk, Qk, this.tables.blockRootId(hk) === this.tables.blockRootId(Qk) ? 0 : 1)
          },
          Hk = hk.vH(kk, mk, Gk),
          Jk = gc(Hk);
        if (Jk) {
          const [Qk, ck, dk] = [kk - Jk.x, mk - Jk.y, Gk - Jk.z], Zk = Uc[hk.vH(Qk, ck, dk)], jk = null === Zk || void 0 === Zk ? void 0 : Zk.positions.some((kk => kk.id === Hk && kk.x === Jk.x && kk.y === Jk.y && kk.z === Jk.z));
          for (const kk of (jk && Zk ? Zk : Jk.main).positions) hk.vH(Qk + kk.x, ck + kk.y, dk + kk.z) === kk.id && xk(Qk + kk.x, ck + kk.y, dk + kk.z, 0, kk.id)
        }
        const dk = gc(Qk);
        if (dk)
          for (const jk of dk.main.positions) {
            const [Qk, ck, Hk] = [kk + jk.x - dk.x, mk + jk.y - dk.y, Gk + jk.z - dk.z];
            xk(Qk, ck, Hk, jk.id, hk.vH(Qk, ck, Hk))
          } else xk(kk, mk, Gk, Qk, Hk);
        const Zk = this.tables;
        if ((0 !== Zk.attachedTopOf(Hk) || 0 !== Zk.attachedTopOf(Qk)) && hk.isLoaded(kk, mk + 1, Gk)) {
          let Jk = hk.vH(kk, mk + 1, Gk);
          for (let Qk = 0; Qk < ck.length; Qk += 5) ck[Qk] === kk && ck[Qk + 1] === mk + 1 && ck[Qk + 2] === Gk && (Jk = ck[Qk + 3]);
          const dk = this.attachedTopWrite(Hk, Qk, Jk);
          void 0 !== dk && xk(kk, mk + 1, Gk, dk, Jk)
        }
        return ck
      }
      attachedTopWrite(kk, mk, Gk) {
        const Qk = this.tables,
          hk = Qk.attachedTopOf(kk),
          ck = Qk.attachedTopOf(mk),
          xk = 0 !== hk && 0 !== Gk && Qk.blockRootId(Gk) === Qk.blockRootId(hk);
        return 0 !== hk && 0 !== ck && Qk.blockRootId(kk) === Qk.blockRootId(mk) ? xk && Gk !== ck ? ck : void 0 : 0 === ck || !xk && 0 !== Gk ? xk ? 0 : void 0 : ck
      }
    }
    const Cc = lk.qc + lk.tc * lk.zc.BYTES,
      oc = 2147483647,
      Rc = new TextDecoder,
      Pc = new TextEncoder,
      Lc = Object.freeze({
        UH: 0,
        AJ: null,
        amountAddedToSlot: 0
      }),
      ic = new Proxy({}, {
        get: () => () => lk.hd
      });

    function Ic(kk) {
      return Number.isInteger(kk) && kk >= 0 && kk <= 65535
    }

    function Tc(kk) {
      return Number.isInteger(kk) && kk >= 0 && kk <= 4294967295
    }
    class vc {
      constructor(kk) {
        this.deps = kk, this.am = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(lk.tc), this.ids = new Uint16Array(lk.tc), this.amounts = new Uint16Array(lk.tc), this.attrRead = new Float64Array(lk.tc).fill(-1), this.stale = new Uint16Array(lk.tc), this.staleVersion = new Uint32Array(lk.tc), this.instances = new Uint32Array(lk.tc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(kk) {
        var mk;
        return Number.isInteger(kk) && kk >= 0 && kk < this.len && 0 !== this.ids[kk] && null !== (mk = this.facades[kk]) && void 0 !== mk ? mk : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const kk = [];
        for (let mk = 0; mk < Math.min(lk.rd, this.len); mk++) kk.push(this.slot(mk));
        return kk
      }
      freeSlots() {
        let kk = 0;
        for (let mk = 0; mk < Math.min(lk.rd - lk.f, this.len); mk++) 0 === this.ids[mk] && kk++;
        return kk
      }
      amountOf(kk) {
        let mk = 0;
        for (let Qk = 0; Qk < Math.min(lk.rd, this.len); Qk++) {
          const hk = this.slot(Qk);
          var Gk;
          if ((null === hk || void 0 === hk ? void 0 : hk.name) === kk) mk += null !== (Gk = hk.amount) && void 0 !== Gk ? Gk : 1
        }
        return mk
      }
      instance(kk) {
        var mk;
        return null !== (mk = this.instances[kk]) && void 0 !== mk ? mk : 0
      }
      watch(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      touch() {
        this.version++
      }
      flush(kk) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Gk of [...this.listeners]) try {
            Gk()
          } catch (mk) {
            kk(mk)
          }
        }
      }
      chestOpened(kk, mk, Gk) {
        this.am[0] = kk, this.am[1] = mk, this.am[2] = Gk, this.version++
      }
      refresh() {
        const kk = this.deps.api.apiView,
          mk = lk.r.inventoryViewPtr(kk, 0),
          Gk = lk.r.inventoryVersion(kk, 0),
          Qk = lk.r.selectedSlot(kk, 0);
        Qk !== this.selected && (this.selected = Qk, this.version++);
        const hk = lk.r.slotIcon(kk, 0);
        if (hk !== this.slotIconId && (this.slotIconId = hk, this.iconChanged = !0), mk === this.viewPtr && Gk === this.viewVersion) return;
        this.viewPtr = mk, this.viewVersion = Gk;
        const ck = this.deps.api.memoryData(mk, Cc, 4, "the inventory view"),
          xk = ck ? Math.min(ck.getUint32(0, !0), lk.tc) : 0;
        xk !== this.len && (this.len = xk, this.version++);
        let Hk = 0;
        for (let Jk = 0; Jk < lk.tc; Jk++) {
          const kk = lk.qc + Jk * lk.zc.BYTES,
            mk = null !== ck && Jk < xk ? lk.zc.item(ck, kk) : 0;
          if (0 === mk || null === ck) {
            0 !== this.ids[Jk] && (this.ids[Jk] = 0, this.attrRead[Jk] = -1, this.instances[Jk]++, this.version++);
            continue
          }
          const Gk = lk.zc.amount(ck, kk),
            Qk = lk.zc.attrVersion(ck, kk);
          mk === this.ids[Jk] && Gk === this.amounts[Jk] || this.fill(Jk, mk, Gk), Qk !== this.attrRead[Jk] && (this.stale[Hk] = Jk, this.staleVersion[Hk] = Qk, Hk++)
        }
        Hk > 0 && this.fetchAttributes(Hk)
      }
      fill(kk, mk, Gk) {
        const {
          tables: Qk
        } = this.deps, hk = mk !== this.ids[kk];
        let ck = this.facades[kk];
        ck || (ck = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[kk] = ck), hk && (ck.name = Qk.nameOfId(mk), ck.typeObj = Qk.itemType(mk), ck.attributes = {
          customAttributes: {}
        }, this.attrRead[kk] = -1, this.instances[kk]++), ck.amount = 0 === Gk ? null : Gk, this.ids[kk] = mk, this.amounts[kk] = Gk, this.version++
      }
      fetchAttributes(kk) {
        const {
          api: mk,
          onError: Gk
        } = this.deps, Qk = mk.memoryView(Uint16Array, mk.scratch(), kk, "item_attributes_batch's slots");
        if (!Qk) return void this.markRead(kk);
        Qk.set(this.stale.subarray(0, kk));
        const hk = mk.queries.itemAttributesBatch(kk),
          ck = 4294967295 === hk ? null : mk.memoryData(mk.scratch(), hk, 4, "item_attributes_batch's answer");
        if (!ck) return void this.markRead(kk);
        const xk = new Uint8Array(ck.buffer, ck.byteOffset, hk);
        for (let Jk = 0; Jk + 8 <= hk;) {
          const kk = ck.getUint16(Jk, !0),
            mk = ck.getUint32(Jk + 4, !0),
            Qk = xk.subarray(Jk + 8, Jk + 8 + mk);
          Jk += 8 + (0, Uk.Le)(mk);
          const hk = this.facades[kk];
          if (hk && 0 !== this.ids[kk] && 0 !== mk) {
            try {
              hk.attributes = JSON.parse(Rc.decode(Qk))
            } catch (Hk) {
              Gk(Hk)
            }
            this.version++
          }
        }
        this.markRead(kk)
      }
      markRead(kk) {
        for (let mk = 0; mk < kk; mk++) this.attrRead[this.stale[mk]] = this.staleVersion[mk]
      }
      swap(kk, mk) {
        return Ic(kk) && Ic(mk) && this.settle(this.queries().invSwap(kk, mk))
      }
      move(kk, mk, Gk) {
        return Ic(kk) && Ic(mk) && Tc(Gk) && this.settle(this.queries().invMove(kk, mk, Gk))
      }
      quickMove(kk, mk, Gk, Qk) {
        var hk, ck;
        if (!Ic(kk) || !Ic(mk) || !Ic(Gk) || null !== Qk && !Tc(Qk)) return null;
        const xk = this.queries().invQuickMove(kk, mk, Gk, null === Qk ? -1 : Math.min(Qk, oc)),
          Hk = xk === lk.hd ? lk.Pb : null !== (hk = null === (ck = this.extras()) || void 0 === ck ? void 0 : ck[1]) && void 0 !== hk ? hk : lk.Pb;
        return this.settle(xk), Hk === lk.Pb ? null : Hk
      }
      remove(kk, mk, Gk) {
        return Ic(kk) && Tc(mk) && this.settle(this.queries().invRemove(kk, mk, Gk ? 1 : 0))
      }
      selectSlot(kk) {
        return Ic(kk) && this.settle(this.queries().selectSlot(kk))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(kk, mk, Gk) {
        if (!Ic(kk) || !Number.isInteger(mk)) return !1;
        const [Qk, hk, ck] = Gk;
        return this.settle(this.queries().invEnchant(kk, mk, Math.floor(Qk), Math.floor(hk), Math.floor(ck)))
      }
      craft(kk, mk, Gk) {
        let Qk;
        try {
          Qk = this.deps.tables.getItemId(kk)
        } catch {
          return Lc
        }
        if (!Ic(mk) || null !== Gk && (Number.isNaN(Gk) || Gk < 0)) return Lc;
        const hk = null === Gk || Gk > oc ? -1 : Math.floor(Gk),
          ck = this.queries().craft(Qk, mk, hk);
        let xk = Lc;
        const Hk = ck === lk.hd ? null : this.extras();
        if (Hk) {
          const [kk, mk, Gk] = Hk;
          xk = {
            UH: kk,
            AJ: mk === lk.Pb ? null : mk,
            amountAddedToSlot: Gk
          }
        }
        return this.settle(ck), xk
      }
      salvage(kk, mk, Gk) {
        let Qk;
        try {
          Qk = this.deps.tables.getItemId(mk)
        } catch {
          return !1
        }
        return Ic(kk) && Number.isInteger(Gk) && this.settle(this.queries().salvage(kk, Qk, Math.max(Math.min(Gk, oc), -oc)))
      }
      craftingView(kk, mk, Gk) {
        var Qk;
        if (this.stopped) return null;
        const {
          api: hk,
          onError: ck
        } = this.deps, xk = kk ? Pc.encode(kk) : null;
        if (null !== xk) {
          if (xk.length > 1024) return ck(new Error(`The crafting station ${kk}'s name is over 1024 bytes`)), null;
          const mk = hk.memoryView(Uint8Array, hk.scratch(), xk.length, "crafting_view's station");
          if (!mk) return null;
          mk.set(xk)
        }
        const Hk = Ic(mk) && Ic(Gk),
          Jk = hk.queries.craftingView(null !== (Qk = null === xk || void 0 === xk ? void 0 : xk.length) && void 0 !== Qk ? Qk : 0, Hk ? mk : 0, Hk ? Gk : 0);
        return Jk < lk.mb.BYTES ? (hk.reportCorruption(`crafting_view's answer of ${Jk} bytes`), null) : hk.memoryData(hk.scratch(), Jk, 1, "crafting_view's answer")
      }
      queries() {
        var kk, mk;
        return !1 === (null === (kk = (mk = this.deps).beforeOp) || void 0 === kk ? void 0 : kk.call(mk)) ? (this.stopped = !0, ic) : this.deps.api.queries
      }
      extras() {
        const {
          api: kk
        } = this.deps;
        return kk.memoryView(Uint32Array, kk.scratch(), 3, "a sync query's extra words")
      }
      settle(kk) {
        if (kk === lk.gd)(0, Qc.c)();
        else if (kk !== lk.hd) {
          const mk = this.deps.cmd();
          mk && function(kk, mk, Gk) {
            return (0, Qc.c)(), (0, lk.mg)(kk, mk, Gk)
          }(mk, 0, kk) || this.deps.onError(new Error(`Sync op ${kk}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), kk !== lk.hd
      }
    }
    const Sc = 1 / .6,
      uc = [0, 1, 0],
      Dc = [0, 0, 0],
      ac = new Uint8Array(0),
      wc = 1.2 * OG.f.de,
      Ec = new TextEncoder,
      Yc = [0, 0, 0],
      Oc = [0, 0, 0],
      Kc = new Map;

    function bc(kk) {
      let mk = Kc.get(kk);
      return mk || (Kc.size >= 64 && Kc.clear(), mk = Ec.encode(`{"emitRate":${kk}}`), Kc.set(kk, mk)), mk
    }

    function tc(kk) {
      return Number.isFinite(kk) && kk > 0 ? kk : 0
    }

    function Bc(kk, mk) {
      for (let Gk = 0; Gk < 3; Gk++) {
        const Qk = Math.abs(mk[Gk]);
        Yc[Gk] = kk[Gk] - Qk, Oc[Gk] = 2 * Qk
      }
      return Number.isFinite(Yc[0] + Yc[1] + Yc[2] + Oc[0] + Oc[1] + Oc[2])
    }

    function Nc(kk, mk) {
      return "pos1" === kk || "pos2" === kk ? void 0 : mk
    }

    function Wc(kk, mk, Gk) {
      return kk.length > lk.zd.MaxOpts ? (Gk(new Error(`${mk}'s particle opts are over ${lk.zd.MaxOpts} bytes of JSON`)), null) : kk
    }
    const Vc = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class zc {
      constructor(kk) {
        this.deps = kk, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(kk, mk) {
        var Gk;
        const Qk = this.sink(),
          hk = null !== (Gk = mk.half) && void 0 !== Gk ? Gk : Dc;
        if (!Qk || this.live >= lk.zd.MaxLiveKeys || this.nextKey > lk.zd.MaxKey || !Bc(mk.pos, hk)) return Vc;
        const ck = this.nextKey,
          xk = Wc(function(kk) {
            var mk, Gk, Qk;
            const hk = JSON.stringify({
              texture: "string" === typeof kk.texture ? kk.texture : "smokePuff",
              capacity: kk.capacity,
              minLifeTime: kk.minLifeTime,
              maxLifeTime: kk.maxLifeTime,
              minSize: kk.minSize,
              maxSize: kk.maxSize,
              minEmitPower: kk.minEmitPower,
              maxEmitPower: kk.maxEmitPower,
              emitRate: tc(kk.emitRate),
              gravity: null !== (mk = kk.gravity) && void 0 !== mk ? mk : Dc,
              dir1: null !== (Gk = kk.dir1) && void 0 !== Gk ? Gk : uc,
              dir2: null !== (Qk = kk.dir2) && void 0 !== Qk ? Qk : uc,
              colorGradients: kk.colorGradients,
              blendMode: kk.blendMode,
              shrinkFrom: kk.shrinkFrom
            });
            return Ec.encode(hk)
          }(kk), "createParticles", this.deps.onError),
          Hk = kk.isLocal ? lk.zd.Local : 0;
        return xk && (0, lk.ef)(Qk, 0, ck, 0, lk.zd.PresetNone, Hk, Yc, Oc, xk) ? (this.nextKey++, this.live++, this.started = !0, new Ac(this, this.session, ck, kk, hk)) : Vc
      }
      playEffect(kk) {
        const mk = this.sink(),
          {
            pos1: Gk,
            pos2: Qk
          } = kk;
        if (!mk || !Gk || !Qk) return;
        for (let ck = 0; ck < 3; ck++) Yc[ck] = Math.min(Gk[ck], Qk[ck]), Oc[ck] = Math.abs(Qk[ck] - Gk[ck]);
        if (!Number.isFinite(Yc[0] + Yc[1] + Yc[2] + Oc[0] + Oc[1] + Oc[2])) return;
        const hk = Wc(Ec.encode(JSON.stringify(kk, Nc)), "playParticleEffect", this.deps.onError);
        hk && (0, lk.$e)(mk, 0, 0, lk.zd.PresetNone, lk.zd.HasBox, 0, Yc, Oc, hk)
      }
      burstPreset(kk, mk, Gk) {
        const Qk = this.sink(),
          hk = Math.min(Math.floor(Gk), lk.zd.MaxBurst);
        if (!Qk || !Object.hasOwn(lk.ec, kk) || !(hk > 0)) return;
        const ck = wc;
        for (let xk = 0; xk < 3; xk++) Yc[xk] = mk[xk] - ck / 2, Oc[xk] = ck;
        Number.isFinite(Yc[0] + Yc[1] + Yc[2]) && (0, lk.$e)(Qk, 0, 0, lk.ec[kk], lk.zd.HasBox, hk, Yc, Oc, ac)
      }
      sessionEnded() {
        this.session++;
        const kk = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !kk || (0, lk.if)(kk, 0)
      }
      isSession(kk) {
        return kk === this.session
      }
      sinkFor(kk) {
        return this.isSession(kk) ? this.deps.cmd() : null
      }
      stop(kk, mk) {
        const Gk = this.sinkFor(kk);
        Gk && (0, lk.jf)(Gk, 0, mk) && this.live--
      }
    }
    class Ac {
      constructor(kk, mk, Gk, Qk, hk) {
        this.owner = kk, this.session = mk, this.key = Gk, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(hk[0]), Math.abs(hk[1]), Math.abs(hk[2])], this.rate = tc(Qk.emitRate), this.emitted = this.rate > 0;
        const ck = Qk.maxLifeTime * Sc * 1e3 + 250;
        this.stopDelayMs = ck >= 0 ? Math.min(ck, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(kk, mk) {
        const Gk = this.sink();
        if (Gk) {
          if (mk)
            for (let kk = 0; kk < 3; kk++) this.half[kk] = Math.abs(mk[kk]);
          Bc(kk, this.half) && (0, lk.lf)(Gk, 0, this.key, lk.zd.HasBox, Yc, Oc, ac)
        }
      }
      setEmitRate(kk) {
        const mk = this.sink(),
          Gk = tc(kk);
        mk && Gk !== this.rate && (0, lk.lf)(mk, 0, this.key, 0, Dc, Dc, bc(Gk)) && (this.rate = Gk, this.emitted ||= Gk > 0)
      }
      emit(kk) {
        const mk = this.sink(),
          Gk = Math.min(Math.floor(kk), lk.zd.MaxBurst);
        mk && Gk > 0 && (0, lk.$e)(mk, 0, this.key, lk.zd.PresetNone, 0, Gk, Dc, Dc, ac) && (this.emitted = !0)
      }
      emitPoints(kk, mk, Gk) {
        const Qk = this.sink(),
          hk = Math.min(Math.floor(Gk), lk.zd.MaxPoints, Math.floor(mk.length / 4));
        if (!Qk || !(hk > 0) || !Number.isFinite(kk[0] + kk[1] + kk[2])) return;
        const ck = new Uint8Array(mk.buffer, mk.byteOffset, hk * lk.zd.PointBytes);
        (0, lk.af)(Qk, 0, this.key, hk, kk, ck) && (this.emitted = !0)
      }
      setDirections(kk, mk) {
        const Gk = this.sink();
        if (!Gk || !Number.isFinite(kk[0] + kk[1] + kk[2] + mk[0] + mk[1] + mk[2])) return;
        const Qk = Ec.encode(JSON.stringify({
          dir1: [kk[0], kk[1], kk[2]],
          dir2: [mk[0], mk[1], mk[2]]
        }));
        (0, lk.lf)(Gk, 0, this.key, 0, Dc, Dc, Qk)
      }
      stop() {
        const kk = this.sink();
        this.stopped = !0, kk && (this.emitted ? (this.rate > 0 && (0, lk.lf)(kk, 0, this.key, 0, Dc, Dc, bc(0)), setTimeout((() => {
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
    const yc = ek.j,
      Fc = new TextDecoder;

    function fc(kk, mk) {
      const {
        serverIds: Gk,
        kinds: Qk
      } = kk;
      let hk = 0;
      for (let ck = 0; ck < Gk.length; ck++) {
        const kk = Gk[ck];
        if (kk !== lk._c && !ik(Qk[ck])) {
          if (hk === mk.length) {
            const kk = new Int32Array(Math.max(64, 2 * hk));
            kk.set(mk), mk = kk
          }
          mk[hk++] = kk
        }
      }
      return {
        ids: mk,
        count: hk
      }
    }

    function rc(kk, mk) {
      return kk.length >= mk ? kk : new Int32Array(Math.max(mk, 2 * kk.length))
    }

    function sc(kk, mk, Gk, Qk) {
      for (let hk = 0; hk < Gk; hk += 4096) {
        const ck = Math.min(4096, Gk - hk),
          xk = kk.memoryView(Int32Array, kk.scratch(), ck, "entity_info_batch's ids");
        if (!xk) return !1;
        xk.set(mk.subarray(hk, hk + ck));
        const Hk = kk.queries.entityInfoBatch(ck),
          Jk = 4294967295 === Hk ? null : kk.memoryData(kk.scratch(), Hk, 4, "entity_info_batch's records");
        if (!Jk) return !1;
        for (let kk = 0; kk + lk.Xb.BYTES <= Hk;) {
          const mk = lk.Xb.len(Jk, kk);
          Qk(lk.Xb.serverId(Jk, kk), kx(Jk, kk, mk)), kk += lk.Xb.BYTES + (0, Uk.Le)(mk)
        }
      }
      return !0
    }

    function kx(kk, mk, Gk) {
      var Qk, hk, ck;
      const xk = lk.Xb.kind(kk, mk),
        Hk = 0 === xk ? null : Ik(xk);
      if (null === Hk) return null;
      const Jk = lk.Xb.variation(kk, mk),
        dk = lk.Xb.pose(kk, mk),
        Zk = lk.Xb.meta(kk, mk),
        jk = lk.Xb.mesh(kk, mk),
        Mk = 0 !== (lk.Xb.flags(kk, mk) & lk.Ub.HasOpts),
        nk = yc[Hk];
      return Object.freeze({
        type: Hk,
        variation: Jk === lk.fd ? void 0 : null !== (Qk = null !== (hk = null === nk || void 0 === nk ? void 0 : nk[Jk]) && void 0 !== hk ? hk : null === nk || void 0 === nk ? void 0 : nk[0]) && void 0 !== Qk ? Qk : "default",
        pose: dk === lk.mc ? void 0 : null !== (ck = lk.Jb[dk]) && void 0 !== ck ? ck : lk.Jb[0],
        metaInfo: Zk === lk.mc ? void 0 : lk.Pc[Zk],
        meshKind: jk === lk.mc ? void 0 : lk.Lc[jk],
        meshOpts: Mk ? Fc.decode(new Uint8Array(kk.buffer, kk.byteOffset + mk + lk.Xb.BYTES, Gk)) : void 0
      })
    }
    const mx = 1,
      Gx = 2;
    class Qx {
      constructor(kk) {
        this.deps = kk, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(kk, mk) {
        this.wanted = mk ? this.wanted | kk : this.wanted & ~kk;
        const Gk = 0 !== this.wanted;
        if (Gk === this.held) return;
        const Qk = this.deps.cmd();
        null !== Qk ? (0, lk.rg)(Qk, 0, Gk ? 1 : 0) ? (this.held = Gk, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class hx {
      constructor(kk) {
        this.deps = kk, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(kk) {
        var mk;
        return this.complete || this.fill(), null !== (mk = this.entries.get("string" === typeof kk ? kk : String(kk))) && void 0 !== mk ? mk : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(kk) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const kk = new Int32Array(2 * this.pending.length);
            kk.set(this.pending), this.pending = kk
          }
          this.pending[this.pendingCount++] = kk
        }
      }
      removed(kk) {
        this.entries.size > 0 && this.entries.delete(String(kk))
      }
      refresh() {
        const kk = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (kk > 0 && this.complete) {
          const {
            api: mk
          } = this.deps;
          let Gk = 0;
          const Qk = this.ids = rc(this.ids, kk);
          for (let hk = 0; hk < kk; hk++) {
            const kk = this.pending[hk],
              ck = mk.indexById.get(kk);
            void 0 === ck || ik(mk.kinds[ck]) ? this.entries.delete(String(kk)) : Qk[Gk++] = kk
          }
          Gk > 0 && !this.batch(Qk, Gk) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(mx, !1)
      }
      fill() {
        const {
          api: kk
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: kk
          } = this.deps, mk = kk.on;
          kk.want(mx, !0), !mk && kk.on && (this.refill = this.midFrame)
        }
        const {
          ids: mk,
          count: Gk
        } = fc(kk, this.ids);
        this.ids = mk, Gk > 0 && !this.batch(mk, Gk) && (this.refill = !0)
      }
      batch(kk, mk) {
        return sc(this.deps.api, kk, mk, ((kk, mk) => {
          null === mk ? this.entries.delete(String(kk)) : this.entries.set(String(kk), mk)
        }))
      }
    }
    var cx = Gk(7791);

    function xx(kk) {
      if ("message" !== kk.type || kk.ej !== cx.rc.NewClientOptions || kk.payloadKind !== Uk.Dc.Msgpack) return null;
      const mk = (0, iG.e)(kk.payload);
      if (null === mk || "object" !== typeof mk || Array.isArray(mk)) throw new Error("NewClientOptions whose body isn't an object of options");
      return mk
    }
    var Hx = Gk(767),
      Jx = Gk(42374);

    function dx(kk, mk, Gk, Qk, ck, xk, Hk) {
      var dk, Zk, jk;
      switch (kk) {
        case lk.Vd.ToggleMenu: {
          const kk = lk.J[mk];
          hk.f.toggleDialog("inventory", null !== kk && void 0 !== kk ? kk : null);
          break
        }
        case lk.Vd.EditBoard:
          Jk.l.Ij("EditBoard", {
            pos: 0 === mk ? null : Gk
          });
          break;
        case lk.Vd.EditCodeBlock:
        case lk.Vd.ViewCodeBlock:
          Jk.l.Ij("EditCodeBlock", {
            pos: Gk,
            canChangePos: kk === lk.Vd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case lk.Vd.EditCustomLobbyBlock:
          Jk.l.Ij("EditCustomLobbyBlock", {
            pos: Gk
          });
          break;
        case lk.Vd.OpenIronChest:
          Jk.l.Ij("OpenIronChest", {
            pos: Gk
          });
          break;
        case lk.Vd.EditNameTag:
          Jk.l.Ij("EditNameTag", null !== (dk = null === (Zk = ck.held()) || void 0 === Zk || null === (jk = Zk.attributes.customAttributes) || void 0 === jk ? void 0 : jk.text) && void 0 !== dk ? dk : "");
          break;
        case lk.Vd.EditBook: {
          var Mk, nk, ek;
          const kk = null === (Mk = ck.held()) || void 0 === Mk ? void 0 : Mk.attributes;
          Jk.l.Ij("EditBook", {
            pages: (0, Hx.W)(null === kk || void 0 === kk || null === (nk = kk.customAttributes) || void 0 === nk ? void 0 : nk.pages),
            title: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.customDisplayName) && void 0 !== ek ? ek : "Title",
            isPublished: !(null === kk || void 0 === kk || !kk.customDescription)
          });
          break
        }
        case lk.Vd.CantChangeBlock:
          ! function(kk, mk) {
            const Gk = mk.getClientOption("cantChangeError"),
              Qk = mk.getClientOption(kk ? "cantBuildError" : "cantBreakError"),
              hk = kk ? Gk : Qk;
            (mk.getClientOption("canChange") || hk || "You cannot modify this block" !== Gk) && Jk.l.Ij("showBottomMessage", {
              message: Qk || Gk,
              type: "Error"
            })
          }(1 === mk, xk);
          break;
        case lk.Vd.MiddleBarStart:
          Jk.l.Ij("middleScreenBarInitiate", {
            duration: Qk,
            IQ: 1 === Gk[0],
            horizBarRemOffset: mk
          });
          break;
        case lk.Vd.MiddleBarStop:
          Jk.l.Ij("middleScreenBarRemove");
          break;
        case lk.Vd.Hitmarker:
          Jk.l.Ij("localGunHitmarker", {
            Im: 1 === mk
          });
          break;
        case lk.Vd.ShotsLeft:
          Jk.l.Ij("localPlayerNewShotsLeft", Qk);
          break;
        case lk.Vd.AimingOverlay:
          Jk.l.Ij("aimingOverlay", 3 === (3 & mk) ? "sniper" : "none");
          break;
        case lk.Vd.BottomMessage:
          Jk.l.Ij("showBottomMessage", JSON.parse(Hk()));
          break;
        case lk.Vd.Crosshair:
          ck.inaccuracy = (0, IG.b)(Qk), (0, Jx.b)().crosshairAccuracy(ck.inaccuracy);
          break;
        case lk.Vd.ChargeStage:
          break;
        case lk.Vd.EmoteWheelClose:
          Jk.l.Ij("requestEmoteWheelClose");
          break;
        case lk.Vd.BlockMined:
          Jk.l.Ij("localBlockMined");
          break;
        default:
          throw new gk.e(`UiEvent of no kind: what ${kk}`)
      }
    }

    function Zx(kk, mk) {
      var Gk;
      mk || (mk = {});
      const Qk = null !== (Gk = mk.customAttributes) && void 0 !== Gk ? Gk : {};
      var hk, ck, xk;
      "Gun" === (null === kk || void 0 === kk ? void 0 : kk.type) && (Qk.shotsLeft = null !== (hk = null !== (ck = Qk.shotsLeft) && void 0 !== ck ? ck : null === (xk = Qk.gunStats) || void 0 === xk ? void 0 : xk.clipSize) && void 0 !== hk ? hk : kk.clipSize);
      if (Qk.enchantmentTier && (Qk.enchantmentTier = Qk.enchantmentTier.toString()), Qk.enchantments)
        for (const jk in Qk.enchantments) {
          const kk = Qk.enchantments[jk];
          if ("number" !== typeof kk) {
            const mk = parseInt(kk);
            isNaN(mk) || mk < 0 ? Qk.enchantments[jk] = void 0 : Qk.enchantments[jk] = mk > 1e9 ? 1e9 : mk
          }
        }
      if (Qk.enchantmentData)
        for (const jk in Qk.enchantmentData) {
          const kk = Qk.enchantmentData[jk];
          if (!kk) continue;
          if ("object" !== typeof kk) {
            Qk.enchantmentData[jk] = void 0;
            continue
          }
          const mk = kk.icon,
            Gk = kk.description;
          var Hk, Jk, dk, Zk;
          if ("string" !== typeof mk) Qk.enchantmentData[jk].icon = null !== (Hk = null === mk || void 0 === mk || null === (Jk = mk.toString) || void 0 === Jk ? void 0 : Jk.call(mk)) && void 0 !== Hk ? Hk : void 0;
          if ("string" !== typeof Gk) Qk.enchantmentData[jk].description = null !== (dk = null === Gk || void 0 === Gk || null === (Zk = Gk.toString) || void 0 === Zk ? void 0 : Zk.call(Gk)) && void 0 !== dk ? dk : void 0
        }
      return mk.customAttributes = Qk, mk
    }
    var jx = Gk(39117),
      Mx = Gk(2612),
      nx = Gk(42455),
      ex = Gk(39146),
      Xx = Gk(7773);
    const Ux = 10,
      gx = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      lx = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      px = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function qx(kk, mk) {
      let Gk, Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ck = () => (Gk = (0, Mx.p)(Gk, mk()), Gk);
      return {
        current: ck,
        watch(mk) {
          const Gk = () => {
              mk(ck())
            },
            xk = [kk.watch(Gk)];
          return null !== Qk && xk.push((0, Mx.s)((kk => {
            kk.some(Qk) && Gk()
          }))), null !== hk && xk.push(hk(Gk)), () => {
            for (const kk of xk) kk()
          }
        }
      }
    }

    function Cx(kk) {
      return kk && {
        name: kk.name,
        amount: kk.amount,
        attributes: kk.attributes
      }
    }
    const ox = new WeakMap;

    function Rx(kk) {
      let mk = ox.get(kk);
      return void 0 === mk && (mk = (0, ex.creativeItemIds)().map((mk => ({
        name: kk.nameOfId(mk),
        amount: kk.isStackableId(mk) ? 1 : null,
        attributes: Zx("Gun" === (0, ex.itemTypeOf)(mk) ? {
          type: "Gun",
          clipSize: (0, ex.clipSizeOf)(mk)
        } : void 0)
      }))), ox.set(kk, mk)), mk
    }

    function Px(kk, mk, Gk, Qk) {
      const hk = mk => (kk.flush(Qk), mk),
        ck = Gk => {
          var Qk, hk, ck, xk, Hk, Jk, dk;
          const Zk = kk.slot(Gk);
          if (!Zk) return null;
          const {
            rootName: jk,
            metaStr: Mk
          } = mk.getMetaInfo(Zk.name);
          return {
            name: Zk.name,
            amount: Zk.amount,
            attributes: Zk.attributes,
            instance: kk.instance(Gk),
            displayName: null !== (Qk = Zk.attributes.customDisplayName) && void 0 !== Qk ? Qk : mk.getDisplayName(jk),
            requiresAmmo: "RequiresAmmo" === Mk,
            clipSize: null !== (hk = null !== (ck = null === (xk = Zk.attributes.customAttributes) || void 0 === xk || null === (Hk = xk.gunStats) || void 0 === Hk ? void 0 : Hk.clipSize) && void 0 !== ck ? ck : null === (Jk = mk.getGunStats(jk)) || void 0 === Jk ? void 0 : Jk.clipSize) && void 0 !== hk ? hk : null === (dk = Zk.typeObj) || void 0 === dk ? void 0 : dk.clipSize
          }
        },
        xk = function(kk, mk) {
          let Gk = null,
            Qk = {
              focus: null,
              recipes: [],
              detail: null
            },
            hk = -1,
            ck = !1;
          const xk = new Set;
          return {
            read() {
              var xk, Hk, Jk;
              if (null === Gk) return null !== Qk.focus && (Qk = {
                ...Qk,
                focus: null
              }), Qk;
              const dk = hk === kk.changes;
              if (Qk.focus === Gk && dk) return Qk;
              const Zk = dk && ck && (null === (xk = Qk.focus) || void 0 === xk ? void 0 : xk.station) === Gk.station ? Qk.recipes : null;
              if (hk = kk.changes, 0 === kk.length) return Qk = {
                focus: Gk,
                recipes: [],
                detail: null
              }, Qk;
              let jk = 0;
              if (null !== Gk.recipe) try {
                jk = mk.getItemId(Gk.recipe.name)
              } catch {}
              const Mk = kk.craftingView(Gk.station, jk, null !== (Hk = null === (Jk = Gk.recipe) || void 0 === Jk ? void 0 : Jk.XH) && void 0 !== Hk ? Hk : 0);
              return ck = null !== Mk, Qk = null === Mk ? {
                focus: Gk,
                recipes: [],
                detail: null
              } : function(kk, mk, Gk, Qk) {
                const hk = null === Qk ? function(kk, mk) {
                    let Gk = lk.mb.BYTES;
                    const Qk = [];
                    for (let hk = lk.mb.recipes(kk, 0); hk > 0; hk--) {
                      const hk = lk.eb.flags(kk, Gk),
                        ck = {
                          name: mk.nameOfId(lk.eb.item(kk, Gk)),
                          XH: lk.eb.recipe(kk, Gk),
                          requires: [],
                          produces: lk.eb.produces(kk, Gk),
                          haveIngredients: 0 !== (hk & lk.db.HaveIngredients),
                          listed: 0 !== (hk & lk.db.Listed)
                        };
                      Gk = vx(kk, Gk, ((Gk, Qk, hk) => {
                        ck.requires.push({
                          items: Ix(kk, Qk, Gk, mk),
                          amt: hk
                        })
                      })), Qk.push(ck)
                    }
                    return {
                      recipes: Qk,
                      at: Gk
                    }
                  }(kk, mk) : {
                    recipes: Qk,
                    at: Tx(kk)
                  },
                  {
                    recipes: ck
                  } = hk;
                let {
                  at: xk
                } = hk;
                const Hk = lk.mb.flags(kk, 0);
                if (null === Gk.recipe || 0 === (Hk & lk.ib.Detail)) return {
                  focus: Gk,
                  recipes: ck,
                  detail: null
                };
                const Jk = {},
                  dk = {};
                for (let Mk = lk.mb.ingredients(kk, 0); Mk > 0; Mk--) {
                  const Gk = lk.$.item(kk, xk),
                    Qk = lk.$.from(kk, xk),
                    hk = lk.$.amount(kk, xk);
                  xk += lk.$.BYTES;
                  const ck = Qk === lk.F ? null : Ix(kk, xk, Qk, mk);
                  if (null !== ck && (xk += 2 * Qk), 0 === Gk) continue;
                  const Hk = mk.nameOfId(Gk);
                  Jk[Hk] = hk, null !== ck && (dk[Hk] = ck)
                }
                const {
                  name: Zk,
                  XH: jk
                } = Gk.recipe;
                return {
                  focus: Gk,
                  recipes: ck,
                  detail: {
                    name: Zk,
                    XH: jk,
                    craftAllTimes: lk.mb.craftAllTimes(kk, 0),
                    roomForOne: 0 !== (Hk & lk.ib.RoomForOne),
                    resultStackable: Boolean(mk.getItemStat(Zk, "stackable")),
                    amounts: Jk,
                    ingredientsCraftedFrom: dk
                  }
                }
              }(Mk, mk, Gk, Zk), Qk
            },
            setFocus(kk) {
              Gk = kk;
              for (const mk of [...xk]) mk()
            },
            watchFocus: kk => (xk.add(kk), () => {
              xk.delete(kk)
            })
          }
        }(kk, mk);
      return {
        states: {
          inventory: qx(kk, (() => {
            const Gk = kk.length;
            if (0 === Gk) return gx;
            const Qk = [];
            for (let mk = 0; mk < lk.rd; mk++) Qk.push(Cx(kk.slot(mk)));
            const hk = kk.slotIcon,
              ck = Qk[kk.selectedSlot];
            0 !== hk && ck && (Qk[kk.selectedSlot] = {
              ...ck,
              icon: mk.nameOfId(hk)
            });
            const xk = !0 === mk.getClientOption("creative");
            let Hk = [],
              Jk = null;
            if (Gk > lk.rd) {
              for (let mk = lk.rd; mk < Gk; mk++) Hk.push(Cx(kk.slot(mk)));
              Jk = {
                type: null,
                pos: [...kk.am],
                numSlots: Gk - lk.rd,
                ironChest: null
              }
            } else xk && (Hk = Rx(mk));
            return {
              player: Qk,
              chestOrCreative: Hk,
              chest: Jk,
              creative: xk,
              selectedSlot: kk.selectedSlot,
              freeSlots: kk.freeSlots()
            }
          }), (0, Mx.k)("creative")),
          hotbar: qx(kk, (() => {
            if (0 === kk.length) return lx;
            const mk = [];
            for (let kk = 0; kk < Ux; kk++) mk.push(ck(kk));
            return {
              items: mk,
              ammo: kk.amountOf("Ammo"),
              selectedSlot: kk.selectedSlot
            }
          }), (0, Mx.g)("DisplayName", "GunStats")),
          crafting: qx(kk, xk.read, null, xk.watchFocus),
          heldItemAim: qx(kk, (() => {
            var Qk;
            if (!Gk()) return px;
            const hk = null === (Qk = kk.held()) || void 0 === Qk ? void 0 : Qk.typeObj,
              ck = "Gun" === (null === hk || void 0 === hk ? void 0 : hk.type),
              xk = void 0 !== hk && void 0 !== mk.getItemStat(hk.name, "dashImpulse");
            return {
              gun: ck,
              aimable: ck || !0 === (null === hk || void 0 === hk ? void 0 : hk.showsAimingUi),
              chargeName: "Chargeable" === (null === hk || void 0 === hk ? void 0 : hk.type) ? hk.name : null,
              dashName: xk ? hk.name : null
            }
          }), null, (kk => function(kk, mk) {
            let Gk = kk();
            return (0, Xx.x)((() => {
              const Qk = kk();
              Qk !== Gk && (Gk = Qk, mk(Qk))
            }))
          }(Gk, kk)))
        },
        events: {
          hotbarSlotRequested: (0, Mx.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Mx.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, Mx.d)("numkeyPressed"),
          inventoryDropRequested: (0, Mx.d)("DropInvenItem"),
          chestToggled: (0, Mx.d)("chestToggleFromServer"),
          chestRefreshed: (0, Mx.d)("chestRefreshedFromServer", ix),
          inventorySynced: (0, Mx.d)("syncedInvenFromServer", ix),
          enchantingTableOpened: (0, Mx.d)("enchantingTable", (kk => {
            let {
              position: Gk,
              vH: Qk
            } = kk;
            return {
              position: [...Gk],
              blockName: mk.getMetaInfo(Qk).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(mk) {
            kk.selectSlot(mk), kk.flush(Qk)
          },
          removeInventoryItem(mk) {
            let {
              slot: Gk,
              amount: Qk,
              drop: ck
            } = mk;
            return hk(kk.remove(Gk, Qk, ck))
          },
          swapInventorySlots(mk) {
            let {
              a: Gk,
              b: Qk
            } = mk;
            return hk(kk.swap(Gk, Qk))
          },
          moveInventoryItem(mk) {
            let {
              from: Gk,
              to: Qk,
              amount: ck
            } = mk;
            return hk(kk.move(Gk, Qk, ck))
          },
          quickMoveInventoryItem(mk) {
            let {
              slot: Gk,
              start: Qk,
              end: ck,
              amount: xk
            } = mk;
            return hk(kk.quickMove(Gk, Qk, ck, xk))
          },
          closeChest() {
            kk.closeChest(), kk.flush(Qk), Jk.l.Ij("chestClosedByPlayer")
          },
          focusCrafting(kk) {
            xk.setFocus(kk)
          },
          craftRecipe(mk) {
            let {
              name: Gk,
              XH: Qk,
              times: ck
            } = mk;
            return hk(kk.craft(Gk, Qk, ck))
          },
          salvageItem(mk) {
            let {
              slot: Gk,
              name: Qk,
              amount: ck
            } = mk;
            return hk(kk.salvage(Gk, Qk, ck))
          },
          enchantItem(mk) {
            let {
              slot: Gk,
              level: Qk,
              tablePos: hk
            } = mk;
            kk.enchant(Gk, Qk, hk)
          }
        },
        queries: {
          enchantingOffer(Gk) {
            let {
              slot: Qk,
              blockName: hk
            } = Gk;
            return function(kk, mk, Gk, Qk) {
              const hk = kk.slot(Gk);
              if (!hk || !mk.getClientOption("canCraft") || !(0, jx.o)(Qk) || (0, jx.k)(hk.attributes)) return Lx;
              const ck = (0, ex.enchantmentPerksOf)(mk.getItemId(hk.name));
              if (0 === ck.length) return Lx;
              const xk = [];
              for (let Hk = 0; Hk < nx.d; Hk++) {
                const {
                  commonProb: kk,
                  uncommonProb: mk,
                  rareProb: Gk,
                  epicProb: hk,
                  legendaryProb: ck,
                  level: Jk
                } = (0, jx.d)(Qk, Hk);
                xk.push({
                  level: Jk,
                  odds: [kk, mk, Gk, hk, ck].map((kk => 100 * kk))
                })
              }
              return {
                perks: [...ck],
                options: xk
              }
            }(kk, mk, Qk, hk)
          }
        }
      }
    }
    const Lx = Object.freeze({
      perks: [],
      options: []
    });

    function ix() {
      return null
    }

    function Ix(kk, mk, Gk, Qk) {
      const hk = [];
      for (let ck = 0; ck < Gk; ck++) {
        const Gk = kk.getUint16(mk + 2 * ck, !0);
        0 !== Gk && hk.push(Qk.nameOfId(Gk))
      }
      return hk
    }

    function Tx(kk) {
      let mk = lk.mb.BYTES;
      for (let Gk = lk.mb.recipes(kk, 0); Gk > 0; Gk--) mk = vx(kk, mk);
      return mk
    }

    function vx(kk, mk, Gk) {
      let Qk = lk.eb.requires(kk, mk);
      for (mk += lk.eb.BYTES; Qk > 0; Qk--) {
        const Qk = lk.hb.items(kk, mk);
        null === Gk || void 0 === Gk || Gk(Qk, mk + lk.hb.BYTES, lk.hb.amount(kk, mk)), mk += lk.hb.BYTES + 2 * Qk
      }
      return mk
    }
    class Sx {
      constructor(kk) {
        this.api = kk, this.positions = new Map, this.targeted = {
          CB: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          iD: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(kk) {
        let mk = this.positions.get(kk);
        return mk || (this.api.checkValid(kk) || this.api.isLocal(kk) ? (mk = [NaN, NaN, NaN], this.api.readPosition(kk, mk), this.positions.set(kk, mk), mk) : null)
      }
      jB() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [mk, Gk] of this.positions) this.api.readPosition(mk, Gk) || this.api.checkValid(mk) || this.api.isLocal(mk) || this.positions.delete(mk);
        const kk = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (lk.r.playerFlags(kk, 0) & lk.Dd.Breaking) && lk.r.breakingProgress(kk, 0) >= 0, this.isBreaking)
          for (let mk = 0; mk < 3; mk++) this.breaking[mk] = lk.r.breakingPos(kk, 0, mk)
      }
      refreshTarget() {
        const kk = this.api.apiView,
          mk = lk.r.targetBlockId(kk, 0);
        if (this.hasTarget = mk !== lk.bd, this.hasTarget) {
          const Gk = this.targeted;
          Gk.CB = mk;
          for (let mk = 0; mk < 3; mk++) Gk.position[mk] = lk.r.targetBlock(kk, 0, mk), Gk.normal[mk] = lk.r.targetNormal(kk, 0, mk), Gk.iD[mk] = lk.r.targetAdjacent(kk, 0, mk)
        }
      }
      despawned(kk) {
        const mk = this.positions.get(kk);
        mk && !this.api.isLocal(kk) && (mk.fill(NaN), this.positions.delete(kk))
      }
    }
    var ux = Gk(44008),
      Dx = Gk(43995),
      ax = Gk(41974),
      wx = Gk(38873);
    const Ex = 1,
      Yx = 2;
    class Ox {
      constructor() {
        this.game = new wx.c, this.client = new wx.c, this.held = 0, this.movesFly = null
      }
      setGame(kk) {
        if (null === kk || "object" !== typeof kk) return !1;
        const {
          key: mk,
          value: Gk
        } = kk;
        return "string" === typeof mk && (this.game.setBooleanType(mk, Boolean(Gk)), !0)
      }
      setClient(kk, mk) {
        this.client.setBooleanType(kk, mk)
      }
      clearGame() {
        this.game = new wx.c, this.movesFly = null
      }
      setMovesFly(kk) {
        this.movesFly = kk
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Ex : 0) | (this.client._getTotalBooleanVal() ? Yx : 0)
      }
      write(kk) {
        const mk = this.perms(),
          {
            movesFly: Gk
          } = this;
        if (mk === this.held && null === Gk) return !0;
        let Qk = lk.Yb.Keep;
        return null !== Gk && (Qk = Gk ? lk.Yb.On : lk.Yb.Off), !(!kk || !(0, lk.qe)(kk, 0, Qk, mk, Gk ? 1 : 0)) && (this.held = mk, this.movesFly = null, !0)
      }
    }
    var Kx = Gk(44192);
    class bx {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = kk, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: dk.c,
          get y() {
            return mk()
          }
        }
      }
      get hasView() {
        const kk = this.api.apiView,
          mk = lk.r.viewProj;
        return 0 !== mk(kk, 0, 3) || 0 !== mk(kk, 0, 7) || 0 !== mk(kk, 0, 11) || 0 !== mk(kk, 0, 15)
      }
      get cameraPosition() {
        const kk = this.api.apiView,
          {
            eye: mk
          } = this;
        for (let Gk = 0; Gk < 3; Gk++) mk[Gk] = lk.r.eye(kk, 0, Gk);
        return mk
      }
      get cameraDirection() {
        const kk = this.api.apiView,
          mk = lk.r.viewProj,
          Gk = mk(kk, 0, 3),
          Qk = mk(kk, 0, 7),
          hk = mk(kk, 0, 11),
          ck = Math.hypot(Gk, Qk, hk),
          {
            forward: xk
          } = this;
        return ck > 0 && (xk[0] = Gk / ck, xk[1] = Qk / ck, xk[2] = hk / ck), xk
      }
      get cameraHeading() {
        return lk.r.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return lk.r.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return lk.r.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return lk.r.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(kk) {
        return this.screenPos(kk, !0)
      }
      screenPos(kk, mk) {
        this.clip(kk, mk);
        const {
          clipX: Gk,
          clipY: Qk,
          clipW: hk
        } = this;
        if (hk > 0) {
          const kk = Gk / hk * 50,
            mk = -Qk / hk * 50;
          return Math.abs(kk) <= this.screenBandPct.x && Math.abs(mk) <= this.screenBandPct.y ? {
            x: 50 + kk,
            y: 50 + mk
          } : this.clampToBand(kk, mk)
        }
        const ck = this.cameraPosition,
          xk = Math.hypot(kk[0] - ck[0], kk[1] - ck[1], kk[2] - ck[2]),
          Hk = this.api.apiView,
          Jk = lk.r.viewProj,
          dk = xk > 0 ? Gk / xk : 0,
          Zk = xk > 0 ? -Qk / xk : 0,
          jk = Math.hypot(Jk(Hk, 0, 1), Jk(Hk, 0, 5), Jk(Hk, 0, 9)),
          Mk = dk / Math.hypot(Jk(Hk, 0, 0), Jk(Hk, 0, 4), Jk(Hk, 0, 8)),
          nk = Zk / jk,
          ek = !(Math.abs(Mk) >= .001 || Math.abs(nk) >= .001);
        return this.clampToBand(dk, ek ? -(jk || 1) : Zk)
      }
      projectDirectionToScreenPos(kk) {
        if (!this.hasView) return;
        const mk = this.cameraPosition,
          Gk = this.along;
        for (let Qk = 0; Qk < 3; Qk++) Gk[Qk] = mk[Qk] + 10 * kk[Qk];
        return this.screenPos(Gk, !1)
      }
      projectWorldPosToViewport(kk) {
        this.clip(kk, !0);
        const {
          clipX: mk,
          clipY: Gk,
          clipW: Qk
        } = this;
        return Qk > 0 ? {
          x: 50 + mk / Qk * 50,
          y: 50 - Gk / Qk * 50
        } : null
      }
      clip(kk, mk) {
        mk && (0, Kx.c)();
        const Gk = this.api.apiView,
          Qk = kk[0] - lk.r.origin(Gk, 0, 0),
          hk = kk[1] - lk.r.origin(Gk, 0, 1),
          ck = kk[2] - lk.r.origin(Gk, 0, 2),
          xk = lk.r.viewProj;
        this.clipX = xk(Gk, 0, 0) * Qk + xk(Gk, 0, 4) * hk + xk(Gk, 0, 8) * ck + xk(Gk, 0, 12), this.clipY = xk(Gk, 0, 1) * Qk + xk(Gk, 0, 5) * hk + xk(Gk, 0, 9) * ck + xk(Gk, 0, 13), this.clipW = xk(Gk, 0, 3) * Qk + xk(Gk, 0, 7) * hk + xk(Gk, 0, 11) * ck + xk(Gk, 0, 15)
      }
      clampToBand(kk, mk) {
        return (0, dk.d)(kk, mk, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var tx = Gk(7801);
    const Bx = new TextEncoder,
      Nx = new Uint8Array(lk.Q * lk.N);
    class Wx {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(kk) {
        this.buttons = kk, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(kk) {
        if (this.held) return;
        const mk = new Uint8Array(lk.Q),
          Gk = new Uint8Array(lk.Q);
        let Qk = 0,
          hk = 0;
        for (const {
            id: ck,
            keycode: xk
          }
          of this.buttons) {
          if (Qk === lk.Q) break;
          const {
            read: kk,
            written: Hk
          } = Bx.encodeInto(ck, Nx.subarray(hk, hk + lk.N));
          if (kk < ck.length) continue;
          const Jk = tx.i[xk];
          mk[Qk] = "number" === typeof Jk ? Jk : 0, Gk[Qk] = Hk, Qk++, hk += Hk
        }
        this.held = (0, lk.ce)(kk, 0, Qk, mk, Gk, Nx.subarray(0, hk))
      }
    }

    function Vx(kk, mk, Gk) {
      const Qk = Bx.encode(mk);
      return Qk.length <= lk.N && function(kk, mk, Gk, Qk) {
        return (0, Qc.c)(), (0, lk.rf)(kk, mk, Gk, Qk)
      }(kk, 0, Gk ? 1 : 0, Qk)
    }
    const zx = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      Ax = new TextDecoder,
      yx = new TextEncoder,
      Fx = new Uint8Array(0),
      fx = [0, 0, 0],
      rx = {
        off: lk.Gd.Off,
        key: lk.Gd.Key,
        touch: lk.Gd.Touch
      };
    class sx {
      constructor(kk) {
        var mk;
        this.options = kk, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Wx, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = uk.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Ox, this.stopped = () => !1, this.onError = void 0, this.netBatch = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Ej = kk => {
          if ((0, gk.h)(kk)) throw kk;
          this.onError(kk)
        }, this.api = kk.api, this.tables = kk.tables, this.onError = null !== (mk = kk.onError) && void 0 !== mk ? mk : kk => {
          console.error("Error in client game callback", kk)
        };
        const Gk = kk.batchUpdates;
        this.netBatch = Gk ? function(kk, mk) {
          return {
            joins: kk => "message" === kk.type && kk.ej === cx.rc.NewClientOptions,
            run: Gk => {
              const Qk = {};
              try {
                kk((() => {
                  try {
                    Gk()
                  } catch (kk) {
                    Qk.threw = !0, Qk.error = kk
                  }
                }))
              } catch (hk) {
                mk(hk)
              }
              if (Qk.threw) throw Qk.error
            }
          }
        }(Gk, this.onError) : void 0, this.renderFrame = new bx(this.api, kk.screenBandY), this.live = new Sx(this.api), this.chunks = new kQ(this.api.memory, (() => this.api.apiView)), this.items = new vc({
          api: this.api,
          tables: kk.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: kk.beforeOp
        });
        const Qk = () => this.stopped() ? null : this.cmd,
          hk = () => this.sessionLive;
        this.entityInfoWatch = new Qx({
          cmd: Qk,
          onError: this.onError
        }), this.entityInfo = new hx({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: hk
        }), this.particles = new zc({
          cmd: Qk,
          isSessionLive: hk,
          onError: this.onError
        }), this.clientApi = new qc({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: kk.tables,
          cmd: Qk,
          sendCmd: () => this.sendCmd(),
          isSessionLive: hk,
          beforeWrite: () => {
            var mk;
            if (this.stopped()) return !1;
            const Gk = this.generation;
            return !1 !== (null === (mk = kk.beforeWrite) || void 0 === mk ? void 0 : mk.call(kk)) && Gk === this.generation
          },
          playerDbId: () => {
            const kk = this.session;
            if (null === kk) throw new Error("No game session has started, so the local player has no DB id");
            return kk.playerDbId
          },
          playSound: kk.playSound,
          preloadSounds: kk.preloadSounds,
          hasPackModel: kk.hasPackModel,
          connectionSuspended: kk.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new YG({
          api: this.api,
          reportError: mk => {
            var Gk;
            this.Ej(mk), null === (Gk = kk.reportCameraFault) || void 0 === Gk || Gk.call(kk, mk)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: kk.cameraScreen,
          showFacing: kk.showCameraFacing,
          watched: {
            predict: (kk, mk) => {
              this.predictFollowTarget(kk, mk)
            },
            clear: () => {
              this.clearFollowPrediction()
            }
          }
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Px(this.items, this.tables, (() => this.localPlayerAlive()), this.Ej), this.itemSources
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
      clickCodeBlock(kk) {
        const mk = this.sessionLive ? this.sendCmd() : null;
        return null !== mk && (Gk = mk, Qk = 0, hk = kk[0], ck = kk[1], xk = kk[2], (0, Qc.c)(), (0, lk.je)(Gk, Qk, hk, ck, xk));
        var Gk, Qk, hk, ck, xk
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(kk) {
        const mk = this.liveCmd();
        return null === mk ? (this.pendingZoom = kk, !1) : (this.pendingZoom = null, (0, lk.lg)(mk, 0, kk, 1))
      }
      pE(kk) {
        const mk = this.stopped() ? null : this.cmd;
        return null !== mk && (0, lk.eg)(mk, 0, kk ? 1 : 0)
      }
      respawn() {
        const kk = this.sessionLive ? this.sendCmd() : null;
        return null !== kk && (mk = kk, Gk = 0, (0, Qc.c)(), (0, lk.Ff)(mk, Gk));
        var mk, Gk
      }
      bindCustomButtonKeys(kk) {
        this.customButtons.set(kk)
      }
      pressCustomButton(kk, mk) {
        const Gk = this.sessionLive ? this.sendCmd() : null;
        return null !== Gk && Vx(Gk, kk, mk)
      }
      predictSpectatorSwitch(kk, mk) {
        this.sessionLive && this.scriptedCamera.predictSpectatorSwitch(kk, mk)
      }
      padMove(kk, mk, Gk, Qk, hk, ck) {
        const xk = this.liveCmd();
        return null !== xk && (0, lk.Xe)(xk, 0, kk, mk, Gk, Qk, hk, ck)
      }
      thirdPersonFor(kk) {
        const mk = this.liveCmd();
        return null !== mk && (0, lk.ng)(mk, 0, null !== kk && void 0 !== kk ? kk : 1 / 0)
      }
      predictFollowTarget(kk, mk) {
        const Gk = this.liveCmd();
        return null !== Gk && (0, lk.of)(Gk, 0, kk, mk, 0)
      }
      clearFollowPrediction() {
        const kk = this.liveCmd();
        return null !== kk && (0, lk.of)(kk, 0, 0, 0, 1)
      }
      send(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Qk = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Qk && hc(Qk, Gk ? Uk.Jd : 0, kk, (0, iG.h)(mk))
      }
      socketAttached(kk) {
        this.openSocket = kk, this.socketLeftSinceAttach = !1
      }
      socketDetached(kk) {
        this.openSocket === kk && (this.openSocket = 0)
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
      attach(kk) {
        const mk = () => kk.isStopped;
        this.stopped = mk, this.cmd = kk.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Gk = this.api.apiView;
        this.overflowGen = lk.r.eventOverflowGen(Gk, 0), this.resyncOwed = 0 !== lk.r.eventOverflowMask(Gk, 0), kk.setGameHost(this), kk.setEventWalker((kk => {
          this.api.walk(kk, this, mk)
        }))
      }
      watchPromptPick(kk) {
        this.promptWatch = kk, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : kH(lk.r.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? lk.yc.None : lk.r.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : lk.r.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === kk || kk >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, kk, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(kk) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(kk)
      }
      netEvent(kk) {
        "connection" === kk.type ? kk.phase === Uk.X.Activated && kk.conn !== this.activeConn && kk.conn > this.closedThrough ? (this.endSession(), this.activeConn = kk.conn, this.endGameGrants(), this.dropGameCamera()) : kk.phase !== Uk.X.Left && kk.phase !== Uk.X.Closed || kk.conn !== this.activeConn ? kk.phase === Uk.X.Resumed && 0 !== this.activeConn && kk.conn > this.closedThrough && (this.activeConn = kk.conn) : this.closeGame() : kk.conn === this.activeConn && 0 !== kk.conn && (kk.ej === Dx.r ? this.gunHit(kk.payload) : kk.ej === cx.rc.EditItemCraftingRecipes || kk.ej === Dx.P ? this.items.touch() : (this.serverOptions(kk), this.gameMessage(kk)));
        const mk = this.options.onNetEvent;
        mk && this.guard((() => {
          mk(kk)
        }))
      }
      serverOptions(kk) {
        const mk = this.options.serverOptions,
          Gk = mk ? this.decoded(xx, kk) : null;
        if (mk && Gk) {
          this.guard((() => {
            mk.applyNewClientOptions(Gk)
          }));
          const kk = Gk.holdThirdPerson;
          void 0 !== kk && (this.thirdPersonWanted = kk, this.writeOwedThirdPerson())
        }
      }
      gameMessage(kk) {
        let mk = null;
        try {
          mk = function(kk) {
            if ("message" !== kk.type || kk.ej !== cx.rc.GameCodeMessage || kk.payloadKind !== Uk.Dc.Msgpack) return null;
            const mk = (0, iG.e)(kk.payload);
            if (null === mk || "object" !== typeof mk || "string" !== typeof mk.messageType) throw new Error("GameCodeMessage without a messageType");
            return mk
          }(kk)
        } catch (Gk) {
          this.sessionLive && this.onError(Gk)
        }
        if (mk) {
          const {
            messageType: kk,
            data: Gk
          } = mk;
          if ((0, wk.f)(kk)) return void this.guard((() => {
            (0, wk.c)(kk, Gk)
          }));
          "freeCamPerms" === kk && this.freeCam.setGame(Gk) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (mk => {
            mk.onReceivedMessageFromServer(kk, Gk)
          }))
        }
      }
      decoded(kk, mk) {
        try {
          return kk(mk)
        } catch (Gk) {
          return this.onError(Gk), null
        }
      }
      setClientFreeCameraGrant(kk, mk) {
        this.freeCam.setClient(kk, mk), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(kk) {
        this.freeCam.setMovesFly(kk), this.writeFreeCam()
      }
      setBlockHighlight(kk) {
        this.highlight = kk, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const kk = this.thirdPersonWanted;
        kk !== this.thirdPersonHeld && this.thirdPersonFor(kk ? void 0 : 0) && (this.thirdPersonHeld = kk)
      }
      writeOwedHighlight() {
        const kk = this.liveCmd();
        if (null === kk || !this.highlightOwed) return;
        const mk = this.highlight;
        this.highlightOwed = null === mk ? !(0, lk.Ae)(kk, 0, fx, fx, 0) : !(0, lk.Ae)(kk, 0, mk.pos, mk.normal, 1)
      }
      localPlayerBound(kk) {
        var mk, Gk;
        if (0 === this.activeConn || this.sessionLive && kk === this.boundId) return;
        const Qk = this.sessionLive;
        let hk, ck, Hk, Jk;
        this.endSession(), Qk && this.restartGameCamera();
        try {
          var dk;
          this.session = null;
          const kk = this.options.sessionInfo(this.activeConn);
          if (this.session = kk, !kk) return;
          hk = kk.gameNameWithVariation, ck = null !== (dk = (0, xk.wb)(hk)) && void 0 !== dk ? dk : void 0, Hk = (0, Dk.h)(kk.lobbyName), Jk = (0, Dk.t)(kk.lobbyName)
        } catch (pk) {
          return void this.onError(pk)
        }
        const Zk = {
          localPlayerId: String(kk)
        };
        let jk = {},
          Mk = [];
        try {
          var nk, ek;
          jk = null !== (nk = null === (ek = this.options.gameFactory((0, xk.Cb)(hk))) || void 0 === ek ? void 0 : ek(Jk, Hk, ck, Zk)) && void 0 !== nk ? nk : {}
        } catch (pk) {
          this.Ej(pk)
        }
        try {
          var Xk, Uk;
          Mk = function(kk, mk) {
            return Object.values({
              ...kk,
              ...mk
            }).filter((kk => null !== kk))
          }(null === (Xk = (Uk = this.options).defaultPlugins) || void 0 === Xk ? void 0 : Xk.call(Uk, Jk, Hk, ck, Zk), jk.plugins)
        } catch (pk) {
          this.Ej(pk)
        }
        const gk = [jk, ...Mk];
        this.owners = gk, this.tickers = gk.filter((kk => void 0 !== kk.kM)), this.renderers = gk.filter((kk => void 0 !== kk.onAfterRender)), this.receivers = gk.filter((kk => void 0 !== kk.onReceivedMessageFromServer)), this.writeAltVeto(gk), this.writeHooks(gk), this.writePublicLobby(Jk), this.writeLocalDbId(null !== (mk = null === (Gk = this.session) || void 0 === Gk ? void 0 : Gk.playerDbId) && void 0 !== mk ? mk : null), this.boundId = kk, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(gk, (kk => {
          var mk;
          null === (mk = kk.onCreate) || void 0 === mk || mk.call(kk, this.clientApi)
        }));
        const lk = this.generation;
        setTimeout((() => {
          lk === this.generation && !0 === this.tables.getClientOption("creative") && Rx(this.tables)
        }), 0)
      }
      chunkSlot(kk, mk, Gk, Qk, hk, ck) {
        const xk = this.chunks.apply(kk, mk, Gk, Qk, hk, ck);
        "arrived" === xk ? (0, ak.d)() : "reset" === xk && (0, ak.b)()
      }
      entityAdded(kk) {
        var mk;
        this.entityInfo.stale(kk), null === (mk = this.options.replayEntities) || void 0 === mk || mk.entityAdded(kk)
      }
      entityInfoChanged(kk) {
        var mk;
        this.entityInfo.stale(kk), null === (mk = this.options.replayEntities) || void 0 === mk || mk.entityInfoChanged(kk)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const kk = performance.now();
          this.round(this.tickers, mH), (0, Xx.d)(performance.now() - kk)
        }
      }
      afterWalk(kk) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const mk = this.options.replayEntities;
        mk && this.guard((() => {
          this.entityInfoWatch.want(Gx, mk.wantsWatch), mk.flush(this.entityInfoWatch.on)
        }));
        const Gk = this.api.apiView,
          Qk = lk.r.frameMs(Gk, 0);
        ax.n.frame(Qk, lk.r.heading(Gk, 0), lk.r.pitch(Gk, 0), ax.i[kk]);
        const hk = (0, Xx.j)(kk, Qk);
        if (null !== hk) {
          const kk = this.renderFrame;
          this.guard((() => {
            (0, Jx.b)().turnDamageIndicators(kk.cameraHeading), (0, Jx.b)().turnSoundCues(kk.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(hk)
          })), this.round(this.renderers, (mk => {
            mk.onAfterRender(hk, kk)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== hk)
        } catch (xk) {
          this.Ej(xk)
        }
        this.showZoom(), this.items.flush(this.Ej), this.writePromptWatch(), this.writeCustomButtons();
        const ck = this.ticks;
        this.ticks = 0, (0, Xx.f)(ck, kk, hk, this.Ej)
      }
      entityRemoved(kk) {
        this.live.despawned(kk), this.entityInfo.removed(kk)
      }
      ackEventOverflow() {
        const kk = this.api.apiView,
          mk = lk.r.eventOverflowGen(kk, 0),
          Gk = mk - this.overflowGen >>> 0;
        if (0 === Gk && !this.resyncOwed) return;
        this.overflowGen = mk;
        const Qk = lk.r.eventOverflowMask(kk, 0),
          hk = this.cmd;
        0 === Qk || null === hk || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, lk.pe)(hk, 0, Qk);
        const ck = this.options.onEventOverflow;
        0 !== Gk && ck && this.guard((() => {
          ck(Qk, Gk)
        }))
      }
      gameCall(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        if (kk === lk.ic.Director) try {
          return this.scriptedCamera.call(mk, Gk, Qk, hk, ck, xk)
        } catch (dk) {
          return this.Ej(dk), lk.qb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return kk === lk.ic.AltVeto ? lk.i.Allow : 0;
        try {
          return this.callGames(kk, mk, Gk, Qk, hk, ck, xk, Hk)
        } catch (dk) {
          throw (0, gk.h)(dk) && (this.fault = dk), dk
        }
      }
      takeFault() {
        const kk = this.fault;
        return this.fault = void 0, kk
      }
      callGames(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Jk
        } = this.options, dk = String(this.boundId);
        switch (kk) {
          case lk.ic.AltVeto:
          case lk.ic.AltAction: {
            const Hk = 0 !== xk,
              [Zk, jk, Mk] = Hk ? [mk, Gk, Qk] : [void 0, void 0, void 0],
              nk = Hk ? Jk.nameOfId(hk) : "Air",
              ek = kH(ck);
            if (kk === lk.ic.AltAction) return this.first((kk => {
              var mk;
              return null === (mk = kk.onPlayerAltAction) || void 0 === mk ? void 0 : mk.call(kk, dk, Zk, jk, Mk, nk, ek)
            })), 0;
            const Xk = this.first((kk => {
              var mk;
              return null === (mk = kk.onPlayerAttemptAltAction) || void 0 === mk ? void 0 : mk.call(kk, dk, Zk, jk, Mk, nk, ek)
            }));
            return "preventAction" === Xk ? lk.i.Prevent : "preventPlacement" === Xk ? lk.i.PreventPlacement : lk.i.Allow
          }
          case lk.ic.Click: {
            const kk = Hk,
              Zk = 0 !== (kk & lk.W.Alt),
              jk = 0 !== (kk & lk.W.HasPos),
              Mk = jk ? Jk.nameOfId(hk) : "Air",
              [nk, ek, Xk] = jk ? [mk, Gk, Qk] : [null, null, null],
              Uk = kH(ck),
              gk = 0 !== (kk & lk.W.Up),
              pk = kH(xk);
            if (0 === (kk & lk.W.AttackOnly) && this.first((kk => {
                var mk, Gk;
                return gk ? null === (mk = kk.onPlayerClickUp) || void 0 === mk ? void 0 : mk.call(kk, dk, Zk, nk, ek, Xk, Mk, Uk) : null === (Gk = kk.onPlayerClick) || void 0 === Gk ? void 0 : Gk.call(kk, dk, Zk, nk, ek, Xk, Mk, Uk)
              })), !gk && !Zk && null !== pk) {
              const kk = this.clientApi.getPositionView(pk),
                mk = kk ? [kk[0], kk[1], kk[2]] : [0, 0, 0];
              this.first((kk => {
                var Gk;
                return null === (Gk = kk.onPlayerAttackEntity) || void 0 === Gk ? void 0 : Gk.call(kk, dk, pk, mk)
              }))
            }
            return 0
          }
          case lk.ic.ChangeBlock: {
            const kk = Jk.nameOfId(hk),
              xk = Jk.nameOfId(ck);
            return this.first((hk => {
              var ck;
              return null === (ck = hk.onPlayerChangeBlock) || void 0 === ck ? void 0 : ck.call(hk, dk, mk, Gk, Qk, kk, xk)
            })), 0
          }
          case lk.ic.DropItem: {
            const kk = Jk.nameOfId(mk);
            return this.first((mk => {
              var hk;
              return null === (hk = mk.onPlayerDropItem) || void 0 === hk ? void 0 : hk.call(mk, dk, kk, Gk, Qk)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${kk}`)), 0
        }
      }
      changeBlockFail(kk, mk, Gk, Qk, hk, ck, xk) {
        const Hk = hk === lk.Tc ? null : Ax.decode(this.api.eventBytes(ck, Math.min(hk, xk)));
        this.failures.push({
          rk: [kk, mk, Gk],
          sk: Qk,
          km: Hk
        })
      }
      changeBlockFailEnd() {
        const kk = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (mk => {
          var Gk;
          null === (Gk = mk.onChangeBlockFail) || void 0 === Gk || Gk.call(mk, kk)
        })), this.Ij("blockChangeRefused", null), this.Ij("EditBoard", {
          pos: null
        }), this.Ij("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(kk, mk, Gk, Qk, hk, ck) {
        kk === lk.Cc.ChestOpened ? this.items.chestOpened(Gk, Qk, hk) : kk !== lk.Cc.Synced && kk !== lk.Cc.ChestClosed && kk !== lk.Cc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(kk, mk, Gk, Qk) {
            switch (kk) {
              case lk.Cc.Synced:
                Jk.l.Ij("syncedInvenFromServer");
                break;
              case lk.Cc.ChestOpened:
              case lk.Cc.ChestClosed:
                Jk.l.Ij("chestToggleFromServer", kk === lk.Cc.ChestOpened, !0);
                break;
              case lk.Cc.ChestRefreshed:
                Jk.l.Ij("chestRefreshedFromServer");
                break;
              case lk.Cc.EnchantingTable:
                Jk.l.Ij("enchantingTable", {
                  vH: Qk,
                  position: Gk
                });
                break;
              case lk.Cc.HotbarRequest:
                Jk.l.Ij("setSelectedInventorySlotI", mk, !0);
                break;
              case lk.Cc.Scrolled:
                Jk.l.Ij("ScrollInventorySlot", mk);
                break;
              case lk.Cc.NumberKey:
                Jk.l.Ij("numkeyPressed", mk + 1);
                break;
              case lk.Cc.DropRequested:
                Jk.l.Ij("DropInvenItem", 0 !== mk);
                break;
              default:
                throw new gk.e(`InventoryEvent of no kind: what ${kk}`)
            }
          }(kk, mk, [Gk, Qk, hk], ck)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(kk, mk, Gk, Qk) {
        this.Ij("shotPlayer", {
          playerId: String(kk),
          damage: mk,
          wasCrit: 0 !== Qk,
          distance: Gk
        })
      }
      localHurt(kk, mk, Gk) {
        if (0 === (Gk & Uk.ac.Watched)) this.Ij("closeShopOnDamaged", null);
        else if (!(0, Yk.g)()) return;
        this.guard((() => {
          Jk.l.Ij("damagedByOtherPlayer", {
            lc: null,
            direction: Number.isNaN(mk) ? null : mk,
            wQ: kk
          })
        }))
      }
      attackHit(kk, mk, Gk, Qk, hk) {
        this.guard((() => {
          Jk.l.Ij("yourAttackHit", {
            Im: Qk,
            screenPos: this.renderFrame.projectDirectionToScreenPos([kk, mk, Gk]),
            hitSelf: hk
          })
        }))
      }
      physicsType(kk) {
        this.localPhysicsType = kk, this.Ij("PlayerPhysicsTypeUpdate", kk)
      }
      vehicleEffect(kk, mk, Gk, Qk, hk) {
        this.guard((() => {
          kk === Uk.Yd.UPDATE ? (0, Ok.j)(mk, {
            icon: Gk,
            level: Qk,
            displayName: null,
            durationMs: hk
          }) : Ek.e.remove(mk)
        }))
      }
      zoomChanged(kk) {
        this.zoom = kk, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Ij("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Ij("showBottomMessage", zx)
      }
      showZoom() {
        const kk = this.scriptedCamera.holdsView();
        !this.zoomUnshown || kk && this.zoomHeld || (this.zoomUnshown = !1, this.Ij("cameraZoomSet", this.zoom)), this.zoomHeld = kk
      }
      gunHit(kk) {
        this.guard((() => {
          const {
            lc: mk,
            qc: Gk
          } = (0, ux.c)(Dx.r, kk);
          Jk.l.Ij("damagedByOtherPlayer", {
            lc: mk,
            direction: Gk
          })
        }))
      }
      uiEvent(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
        this.guard((() => {
          dx(kk, mk, [Gk, Qk, hk], ck, this.items, this.options.tables, (() => Ax.decode(this.api.eventBytes(xk, Hk))))
        }))
      }
      writeAltVeto(kk) {
        const mk = this.cmd;
        if (!mk) return;
        let Gk;
        try {
          Gk = function(kk, mk) {
            const Gk = new Set;
            let Qk = !1;
            for (const hk of kk)
              if (hk.onPlayerAttemptAltAction) {
                if (Qk = !0, !hk.altVetoBlocks) return {
                  mode: lk.Xd.All,
                  roots: []
                };
                for (const kk of hk.altVetoBlocks) Gk.add(mk.getMetaInfo(kk).rootId)
              } return Qk ? Gk.size > lk.Jc ? {
              mode: lk.Xd.All,
              roots: []
            } : {
              mode: lk.Xd.Filter,
              roots: [...Gk]
            } : {
              mode: lk.Xd.Off,
              roots: []
            }
          }(kk, this.options.tables)
        } catch (hk) {
          this.onError(hk), Gk = {
            mode: lk.Xd.All,
            roots: []
          }
        }
        if (Gk.mode === lk.Xd.Off && !this.vetoSet) return;
        const Qk = new Uint8Array(new Uint32Array(Gk.roots).buffer);
        (0, lk.Mf)(mk, 0, Gk.mode, Gk.roots.length, Qk) ? this.vetoSet = Gk.mode !== lk.Xd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(kk) {
        const mk = this.cmd;
        if (!mk) return;
        const Gk = function(kk) {
          let mk = 0;
          for (const Gk of kk) Gk.onPlayerAltAction && (mk |= 1 << lk.ic.AltAction), (Gk.onPlayerClick || Gk.onPlayerClickUp || Gk.onPlayerAttackEntity) && (mk |= 1 << lk.ic.Click), Gk.onPlayerChangeBlock && (mk |= 1 << lk.ic.ChangeBlock), Gk.onPlayerDropItem && (mk |= 1 << lk.ic.DropItem);
          return mk
        }(kk);
        (0 !== Gk || this.hooksSet) && ((0, lk.Tf)(mk, 0, Gk) ? this.hooksSet = 0 !== Gk : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const kk = this.cmd;
        kk && !this.stopped() && this.customButtons.write(kk)
      }
      writePromptWatch() {
        const kk = this.cmd,
          mk = this.promptWatch;
        mk !== this.promptWatchSent && kk && !this.stopped() && (0, lk.vg)(kk, 0, rx[mk]) && (this.promptWatchSent = mk)
      }
      writePublicLobby(kk) {
        const mk = this.cmd;
        mk && kk !== this.writtenPublicLobby && ((0, lk.ig)(mk, 0, kk ? 1 : 0) ? this.writtenPublicLobby = kk : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(kk) {
        const mk = this.cmd;
        mk && ((0, lk.Zf)(mk, 0, null === kk ? 0 : 1, null === kk ? Fx : yx.encode(kk)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(kk) {
        const mk = this.generation;
        for (const Qk of this.owners) {
          if (mk !== this.generation) break;
          try {
            const mk = kk(Qk);
            if (void 0 !== mk) return mk
          } catch (Gk) {
            this.Ej(Gk)
          }
        }
      }
      Ij(kk, mk) {
        this.guard((() => {
          Jk.l.Ij(kk, mk)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (kk) {
          this.Ej(kk)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (kk) {
          this.Ej(kk)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = uk.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const kk = this.owners;
        let mk;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Qk) {
          mk = Qk
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Qk) {
          mk ??= Qk
        }
        this.round(kk, GH, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Qk) {
          mk ??= Qk
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Qk) {
          mk ??= Qk
        }
        const Gk = this.options.onSessionEnd;
        if (Gk) try {
          Gk()
        } catch (Qk) {
          this.onError(Qk)
        }
        void 0 !== mk && this.Ej(mk)
      }
      round(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Qk = this.generation;
        for (const ck of kk) {
          if (Qk !== this.generation) break;
          try {
            mk(ck)
          } catch (hk) {
            Gk ? this.onError(hk) : this.Ej(hk)
          }
        }
      }
      guard(kk) {
        try {
          kk()
        } catch (mk) {
          this.Ej(mk)
        }
      }
    }

    function kH(kk) {
      return kk === lk.Xc ? null : String(kk)
    }

    function mH(kk) {
      kk.kM(Uk.Od)
    }

    function GH(kk) {
      var mk;
      null === (mk = kk.onClose) || void 0 === mk || mk.call(kk)
    }

    function QH(kk, mk) {
      kk.watch((() => {
        const Gk = function(kk) {
          const mk = [],
            Gk = Math.min(Ux, kk.length);
          for (let hk = 0; hk < Gk; hk++) {
            var Qk;
            const Gk = null === (Qk = kk.slot(hk)) || void 0 === Qk ? void 0 : Qk.typeObj,
              ck = Gk ? (0, ex.gunTypeOf)(Gk.id) : void 0;
            void 0 !== ck && mk.push(nh[ck])
          }
          return mk
        }(kk);
        Gk.length > 0 && (mk.preload(Gk.flatMap((kk => Yh(kk)))), mk.preload(Yh(eh)))
      }))
    }
    const hH = "lavaEnter",
      cH = "lavaExit",
      xH = "lavaPop",
      HH = [hH, cH, xH];
    const JH = [...HH, ...Ih];
    var dH = Gk(38849),
      ZH = Gk(38839),
      jH = Gk(13480),
      MH = Gk(38858);

    function nH(kk) {
      const mk = (0, ZH.countDecodesAs)(new mh.Howl({
          src: [...(0, jH.q)(kk).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Gk = mk.load.bind(mk);
      return mk.load = () => (mk._preload = !0, (0, MH.e)(kk), Gk()), mk
    }

    function eH(kk, mk, Gk) {
      const Qk = kk.listener;
      if (Qk.positionX) XH(Qk.positionX, mk, Gk, 0), XH(Qk.positionY, mk, Gk, 1), XH(Qk.positionZ, mk, Gk, 2), XH(Qk.forwardX, mk, Gk, 3), XH(Qk.forwardY, mk, Gk, 4), XH(Qk.forwardZ, mk, Gk, 5), XH(Qk.upX, mk, Gk, 6), XH(Qk.upY, mk, Gk, 7), XH(Qk.upZ, mk, Gk, 8);
      else {
        let kk = !1;
        for (let Qk = 0; Qk < 9; Qk++) kk ||= mk[Qk] !== Gk[Qk];
        kk && (Qk.setPosition(mk[0], mk[1], mk[2]), Qk.setOrientation(mk[3], mk[4], mk[5], mk[6], mk[7], mk[8]), Gk.set(mk))
      }
    }

    function XH(kk, mk, Gk, Qk) {
      mk[Qk] !== Gk[Qk] && (kk.value = mk[Qk], Gk[Qk] = mk[Qk])
    }
    class UH {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(kk) {
        this.pose.set(kk);
        const mk = mh.Howler.ctx;
        return !!mk && (mk !== this.watchedCtx && (this.watchedCtx = mk, this.written.fill(Number.NaN), mk.addEventListener("statechange", (() => {
          "running" === mk.state && eH(mk, this.pose, this.written)
        }))), "running" === mk.state && eH(mk, kk, this.written), !0)
      }
      muffle(kk) {
        (0, Jh.l)(kk)
      }
      muffleSound(kk, mk, Gk) {
        ! function(kk, mk, Gk) {
          var Qk;
          const hk = kk,
            ck = hk._webAudio ? null === (Qk = hk._soundById(mk)) || void 0 === Qk ? void 0 : Qk._node : void 0,
            {
              ctx: xk,
              masterGain: Hk
            } = mh.howlerOutput;
          if (!ck || !xk || !Hk) return;
          const Jk = ch.get(ck);
          if ((null === Jk || void 0 === Jk ? void 0 : Jk.id) === mk && Jk.muffle === Gk) return;
          if (Jk && xh(ck, Jk), null === Gk) return;
          const dk = Hh(xk, Hk, Gk);
          ck.disconnect(Hk), ck.connect(dk);
          const Zk = () => {
            const kk = ch.get(ck);
            (null === kk || void 0 === kk ? void 0 : kk.id) === mk && xh(ck, kk)
          };
          ch.set(ck, {
            howl: hk,
            id: mk,
            muffle: Gk,
            restore: Zk,
            input: dk,
            masterGain: Hk
          }), hk.once("stop", Zk, mk), hk.loop(mk) || hk.once("end", Zk, mk)
        }(kk, mk, Gk)
      }
    }
    var gH = Gk(42195);
    class lH {
      constructor(kk) {
        this.screen = kk, this.hidesHud = !1
      }
      show(kk, mk) {
        this.screen.setFade(kk.colour, kk.alpha), this.screen.setLetterbox(!0 === mk.letterbox, kk.alpha < 1), this.setHudHidden(!0 === mk.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(kk) {
        this.hidesHud !== kk && (this.hidesHud = kk, BQ.b.set({
          isUiHiddenByCamera: kk
        }))
      }
    }
    let pH = null,
      qH = null;

    function CH() {
      return null === pH && (pH = document.createElement("div"), pH.className = "WasmCameraLayer", pH.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(pH)), pH
    }

    function oH() {
      return qH ??= new lH(new gH.h(CH)), qH
    }

    function RH() {
      var kk;
      null === (kk = qH) || void 0 === kk || kk.clear(), PH(null)
    }

    function PH(kk) {
      BQ.b.get("scriptedCameraFacing") !== kk && BQ.b.set({
        scriptedCameraFacing: kk
      })
    }
    var LH = Gk(9886),
      iH = Gk(9799),
      IH = Gk(44042),
      TH = Gk(44355),
      vH = Gk(6291);
    const SH = Object.entries(lk.gc).reduce(((kk, mk) => {
      let [Gk, Qk] = mk;
      return kk[Qk] = Gk, kk
    }), []);

    function uH(kk, mk) {
      var Gk;
      return 0 !== ((null !== (Gk = kk.itemFlags[mk]) && void 0 !== Gk ? Gk : 0) & lk.Dc.Stackable)
    }
    const DH = /^(0|[1-9][0-9]*)$/,
      aH = {
        displayName: (kk, mk) => (0, ex.displayNameOf)(mk),
        description: (kk, mk) => (0, ex.descriptionOf)(mk),
        type: (kk, mk) => (0, ex.itemTypeOf)(mk),
        clipSize: (kk, mk) => (0, ex.clipSizeOf)(mk),
        armourReduction: (kk, mk) => (0, ex.armourReductionOf)(mk),
        dashImpulse: (kk, mk) => (0, ex.dashImpulseOf)(mk),
        scopeType: (kk, mk) => (0, ex.scopeTypeOf)(mk),
        stackable: uH,
        harvestType: (kk, mk) => SH[kk.blockHarvestTypes[mk]],
        harvestLevel: (kk, mk) => {
          const Gk = kk.blockHarvestLevels[mk];
          return Gk === lk.Fc ? void 0 : Gk
        },
        harvests: (kk, mk) => {
          var Gk;
          const Qk = null !== (Gk = kk.itemHarvests[mk]) && void 0 !== Gk ? Gk : 0;
          return 0 !== Qk ? SH[Qk] : void 0 === (0, ex.harvestsNullLevelOf)(mk) ? void 0 : null
        },
        level: (kk, mk) => {
          var Gk, Qk;
          const hk = null !== (Gk = kk.itemLevels[mk]) && void 0 !== Gk ? Gk : lk.Fc;
          return hk !== lk.Fc ? hk : null !== (Qk = (0, ex.harvestsNullLevelOf)(mk)) && void 0 !== Qk ? Qk : void 0
        }
      };

    function wH(kk, mk, Gk) {
      return YH(new Uint8Array(Math.floor(kk.length / mk)), kk, mk, Gk)
    }

    function EH(kk, mk, Gk) {
      return YH(new Uint16Array(Math.floor(kk.length / mk)), kk, mk, Gk)
    }

    function YH(kk, mk, Gk, Qk) {
      const hk = new DataView(mk.buffer, mk.byteOffset, mk.byteLength);
      for (let ck = 0; ck < kk.length; ck++) kk[ck] = Qk(hk, ck * Gk);
      return kk
    }
    class OH {
      constructor(kk, mk) {
        this.options = mk, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = kk => {
          const mk = this.idOf(kk);
          if (void 0 === mk) throw new Error(`No item is named ${kk}, an item's root`);
          return mk
        };
        const Gk = mk => {
            const Gk = mk();
            return new Uint8Array(kk.memory().buffer, kk.scratch(), Gk).slice()
          },
          Qk = (new TextDecoder).decode(Gk((() => kk.queries.itemNames()))).split("\n"),
          hk = Gk((() => kk.queries.blockProps())),
          ck = Gk((() => kk.queries.itemProps()));
        this.props = {
          blockFlags: wH(hk, lk.A.BYTES, lk.A.flags),
          blockHarvestTypes: wH(hk, lk.A.BYTES, lk.A.harvestType),
          blockHarvestLevels: wH(hk, lk.A.BYTES, lk.A.harvestLevel),
          blockAttachedTops: EH(hk, lk.A.BYTES, lk.A.attachedTop),
          itemFlags: wH(ck, lk.Ec.BYTES, lk.Ec.flags),
          itemHarvests: wH(ck, lk.Ec.BYTES, lk.Ec.harvests),
          itemLevels: wH(ck, lk.Ec.BYTES, lk.Ec.level)
        }, (0, vH.n)(Object.freeze(Qk)), (0, TH.g)()
      }
      idOf(kk) {
        if ("number" === typeof kk) return void 0 === (0, vH.f)(kk) ? void 0 : kk;
        const mk = (0, vH.e)(kk);
        return void 0 === mk && DH.test(kk) ? void 0 === (0, vH.f)(+kk) ? void 0 : +kk : mk
      }
      getMetaInfo(kk) {
        if (!kk || kk === LH.b) return LH.d;
        const mk = this.idOf(kk);
        if (void 0 === mk) throw new Error(`Item ${kk} not found in registry`);
        return this.metaOf(mk)
      }
      blockRootId(kk) {
        return 0 !== kk && void 0 !== (0, vH.f)(kk) ? this.metaOf(kk).rootId : kk
      }
      metaOf(kk) {
        return this.metas[kk] ??= (0, iH.j)((0, vH.f)(kk), kk, this.rootIdOf, (0, ex.rootMetaDescOf)(kk))
      }
      getItemId(kk) {
        if (!kk || kk === LH.b) return 0;
        const mk = this.idOf(kk);
        if (void 0 === mk) throw new Error(`Invalid block name. You sent ${kk}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return mk
      }
      getItemName(kk) {
        if (!kk || kk === LH.b) return LH.b;
        const mk = this.idOf(kk);
        if (void 0 === mk) throw new Error(`Item ${kk} not found in registry`);
        return (0, vH.f)(mk)
      }
      blockNameToBlockId(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (kk === LH.b) return 0;
        let Gk = this.idOf(kk);
        if (void 0 === Gk || !this.isBlockId(Gk)) {
          const mk = kk.indexOf("|"),
            Qk = mk > 0 ? (0, vH.e)(kk.slice(0, mk)) : void 0;
          Gk = void 0 !== Qk && this.isBlockId(Qk) && (0, ex.rootMetaDescOf)(Qk) === kk ? Qk : void 0
        }
        if (void 0 !== Gk) return Gk;
        if (!mk) throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(kk) {
        return kk > 0 && kk < this.props.blockFlags.length
      }
      nameOfId(kk) {
        return 0 !== kk && (0, vH.f)(kk) || LH.b
      }
      itemType(kk) {
        const mk = kk ? this.idOf(kk) : void 0;
        if (!mk) return null;
        let Gk = this.types.get(mk);
        return void 0 === Gk && (Gk = Object.freeze({
          id: mk,
          name: (0, vH.f)(mk),
          meta: this.getMetaInfo(mk),
          stackable: uH(this.props, mk),
          type: (0, ex.itemTypeNameOf)(mk),
          clipSize: (0, ex.clipSizeOf)(mk),
          scopeType: (0, ex.scopeTypeOf)(mk),
          showsAimingUi: (0, ex.showsAimingUi)(mk)
        }), this.types.set(mk, Gk)), Gk
      }
      getItemStat(kk, mk) {
        if (IH.e.has(mk)) {
          const Gk = "minChargeStateToUse" === mk ? this.getMetaInfo(kk).rootName : this.getItemName(kk),
            Qk = this.options.get((0, IH.f)(Gk, mk));
          if (null !== Qk && void 0 !== Qk) return Qk
        }
        return this.defaultStat(kk, mk, this.statOf(mk))
      }
      getDisplayName(kk) {
        return this.getItemStat(kk, "displayName")
      }
      getDefaultItemStat(kk, mk) {
        return this.defaultStat(kk, mk, this.statOf(mk))
      }
      statOf(kk) {
        const mk = aH[kk];
        return void 0 === mk && function(kk, mk) {
          throw new Error(`ClientApi.${kk} is not available yet in the wasm client (${mk})`)
        }(`getItemStat("${kk}")`, `a table of the stat: the wasm client answers ${Object.keys(aH).join(", ")}`), mk
      }
      defaultStat(kk, mk, Gk) {
        const Qk = this.idOf(kk),
          hk = void 0 === Qk ? void 0 : Gk(this.props, Qk);
        return null !== hk && void 0 !== hk || "displayName" !== mk ? hk : this.getItemName(kk)
      }
      getClientOption(kk) {
        return this.options.get(kk)
      }
      getGunStats(kk) {
        return this.getClientOption(`${kk}GunStats`)
      }
      watchClientOption(kk, mk) {
        return this.options.subscribe(kk, mk)
      }
      isSolidBlockId(kk) {
        var mk;
        return 0 !== ((null !== (mk = this.props.blockFlags[kk]) && void 0 !== mk ? mk : 0) & lk.z.Solid)
      }
      isStackableId(kk) {
        return uH(this.props, kk)
      }
      isFluidBlockId(kk) {
        var mk;
        return 0 !== ((null !== (mk = this.props.blockFlags[kk]) && void 0 !== mk ? mk : 0) & lk.z.Fluid)
      }
      canPlaceOverBlockId(kk) {
        var mk;
        return 0 !== ((null !== (mk = this.props.blockFlags[kk]) && void 0 !== mk ? mk : 0) & lk.z.PlaceOver)
      }
      attachedTopOf(kk) {
        var mk;
        return null !== (mk = this.props.blockAttachedTops[kk]) && void 0 !== mk ? mk : 0
      }
      isDroplessBlockId(kk) {
        return (0, ex.dropsNothing)(kk)
      }
    }

    function KH(kk, mk) {
      const Gk = new Map;
      return (Qk, hk) => {
        const ck = mk.idOf(Qk),
          xk = void 0 === ck ? null : (Qk => {
            let hk = Gk.get(Qk);
            if (void 0 === hk) {
              const ck = kk.queries.salvageRecipe(Qk),
                xk = new DataView(kk.memory().buffer, kk.scratch(), ck),
                Hk = [];
              for (let kk = 0; kk + lk.Pd.BYTES <= ck; kk += lk.Pd.BYTES) Hk.push(Object.freeze({
                item: mk.nameOfId(lk.Pd.item(xk, kk)),
                amt: lk.Pd.amount(xk, kk)
              }));
              hk = 0 === Hk.length ? null : Object.freeze(Hk), Gk.set(Qk, hk)
            }
            return hk
          })(ck);
        if (null === xk || void 0 === hk) return xk;
        const Hk = hk <= 0 ? 1 : hk;
        return xk.map((kk => {
          let {
            item: mk,
            amt: Gk
          } = kk;
          return {
            item: mk,
            amt: Gk * Hk
          }
        }))
      }
    }
    var bH = Gk(41740),
      tH = Gk(1553),
      BH = Gk(39098),
      NH = Gk(10185),
      WH = Gk(10170),
      VH = Gk(42099),
      zH = Gk(1155),
      AH = Gk(6025),
      yH = Gk(42860),
      FH = Gk(54213);
    const fH = -1,
      rH = new Uint8Array(0),
      sH = new TextEncoder;

    function kJ(kk) {
      if (null === kk) return null;
      const mk = sH.encode(kk);
      return mk.byteLength < Uk.Zc ? mk : mk.subarray(0, Uk.Zc - 1)
    }
    class mJ {
      constructor(kk) {
        this.deps = kk, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = fH, this.keyframesSettled = !1, this.reloadFrom = fH
      }
      reloadKeyframes() {
        var kk, mk;
        this.keyframesVersion = fH, this.reloadFrom = null !== (kk = null === (mk = this.view()) || void 0 === mk ? void 0 : mk.version) && void 0 !== kk ? kk : fH
      }
      setPlayback(kk) {
        const mk = 1 === this.deps.core.Jkk(kk);
        return mk && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = fH, this.reloadFrom = fH), mk
      }
      async open(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Qk = await this.deps.replay.open(kk, mk, Gk);
        return "opening" === Qk && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Qk
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(kk)), mk)
      }
      setSpeed(kk) {
        this.deps.replay.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.replay.setCameraMode(FH.c.indexOf(kk))
      }
      view() {
        var kk;
        const mk = lk.r.replayViewPtr(this.deps.apiView(), 0);
        if (0 === mk) return this.lastView = null, null;
        const Gk = new DataView(this.deps.buffer(), mk, lk.Jd.BYTES),
          Qk = lk.Jd.version(Gk, 0),
          hk = this.lastView;
        if (null !== hk && hk.version === Qk) return hk;
        const ck = lk.Jd.markIn(Gk, 0),
          xk = {
            version: Qk,
            state: lk.Jd.state(Gk, 0),
            cameraMode: null !== (kk = FH.c[lk.Jd.cameraMode(Gk, 0)]) && void 0 !== kk ? kk : "recording",
            kM: lk.Jd.kM(Gk, 0),
            totalTicks: lk.Jd.totalTicks(Gk, 0),
            speed: lk.Jd.speed(Gk, 0),
            mark: ck === lk.Id ? null : {
              inTick: ck,
              outTick: lk.Jd.markOut(Gk, 0)
            },
            editVersion: lk.Jd.editVersion(Gk, 0)
          };
        return this.lastView = xk, xk
      }
      keyframes() {
        const kk = this.view();
        if (null === kk) return [];
        kk.version !== this.reloadFrom && (this.reloadFrom = fH);
        const mk = this.reloadFrom === fH && kk.state !== Uk.Gd.Cropping && kk.state !== Uk.Gd.None,
          Gk = mk ? kk.editVersion : kk.version;
        if (Gk === this.keyframesVersion && mk === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Qk
        } = this.deps, hk = Qk.N_(), ck = Qk.Ge(), xk = [];
        if (0 !== ck && hk > 0) {
          const kk = new DataView(this.deps.buffer(), ck, hk * Uk.Nc);
          for (let mk = 0; mk < hk; mk++) {
            const Gk = mk * Uk.Nc,
              Qk = mk => kk.getFloat64(Gk + mk, !0);
            xk.push({
              kM: kk.getUint32(Gk + Uk.Yc, !0),
              position: [Qk(Uk.Wc), Qk(Uk.Wc + 8), Qk(Uk.Wc + 16)],
              direction: [Qk(Uk.Rc), Qk(Uk.Rc + 8), Qk(Uk.Rc + 16)],
              easing: [Qk(Uk.Vc), Qk(Uk.Vc + 8), Qk(Uk.Vc + 16), Qk(Uk.Vc + 24)]
            })
          }
        }
        return this.keyframesVersion = Gk, this.keyframesSettled = mk, this.lastKeyframes = xk, xk
      }
      addKeyframe() {
        const kk = this.deps.apiView(),
          mk = [lk.r.eye(kk, 0, 0), lk.r.eye(kk, 0, 1), lk.r.eye(kk, 0, 2)];
        return this.deps.replay.addKeyframe(mk, function(kk, mk) {
          const Gk = Math.cos(mk);
          return [Gk * Math.sin(kk), -Math.sin(mk), Gk * Math.cos(kk)]
        }(lk.r.heading(kk, 0), lk.r.pitch(kk, 0)))
      }
      setKeyframe(kk) {
        return this.deps.replay.setKeyframe(kk.kM, Float64Array.from([...kk.position, ...kk.direction, ...kk.easing]))
      }
      moveKeyframe(kk, mk) {
        return this.deps.replay.moveKeyframe(kk, mk)
      }
      deleteKeyframes(kk, mk) {
        return this.deps.replay.deleteKeyframes(kk, mk)
      }
      setMark(kk) {
        var mk, Gk;
        return this.deps.replay.setMark(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.inTick) && void 0 !== mk ? mk : -1, null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.outTick) && void 0 !== Gk ? Gk : -1)
      }
      crop(kk, mk) {
        const Gk = this.deps.replay.crop(kk, mk);
        return Gk && this.reloadKeyframes(), Gk
      }
      save(kk) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(kk)
      }
      recorderControl(kk) {
        this.deps.recorder.control(kk)
      }
      recorderPrefs(kk, mk) {
        this.deps.recorder.prefs(kk, mk)
      }
      recorderOption(kk, mk) {
        const Gk = this.deps.cmd();
        return null !== Gk && (0, lk.Af)(Gk, 0, kk, null === mk ? rH : sH.encode(mk))
      }
      recordFlyingText(kk, mk, Gk, Qk) {
        const hk = this.deps.cmd(),
          ck = Math.max(0, Math.min(4294967295, Math.round(Qk)));
        return null !== hk && (0, lk.uf)(hk, 0, mk, Gk, ck, sH.encode(kk))
      }
      recordPlayerKilled(kk, mk, Gk, Qk) {
        const hk = this.deps.cmd();
        return null !== hk && (0, lk.Ef)(hk, 0, kk, mk, Math.max(0, Gk), sH.encode(Qk))
      }
      recordKillfeed(kk, mk, Gk) {
        var Qk, hk;
        const ck = this.deps.cmd(),
          xk = function(kk) {
            const mk = kk.reduce(((kk, mk) => {
                var Gk;
                return kk + cx.Cb + (null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.byteLength) && void 0 !== Gk ? Gk : 0)
              }), 0),
              Gk = new Uint8Array(mk),
              Qk = new DataView(Gk.buffer);
            let hk = 0;
            for (const xk of kk) {
              var ck;
              Qk.setUint16(hk, null !== (ck = null === xk || void 0 === xk ? void 0 : xk.byteLength) && void 0 !== ck ? ck : Uk.Zc, !0), hk += cx.Cb, null !== xk && (Gk.set(xk, hk), hk += xk.byteLength)
            }
            return Gk
          }([kJ(kk.name), kJ(kk.colour), kJ(mk.name), kJ(mk.colour), kJ(Gk)]);
        return null !== ck && (0, lk.yf)(ck, 0, null !== (Qk = kk.id) && void 0 !== Qk ? Qk : lk._c, null !== (hk = mk.id) && void 0 !== hk ? hk : lk._c, xk)
      }
      recorderSession(kk, mk) {
        this.deps.recorder.session({
          session: mk,
          lobbyType: kk.lobbyType,
          game: kk.gameNameWithVariation,
          lobby: kk.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.E_()
      }
      filePartDone(kk, mk) {
        this.deps.recorder.filePartDone(kk, mk)
      }
      fileDone(kk) {
        this.deps.recorder.fileDone(kk)
      }
    }
    const GJ = -2147483648;
    class QJ {
      constructor(kk) {
        var mk;
        this.deps = kk, this.state = nx.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (mk = kk.now) && void 0 !== mk ? mk : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var kk, mk, Gk;
        return null === (kk = null === (mk = (Gk = this.deps).live) || void 0 === mk ? void 0 : mk.call(Gk)) || void 0 === kk || kk
      }
      activated(kk) {
        var mk, Gk;
        this.live && (this.viewerShown(!0 === (null === (mk = (Gk = this.deps).viewerOpen) || void 0 === mk ? void 0 : mk.call(Gk))), this.deps.client.recorderSession(kk, (0, FH.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var kk, mk;
        this.live && (this.state.recording || !0 !== (null === (kk = (mk = this.deps).viewerOpen) || void 0 === kk ? void 0 : kk.call(mk))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Uk.ld.ToggleRecording)) : this.deps.notify(WH.c.appCantSave) : this.deps.notify(WH.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Uk.ld.SaveClip) : this.deps.notify(WH.c.appCantSave) : this.deps.notify(WH.c.clippingNotOn)
      }
      viewerShown(kk) {
        this.live && this.deps.client.recorderControl(kk ? Uk.ld.ViewerOpened : Uk.ld.ViewerClosed)
      }
      setPrefs(kk, mk) {
        if (this.live) {
          const Gk = kk && this.deps.canDownload();
          Gk && this.releaseOptions(), this.deps.client.recorderPrefs(Gk, mk)
        }
      }
      setAllOptions(kk) {
        var mk;
        this.live && (null === (mk = this.heldOptions) || void 0 === mk || mk.clear(), kk.forEach(((kk, mk) => {
          this.sendOption(mk, kk)
        })))
      }
      setOption(kk, mk) {
        this.live && (this.heldOptions ? this.heldOptions.set(kk, mk) : this.sendOption(kk, mk))
      }
      releaseOptions() {
        const kk = this.heldOptions;
        if (kk) {
          this.heldOptions = null;
          for (const [mk, Gk] of kk) this.sendOption(mk, Gk)
        }
      }
      sendOption(kk, mk) {
        var Gk;
        this.deps.client.recorderOption(kk, void 0 === mk || null === mk ? null : null !== (Gk = JSON.stringify(mk)) && void 0 !== Gk ? Gk : null)
      }
      recordFlyingText(kk, mk, Gk, Qk) {
        this.live && this.deps.client.recordFlyingText(kk, mk, Gk, Qk)
      }
      recordPlayerKilled(kk, mk, Gk, Qk) {
        this.live && this.deps.client.recordPlayerKilled(kk, mk, Gk, Qk)
      }
      recordKillfeed(kk, mk, Gk) {
        this.live && this.deps.client.recordKillfeed(kk, mk, Gk)
      }
      kM() {
        let kk = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, kk = {
            ...kk,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const mk = Math.floor((this.now() - this.recordingSince) / 1e3);
          mk !== kk.seconds && (kk = {
            ...kk,
            seconds: mk
          })
        }
        this.set(kk)
      }
      onEvent(kk) {
        var mk, Gk;
        const {
          notify: Qk
        } = this.deps, hk = WH.c;
        switch (kk.what) {
          case Uk.hd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Qk(hk.recordingStarted);
            break;
          case Uk.hd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Qk(hk.recordingStopped), this.saveState(Uk.yd.Recording, "saving");
            break;
          case Uk.hd.RecordingDiscarded:
            this.stopRecording(), Qk(hk.recordingDiscarded);
            break;
          case Uk.hd.RecordingTurnedOff:
            this.stopRecording(), Qk(hk.recordingTurnedOff);
            break;
          case Uk.hd.LimitReached:
            this.deps.canDownload() && Qk(hk.limitReached);
            break;
          case Uk.hd.ClipSaved:
            this.saveState(Uk.yd.Clip, "saving");
            break;
          case Uk.hd.ClipEmpty:
            Qk(hk.clipEmpty);
            break;
          case Uk.hd.ClippingNotOn:
            Qk(hk.clippingNotOn);
            break;
          case Uk.hd.Disallowed:
            Qk(hk.disallowed);
            break;
          case Uk.hd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Uk.hd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Uk.hd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Uk.hd.SaveBusy:
            null === (mk = (Gk = this.deps).onSaveState) || void 0 === mk || mk.call(Gk, kk.kind, "busy"), Qk(hk.saveBusy);
            break;
          case Uk.hd.CloseViewerFirst:
            Qk(hk.closeViewerFirst)
        }
      }
      fileReady(kk, mk) {
        if (!this.deps.canDownload()) return this.saveState(kk, "failed"), void this.deps.notify(WH.c.appCantSave);
        this.deps.download(mk), this.saveState(kk, "done"), this.deps.notify(kk === Uk.yd.Clip ? WH.c.clipSaved : WH.c.recordingSaved)
      }
      failed(kk) {
        this.saveState(kk, "failed"), this.deps.notify(kk === Uk.yd.Clip ? WH.c.clipFailed : WH.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(nx.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(kk, mk) {
        var Gk, Qk;
        null === (Gk = (Qk = this.deps).onSaveState) || void 0 === Gk || Gk.call(Qk, kk, mk)
      }
      set(kk) {
        kk !== this.state && (this.state = kk, this.deps.onState(kk))
      }
    }
    const hJ = new TextDecoder;

    function cJ(kk, mk, Gk, Qk) {
      const hk = [];
      for (let ck = 0; ck < Qk; ck++) {
        if (mk + cx.Cb > Gk) return null;
        const Qk = kk.getUint16(mk, !0);
        if (mk += cx.Cb, Qk !== Uk.Zc) {
          if (mk + Qk > Gk) return null;
          hk.push(hJ.decode(new Uint8Array(kk.buffer, kk.byteOffset + mk, Qk))), mk += Qk
        } else hk.push(null)
      }
      return mk === Gk ? hk : null
    }

    function xJ(kk, mk) {
      let Gk = new DataView(new ArrayBuffer(0)),
        Qk = !0;
      const hk = {
        replayFailed: (mk, Gk, Qk) => {
          kk.replayFailed({
            reason: mk,
            code: Gk,
            version: Qk
          })
        },
        replayOption: (mk, hk, ck, xk) => {
          const Hk = function(kk, mk, Gk, Qk) {
            switch (mk) {
              case Uk.Cd.Cleared:
                return 0 === Qk ? null : void 0;
              case Uk.Cd.Text:
                return hJ.decode(new Uint8Array(kk.buffer, kk.byteOffset + Gk, Qk));
              case Uk.Cd.Int:
                return Qk === Int32Array.BYTES_PER_ELEMENT ? kk.getInt32(Gk, !0) : void 0;
              case Uk.Cd.Double:
                return Qk === Float64Array.BYTES_PER_ELEMENT ? kk.getFloat64(Gk, !0) : void 0;
              default:
                return
            }
          }(Gk, hk, ck, xk);
          void 0 !== Hk ? kk.replayOption({
            key: mk,
            value: Hk
          }) : Qk = !1
        },
        replayUiEvent: (mk, hk, ck, xk, Hk, Jk) => {
          const dk = function(kk, mk, Gk, Qk, hk, ck, xk) {
            const Hk = ck + xk;
            switch (mk) {
              case Uk.Ed.FlyingText: {
                const xk = cJ(kk, ck, Hk, 1);
                return null !== xk && null !== xk[0] ? {
                  what: mk,
                  Rc: Gk,
                  oc: Qk,
                  angle: hk,
                  contentJson: xk[0]
                } : null
              }
              case Uk.Ed.PlayerKilled: {
                const Qk = cJ(kk, ck, Hk, 3);
                return Qk ? {
                  what: mk,
                  killstreak: Gk,
                  dead: Qk[0],
                  killer: Qk[1],
                  withItem: Qk[2]
                } : null
              }
              case Uk.Ed.Killfeed: {
                const Gk = cJ(kk, ck, Hk, 7);
                return Gk ? {
                  what: mk,
                  killerId: Gk[0],
                  killerName: Gk[1],
                  killerColour: Gk[2],
                  victimId: Gk[3],
                  victimName: Gk[4],
                  victimColour: Gk[5],
                  withItem: Gk[6]
                } : null
              }
              default:
                return null
            }
          }(Gk, mk, hk, ck, xk, Hk, Jk);
          null !== dk ? kk.replayUiEvent(dk) : Qk = !1
        },
        replayFilePart: (Gk, hk, ck, xk) => {
          const Hk = mk();
          ck + xk > Hk.byteLength ? Qk = !1 : kk.filePart(Gk, hk, new Uint8Array(Hk, ck, xk).slice())
        },
        replayFileReady: (mk, Gk, Qk, hk) => {
          kk.fileReady({
            save: mk,
            kind: Gk,
            parts: Qk,
            bytes: hk
          })
        },
        recorderEvent: (mk, Gk, Qk) => {
          kk.recorderEvent({
            what: mk,
            kind: Gk,
            save: Qk
          })
        },
        replayOpened: (mk, Qk, hk) => {
          kk.replayOpened(hJ.decode(new Uint8Array(Gk.buffer, Gk.byteOffset + Qk, hk)))
        }
      };
      return (kk, mk, ck, xk) => !(kk < Uk.ob.ReplayFailed || kk > Uk.ob.RecorderEvent) && (Gk = mk, Qk = !0, (0, lk.ae)(kk, mk, ck, xk, hk) && Qk)
    }

    function HJ(kk) {
      let mk = null;
      const Gk = xJ(kk, (() => {
        if (null === mk) throw new Error("a recorder event read outside recorderEventReader's call");
        return mk.buffer
      }));
      return (kk, Qk) => {
        mk = Qk;
        try {
          ! function(kk, mk) {
            const Gk = kk.slice(),
              Qk = new DataView(Gk.buffer);
            for (let hk = 0; hk < Gk.byteLength;) {
              if (hk + Uk.kb > Gk.byteLength) throw new Error(`the recorder module's events end mid-head at ${hk}`);
              const kk = Qk.getUint32(hk, !0),
                ck = 65535 & kk,
                xk = kk >>> 16,
                Hk = hk + Uk.kb;
              if (Hk + xk > Gk.byteLength || !mk(ck, Qk, Hk, xk)) throw new Error(`the recorder module wrote a malformed event ${ck} (${xk} bytes) at ${hk}`);
              hk = Hk + (0, Uk.Le)(xk)
            }
          }(kk, Gk)
        } finally {
          mk = null
        }
      }
    }
    class JJ {
      constructor(kk, mk) {
        this.acks = kk, this.handlers = mk, this.parts = new Map
      }
      onPart(kk, mk, Gk) {
        let Qk = this.parts.get(kk);
        Qk || (Qk = [], this.parts.set(kk, Qk)), Qk[mk] = Gk, this.acks.filePartDone(kk, mk)
      }
      onReady(kk) {
        var mk;
        const Gk = null !== (mk = this.parts.get(kk.save)) && void 0 !== mk ? mk : [];
        this.parts.delete(kk.save);
        const Qk = function(kk, mk, Gk) {
          if (kk.length !== mk) return null;
          let Qk = 0;
          for (let xk = 0; xk < mk; xk++) {
            if (void 0 === kk[xk]) return null;
            Qk += kk[xk].byteLength
          }
          if (Qk !== Gk) return null;
          if (1 === mk) return kk[0];
          const hk = new Uint8Array(Gk);
          let ck = 0;
          for (const xk of kk) hk.set(xk, ck), ck += xk.byteLength;
          return hk
        }(Gk, kk.parts, kk.bytes);
        this.acks.fileDone(kk.save), null === Qk ? this.handlers.fileIncomplete(kk.save, kk.kind) : this.handlers.fileReady(kk.save, kk.kind, Qk)
      }
      onDiscarded(kk) {
        this.parts.delete(kk)
      }
    }

    function dJ() {
      return Gk.e(84).then((() => Gk(65264)))
    }
    class ZJ {
      constructor(kk) {
        var mk;
        this.deps = kk, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Gk
        } = kk;
        this.recorder = new QJ({
          client: Gk,
          live: () => {
            var kk;
            return !0 !== (null === (kk = this.viewer) || void 0 === kk ? void 0 : kk.inPlayback)
          },
          viewerOpen: kk.viewerOpen,
          notify: kk.notify,
          download: mk => {
            var Gk;
            null === (Gk = kk.download) || void 0 === Gk || Gk.call(kk, mk)
          },
          canDownload: null !== (mk = kk.canDownload) && void 0 !== mk ? mk : () => !0,
          onState: kk.onRecorderState,
          onSaveState: kk.onSaveState
        }), this.parts = new JJ(Gk, {
          fileReady: (kk, mk, Gk) => {
            var Qk;
            mk === Uk.yd.Edited ? null === (Qk = this.viewer) || void 0 === Qk || Qk.saveDone(Gk) : this.recorder.fileReady(mk, Gk)
          },
          fileIncomplete: (kk, mk) => {
            this.saveFailed(mk)
          }
        });
        const Qk = {
          replayFailed: kk => {
            var mk;
            null === (mk = this.viewer) || void 0 === mk || mk.onFailed(kk)
          },
          replayOption: mk => {
            var Gk;
            null === (Gk = kk.onReplayOption) || void 0 === Gk || Gk.call(kk, mk)
          },
          replayUiEvent: mk => {
            var Gk;
            null === (Gk = kk.onReplayUiEvent) || void 0 === Gk || Gk.call(kk, mk)
          },
          filePart: (kk, mk, Gk) => {
            this.parts.onPart(kk, mk, Gk)
          },
          fileReady: kk => {
            this.parts.onReady(kk)
          },
          replayOpened: mk => {
            var Gk;
            null === (Gk = kk.onReplayOpened) || void 0 === Gk || Gk.call(kk, mk)
          },
          recorderEvent: kk => {
            var mk;
            switch (kk.what) {
              case Uk.hd.FileDiscarded:
                this.parts.onDiscarded(kk.save);
                break;
              case Uk.hd.SaveFailed:
                this.saveFailed(kk.kind);
                break;
              case Uk.hd.SaveBusy:
                if (null !== (mk = this.viewer) && void 0 !== mk && mk.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(kk);
                break;
              default:
                this.recorder.onEvent(kk)
            }
          }
        };
        this.sink = function(kk, mk) {
          return {
            onReplayEvent: xJ(kk, mk)
          }
        }(Qk, kk.buffer), this.recorderEvents = HJ(Qk)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var kk;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (kk = this.deps.loadViewer) && void 0 !== kk ? kk : dJ)().catch((kk => {
          throw this.viewerChunk = null, kk
        })), this.viewerChunk.then((kk => (this.viewer ??= new kk.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var kk, mk;
            null === (kk = (mk = this.deps).onViewerChange) || void 0 === kk || kk.call(mk)
          }
        }), this.viewer))))
      }
      activated(kk) {
        this.recorder.activated(kk)
      }
      afterFrame(kk) {
        try {
          kk > 0 && this.recorder.kM()
        } finally {
          var mk;
          null === (mk = this.viewer) || void 0 === mk || mk.afterFrame()
        }
      }
      end() {
        var kk;
        null === (kk = this.viewer) || void 0 === kk || kk.end()
      }
      saveFailed(kk) {
        var mk;
        kk === Uk.yd.Edited ? null === (mk = this.viewer) || void 0 === mk || mk.saveFailed(!1) : this.recorder.failed(kk)
      }
    }
    var jJ = Gk(44002),
      MJ = Gk(44010),
      nJ = Gk(7799),
      eJ = Gk(44199);
    class XJ {
      constructor(kk) {
        this.deps = kk, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(kk, mk) {
        if (!this.deps.live() || 0 === kk && 0 === mk) return;
        const Gk = (0, IG.g)(0, performance.now()),
          Qk = this.deps.dragScale();
        (0, eJ.k)((() => {
          (0, IG.l)(Uk.Mb.MouseDown, 0, 0, 0, Gk), (0, IG.l)(Uk.Mb.MouseMove, 0, kk * Qk, mk * Qk, 0), (0, IG.l)(Uk.Mb.MouseUp, 0, 0, 0, Gk)
        }))
      }
      move(kk) {
        var mk, Gk;
        this.analogue[0] = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.x) && void 0 !== mk ? mk : 0, this.analogue[1] = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.y) && void 0 !== Gk ? Gk : 0, this.send()
      }
      holdVertical(kk, mk) {
        const Gk = "freeCamUp" === kk ? lk.Zb.Up : lk.Zb.Down;
        this.keys = mk ? this.keys | Gk : this.keys & ~Gk, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const kk = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== kk && !(0, lk.re)(kk, 0, this.analogue, this.keys)
      }
    }
    var UJ = Gk(6534),
      gJ = Gk(1109),
      lJ = Gk(110),
      pJ = Gk(13151),
      qJ = Gk(39041),
      CJ = Gk(12995),
      oJ = Gk(5919);

    function RJ() {
      const kk = BQ.b.get("clientEscMenuOptions"),
        mk = (0, gJ.s)(kk);
      return {
        mouse: (0, lJ.isMobile)() ? mk : kk.mouseSensitivity,
        touch: mk,
        fovPercent: (0, gJ.j)(kk)
      }
    }

    function PJ() {
      const kk = (0, pJ.b)(),
        mk = RJ().mouse;
      return mk > 0 ? kk / mk : 1
    }

    function LJ(kk) {
      const mk = () => {
        kk.setSoundPrefs(BQ.b.get("soundVolume"), BQ.b.get("soundOnFromAd"))
      };
      let Gk = null;
      const Qk = () => {
        const {
          showFog: mk,
          enableLighting: Qk,
          fogChunkDistance: hk,
          chunkFadeIn: ck
        } = BQ.b.get("clientEscMenuOptions"), xk = {
          showFog: mk,
          lighting: Qk,
          fogChunks: hk,
          chunkFade: ck,
          cellLight: (0, UJ.l)("cellLight") ? (0, UJ.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Gk && (0, Uk.te)(Gk) === (0, Uk.te)(xk) && Gk.fogChunks === hk || (Gk = xk, kk.setEnvPrefs(Gk))
      };
      let hk = null;
      const ck = () => {
        const mk = function() {
          const kk = BQ.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: BQ.b.get("areNametagsHidden"),
            crouchToggle: kk.crouchIsToggle,
            bhopDisabled: kk.disableBunnyHopping,
            disableBobbing: kk.disableBobbing,
            ezTowering: kk.ezTowering,
            ezBridging: kk.ezBridging,
            showChunkBorders: kk.showChunkBorders,
            touchWalk: !(0, CJ.h)(),
            edgeGuard: kk.touchEdgeGuard,
            nametagCutDistance: (0, qJ.d)(),
            plainOthers: (0, oJ.l)()
          }
        }();
        (0, xk.Xc)(hk, mk) || (hk = mk, kk.setUiPrefs(mk))
      };
      let Hk = null;
      const dk = () => {
        const mk = RJ();
        (0, xk.Xc)(Hk, mk) || (Hk = mk, kk.setLookPrefs(mk))
      };
      mk(), Qk(), ck(), dk();
      const Zk = [(0, Jk.n)("appManagerUpdated|soundVolume", mk), (0, Jk.n)("appManagerUpdated|soundOnFromAd", mk), (0, Jk.n)("appManagerUpdated|clientEscMenuOptions", (() => {
        Qk(), ck(), dk()
      })), (0, Jk.n)(CJ.d, ck), (0, Jk.n)("appManagerUpdated|enabledDebugFeatures", Qk), (0, Jk.n)("appManagerUpdated|areNametagsHidden", ck), (0, Jk.n)("appManagerUpdated|showDistantNametags", ck), (0, gJ.t)(dk)];
      return () => {
        for (const kk of Zk) kk()
      }
    }
    var iJ = Gk(44174),
      IJ = Gk(44176);
    var TJ = (0, IJ.e)("lend"),
      vJ = (0, IJ.e)("starting"),
      SJ = (0, IJ.e)("generation"),
      uJ = (0, IJ.e)("end");
    class DJ {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, uJ, {
          value: aJ
        }), Object.defineProperty(this, TJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, SJ, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, iJ.d)(this, TJ)[TJ] || (0, iJ.d)(this, vJ)[vJ]
      }
      async start(kk) {
        if (this.active) return "busy";
        const mk = (0, iJ.d)(this, SJ)[SJ];
        (0, iJ.d)(this, vJ)[vJ] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, iJ.d)(this, vJ)[vJ] = !1
        }
        if (mk !== (0, iJ.d)(this, SJ)[SJ]) return "refused";
        const Gk = this.deps.beginSave();
        if (!Gk) return "refused";
        const Qk = Number(BigInt.asUintN(32, kk)),
          hk = Number(BigInt.asUintN(32, kk >> 32n));
        let ck = "refused";
        return this.deps.recorderCall(((kk, mk) => {
          const xk = Gk.editState,
            Hk = kk.stage(xk.length);
          0 !== Hk ? (new Uint8Array(mk.buffer, Hk, xk.length).set(xk), kk.lmk(Gk.headLen, Qk, hk) && (ck = "sealing")) : ck = "tooLarge"
        }), !0), "sealing" !== ck ? (Gk.end(), ck) : ((0, iJ.d)(this, TJ)[TJ] = Gk, "sealing")
      }
      beforeRecorderStep() {
        const kk = (0, iJ.d)(this, TJ)[TJ];
        if (!kk) return null;
        let mk = -1,
          Gk = 0;
        if (!this.deps.recorderCall((kk => {
            mk = kk.pmk(), mk > 0 && (Gk = kk.qmk())
          }))) return (0, iJ.d)(this, uJ)[uJ](kk, "stopped");
        if (mk < 0) return (0, iJ.d)(this, uJ)[uJ](kk, "read");
        if (0 === mk) return null;
        const Qk = kk.head(Gk, mk);
        let hk = !1;
        if (Qk && this.deps.recorderCall(((kk, Gk) => {
            const ck = kk.stage(mk);
            0 !== ck && (new Uint8Array(Gk.buffer, ck, mk).set(Qk), hk = !0)
          }), !0), hk) return null;
        const ck = kk.givenUp();
        this.deps.recorderCall((kk => {
          kk.Cmk()
        }));
        const xk = (0, iJ.d)(this, uJ)[uJ](kk, ck ? "givenUp" : "stopped");
        return ck && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), xk
      }
      stop() {
        (0, iJ.d)(this, SJ)[SJ]++;
        const kk = (0, iJ.d)(this, TJ)[TJ];
        kk && (this.deps.recorderCall((kk => {
          kk.Cmk()
        })), (0, iJ.d)(this, uJ)[uJ](kk, "stopped"))
      }
    }

    function aJ(kk, mk) {
      return (0, iJ.d)(this, TJ)[TJ] = null, kk.end(), mk
    }

    function wJ(kk, mk) {
      const Gk = new Uint8Array(4),
        Qk = new DataView(Gk.buffer);
      return Qk.setUint8(0, kk ? 1 : 0), Qk.setUint16(2, Math.max(0, Math.min(65535, Math.round(mk))), !0), Gk
    }

    function EJ(kk, mk) {
      return kk > function(kk) {
        return 16777216 + 314572.8 * Math.max(0, kk)
      }(mk) + 33554432
    }
    let YJ = null;

    function OJ(kk) {
      return YJ ??= async function(kk) {
        const mk = kk.loadInFlight();
        mk && await mk.catch((() => {}));
        if (kk.trapped()) return "trapped";
        if (kk.busy() || !EJ(kk.memoryBytes(), kk.clipSeconds())) return "Sj";
        kk.unload();
        let Gk = !1;
        try {
          Gk = await kk.load()
        } catch {
          Gk = !1
        }
        if (!Gk) return kk.trapped() ? "trapped" : kk.Xe() ? "Xe" : "failed";
        return "recycled"
      }(kk).finally((() => {
        YJ = null
      })), YJ
    }
    const KJ = "Replay recording couldn't load, so try again.",
      bJ = "Replay recording stopped working, so reload the page to record replays again.",
      tJ = new Set([Uk.ld.ToggleRecording, Uk.ld.SaveClip]);
    let BJ = 0;
    const NJ = new WeakSet;
    var WJ = (0, IJ.e)("bindings"),
      VJ = (0, IJ.e)("module"),
      zJ = (0, IJ.e)("memory"),
      AJ = (0, IJ.e)("trapped"),
      yJ = (0, IJ.e)("busyAtStep"),
      FJ = (0, IJ.e)("Xe"),
      fJ = (0, IJ.e)("recycleDue"),
      rJ = (0, IJ.e)("loading"),
      sJ = (0, IJ.e)("generation"),
      kd = (0, IJ.e)("viewDrawn"),
      md = (0, IJ.e)("refusedByGame"),
      Gd = (0, IJ.e)("loadedAhead"),
      Qd = (0, IJ.e)("clip"),
      hd = (0, IJ.e)("session"),
      cd = (0, IJ.e)("control"),
      xd = (0, IJ.e)("deferred"),
      Hd = (0, IJ.e)("coreU8"),
      Jd = (0, IJ.e)("coreU32"),
      dd = (0, IJ.e)("moduleU8"),
      Zd = (0, IJ.e)("edited"),
      jd = (0, IJ.e)("sendSession"),
      Md = (0, IJ.e)("checkNotInEvents"),
      nd = (0, IJ.e)("clipping"),
      ed = (0, IJ.e)("busy"),
      Xd = (0, IJ.e)("useHeldClipping"),
      Ud = (0, IJ.e)("loadAhead"),
      gd = (0, IJ.e)("reportLoad"),
      ld = (0, IJ.e)("unloadOvertaken"),
      pd = (0, IJ.e)("dropLoadAhead"),
      qd = (0, IJ.e)("use"),
      Cd = (0, IJ.e)("ensureLoaded"),
      od = (0, IJ.e)("loadOnce"),
      Rd = (0, IJ.e)("recycleAfterStep"),
      Pd = (0, IJ.e)("settleRecycle"),
      Ld = (0, IJ.e)("load"),
      Id = (0, IJ.e)("attach"),
      Td = (0, IJ.e)("resendHeld"),
      vd = (0, IJ.e)("recycle"),
      Sd = (0, IJ.e)("send"),
      ud = (0, IJ.e)("unload"),
      Dd = (0, IJ.e)("moduleGone"),
      wd = (0, IJ.e)("dropModule"),
      Ed = (0, IJ.e)("coreBytes"),
      Yd = (0, IJ.e)("coreWords"),
      Od = (0, IJ.e)("moduleBytes"),
      Kd = (0, IJ.e)("loadFailed"),
      bd = (0, IJ.e)("call"),
      td = (0, IJ.e)("guard"),
      Bd = (0, IJ.e)("trapOn");
    class Nd {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, Bd, {
          value: pZ
        }), Object.defineProperty(this, td, {
          value: lZ
        }), Object.defineProperty(this, bd, {
          value: gZ
        }), Object.defineProperty(this, Kd, {
          value: UZ
        }), Object.defineProperty(this, Od, {
          value: XZ
        }), Object.defineProperty(this, Yd, {
          value: eZ
        }), Object.defineProperty(this, Ed, {
          value: nZ
        }), Object.defineProperty(this, wd, {
          value: MZ
        }), Object.defineProperty(this, Dd, {
          value: jZ
        }), Object.defineProperty(this, ud, {
          value: ZZ
        }), Object.defineProperty(this, Sd, {
          value: dZ
        }), Object.defineProperty(this, vd, {
          value: JZ
        }), Object.defineProperty(this, Td, {
          value: HZ
        }), Object.defineProperty(this, Id, {
          value: xZ
        }), Object.defineProperty(this, Ld, {
          value: cZ
        }), Object.defineProperty(this, Pd, {
          value: hZ
        }), Object.defineProperty(this, Rd, {
          value: QZ
        }), Object.defineProperty(this, od, {
          value: GZ
        }), Object.defineProperty(this, Cd, {
          value: mZ
        }), Object.defineProperty(this, qd, {
          value: kZ
        }), Object.defineProperty(this, pd, {
          value: sd
        }), Object.defineProperty(this, ld, {
          value: rd
        }), Object.defineProperty(this, gd, {
          value: fd
        }), Object.defineProperty(this, Ud, {
          value: Fd
        }), Object.defineProperty(this, Xd, {
          value: yd
        }), Object.defineProperty(this, ed, {
          value: Ad
        }), Object.defineProperty(this, nd, {
          value: zd
        }), Object.defineProperty(this, Md, {
          value: Vd
        }), Object.defineProperty(this, jd, {
          value: Wd
        }), Object.defineProperty(this, WJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, AJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, yJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, FJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, md, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Gd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Qd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Zd, {
          writable: !0,
          value: void 0
        }), (0, iJ.d)(this, Zd)[Zd] = new DJ({
          ensureLoaded: () => (0, iJ.d)(this, Cd)[Cd]("edited"),
          recorderCall: (kk, mk) => {
            mk && (0, iJ.d)(this, Md)[Md]("an edited save's stage");
            const Gk = (0, iJ.d)(this, bd)[bd](((mk, Gk) => (kk(mk, Gk), !0)));
            return null !== Gk && void 0 !== Gk && Gk
          },
          beginSave: kk.beginSave,
          givenUp: kk.givenUp
        })
      }
      get active() {
        return null !== (0, iJ.d)(this, VJ)[VJ]
      }
      get trapped() {
        return (0, iJ.d)(this, AJ)[AJ]
      }
      get busy() {
        return (0, iJ.d)(this, yJ)[yJ]
      }
      get loading() {
        return null !== (0, iJ.d)(this, rJ)[rJ]
      }
      prefetch() {
        (0, iJ.d)(this, FJ)[FJ] || (0, iJ.d)(this, AJ)[AJ] || (0, iJ.d)(this, VJ)[VJ] || (0, iJ.d)(this, rJ)[rJ] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, iJ.d)(this, kd)[kd] = !0, (0, iJ.d)(this, Xd)[Xd]("clip")
      }
      gateOpened() {
        (0, iJ.d)(this, md)[md] && (0, iJ.d)(this, Xd)[Xd]("gate")
      }
      gateClosed() {
        (0, iJ.d)(this, pd)[pd]()
      }
      prefs(kk, mk) {
        (0, iJ.d)(this, Qd)[Qd] = {
          on: kk,
          seconds: mk
        }, (0, iJ.d)(this, Sd)[Sd](Uk.fd.Prefs, wJ(kk, mk)), kk || (0, iJ.d)(this, pd)[pd](), (0, iJ.d)(this, Xd)[Xd]("clip")
      }
      control(kk) {
        const mk = function(kk) {
          return new Uint8Array([kk, 0, 0, 0])
        }(kk);
        if (tJ.has(kk)) {
          if (!(0, iJ.d)(this, AJ)[AJ]) return (0, iJ.d)(this, VJ)[VJ] ? void(0, iJ.d)(this, Sd)[Sd](Uk.fd.Control, mk) : ((0, iJ.d)(this, cd)[cd] = mk, void(0, iJ.d)(this, qd)[qd]("press"));
          this.deps.failed(bJ)
        } else(0, iJ.d)(this, FJ)[FJ] || this.deps.coreCommand(Uk.fd.Control, mk)
      }
      session(kk) {
        (0, iJ.d)(this, hd)[hd] = kk, (0, iJ.d)(this, jd)[jd](kk)
      }
      filePartDone(kk, mk) {
        (0, iJ.d)(this, Sd)[Sd](Uk.fd.FilePartDone, function(kk, mk) {
          const Gk = new Uint8Array(8),
            Qk = new DataView(Gk.buffer);
          return Qk.setUint32(0, kk, !0), Qk.setUint32(4, mk, !0), Gk
        }(kk, mk))
      }
      fileDone(kk) {
        return (0, iJ.d)(this, Sd)[Sd](Uk.fd.FileDone, function(kk) {
          const mk = new Uint8Array(4);
          return new DataView(mk.buffer).setUint32(0, kk, !0), mk
        }(kk)), (0, iJ.d)(this, Rd)[Rd]()
      }
      saveEdited(kk) {
        return (0, iJ.d)(this, Md)[Md]("saveEdited"), (0, iJ.d)(this, Zd)[Zd].start(kk)
      }
      afterFrame() {
        if (!(0, iJ.d)(this, VJ)[VJ]) return;
        "read" === (0, iJ.d)(this, Zd)[Zd].beforeRecorderStep() && (0, iJ.d)(this, Rd)[Rd]();
        const kk = (0, iJ.d)(this, fJ)[fJ];
        (0, iJ.d)(this, fJ)[fJ] = null;
        const mk = (0, iJ.d)(this, VJ)[VJ],
          Gk = (0, iJ.d)(this, zJ)[zJ];
        if (!mk || !Gk) return void(null === kk || void 0 === kk || kk.resolve((0, iJ.d)(this, AJ)[AJ] ? "trapped" : "Sj"));
        const {
          core: Qk
        } = this.deps, hk = Qk.T_(2);
        let ck, xk, Hk, Jk, dk = 0,
          Zk = 0;
        if (0 !== hk) {
          var jk, Mk;
          const kk = (0, iJ.d)(this, Yd)[Yd]();
          dk = null !== (jk = kk[hk >>> 2]) && void 0 !== jk ? jk : 0, Zk = null !== (Mk = kk[1 + (hk >>> 2)]) && void 0 !== Mk ? Mk : 0
        }
        try {
          if (Zk > 0) {
            const kk = mk.feed(Zk);
            0 !== kk && (0, iJ.d)(this, Od)[Od](Gk).set((0, iJ.d)(this, Ed)[Ed]().subarray(dk, dk + Zk), kk)
          }
          ck = mk.step(), xk = mk.Lmk(), Hk = mk.imk(), Jk = mk.Imk()
        } catch (ek) {
          if (!(0, iJ.d)(this, Bd)[Bd](ek)) throw null === kk || void 0 === kk || kk.resolve("Sj"), ek;
          return void(null === kk || void 0 === kk || kk.resolve("trapped"))
        }
        if (ck > 0) {
          const kk = Qk.L_(2, ck);
          0 !== kk && (0, iJ.d)(this, Ed)[Ed]().set((0, iJ.d)(this, Od)[Od](Gk).subarray(xk, xk + ck), kk)
        }
        if (Hk > 0) {
          (0, iJ.d)(this, xd)[xd] = [];
          try {
            this.deps.events(new Uint8Array(Gk.buffer, Jk, Hk), Gk)
          } catch (ek) {
            throw null === kk || void 0 === kk || kk.resolve("Sj"), ek
          } finally {
            const kk = (0, iJ.d)(this, xd)[xd];
            (0, iJ.d)(this, xd)[xd] = null;
            for (const [mk, Gk] of kk)(0, iJ.d)(this, Sd)[Sd](mk, Gk)
          }
        }
        const nk = (0, iJ.d)(this, ed)[ed]();
        if (!(0, iJ.d)(this, nd)[nd]() && !nk) return (0, iJ.d)(this, ud)[ud](), void(null === kk || void 0 === kk || kk.resolve("Sj"));
        nk !== (0, iJ.d)(this, yJ)[yJ] && null !== (0, iJ.d)(this, VJ)[VJ] && ((0, iJ.d)(this, yJ)[yJ] = nk, this.deps.busyOrModuleChanged()), null === kk || void 0 === kk || kk.resolve((0, iJ.d)(this, vd)[vd]())
      }
      dispose() {
        (0, iJ.d)(this, FJ)[FJ] = !0, (0, iJ.d)(this, ud)[ud]()
      }
    }

    function Wd(kk) {
      (0, iJ.d)(this, Sd)[Sd](Uk.fd.Session, function(kk) {
        const mk = new TextEncoder,
          Gk = mk.encode(kk.game).subarray(0, 65535),
          Qk = mk.encode(kk.lobby).subarray(0, 65535),
          hk = new Uint8Array(22 + Gk.length + 2 + Qk.length),
          ck = new DataView(hk.buffer);
        ck.setFloat64(0, kk.unixMs, !0), ck.setBigUint64(8, BigInt.asUintN(64, kk.session), !0), ck.setUint8(16, kk.lobbyType);
        let xk = 20;
        for (const Hk of [Gk, Qk]) ck.setUint16(xk, Hk.length, !0), hk.set(Hk, xk + 2), xk += 2 + Hk.length;
        return hk
      }({
        ...kk,
        unixMs: this.deps.unixNow()
      }))
    }

    function Vd(kk) {
      false
    }

    function zd() {
      var kk, mk;
      return null !== (kk = null === (mk = (0, iJ.d)(this, Qd)[Qd]) || void 0 === mk ? void 0 : mk.on) && void 0 !== kk && kk
    }

    function Ad() {
      const kk = (0, iJ.d)(this, VJ)[VJ];
      let mk = !0;
      if (kk) try {
        mk = kk.busy()
      } catch (Gk) {
        if (!(0, iJ.d)(this, Bd)[Bd](Gk)) throw Gk
      }
      return mk || (0, iJ.d)(this, Zd)[Zd].active
    }

    function yd(kk) {
      (0, iJ.d)(this, nd)[nd]() && ((0, iJ.d)(this, kd)[kd] ? (0, iJ.d)(this, qd)[qd](kk) : (0, iJ.d)(this, Ud)[Ud]())
    }

    function Fd() {
      if ((0, iJ.d)(this, Gd)[Gd] || (0, iJ.d)(this, FJ)[FJ] || (0, iJ.d)(this, AJ)[AJ] || (0, iJ.d)(this, VJ)[VJ] || (0, iJ.d)(this, rJ)[rJ] || !this.deps.loadsAhead()) return;
      (0, iJ.d)(this, Gd)[Gd] = !0;
      const kk = (0, iJ.d)(this, sJ)[sJ],
        mk = ++BJ,
        Gk = performance.now();
      this.deps.load().then((Qk => {
        (0, iJ.d)(this, gd)[gd](Qk, "clip", "loading", Gk), kk !== (0, iJ.d)(this, sJ)[sJ] && (0, iJ.d)(this, ld)[ld](mk)
      }), (kk => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", kk)
      }))
    }

    function fd(kk, mk, Gk, Qk) {
      try {
        const hk = kk.omk();
        if ("object" !== typeof hk || null === hk || NJ.has(hk)) return;
        NJ.add(hk), this.deps.loaded(mk, Gk, performance.now() - Qk)
      } catch (hk) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", hk)
      }
    }

    function rd(kk) {
      kk === BJ && this.deps.unload()
    }

    function sd() {
      !(0, iJ.d)(this, Gd)[Gd] || (0, iJ.d)(this, VJ)[VJ] || (0, iJ.d)(this, rJ)[rJ] || (0, iJ.d)(this, ud)[ud]()
    }
    async function kZ(kk) {
      if (!(0, iJ.d)(this, FJ)[FJ]) return this.deps.allowed() ? void await (0, iJ.d)(this, Cd)[Cd](kk) : ((0, iJ.d)(this, cd)[cd] = null, void((0, iJ.d)(this, md)[md] = !0));
      (0, iJ.d)(this, cd)[cd] = null
    }

    function mZ(kk) {
      return (0, iJ.d)(this, AJ)[AJ] || (0, iJ.d)(this, FJ)[FJ] ? Promise.resolve(!1) : (0, iJ.d)(this, VJ)[VJ] ? Promise.resolve(!0) : ((0, iJ.d)(this, md)[md] = !1, (0, iJ.d)(this, rJ)[rJ] ??= (0, iJ.d)(this, od)[od](kk), (0, iJ.d)(this, rJ)[rJ])
    }
    async function GZ(kk) {
      let mk = !1;
      try {
        return mk = await (0, iJ.d)(this, Ld)[Ld](kk), mk
      } finally {
        mk || ((0, iJ.d)(this, cd)[cd] = null), (0, iJ.d)(this, rJ)[rJ] = null
      }
    }

    function QZ() {
      if (!(0, iJ.d)(this, VJ)[VJ]) return Promise.resolve((0, iJ.d)(this, AJ)[AJ] ? "trapped" : "Sj");
      if (!(0, iJ.d)(this, fJ)[fJ]) {
        let kk = () => {};
        const mk = new Promise((mk => {
          kk = mk
        }));
        (0, iJ.d)(this, fJ)[fJ] = {
          promise: mk,
          resolve: kk
        }
      }
      return (0, iJ.d)(this, fJ)[fJ].promise
    }

    function hZ(kk) {
      const mk = (0, iJ.d)(this, fJ)[fJ];
      (0, iJ.d)(this, fJ)[fJ] = null, null === mk || void 0 === mk || mk.resolve(kk)
    }
    async function cZ(kk) {
      let mk = (0, iJ.d)(this, WJ)[WJ];
      if (!mk) {
        const Gk = (0, iJ.d)(this, sJ)[sJ],
          hk = ++BJ,
          ck = (0, iJ.d)(this, kd)[kd] ? "in_game" : "loading",
          xk = performance.now();
        try {
          mk = await this.deps.load()
        } catch (Qk) {
          return Gk === (0, iJ.d)(this, sJ)[sJ] && await (0, iJ.d)(this, Kd)[Kd](Qk), !1
        }
        if ((0, iJ.d)(this, gd)[gd](mk, kk, ck, xk), Gk !== (0, iJ.d)(this, sJ)[sJ]) return (0, iJ.d)(this, ld)[ld](hk), !1;
        const Hk = mk,
          Jk = (0, iJ.d)(this, td)[td]((() => Hk.A_()));
        if (void 0 === Jk) return !1;
        const dk = this.deps.core.y_();
        if (Jk !== dk) return await (0, iJ.d)(this, Kd)[Kd](new Error(`recorder port version ${Jk}, the core's ${dk}`)), !1;
        (0, iJ.d)(this, WJ)[WJ] = mk
      }
      const Gk = mk;
      try {
        if (!(0, iJ.d)(this, td)[td]((() => ((0, iJ.d)(this, VJ)[VJ] = new Gk.Pmk, (0, iJ.d)(this, zJ)[zJ] = Gk.omk(), !0)))) return !1;
        (0, iJ.d)(this, Td)[Td]();
        const kk = (0, iJ.d)(this, cd)[cd];
        return (0, iJ.d)(this, cd)[cd] = null, kk && (0, iJ.d)(this, Sd)[Sd](Uk.fd.Control, kk), (0, iJ.d)(this, Id)[Id]()
      } catch (Qk) {
        return (0, iJ.d)(this, ud)[ud](), await (0, iJ.d)(this, Kd)[Kd](Qk), !1
      }
    }

    function xZ() {
      return this.deps.core.i_(0), 1 === this.deps.core.i_(1) || ((0, iJ.d)(this, ud)[ud](), this.deps.failed(KJ), !1)
    }

    function HZ() {
      (0, iJ.d)(this, Qd)[Qd] && (0, iJ.d)(this, Sd)[Sd](Uk.fd.Prefs, wJ((0, iJ.d)(this, Qd)[Qd].on, (0, iJ.d)(this, Qd)[Qd].seconds)), (0, iJ.d)(this, hd)[hd] && (0, iJ.d)(this, jd)[jd]((0, iJ.d)(this, hd)[hd])
    }

    function JZ() {
      return OJ({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var kk, mk;
          return null !== (kk = null === (mk = (0, iJ.d)(this, Qd)[Qd]) || void 0 === mk ? void 0 : mk.seconds) && void 0 !== kk ? kk : 0
        },
        trapped: () => (0, iJ.d)(this, AJ)[AJ],
        busy: () => (0, iJ.d)(this, ed)[ed](),
        loadInFlight: () => (0, iJ.d)(this, rJ)[rJ],
        Xe: () => (0, iJ.d)(this, FJ)[FJ],
        unload: () => {
          (0, iJ.d)(this, ud)[ud]()
        },
        load: () => (0, iJ.d)(this, Cd)[Cd]("recycle")
      })
    }

    function dZ(kk, mk) {
      (0, iJ.d)(this, xd)[xd] ? (0, iJ.d)(this, xd)[xd].push([kk, mk]): (0, iJ.d)(this, bd)[bd](((Gk, Qk) => {
        const hk = Gk.Rmk(mk.length);
        0 !== hk && (new Uint8Array(Qk.buffer, hk, mk.length).set(mk), Gk.command(kk, mk.length))
      }))
    }

    function ZZ() {
      (0, iJ.d)(this, sJ)[sJ]++, (0, iJ.d)(this, Gd)[Gd] = !1, (0, iJ.d)(this, Pd)[Pd]("Sj"), (0, iJ.d)(this, Zd)[Zd].stop(), this.deps.core.i_(0), (0, iJ.d)(this, wd)[wd](), (0, iJ.d)(this, AJ)[AJ] || ((0, iJ.d)(this, WJ)[WJ] = null, this.deps.unload()), (0, iJ.d)(this, Dd)[Dd]()
    }

    function jZ() {
      (0, iJ.d)(this, yJ)[yJ] = !1, this.deps.busyOrModuleChanged()
    }

    function MZ() {
      (0, iJ.d)(this, bd)[bd]((kk => {
        kk.free()
      })), (0, iJ.d)(this, VJ)[VJ] = null, (0, iJ.d)(this, zJ)[zJ] = null, (0, iJ.d)(this, dd)[dd] = null
    }

    function nZ() {
      var kk;
      const mk = this.deps.coreBuffer();
      return (null === (kk = (0, iJ.d)(this, Hd)[Hd]) || void 0 === kk ? void 0 : kk.buffer) !== mk && ((0, iJ.d)(this, Hd)[Hd] = new Uint8Array(mk)), (0, iJ.d)(this, Hd)[Hd]
    }

    function eZ() {
      var kk;
      const mk = this.deps.coreBuffer();
      return (null === (kk = (0, iJ.d)(this, Jd)[Jd]) || void 0 === kk ? void 0 : kk.buffer) !== mk && ((0, iJ.d)(this, Jd)[Jd] = new Uint32Array(mk, 0, mk.byteLength >>> 2)), (0, iJ.d)(this, Jd)[Jd]
    }

    function XZ(kk) {
      var mk;
      const Gk = kk.buffer;
      return (null === (mk = (0, iJ.d)(this, dd)[dd]) || void 0 === mk ? void 0 : mk.buffer) !== Gk && ((0, iJ.d)(this, dd)[dd] = new Uint8Array(Gk)), (0, iJ.d)(this, dd)[dd]
    }
    async function UZ(kk) {
      await this.deps.staleOr(kk, (() => {
        this.deps.failed(KJ)
      }))
    }

    function gZ(kk) {
      const mk = (0, iJ.d)(this, VJ)[VJ],
        Gk = (0, iJ.d)(this, zJ)[zJ];
      if (mk && Gk) return (0, iJ.d)(this, td)[td]((() => kk(mk, Gk)))
    }

    function lZ(kk) {
      if (!(0, iJ.d)(this, AJ)[AJ]) try {
        return kk()
      } catch (mk) {
        if (!(0, iJ.d)(this, Bd)[Bd](mk)) throw mk;
        return
      }
    }

    function pZ(kk) {
      return kk instanceof WebAssembly.RuntimeError && ((0, iJ.d)(this, AJ)[AJ] = !0, (0, iJ.d)(this, VJ)[VJ] = null, (0, iJ.d)(this, zJ)[zJ] = null, (0, iJ.d)(this, dd)[dd] = null, (0, iJ.d)(this, WJ)[WJ] = null, (0, iJ.d)(this, cd)[cd] = null, (0, iJ.d)(this, Dd)[Dd](), (0, iJ.d)(this, Pd)[Pd]("trapped"), this.deps.core.i_(0), (0, iJ.d)(this, Zd)[Zd].stop(), this.deps.crash(this.deps.markTrapped(kk)), this.deps.failed(bJ), !0)
    }
    var qZ = Gk(54215);
    const CZ = new Map([
      ["skyblock", () => Gk.e(68).then((() => Gk(65348)))]
    ]);

    function oZ(kk) {
      const mk = CZ.get(kk);
      return mk ? mk().then((() => {
        const mk = (0, qZ.c)(kk);
        if (!mk) throw new Error(`${kk}'s replay hook module registered no hook`);
        return mk
      })) : null
    }
    class RZ {
      constructor(kk) {
        this.deps = kk, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(kk) {
        if (this.pending.clear(), kk === this.game && null !== this.hook) return void(this.all = !0);
        const mk = ++this.generation;
        this.game = kk, this.hook = null, this.all = !1;
        const Gk = this.deps.loadHook(kk);
        null === Gk || void 0 === Gk || Gk.then((kk => {
          mk === this.generation && (this.hook = kk, this.all = !0)
        }), (kk => {
          mk === this.generation && this.deps.onError(kk)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(kk) {
        null === this.hook || this.all || this.pending.set(kk, !0)
      }
      entityInfoChanged(kk) {
        null === this.hook || this.all || this.pending.has(kk) || this.pending.set(kk, !1)
      }
      flush(kk) {
        const {
          hook: mk
        } = this;
        if (null === mk || !kk || !this.all && 0 === this.pending.size) return;
        const Gk = this.deps.cmd();
        if (null === Gk) return;
        const {
          api: Qk
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: kk,
            count: mk
          } = fc(Qk, this.ids);
          this.ids = kk;
          for (let Gk = 0; Gk < mk; Gk++) this.pending.set(kk[Gk], !0)
        }
        const hk = this.ids = rc(this.ids, this.pending.size);
        let ck = 0;
        for (const dk of this.pending.keys()) hk[ck++] = dk;
        const xk = [],
          Hk = sc(Qk, hk, ck, ((kk, mk) => {
            null !== mk && xk.push({
              serverId: kk,
              info: mk,
              spawned: !0 === this.pending.get(kk)
            })
          }));
        if (Hk) {
          this.pending.clear();
          for (const {
              serverId: kk,
              info: Qk,
              spawned: hk
            }
            of xk) try {
            mk(Qk, {
              setFacingTolerance: mk => {
                null === mk && hk || pc(Gk, kk, mk) || this.pending.set(kk, hk)
              }
            })
          } catch (Jk) {
            this.deps.onError(Jk)
          }
        }
      }
    }
    var PZ = (0, IJ.e)("bindings"),
      LZ = (0, IJ.e)("module"),
      iZ = (0, IJ.e)("memory"),
      IZ = (0, IJ.e)("trapped"),
      TZ = (0, IJ.e)("generation"),
      vZ = (0, IJ.e)("loading"),
      SZ = (0, IJ.e)("lend"),
      uZ = (0, IJ.e)("givenUp"),
      DZ = (0, IJ.e)("afterSave"),
      aZ = (0, IJ.e)("opens"),
      wZ = (0, IJ.e)("saveAskedAt"),
      EZ = (0, IJ.e)("unload"),
      YZ = (0, IJ.e)("dropModule"),
      OZ = (0, IJ.e)("loadFailed"),
      KZ = (0, IJ.e)("saveReadsBody"),
      bZ = (0, IJ.e)("command"),
      tZ = (0, IJ.e)("call"),
      BZ = (0, IJ.e)("guard"),
      NZ = (0, IJ.e)("trapOn");
    class WZ {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, NZ, {
          value: sZ
        }), Object.defineProperty(this, BZ, {
          value: rZ
        }), Object.defineProperty(this, tZ, {
          value: fZ
        }), Object.defineProperty(this, bZ, {
          value: FZ
        }), Object.defineProperty(this, KZ, {
          get: yZ,
          set: void 0
        }), Object.defineProperty(this, OZ, {
          value: AZ
        }), Object.defineProperty(this, YZ, {
          value: zZ
        }), Object.defineProperty(this, EZ, {
          value: VZ
        }), Object.defineProperty(this, PZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IZ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, TZ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, vZ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, SZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DZ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aZ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, wZ, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, iJ.d)(this, LZ)[LZ] && null === (0, iJ.d)(this, DZ)[DZ]
      }
      async open(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, iJ.d)(this, IZ)[IZ]) return Uk.ud.ModuleTrap;
        let Qk = (0, iJ.d)(this, PZ)[PZ];
        if (!Qk) {
          const kk = (0, iJ.d)(this, TZ)[TZ];
          (0, iJ.d)(this, vZ)[vZ]++;
          try {
            Qk = await this.deps.load()
          } catch (ck) {
            return (0, iJ.d)(this, vZ)[vZ]--, kk !== (0, iJ.d)(this, TZ)[TZ] ? "stopped" : (0, iJ.d)(this, OZ)[OZ](ck, mk)
          }
          if ((0, iJ.d)(this, vZ)[vZ]--, kk !== (0, iJ.d)(this, TZ)[TZ]) return (0, iJ.d)(this, PZ)[PZ] || 0 !== (0, iJ.d)(this, vZ)[vZ] || (0, iJ.d)(this, IZ)[IZ] || this.deps.unload(), "stopped";
          if ((0, iJ.d)(this, IZ)[IZ]) return Uk.ud.ModuleTrap;
          const Gk = Qk.A_(),
            hk = this.deps.core.y_();
          if (Gk !== hk) return (0, iJ.d)(this, OZ)[OZ](new Error(`replay port version ${Gk}, the core's ${hk}`), mk);
          (0, iJ.d)(this, PZ)[PZ] = Qk
        }
        if (!(0, iJ.d)(this, LZ)[LZ]) {
          const kk = Qk;
          if (!(0, iJ.d)(this, BZ)[BZ]((() => {
              (0, iJ.d)(this, LZ)[LZ] = new kk.Tmk, (0, iJ.d)(this, iZ)[iZ] = kk.vmk()
            }))) return Uk.ud.ModuleTrap
        }
        let hk = !1;
        return (0, iJ.d)(this, tZ)[tZ](((mk, Qk) => {
          null !== (0, iJ.d)(this, DZ)[DZ] && mk.step(0, 0);
          const ck = mk.stage(kk.length);
          0 !== ck && (new Uint8Array(Qk.buffer, ck, kk.length).set(kk), mk.open(), null !== Gk && mk.Smk(Gk), (0, iJ.d)(this, uZ)[uZ] = (0, iJ.d)(this, SZ)[SZ], (0, iJ.d)(this, DZ)[DZ] = null, (0, iJ.d)(this, aZ)[aZ]++, hk = !0)
        })) ? hk ? "opening" : Uk.ud.TooLarge : Uk.ud.ModuleTrap
      }
      beforeFrame(kk) {
        const mk = (0, iJ.d)(this, LZ)[LZ],
          Gk = (0, iJ.d)(this, iZ)[iZ];
        if (!mk || !Gk || null !== (0, iJ.d)(this, DZ)[DZ]) return;
        const {
          core: Qk
        } = this.deps, hk = Qk.B_(kk);
        if (hk < 0) return;
        const ck = Math.floor(hk);
        let xk, Hk;
        try {
          xk = mk.step(ck, hk - ck), Hk = mk.Lmk()
        } catch (dk) {
          return void(0, iJ.d)(this, NZ)[NZ](dk)
        }
        const Jk = Qk.L_(1, xk);
        if (0 === Jk) {
          const kk = (0, iJ.d)(this, tZ)[tZ]((kk => {
            kk.close()
          }));
          if (!kk) return;
          return (0, iJ.d)(this, KZ)[KZ] ? (0, iJ.d)(this, DZ)[DZ] = "drop" : (0, iJ.d)(this, YZ)[YZ](), void Qk.b_(Uk.ud.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Jk, xk).set(new Uint8Array(Gk.buffer, Hk, xk))
      }
      play() {
        (0, iJ.d)(this, bZ)[bZ]((kk => {
          kk.play()
        }))
      }
      pause() {
        (0, iJ.d)(this, bZ)[bZ]((kk => {
          kk.pause()
        }))
      }
      seek(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, iJ.d)(this, bZ)[bZ]((Gk => {
          Gk.seek(kk, mk)
        }))
      }
      setMark(kk, mk) {
        return (0, iJ.d)(this, bZ)[bZ]((Gk => {
          Gk.umk(kk, mk)
        }))
      }
      addKeyframe(kk, mk) {
        return (0, iJ.d)(this, bZ)[bZ]((Gk => {
          Gk.Dmk(kk[0], kk[1], kk[2], mk[0], mk[1], mk[2])
        }))
      }
      setKeyframe(kk, mk) {
        return (0, iJ.d)(this, bZ)[bZ]((Gk => {
          Gk.amk(kk, mk)
        }))
      }
      moveKeyframe(kk, mk) {
        return (0, iJ.d)(this, bZ)[bZ]((Gk => {
          Gk.wmk(kk, mk)
        }))
      }
      deleteKeyframes(kk, mk) {
        return (0, iJ.d)(this, bZ)[bZ]((Gk => {
          Gk.Emk(kk, mk)
        }))
      }
      crop(kk, mk) {
        return null === (0, iJ.d)(this, SZ)[SZ] && (0, iJ.d)(this, bZ)[bZ]((Gk => {
          Gk.crop(kk, mk)
        }))
      }
      beginSave() {
        const kk = (0, iJ.d)(this, wZ)[wZ];
        if ((0, iJ.d)(this, wZ)[wZ] = null, null !== kk && kk !== (0, iJ.d)(this, aZ)[aZ]) return null;
        let mk = 0,
          Gk = null;
        if ((0, iJ.d)(this, tZ)[tZ](((kk, Qk) => {
            mk = kk.save(), 0 !== mk && (Gk = new Uint8Array(Qk.buffer, kk.Ymk(), kk.Omk()).slice())
          })), 0 === mk || !Gk) return null;
        const Qk = {
          headLen: mk,
          editState: Gk,
          givenUp: () => (0, iJ.d)(this, uZ)[uZ] === Qk,
          head: (kk, mk) => {
            if ((0, iJ.d)(this, SZ)[SZ] !== Qk || !(0, iJ.d)(this, KZ)[KZ]) return null;
            let Gk = null;
            return (0, iJ.d)(this, tZ)[tZ](((Qk, hk) => {
              const ck = Qk.Kmk();
              0 !== ck && kk >= 0 && mk >= 0 && kk + mk <= ck && (Gk = new Uint8Array(hk.buffer, Qk.bmk() + kk, mk))
            })), Gk
          },
          end: () => {
            if ((0, iJ.d)(this, SZ)[SZ] !== Qk) return;
            (0, iJ.d)(this, SZ)[SZ] = null, (0, iJ.d)(this, uZ)[uZ] = null, (0, iJ.d)(this, tZ)[tZ]((kk => {
              kk.tmk()
            }));
            const kk = (0, iJ.d)(this, DZ)[DZ];
            (0, iJ.d)(this, DZ)[DZ] = null, "unload" === kk ? (0, iJ.d)(this, EZ)[EZ]() : "drop" === kk && (0, iJ.d)(this, YZ)[YZ]()
          }
        };
        return (0, iJ.d)(this, SZ)[SZ] = Qk, Qk
      }
      askSave() {
        (0, iJ.d)(this, wZ)[wZ] = (0, iJ.d)(this, aZ)[aZ]
      }
      setSpeed(kk) {
        (0, iJ.d)(this, bZ)[bZ]((mk => {
          mk.Bmk(kk)
        }))
      }
      setCameraMode(kk) {
        (0, iJ.d)(this, bZ)[bZ]((mk => {
          mk.Nmk(kk)
        }))
      }
      close() {
        (0, iJ.d)(this, bZ)[bZ]((kk => {
          kk.close()
        }))
      }
      stop() {
        (0, iJ.d)(this, TZ)[TZ]++, (0, iJ.d)(this, KZ)[KZ] && ((0, iJ.d)(this, tZ)[tZ]((kk => {
          kk.close()
        })), (0, iJ.d)(this, LZ)[LZ]) ? (0, iJ.d)(this, DZ)[DZ] = "unload" : (0, iJ.d)(this, EZ)[EZ]()
      }
    }

    function VZ() {
      (0, iJ.d)(this, YZ)[YZ](), (0, iJ.d)(this, IZ)[IZ] || ((0, iJ.d)(this, PZ)[PZ] = null, this.deps.unload())
    }

    function zZ() {
      (0, iJ.d)(this, tZ)[tZ]((kk => {
        kk.free()
      })), (0, iJ.d)(this, LZ)[LZ] = null, (0, iJ.d)(this, iZ)[iZ] = null
    }
    async function AZ(kk, mk) {
      return await this.deps.staleOr(kk, (() => {}), {
        beforeReload: mk
      }) ? "reloading" : Uk.ud.ModuleLoad
    }

    function yZ() {
      return null !== (0, iJ.d)(this, SZ)[SZ] && (0, iJ.d)(this, uZ)[uZ] !== (0, iJ.d)(this, SZ)[SZ]
    }

    function FZ(kk) {
      return null === (0, iJ.d)(this, DZ)[DZ] && (0, iJ.d)(this, tZ)[tZ](kk)
    }

    function fZ(kk) {
      const mk = (0, iJ.d)(this, LZ)[LZ],
        Gk = (0, iJ.d)(this, iZ)[iZ];
      return !(!mk || !Gk) && (0, iJ.d)(this, BZ)[BZ]((() => {
        kk(mk, Gk)
      }))
    }

    function rZ(kk) {
      if ((0, iJ.d)(this, IZ)[IZ]) return !1;
      try {
        return kk(), !0
      } catch (mk) {
        return (0, iJ.d)(this, NZ)[NZ](mk), !1
      }
    }

    function sZ(kk) {
      if (!(kk instanceof WebAssembly.RuntimeError)) throw kk;
      (0, iJ.d)(this, IZ)[IZ] = !0, (0, iJ.d)(this, LZ)[LZ] = null, (0, iJ.d)(this, iZ)[iZ] = null, (0, iJ.d)(this, PZ)[PZ] = null, this.deps.crash(this.deps.markTrapped(kk)), this.deps.core.b_(Uk.ud.ModuleTrap)
    }
    var kj = Gk(9539),
      mj = Gk(44346);
    const Gj = "[bloxd-wasm-client]";
    const Qj = String(GJ);

    function hj(kk) {
      return null === kk || kk === Qj ? void 0 : kk
    }

    function cj(kk) {
      var mk, Gk, Qk, hk, ck, xk, Hk;
      switch (kk.what) {
        case Uk.Ed.FlyingText: {
          let mk;
          try {
            mk = JSON.parse(kk.contentJson)
          } catch (dk) {
            return void console.warn(`${Gj} a replay's flying text isn't JSON`, dk)
          }
          Jk.l.Ij("forceFlyingMiddleMessage", {
            content: mk,
            oc: kk.oc,
            angle: kk.angle,
            Rc: kk.Rc
          });
          break
        }
        case Uk.Ed.PlayerKilled:
          (0, mj.f)({
            kind: "killed",
            body: {
              deadEId: null !== (mk = hj(kk.dead)) && void 0 !== mk ? mk : "",
              killerEId: hj(kk.killer),
              withItem: null !== (Gk = kk.withItem) && void 0 !== Gk ? Gk : "",
              killstreak: kk.killstreak
            }
          });
          break;
        case Uk.Ed.Killfeed:
          (0, mj.f)({
            kind: "custom",
            body: {
              killer: {
                eId: hj(kk.killerId),
                name: null !== (Qk = kk.killerName) && void 0 !== Qk ? Qk : void 0,
                colour: null !== (hk = kk.killerColour) && void 0 !== hk ? hk : void 0
              },
              victim: {
                eId: hj(kk.victimId),
                name: null !== (ck = kk.victimName) && void 0 !== ck ? ck : void 0,
                colour: null !== (xk = kk.victimColour) && void 0 !== xk ? xk : void 0
              },
              withItem: null !== (Hk = kk.withItem) && void 0 !== Hk ? Hk : ""
            }
          })
      }
    }
    const xj = "[bloxd-wasm-client]";

    function Hj(kk) {
      if (void 0 === kk || null === kk || "" === kk) return null;
      const mk = Number(kk);
      return Number.isInteger(mk) && mk > GJ && mk <= 2147483647 ? mk : null
    }

    function Jj(kk) {
      return {
        id: Hj(kk.eId),
        name: "string" === typeof kk.name ? kk.name : null,
        colour: "string" === typeof kk.colour ? kk.colour : null
      }
    }

    function dj(kk) {
      const mk = (0, MJ.p)(cx.rc.PlayerKilled, (mk => {
          var Gk, Qk;
          const hk = (0, jJ.h)(mk);
          if (!(0, jJ.b)(hk)) return;
          const {
            deadEId: ck,
            killerEId: xk,
            withItem: Hk,
            killstreak: Jk
          } = hk;
          kk.recordPlayerKilled(null !== (Gk = Hj(ck)) && void 0 !== Gk ? Gk : GJ, null !== (Qk = Hj(xk)) && void 0 !== Qk ? Qk : GJ, "number" === typeof Jk ? Jk : 0, "string" === typeof Hk ? Hk : "")
        })),
        Gk = (0, MJ.p)(cx.rc.CustomKillfeed, (mk => {
          const Gk = (0, jJ.h)(mk);
          if (!(0, jJ.b)(Gk) || !(0, jJ.b)(Gk.killer) || !(0, jJ.b)(Gk.victim)) return;
          const {
            killer: Qk,
            victim: hk,
            withItem: ck
          } = Gk;
          kk.recordKillfeed(Jj(Qk), Jj(hk), "string" === typeof ck ? ck : null)
        }));
      return () => {
        mk(), Gk()
      }
    }

    function Zj(kk) {
      let mk = null;
      const Gk = () => {
        const {
          enableClipping: Gk,
          clipDurationSeconds: Qk
        } = BQ.b.get("clientEscMenuOptions"), hk = `${Gk}:${Qk}`;
        hk !== mk && (mk = hk, kk.recorder.setPrefs(Gk, Qk))
      };
      return Gk(), (0, Jk.n)("appManagerUpdated|clientEscMenuOptions", Gk)
    }

    function jj(kk) {
      return !0 === kk.get("canRecordReplays")
    }

    function Mj(kk) {
      return !1 === kk.get("canRecordReplays")
    }
    const nj = "replayModule",
      ej = "recorderModule",
      Xj = 64 << 20;

    function Uj(kk, mk, Gk) {
      return function() {
        return kk.isStopped ? Gk : mk(...arguments)
      }
    }
    const gj = {
      open: () => Promise.reject(new Error(WH.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function lj() {
      return Gk.e(90).then((() => Gk(65327)))
    }

    function pj(kk) {
      (0, WH.k)({
        text: kk,
        type: "Error"
      })
    }
    class qj {
      constructor(kk) {
        this.deps = kk, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: mk,
          api: Qk,
          core: hk
        } = kk, ck = () => kk.memory().buffer, Hk = () => mk.isStopped ? null : mk.rings.cmd, Jk = Uj(mk, ((kk, mk) => hk.L_(kk, mk)), 0), dk = () => hk.y_();
        let Zk = null;
        this.replay = new WZ({
          core: {
            B_: Uj(mk, (kk => hk.B_(kk)), -1),
            L_: Jk,
            y_: dk,
            b_: Uj(mk, (kk => {
              hk.b_(kk)
            }), void 0)
          },
          coreBuffer: ck,
          load: async () => (Zk = await Gk.e(91).then((() => Gk(65338))), Zk.loadReplayModule()),
          unload: () => {
            var kk;
            null === (kk = Zk) || void 0 === kk || kk.unloadReplayModule()
          },
          markTrapped: kk => Zk ? Zk.markReplayTrapped(kk) : new Error(String(kk)),
          staleOr: (mk, Gk, Qk) => kk.staleOr(nj, mk, Gk, Qk),
          crash: mk => {
            kk.reportFault(nj, mk)
          }
        });
        let jk = null;
        const Mk = () => {
          var kk, mk;
          return null !== (kk = null === (mk = jk) || void 0 === mk ? void 0 : mk.recorderMemoryBytes()) && void 0 !== kk ? kk : 0
        };
        this.recorder = new Nd({
          core: {
            i_: Uj(mk, (kk => hk.i_(kk)), 0),
            T_: Uj(mk, (kk => hk.T_(kk)), 0),
            L_: Jk,
            y_: dk
          },
          coreCommand: (kk, mk) => {
            var Gk, Qk;
            return null !== (Gk = null === (Qk = Hk()) || void 0 === Qk ? void 0 : Qk.writeCmd(kk, 0, mk)) && void 0 !== Gk && Gk
          },
          coreBuffer: ck,
          load: async () => (jk = await lj(), jk.loadRecorderModule()),
          prefetch: () => {
            lj().then((kk => kk.prefetchRecorderModule())).catch((kk => {
              console.warn(`${xj} the recorder module didn't prefetch, so a save loads it:`, kk)
            }))
          },
          unload: () => {
            var kk;
            null === (kk = jk) || void 0 === kk || kk.unloadRecorderModule()
          },
          markTrapped: kk => jk ? jk.markRecorderTrapped(kk) : new Error(String(kk)),
          memoryBytes: Mk,
          staleOr: (mk, Gk) => kk.staleOr(ej, mk, Gk),
          crash: mk => {
            kk.reportFault(ej, mk)
          },
          allowed: () => jj(kk.options),
          loadsAhead: () => !Mj(kk.options) && (0, AH.b)(),
          loaded: (kk, mk, Gk) => {
            (0, tH.B)({
              cause: kk,
              phase: mk,
              ms: Gk
            })
          },
          failed: kk => {
            this.runtime.recorder.stopped(), pj(kk)
          },
          events: (kk, mk) => {
            this.runtime.recorderEvents(kk, mk)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: pj,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            Xk()
          }
        });
        const nk = new mJ({
          core: {
            Jkk: Uj(mk, (kk => hk.Jkk(kk)), 0),
            E_: Uj(mk, (() => {
              hk.E_()
            }), void 0),
            Ge: Uj(mk, (() => hk.Ge()), 0),
            N_: Uj(mk, (() => hk.N_()), 0)
          },
          buffer: ck,
          apiView: () => Qk.apiView,
          cmd: Hk,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new RZ({
          api: Qk,
          cmd: Hk,
          loadHook: oZ,
          onError: kk => {
            console.warn(`${xj} the recorded game's replay hooks:`, kk)
          }
        });
        let ek = null;
        const Xk = () => {
            var kk;
            const mk = (0, yH.c)(Uk.recorder.current, this.recorder.busy, Mk()),
              Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.recState) && void 0 !== kk ? kk : null;
            Gk !== ek && (ek = Gk, (0, zH.V)())
          },
          Uk = new ZJ({
            client: nk,
            buffer: ck,
            setHoldDraws: kk => {
              mk.setHoldDraws(kk)
            },
            notify: WH.k,
            onRecorderState: () => {
              var kk;
              null === (kk = (0, yH.g)()) || void 0 === kk || kk.recorderChanged(), Xk()
            },
            onViewerChange: () => {
              var kk;
              null === (kk = (0, yH.g)()) || void 0 === kk || kk.viewerChanged()
            },
            onReplayOption: mk => {
              ! function(kk, mk) {
                var Gk, Qk;
                const hk = cx.zb[mk.key];
                if (void 0 === hk) return;
                let ck = null !== (Gk = mk.value) && void 0 !== Gk ? Gk : JSON.parse(JSON.stringify(null !== (Qk = kj.c[hk]) && void 0 !== Qk ? Qk : null));
                if (null !== mk.value && mk.key < cx._b.Environment && "string" === typeof ck) try {
                  ck = JSON.parse(ck)
                } catch (xk) {
                  return void console.warn(`${Gj} a replay's ${hk} isn't JSON`, xk)
                }
                kk.applyNewClientOptions({
                  [hk]: ck
                })
              }(kk.options, mk)
            },
            onReplayUiEvent: cj,
            onReplayOpened: mk => {
              this.entityHooks.opened((0, xk.Cb)(mk)), kk.replayShaderPack(mk)
            },
            meshPending: () => {
              var kk, Gk;
              return null !== (kk = null === (Gk = mk.lastHeader) || void 0 === Gk ? void 0 : Gk.renderPending) && void 0 !== kk ? kk : 0
            },
            viewerOpen: VH.d,
            download: kk => {
              (0, BH.j)(kk)
            },
            canDownload: BH.f
          });
        this.runtime = Uk, Qk.replay = Uk.sink, (0, yH.s)(Uk, {
          memoryBytes: Mk,
          busy: () => this.recorder.busy
        });
        const gk = new XJ({
          live: () => {
            var kk;
            return !mk.isStopped && !0 === (null === (kk = Uk.currentViewer) || void 0 === kk ? void 0 : kk.inPlayback)
          },
          cmd: Hk,
          dragScale: PJ
        });
        var lk, pk, qk;
        this.freecam = gk, (0, yH.o)(gk), this.recordedOptions = function(kk, mk) {
          const Gk = cx.zb,
            Qk = Gk.map(((Gk, Qk) => mk.subscribe(Gk, (mk => {
              kk.setOption(Qk, mk)
            }))));
          return {
            sendAll() {
              kk.setAllOptions(Gk.map((kk => mk.get(kk))))
            },
            stop() {
              for (const kk of Qk) kk()
            }
          }
        }(Uk.recorder, kk.options), this.stops = [(0, Xx.n)((kk => {
          gk.flush();
          try {
            this.replay.beforeFrame(kk)
          } catch (mk) {
            this.deps.reportFault("replayFrame", mk)
          }
        })), (0, Xx.B)(((kk, mk) => {
          try {
            this.recorder.afterFrame(), mk && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Gk) {
            this.deps.reportFault("recorderFrame", Gk)
          }
          try {
            Uk.afterFrame(kk)
          } catch (Gk) {
            this.deps.reportFault("replayRuntime", Gk)
          }
        })), Zj(Uk), (lk = kk.options, pk = () => {
          this.recorder.gateOpened()
        }, qk = () => {
          this.recorder.gateClosed()
        }, lk.subscribe("canRecordReplays", (() => {
          jj(lk) ? pk() : Mj(lk) && qk()
        }))), () => {
          this.recordedOptions.stop()
        }, dj(Uk.recorder), (0, nJ.h)((kk => {
          let {
            action: mk,
            down: Gk
          } = kk;
          var Qk;
          Gk && (null === (Qk = (0, yH.g)()) || void 0 === Qk || Qk.keyDown(mk))
        }))];
        const Ck = () => {
          const kk = Uk.currentViewer;
          return !0 === (null === kk || void 0 === kk ? void 0 : kk.isOpen) ? kk : null
        };
        (0, NH.i)({
          open: (kk, mk) => this.open(kk, mk),
          replayKey: () => {
            var kk, mk;
            return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.id) && void 0 !== kk ? kk : null
          },
          maxBytes: Xj,
          saveRefusal: () => {
            var kk, mk;
            return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.saveRefusal) && void 0 !== kk ? kk : null
          },
          encode: () => {
            var kk, mk;
            return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.save()) && void 0 !== kk ? kk : Promise.resolve(null)
          },
          fileHandle: () => {
            var kk, mk;
            return null !== (kk = null === (mk = Uk.currentViewer) || void 0 === mk ? void 0 : mk.fileHandle) && void 0 !== kk ? kk : null
          },
          markSaved: (kk, mk) => {
            var Gk;
            null === (Gk = Uk.currentViewer) || void 0 === Gk || Gk.markSaved(kk, mk)
          }
        })
      }
      netEvent(kk) {
        if ("connection" === kk.type)
          if (kk.phase === Uk.X.Activated) {
            this.activeConn = kk.conn;
            const mk = this.deps.sessionInfo(kk.conn);
            null !== mk && (this.runtime.activated({
              lobbyType: (0, Dk.h)(mk.lobbyName),
              gameNameWithVariation: mk.gameNameWithVariation,
              lobbyName: mk.lobbyName
            }), this.recordedOptions.sendAll())
          } else kk.phase !== Uk.X.Left && kk.phase !== Uk.X.Closed || kk.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const kk of this.stops) kk();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, yH.k)() === this.runtime && (0, yH.s)(null), (0, yH.h)() === this.freecam && (0, yH.o)(null), (0, NH.i)(gj), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(kk, mk) {
        const {
          running: Gk
        } = this.deps;
        if (Gk.isStopped) throw new Error(WH.c.coreStopped.text);
        if (kk.byteLength > Xj) throw new Error(WH.c.cantOpen.text);
        const Qk = performance.now();
        let hk;
        try {
          hk = await async function(kk) {
            const mk = await kk.loadViewer();
            return mk.inPlayback || (0, Xx.O)().leaveGame(null), mk
          }(this.runtime)
        } catch (ck) {
          throw console.warn(`${xj} the replay viewer didn't load`, ck), new Error(WH.c.viewerLoadFailed.text)
        }
        if (Gk.isStopped) throw new Error(WH.c.coreStopped.text);
        await hk.open(kk, mk), (0, tH.E)(performance.now() - Qk)
      }
    }
    var Cj = Gk(41495),
      oj = Gk(41578),
      Rj = Gk(44224),
      Pj = Gk(44298),
      Lj = Gk(3363),
      ij = Gk(44231);
    class Ij extends Error {
      constructor() {
        super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
      }
    }
    class Tj extends Error {
      constructor() {
        super(`sky image decode abandoned, unsettled after ${Rj.c} ms`), this.name = "SkyDecodeAbandoned"
      }
    }

    function vj(kk) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const mk = URL.createObjectURL(new Blob([kk], {
        type: "text/javascript"
      }));
      let Gk;
      try {
        Gk = new Worker(mk)
      } catch (Qk) {
        throw URL.revokeObjectURL(mk), Qk
      }
      return {
        worker: Gk,
        stop: () => {
          Gk.terminate(), URL.revokeObjectURL(mk)
        }
      }
    }
    const Sj = new class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vj;
          this.start = kk, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(kk, mk) {
          return new Promise(((Gk, Qk) => {
            let hk;
            try {
              var ck;
              hk = null !== (ck = this.running) && void 0 !== ck ? ck : this.started()
            } catch (Jk) {
              return void Qk(Jk)
            }
            const xk = this.nextJob++;
            this.jobs.set(xk, {
              resolve: Gk,
              reject: Qk
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const Hk = kk.slice();
            hk.worker.postMessage({
              job: xk,
              png: Hk.buffer,
              maxSide: mk
            }, [Hk.buffer])
          }))
        }
        started() {
          const kk = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return kk.worker.onmessage = kk => {
            this.answered(kk.data)
          }, kk.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, kk.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = kk, kk
        }
        answered(kk) {
          const mk = null !== kk && void 0 !== kk ? kk : {},
            Gk = "number" === typeof mk.job ? this.jobs.get(mk.job) : void 0;
          if (void 0 === Gk) return;
          this.jobs.delete(mk.job);
          const {
            width: Qk,
            height: hk,
            texels: ck
          } = mk;
          "number" === typeof Qk && "number" === typeof hk && ck instanceof Uint8Array && ck.length === Qk * hk && Qk > 0 ? Gk.resolve({
            texels: ck,
            width: Qk,
            height: hk
          }) : Gk.reject(new Error("string" === typeof mk.error ? mk.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(kk) {
          const mk = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const Gk = [...this.jobs.values()];
          this.jobs.clear();
          for (const Qk of Gk) Qk.reject(null !== kk && void 0 !== kk ? kk : new Error("the R8 texels worker stopped"));
          null === mk || void 0 === mk || mk.stop()
        }
      },
      uj = {
        takes: Rj.z,
        decode: (kk, mk) => Sj.decode(kk, mk),
        register: kk => {
          let {
            texels: mk,
            width: Gk,
            height: Qk
          } = kk;
          return (0, Rj.q)(mk, Gk, Qk)
        }
      },
      Dj = new Set;

    function aj(kk, mk) {
      const Gk = mk instanceof Error ? mk.message : String(mk);
      !Dj.has(Gk) && Dj.size < 4 && (Dj.add(Gk), console.warn(`skyTexels: ${kk} didn't decode to R8 texels; the stars load as bitmaps`, mk))
    }
    const wj = [1e3, 3e3, 9e3];
    class Ej {
      constructor(kk) {
        this.host = kk, this.sets = new Map, this.table = [], this.generation = 0, this.Xe = !1
      }
      onEvent(kk) {
        const mk = function(kk) {
          if (kk.byteLength !== Uk.Kd) return null;
          const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
          return {
            want: mk.getUint16(0, !0),
            release: mk.getUint16(2, !0)
          }
        }(kk);
        mk && !this.Xe && (mk.release !== Uk.Md && this.release(mk.release), mk.want !== Uk.Md && this.want(mk.want))
      }
      reset(kk) {
        if (!this.Xe) {
          for (const [kk, mk] of this.sets) "ready" === mk.state && this.releaseAll(mk.distinct), this.sets.delete(kk);
          this.table = kk, this.generation++
        }
      }
      dispose() {
        if (this.Xe) return;
        this.Xe = !0, this.generation++, this.table = [];
        const kk = [...this.sets.values()];
        this.sets.clear();
        let mk = null;
        for (const Qk of kk)
          for (const kk of "ready" === Qk.state ? Qk.distinct : []) try {
            this.host.tV(kk)
          } catch (Gk) {
            mk ??= {
              error: Gk
            }
          }
        if (mk) throw mk.error
      }
      isReady(kk) {
        var mk;
        return "ready" === (null === (mk = this.sets.get(kk)) || void 0 === mk ? void 0 : mk.state)
      }
      want(kk) {
        const mk = this.sets.get(kk);
        if ("loading" === (null === mk || void 0 === mk ? void 0 : mk.state)) return mk.wanted = !0, void this.capAnswer(kk, mk);
        if ("ready" === (null === mk || void 0 === mk ? void 0 : mk.state)) return void this.host.sendReady(Oj(kk, mk.images, mk.size));
        const Gk = this.table[kk];
        if (!Gk || 1 !== Gk.urls.length && Gk.urls.length !== cx.mc.CubeFaces) return this.host.sendReady(Kj(kk)), void this.host.onLoadFailed(kk, "", new Error(`no image set ${kk}`));
        const Qk = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(kk, Qk), this.load(kk, Gk, Qk, this.generation, 0), this.capAnswer(kk, Qk)
      }
      capAnswer(kk, mk) {
        this.host.wait(4e3, (() => {
          this.sets.get(kk) === mk && mk.wanted && this.host.sendReady(Kj(kk))
        }))
      }
      load(kk, mk, Gk, Qk, hk) {
        const ck = [...new Set(mk.urls)];
        Promise.allSettled(ck.map((kk => this.host.loadImage(kk, mk)))).then((xk => {
          const Hk = xk.flatMap((kk => "fulfilled" === kk.status ? [kk.value] : [])),
            Jk = Qk === this.generation && this.sets.get(kk) === Gk,
            dk = xk.findIndex((kk => "rejected" === kk.status));
          if (!Jk || !Gk.wanted) return this.Xe ? void this.releaseAfterDispose(Hk.map(Yj)) : (this.releaseAll(Hk.map(Yj)), void(Jk && this.sets.delete(kk)));
          dk < 0 ? this.loaded(kk, mk, ck, Hk) : (this.releaseAll(Hk.map(Yj)), this.host.sendReady(Kj(kk)), hk < wj.length ? this.host.wait(wj[hk], (() => {
            Qk === this.generation && this.sets.get(kk) === Gk && (Gk.wanted ? this.load(kk, mk, Gk, Qk, hk + 1) : this.sets.delete(kk))
          })) : (this.sets.delete(kk), this.host.onLoadFailed(kk, ck[dk], xk[dk].reason)))
        }))
      }
      loaded(kk, mk, Gk, Qk) {
        const [hk] = Qk, ck = [hk.width, hk.height], xk = Qk.every((kk => kk.width === ck[0] && kk.height === ck[1])), Hk = mk.urls.length === cx.mc.CubeFaces;
        if (!xk || ck[0] <= 0 || ck[1] <= 0 || ck[0] > 65535 || ck[1] > 65535 || Hk && ck[0] !== ck[1]) {
          this.releaseAll(Qk.map(Yj)), this.sets.delete(kk), this.host.sendReady(Kj(kk));
          const Gk = Qk.map((kk => `${kk.width}x${kk.height}`));
          return void this.host.onLoadFailed(kk, mk.urls[0], new Error(`set ${kk}'s images can't make its texture: ${Gk.join(", ")}`))
        }
        const Jk = mk.urls.map((kk => Qk[Gk.indexOf(kk)].id)),
          dk = Qk.map(Yj);
        this.sets.set(kk, {
          state: "ready",
          images: Jk,
          distinct: dk,
          size: ck
        }), this.host.sendReady(Oj(kk, Jk, ck))
      }
      release(kk) {
        const mk = this.sets.get(kk);
        "loading" === (null === mk || void 0 === mk ? void 0 : mk.state) ? mk.wanted = !1: "ready" === (null === mk || void 0 === mk ? void 0 : mk.state) && (this.releaseAll(mk.distinct), this.sets.delete(kk))
      }
      releaseAll(kk) {
        for (const mk of kk) this.host.tV(mk)
      }
      releaseAfterDispose(kk) {
        for (const mk of kk) try {
          this.host.tV(mk)
        } catch {}
      }
    }

    function Yj(kk) {
      return kk.id
    }

    function Oj(kk, mk, Gk) {
      const Qk = new Uint8Array(cx.mc.SkyImagesReadyBytes),
        hk = new DataView(Qk.buffer);
      return hk.setUint16(0, kk, !0), hk.setUint16(2, mk.length, !0), hk.setUint16(4, Gk[0], !0), hk.setUint16(6, Gk[1], !0), mk.slice(0, cx.mc.CubeFaces).forEach(((kk, mk) => {
        hk.setUint32(8 + 4 * mk, kk, !0)
      })), Qk
    }

    function Kj(kk) {
      const mk = new Uint8Array(cx.mc.SkyImagesReadyBytes),
        Gk = new DataView(mk.buffer);
      return Gk.setUint16(0, kk, !0), Gk.setUint16(2, cx.mc.Failed, !0), mk
    }
    const bj = new class {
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
      request(kk, mk) {
        let {
          downloads: Gk = !1
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return new Promise(((Qk, hk) => {
          const ck = {
              resolve: Qk,
              reject: hk
            },
            xk = this.byKey.get(kk);
          if (void 0 !== xk) {
            var Hk;
            const mk = xk.request,
              Qk = Gk && (null !== (Hk = this.olderByKey.get(kk)) && void 0 !== Hk ? Hk : 0) >= 1;
            if ("waiting" === xk.state || "running" === xk.state || Qk) return xk.request = ck, void(null === mk || void 0 === mk || mk.reject(new Ij));
            xk.request = null, xk.older = !0, this.countOlder(kk, 1), null === mk || void 0 === mk || mk.reject(new Ij)
          }
          const Jk = {
            key: kk,
            state: "waiting",
            make: mk,
            request: ck,
            older: !1,
            slotTimer: null,
            abandonTimer: null
          };
          this.byKey.set(kk, Jk), this.waiting.push(Jk), this.pump()
        }))
      }
      pump() {
        for (; this.waiting.length > 0 && this.inSlots.size < 1;) this.start(this.waiting.shift())
      }
      start(kk) {
        let mk;
        kk.state = "running", this.inSlots.add(kk), kk.slotTimer = setTimeout((() => {
          kk.slotTimer = null, kk.state = "overdue", this.freeOverdueSlots()
        }), ij.d), kk.abandonTimer = setTimeout((() => {
          kk.abandonTimer = null, this.leave(kk), kk.state = "abandoned";
          const mk = kk.request;
          kk.request = null, null === mk || void 0 === mk || mk.reject(new Tj), this.freeOverdueSlots()
        }), Rj.c);
        try {
          mk = kk.make()
        } catch (Gk) {
          mk = Promise.reject(Gk)
        }
        mk.then((mk => {
          this.settle(kk, mk, null)
        }), (mk => {
          this.settle(kk, null, mk)
        }))
      }
      leave(kk) {
        this.inSlots.delete(kk), "hung" === kk.state && this.hung--
      }
      countOlder(kk, mk) {
        var Gk;
        const Qk = (null !== (Gk = this.olderByKey.get(kk)) && void 0 !== Gk ? Gk : 0) + mk;
        Qk > 0 ? this.olderByKey.set(kk, Qk) : this.olderByKey.delete(kk)
      }
      freeOverdueSlots() {
        for (const kk of this.inSlots) {
          if (this.hung >= 1) break;
          "overdue" === kk.state && (this.inSlots.delete(kk), kk.state = "hung", this.hung++)
        }
        this.pump()
      }
      settle(kk, mk, Gk) {
        for (const ck of [kk.slotTimer, kk.abandonTimer]) null !== ck && clearTimeout(ck);
        kk.slotTimer = null, kk.abandonTimer = null, this.leave(kk), kk.older && this.countOlder(kk.key, -1);
        const Qk = this.byKey.get(kk.key);
        Qk === kk && this.byKey.delete(kk.key);
        const hk = kk.request;
        if (kk.request = null, null === mk) null === hk || void 0 === hk || hk.reject(Gk);
        else if (null !== hk) hk.resolve(mk);
        else if (void 0 !== Qk && Qk !== kk && null !== Qk.request) {
          const Gk = Qk.request;
          Qk.request = null, "waiting" === Qk.state && (this.waiting.splice(this.waiting.indexOf(Qk), 1), this.byKey.delete(kk.key)), Gk.resolve(mk)
        } else mk.close();
        this.freeOverdueSlots()
      }
    };
    async function tj(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uj;
      const {
        orientation: Qk
      } = mk;
      let hk, ck;
      try {
        hk = await (0, Lj.H)(kk)
      } catch (Hk) {
        throw new Rj.f("fetch", kk, {
          cause: Hk
        })
      }
      if (!0 === mk.r8 && "none" === Qk && Gk.takes()) {
        const mk = await async function(kk, mk, Gk, Qk) {
          let hk;
          try {
            hk = await Qk.decode(kk, Gk)
          } catch (xk) {
            return aj(mk, xk), null
          }
          const ck = Qk.register(hk);
          return null === ck ? (aj(mk, new Error("the renderer no longer takes R8 texels")), null) : {
            id: ck,
            width: hk.width,
            height: hk.height
          }
        }(hk, kk, 1024, Gk);
        if (null !== mk) return mk
      }
      try {
        ck = await bj.request({}, (() => Nj(hk, Qk)))
      } catch (Hk) {
        throw new Rj.f("decode", kk, {
          cause: Hk
        })
      }
      const xk = hk.byteLength <= ck.width * ck.height * 4 ? hk : null;
      return {
        id: (0, Rj.p)(ck, null !== xk && void 0 !== xk ? xk : new Uint8Array(0), Bj(xk, kk, Qk), kk),
        width: ck.width,
        height: ck.height
      }
    }

    function Bj(kk, mk, Gk) {
      const Qk = {};
      return () => bj.request(Qk, (async () => Nj(null !== kk && void 0 !== kk ? kk : await (0, Lj.H)(mk), Gk)), {
        downloads: null === kk
      })
    }
    async function Nj(kk, mk) {
      const Gk = new Blob([kk.slice()]);
      let Qk = await createImageBitmap(Gk, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        imageOrientation: mk
      });
      const hk = 1024 / Math.max(Qk.width, Qk.height);
      if (hk < 1) {
        const kk = Qk;
        try {
          Qk = await createImageBitmap(kk, {
            resizeWidth: Math.max(1, Math.round(kk.width * hk)),
            resizeHeight: Math.max(1, Math.round(kk.height * hk)),
            resizeQuality: "high",
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } finally {
          kk.close()
        }
      }
      return Qk
    }
    var Wj = Gk(3021),
      Vj = Gk(38738),
      zj = (Gk(960), Gk(6029));
    const Aj = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function yj(kk) {
      return kk.map((kk => kk.replace(Aj, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Fj = Wj.d.length,
      fj = new Set([...Wj.d, "earth"]);

    function rj(kk) {
      const mk = [],
        Gk = [],
        Qk = (kk, Qk) => {
          if ("custom" === Qk.type) {
            Gk.push({
              id: kk,
              kind: cx.mc.KindCustom,
              set: mk.length,
              earth: null
            });
            const hk = [Qk.px, Qk.py, Qk.pz, Qk.nx, Qk.ny, Qk.nz];
            mk.push({
              urls: yj(hk),
              orientation: "none"
            })
          } else Gk.push({
            id: kk,
            kind: cx.mc.KindEarth,
            set: 0,
            earth: Qk
          })
        };
      Wj.d.forEach(((mk, Gk) => {
        var hk;
        Qk(Gk, null !== (hk = sj(kk[mk])) && void 0 !== hk ? hk : Vj.j[mk])
      }));
      const hk = sj(kk.earth);
      "earth" === (null === hk || void 0 === hk ? void 0 : hk.type) && Qk(Fj, hk);
      const ck = new TextEncoder,
        xk = [],
        Hk = [];
      for (const [nk, ek] of Object.entries(kk)) {
        const kk = fj.has(nk) ? null : sj(ek);
        if (null === kk) continue;
        const mk = ck.encode(nk);
        mk.length > 255 ? Hk.push(`Ignoring texture pack skybox ${nk}, whose name is over 255 bytes`) : xk.length === cx.mc.MaxAdded ? Hk.push(`Ignoring texture pack skybox ${nk}, past the ${cx.mc.MaxAdded} skies a pack can add`) : (xk.push(mk), Qk(cx.mc.AddedId, kk))
      }
      const Jk = mk.length;
      mk.push({
        urls: Vj.f.map((kk => Vj.h + kk)),
        orientation: "none",
        r8: !0
      }), mk.push({
        urls: [Vj.i],
        orientation: "flipY"
      }), mk.push({
        urls: [Vj.b],
        orientation: "flipY"
      });
      const dk = cx.mc.SkyTableHeaderBytes + Gk.length * cx.mc.SkyTableEntryBytes,
        Zk = new Uint8Array(dk + xk.reduce(((kk, mk) => kk + 1 + mk.length), 0)),
        jk = new DataView(Zk.buffer);
      jk.setUint16(0, Jk, !0), jk.setUint16(2, Jk + 1, !0), jk.setUint16(4, Jk + 2, !0), jk.setUint16(6, Gk.length, !0), Gk.forEach(((kk, mk) => {
        const Gk = cx.mc.SkyTableHeaderBytes + mk * cx.mc.SkyTableEntryBytes;
        jk.setUint16(Gk, kk.id, !0), jk.setUint8(Gk + 2, kk.kind);
        const Qk = Gk + 4;
        kk.earth ? function(kk, mk, Gk) {
          const Qk = kk;
          let hk = 0,
            ck = 0;
          for (const [xk, Hk] of kM) {
            const kk = Qk[xk];
            "number" === typeof kk && Number.isFinite(kk) && (mk.setFloat32(Gk + 4 * Hk, kk, !0), hk |= 1 << Hk)
          }
          for (const [xk, Hk, Jk] of mM) {
            const kk = Qk[xk];
            Array.isArray(kk) && 3 === kk.length && kk.every((kk => "number" === typeof kk && Number.isFinite(kk))) && (kk.forEach(((kk, Qk) => {
              mk.setFloat32(Gk + Jk + 4 * Qk, kk, !0)
            })), hk |= Hk)
          }
          GM.forEach(((kk, ck) => {
            let [xk, Hk] = kk;
            const Jk = Qk[xk];
            "number" === typeof Jk && Number.isFinite(Jk) && (mk.setFloat32(Gk + cx.E.CameraOffsetAt + 4 * ck, Jk, !0), hk |= Hk)
          }));
          for (const [xk, Hk] of QM) {
            const kk = Qk[xk];
            null !== kk && void 0 !== kk && (hk |= Hk, kk && (ck |= Hk >>> 14))
          }
          mk.setUint32(Gk + cx.E.PresentAt, hk, !0), mk.setUint8(Gk + cx.E.FlagsAt, ck)
        }(kk.earth, jk, Qk) : jk.setUint16(Qk, kk.set, !0)
      }));
      let Mk = dk;
      for (const nk of xk) Zk[Mk] = nk.length, Zk.set(nk, Mk + 1), Mk += 1 + nk.length;
      return {
        payload: Zk,
        sets: mk,
        leftOut: Hk
      }
    }

    function sj(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const mk = kk;
      if ("earth" === mk.type) return kk;
      return "custom" === mk.type && ["px", "py", "pz", "nx", "ny", "nz"].every((kk => {
        const Gk = mk[kk];
        return "string" === typeof Gk && Gk.length > 0
      })) ? kk : null
    }
    const kM = [
        ["inclination", cx.E.Inclination],
        ["turbidity", cx.E.Turbidity],
        ["luminance", cx.E.Luminance],
        ["rayleigh", cx.E.Rayleigh],
        ["mieCoefficient", cx.E.MieCoefficient],
        ["mieDirectionalG", cx.E.MieDirectionalG],
        ["distance", cx.E.Distance],
        ["azimuth", cx.E.Azimuth]
      ],
      mM = [
        ["sunPosition", cx.E.SunPosition, cx.E.SunPositionAt],
        ["up", cx.E.Up, cx.E.UpAt],
        ["vertexTint", cx.E.VertexTint, cx.E.VertexTintAt]
      ],
      GM = [
        ["xCameraOffset", cx.E.CameraOffsetX],
        ["yCameraOffset", cx.E.CameraOffsetY],
        ["zCameraOffset", cx.E.CameraOffsetZ]
      ],
      QM = [
        ["useSunPosition", cx.E.UseSunPosition],
        ["dithering", cx.E.Dithering],
        ["infiniteDistance", cx.E.InfiniteDistance]
      ];

    function hM(kk, mk, Gk) {
      const Qk = new xM({
        writeCmd: kk,
        warn: mk,
        followPack: cM(Gk, mk)
      });
      return Qk.start(), Qk
    }

    function cM(kk, mk) {
      return Gk => {
        let Qk = () => {};
        const hk = kk((kk => {
          Qk(), Qk = () => {}, null !== kk ? Qk = kk.subscribe((kk => {
            Gk(function(kk, mk, Gk) {
              if ("object" !== typeof kk || null === kk) return null;
              const Qk = kk.skyBoxes;
              if ("object" !== typeof Qk || null === Qk) return null;
              if ("player" === mk) return Qk;
              return Object.fromEntries(Object.entries(Qk).filter((kk => {
                let [mk, Qk] = kk;
                return !! function(kk) {
                  if ("object" !== typeof kk || null === kk) return !1;
                  return "earth" === kk.type || Object.entries(kk).every((kk => {
                    let [mk, Gk] = kk;
                    return "type" === mk || ("" === (Qk = Gk) || null !== function(kk) {
                      var mk, Gk, Qk;
                      return "string" !== typeof kk ? null : null !== (mk = null === (Gk = HM.exec(kk)) || void 0 === Gk || null === (Qk = Gk.groups) || void 0 === Qk ? void 0 : Qk.base64) && void 0 !== mk ? mk : null
                    }(Qk));
                    var Qk
                  }))
                }(Qk) || (Gk(`Ignoring texture pack skybox ${mk}, whose faces are not all data URLs`, null), !1)
              })))
            }(kk.pack, null === kk.gameSource ? "player" : "customGame", mk))
          })) : Gk(null)
        }));
        return () => {
          hk(), Qk()
        }
      }
    }
    class xM {
      constructor(kk) {
        var mk, Gk, Qk;
        this.host = kk, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Xe = !1, this.wait = null !== (mk = kk.wait) && void 0 !== mk ? mk : (kk, mk) => {
          setTimeout(mk, kk)
        }, this.loader = new Ej({
          loadImage: null !== (Gk = kk.loadImage) && void 0 !== Gk ? Gk : tj,
          tV: null !== (Qk = kk.tV) && void 0 !== Qk ? Qk : Rj.y,
          sendReady: kk => {
            this.queue.push({
              kind: cx.mc.SkyImagesReady,
              payload: kk
            })
          },
          onLoadFailed: (mk, Gk, Qk) => {
            kk.warn(`sky image set ${mk} (${Gk}) didn't load: the last sky stays`, Qk)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Pj.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((kk => {
          this.write(null !== kk && void 0 !== kk ? kk : {})
        }))
      }
      onEvent(kk) {
        this.loader.onEvent(kk)
      }
      drain() {
        if (0 === this.queue.length) return;
        let kk = 0;
        for (; kk < this.queue.length && this.host.writeCmd(this.queue[kk].kind, 0, this.queue[kk].payload);) kk++;
        kk > 0 && this.queue.splice(0, kk)
      }
      dispose() {
        this.Xe = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(kk) {
        if (this.Xe) return;
        const mk = rj(kk);
        if (!(this.written && (Gk = this.written, Qk = mk, Gk.payload.length === Qk.payload.length && Gk.payload.every(((kk, mk) => kk === Qk.payload[mk])) && Gk.sets.length === Qk.sets.length && Gk.sets.every(((kk, mk) => {
            const Gk = Qk.sets[mk];
            return kk.orientation === Gk.orientation && kk.urls.length === Gk.urls.length && kk.urls.every(((kk, mk) => kk === Gk.urls[mk]))
          }))))) {
          var Gk, Qk;
          for (const kk of mk.leftOut) this.host.warn(kk, null);
          this.written = mk, this.loader.reset(mk.sets), this.queue = this.queue.filter((kk => kk.kind !== cx.mc.SkyImagesReady)), this.queue.push({
            kind: cx.mc.SkyTable,
            payload: mk.payload
          })
        }
      }
    }
    const HM = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var JM = Gk(3881);

    function dM(kk, mk) {
      return 1e3 / kk >= .85 * mk
    }

    function ZM(kk) {
      return null !== kk && kk >= 48
    }

    function jM(kk) {
      return 1e3 / (ZM(kk) ? kk : 60)
    }
    const MM = {
      main_saturated: "high_refresh_main_saturated",
      main_partial: "high_refresh_main_partial",
      downstream: "high_refresh_downstream",
      unclear: "high_refresh_unclear"
    };

    function nM(kk, mk) {
      let {
        busyMs: Gk,
        frameMs: Qk
      } = kk;
      if (Gk / mk < .9) return null;
      const hk = Qk - Gk;
      return Gk / Qk >= .85 || hk < 3 ? "main_saturated" : hk < mk + 2 ? "main_partial" : null
    }

    function eM(kk, mk) {
      let {
        busyMs: Gk,
        frameMs: Qk
      } = kk;
      return Gk / mk <= .6 || Qk - Gk >= mk + 6 ? "downstream" : "unclear"
    }

    function XM(kk) {
      let {
        frameMs: mk,
        refreshHz: Gk,
        windowRefreshHz: Qk,
        slowFrames: hk
      } = kk;
      if (null === mk) return "unknown";
      const ck = ZM(Gk);
      if (ck && dM(mk, Gk)) return "cap";
      if (!ck && dM(mk, 48)) return "unknown";
      const xk = jM(Gk);
      var Hk;
      if (ck && Gk > 60 && dM(mk, 60)) return null === hk ? MM.unclear : MM[null !== (Hk = nM(hk, xk)) && void 0 !== Hk ? Hk : eM(hk, xk)];
      if (null === hk) return "unknown";
      const Jk = nM(hk, xk);
      if (null !== Jk) return Jk;
      const dk = ck ? null : null !== Gk && void 0 !== Gk ? Gk : Qk;
      return null !== dk && !ZM(Qk) && dM(mk, dk) ? "throttled" : eM(hk, xk)
    }
    var UM = Gk(1561),
      gM = Gk(1633);
    const lM = {
      perMin: null,
      timeShare: null,
      scriptShare: null
    };
    class pM {
      constructor() {
        var kk, mk;
        this.supported = "undefined" !== typeof PerformanceObserver && null !== (kk = null === (mk = PerformanceObserver.supportedEntryTypes) || void 0 === mk ? void 0 : mk.includes("long-animation-frame")) && void 0 !== kk && kk, this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
      }
      start(kk) {
        this.supported && (this.worst = UM.thisPageLoadSampled ? new gM.f(kk, (kk => {
          let {
            values: mk,
            context: Gk
          } = kk;
          (0, UM.logClientMeasurement)(gM.b, mk, Gk)
        })) : null, this.visibleSinceMs = document.hidden ? null : performance.now(), this.observer = new PerformanceObserver((kk => {
          this.onEntries(kk.getEntries())
        })), this.observer.observe({
          type: "long-animation-frame"
        }), window.addEventListener("visibilitychange", (() => {
          const kk = performance.now();
          var mk;
          document.hidden ? (this.closeVisibleSpan(kk), this.closeWorstFrameWindow(), null === (mk = this.worst) || void 0 === mk || mk.flush()) : this.visibleSinceMs = kk
        }), {
          capture: !0
        }))
      }
      markFrame(kk) {
        this.blockingFromMs = kk, this.blockingMs = 0
      }
      blockingSinceMark() {
        return null === this.observer ? null : (this.onEntries(this.observer.takeRecords()), this.blockingMs)
      }
      snapshotAndReset() {
        const kk = performance.now();
        this.closeVisibleSpan(kk), this.closeWorstFrameWindow();
        const mk = this.supported ? function(kk) {
          const {
            count: mk,
            durationMs: Gk,
            scriptMs: Qk,
            foregroundMs: hk
          } = kk;
          return hk < 5e3 ? lM : {
            perMin: 6e4 * mk / hk,
            timeShare: Math.min(1, Gk / hk),
            scriptShare: Math.min(1, Qk / hk)
          }
        }(this.totals) : lM;
        return this.totals = {
          count: 0,
          durationMs: 0,
          scriptMs: 0,
          foregroundMs: 0
        }, this.visibleSinceMs = document.hidden || null === this.observer ? null : kk, mk
      }
      closeWorstFrameWindow() {
        if (null === this.worst) return;
        const kk = "inGame" === BQ.b.get("gameState");
        this.worst.closeWindow(kk && this.inGameAtLastWorstFrameWindow), this.inGameAtLastWorstFrameWindow = kk
      }
      onEntries(kk) {
        if (!document.hidden)
          for (const Gk of kk) {
            var mk;
            this.totals.count++, this.totals.durationMs += Gk.duration, this.totals.scriptMs += (0, gM.q)(Gk), null === (mk = this.worst) || void 0 === mk || mk.onEntry(Gk), Gk.startTime + Gk.duration > this.blockingFromMs && (this.blockingMs += Gk.blockingDuration)
          }
      }
      closeVisibleSpan(kk) {
        null !== this.visibleSinceMs && (this.totals.foregroundMs += kk - this.visibleSinceMs, this.visibleSinceMs = null)
      }
    }
    const qM = 5e3;
    class CM {
      constructor(kk) {
        this.onProbe = kk, this.stopWorker = null, this.probedVisit = !1, this.workerClockOffsetMs = 0, this.recentFastestMs = [], this.bucketEndsAtMs = -1 / 0
      }
      get probed() {
        return this.probedVisit
      }
      get running() {
        return null !== this.stopWorker
      }
      followVisit(kk) {
        if (this.probedVisit = null !== kk && function(kk) {
            return "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict".indexOf(kk[kk.length - 1]) % 4 === 0
          }(kk) && !(0, oJ.i)(), this.probedVisit && null === this.stopWorker) this.startWorker();
        else if (!this.probedVisit) {
          var mk;
          null === (mk = this.stopWorker) || void 0 === mk || mk.call(this)
        }
      }
      startWorker() {
        let kk;
        const mk = URL.createObjectURL(new Blob(['\nlet timer = 0\nlet intended = 0\nlet echoed = []\nconst schedule = () => {\n\tintended += -Math.log(1 - Math.random()) * 50\n\ttimer = setTimeout(() => {\n\t\tconst now = performance.now()\n\t\tif (now - intended <= 20) {\n\t\t\tpostMessage([now, echoed])\n\t\t\techoed = []\n\t\t} else {\n\t\t\tintended = now\n\t\t}\n\t\tschedule()\n\t}, Math.max(0, intended - performance.now()))\n}\nonmessage = (event) => {\n\tif (typeof event.data === "boolean") {\n\t\tclearTimeout(timer)\n\t\techoed = []\n\t\tif (event.data) {\n\t\t\tintended = performance.now()\n\t\t\tschedule()\n\t\t}\n\t\treturn\n\t}\n\techoed.push(event.data, performance.now() - event.data)\n}\npostMessage(performance.timeOrigin)\n'], {
          type: "text/javascript"
        }));
        try {
          kk = new Worker(mk)
        } catch (hk) {
          return URL.revokeObjectURL(mk), void console.warn("Main-thread busy probe: worker didn't start, so main_busy_share stays null", hk)
        }
        const Gk = () => {
            kk.postMessage(!document.hidden)
          },
          Qk = () => {
            document.removeEventListener("visibilitychange", Gk), kk.terminate(), URL.revokeObjectURL(mk), this.stopWorker === Qk && (this.stopWorker = null)
          };
        this.stopWorker = Qk, kk.onerror = kk => {
          console.warn("Main-thread busy probe: worker failed, so main_busy_share stays null", kk.message), Qk()
        }, kk.onmessage = Gk => {
          if ("number" === typeof Gk.data) return URL.revokeObjectURL(mk), void(this.workerClockOffsetMs = Gk.data - performance.timeOrigin);
          const [Qk, hk] = Gk.data;
          kk.postMessage(Qk);
          for (let kk = 0; kk < hk.length; kk += 2) {
            const mk = hk[kk + 1];
            this.onProbe(hk[kk] + this.workerClockOffsetMs, mk - this.baselineRoundTripMs(mk))
          }
        }, document.addEventListener("visibilitychange", Gk), Gk()
      }
      baselineRoundTripMs(kk) {
        const mk = performance.now();
        if (mk >= this.bucketEndsAtMs) {
          const kk = 6,
            Gk = Math.min(kk, Math.floor((mk - this.bucketEndsAtMs) / qM) + 1);
          for (let mk = 0; mk < Gk; mk++) this.recentFastestMs.push(1 / 0);
          this.recentFastestMs.splice(0, this.recentFastestMs.length - kk), this.bucketEndsAtMs = mk + qM
        }
        const Gk = this.recentFastestMs.length - 1;
        return this.recentFastestMs[Gk] = Math.min(this.recentFastestMs[Gk], kk), Math.min(...this.recentFastestMs)
      }
    }
    const oM = 4096;
    class RM {
      constructor() {
        this.spanEndMs = new Float64Array(oM), this.spanCounted = new Uint8Array(oM), this.spanHead = 0, this.spanCount = 0, this.pending = [], this.spare = [], this.probes = [], this.delaySumMs = 0
      }
      onFrameStart(kk, mk) {
        this.spanCount === oM && (this.spanHead = this.spanHead + 1 & 4095, this.spanCount--);
        const Gk = this.spanHead + this.spanCount & 4095;
        for (this.spanEndMs[Gk] = kk, this.spanCounted[Gk] = mk ? 1 : 0, this.spanCount++; this.spanEndMs[this.spanHead] < kk - 5e3;) this.spanHead = this.spanHead + 1 & 4095, this.spanCount--;
        if (0 === this.pending.length) return;
        const Qk = this.pending;
        this.pending = this.spare, this.spare = Qk;
        for (let hk = 0; hk < Qk.length; hk += 2) this.onProbe(Qk[hk], Qk[hk + 1]);
        Qk.length = 0
      }
      onProbe(kk, mk) {
        const Gk = this.spanCount;
        if (0 === Gk || kk > this.spanEnd(Gk - 1)) return this.pending.push(kk, mk), void(this.pending.length > 400 && this.pending.splice(0, 2));
        let Qk = Gk - 1;
        for (; Qk > 0 && this.spanEnd(Qk - 1) >= kk;) Qk--;
        0 !== Qk && 0 !== this.spanCounted[this.spanHead + Qk & 4095] && (this.probes.push([this.spanEnd(Qk) - this.spanEnd(Qk - 1), mk > 1]), this.delaySumMs += mk)
      }
      spanEnd(kk) {
        return this.spanEndMs[this.spanHead + kk & 4095]
      }
      snapshotAndReset(kk, mk) {
        const {
          probes: Gk
        } = this, Qk = kk && Gk.length >= 50, hk = {
          busyShare: Qk ? PM(Gk) : null,
          meanDelayMs: Qk ? this.delaySumMs / Gk.length : null,
          slowFrames: Qk ? LM(Gk, mk) : null
        };
        return Gk.length = 0, this.delaySumMs = 0, hk
      }
    }

    function PM(kk) {
      return kk.filter((kk => {
        let [, mk] = kk;
        return mk
      })).length / kk.length
    }

    function LM(kk, mk) {
      const Gk = kk.filter((kk => {
          let [Gk] = kk;
          return Gk >= 1.5 * mk
        })),
        Qk = Gk.length >= 20 ? Gk : kk;
      let hk = 0;
      for (const [xk] of Qk) hk += 1 / xk;
      const ck = Qk.length / hk;
      return {
        busyMs: PM(Qk) * ck,
        frameMs: ck
      }
    }
    var iM = Gk(1164);
    const IM = {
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
    class TM {
      constructor(kk) {
        this.minFrameIntervals = kk, this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, this.longAnimationFrameTracker = new pM, this.busyShare = new RM, this.busyProbe = new CM(((kk, mk) => {
          this.busyShare.onProbe(kk, mk)
        })), this.intervalsToSkip = 0, this.gpuSource = null, this.stopFollowingVisits = null
      }
      start(kk, mk) {
        this.gpuSource = kk, this.longAnimationFrameTracker.start(mk), this.busyProbe.followVisit((0, iM.peekVisitSessionId)()), this.stopFollowingVisits = (0, iM.onVisitStarted)((kk => {
          this.busyProbe.followVisit(kk)
        }))
      }
      stop() {
        var kk;
        null === (kk = this.stopFollowingVisits) || void 0 === kk || kk.call(this), this.busyProbe.followVisit(null)
      }
      pC(kk) {
        this.tickMsSum += kk
      }
      onGpuSampleStarted() {
        this.intervalsToSkip = 2
      }
      onFrameStart(kk, mk, Gk) {
        const Qk = null !== mk && 0 === this.intervalsToSkip;
        this.intervalsToSkip = Math.max(0, this.intervalsToSkip - 1), this.busyShare.onFrameStart(kk, Qk), Qk && (this.frameTimeSumMs += mk, this.frameTimeCount++, mk > 50 && (this.framesOver50ms++, mk > 100 && this.framesOver100ms++)), Gk && this.foregroundFrames++
      }
      reset() {
        var kk;
        null === (kk = this.gpuSource) || void 0 === kk || kk.reset()
      }
      snapshotAndReset(kk, mk) {
        var Gk, Qk, hk;
        const ck = this.frameTimeCount >= this.minFrameIntervals,
          xk = ck ? this.frameTimeSumMs / this.frameTimeCount : null,
          Hk = kk => ck && this.frameTimeSumMs >= 5e3 ? 6e4 * kk / this.frameTimeSumMs : null,
          Jk = this.longAnimationFrameTracker.snapshotAndReset(),
          dk = this.busyShare.snapshotAndReset(this.busyProbe.running, jM(kk)),
          Zk = null === (Gk = this.gpuSource) || void 0 === Gk ? void 0 : Gk.snapshotAndReset(),
          jk = {
            frameMs: xk,
            tickMs: ck ? this.tickMsSum / this.foregroundFrames : null,
            frameLimiter: this.busyProbe.probed ? XM({
              frameMs: xk,
              refreshHz: kk,
              windowRefreshHz: mk,
              slowFrames: dk.slowFrames
            }) : null,
            mainBusyShare: dk.busyShare,
            mainProbeDelayMs: dk.meanDelayMs,
            longAnimationFramesPerMin: Jk.perMin,
            longAnimationFrameTimeShare: Jk.timeShare,
            longAnimationFrameScriptShare: Jk.scriptShare,
            framesOver50msPerMin: Hk(this.framesOver50ms),
            framesOver100msPerMin: Hk(this.framesOver100ms),
            gpuPassMs: null !== (Qk = null === Zk || void 0 === Zk ? void 0 : Zk.passMs) && void 0 !== Qk ? Qk : null,
            gpuSubmitToDoneMs: null !== (hk = null === Zk || void 0 === Zk ? void 0 : Zk.submitToDoneMs) && void 0 !== hk ? hk : null
          };
        return this.frameTimeSumMs = 0, this.frameTimeCount = 0, this.framesOver50ms = 0, this.framesOver100ms = 0, this.tickMsSum = 0, this.foregroundFrames = 0, jk
      }
    }
    class vM {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SM;
        this.onChange = kk, this.dropped = !1, this.streak = 0, this.streakStartMs = 0, this.firstFrameMs = -1, this.framesMs = 0
      }
      onInterval(kk, mk) {
        -1 === this.firstFrameMs && (this.firstFrameMs = kk - mk), this.framesMs += mk
      }
      discardWindow() {
        this.firstFrameMs = -1, this.framesMs = 0
      }
      onWindow(kk, mk, Gk, Qk) {
        const {
          firstFrameMs: hk,
          framesMs: ck
        } = this, xk = null === Gk ? null : Gk + .5 * (null !== Qk && void 0 !== Qk ? Qk : 0);
        this.discardWindow(), null === kk || ck < 5e3 || !this.countsTowardChange(kk, mk, xk) ? this.streak = 0 : (0 === this.streak++ && (this.streakStartMs = hk), this.streak < 2 || (this.dropped = !this.dropped, this.streak = 0, this.onChange({
          change: this.dropped ? "refresh_drop_30" : "refresh_recovered",
          atMs: this.streakStartMs
        })))
      }
      countsTowardChange(kk, mk, Gk) {
        return this.dropped ? kk >= 48 : 30 === kk && null !== mk && mk >= 48 && null !== Gk && Gk < 12.5
      }
    }

    function SM(kk) {
      Jk.l.Ij("refreshRateChange", kk)
    }
    class uM {
      constructor() {
        this.paused = null, this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0, this.renderTickStartMs = -1, this.dropNextInterval = !1, this.prevRenderTickBeginMs = -1, this.prevAnimationFrameMs = -1, this.prevAnimationFrameIntervalMs = -1, this.adjacentPairMaxMs = new Float64Array(8192), this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0, this.refreshRateVoteCounts = new Map, this.latchedRefreshHz = null, this.limiterTelemetry = new TM(30), this.refreshDrops = new vM
      }
      get started() {
        return null !== this.paused
      }
      start(kk, mk, Gk) {
        this.paused = kk, this.limiterTelemetry.start(mk, Gk)
      }
      onAnimationFrame(kk) {
        if (this.isSampling()) {
          if (-1 !== this.prevAnimationFrameMs) {
            const mk = kk - this.prevAnimationFrameMs;
            if (mk < 1.5 || mk > 400) return void this.resetAnimationFrameChain(); - 1 !== this.prevAnimationFrameIntervalMs && this.adjacentPairs < 8192 && (this.adjacentPairMaxMs[this.adjacentPairs++] = Math.max(mk, this.prevAnimationFrameIntervalMs)), this.refreshDrops.onInterval(kk, mk), this.prevAnimationFrameIntervalMs = mk
          }
          this.prevAnimationFrameMs = kk
        } else this.discardRefreshWindow()
      }
      onFrameStart(kk) {
        if (!this.isSampling()) return this.limiterTelemetry.onFrameStart(kk, null, !1), void this.resetRenderTickChain();
        const mk = kk - this.prevRenderTickBeginMs;
        if (this.limiterTelemetry.onFrameStart(kk, -1 !== this.prevRenderTickBeginMs && mk <= 400 ? mk : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
          const mk = kk - this.prevRenderTickBeginMs;
          mk >= 1.5 && mk <= 400 && (this.frameIntervalSumMs += mk, this.frameIntervalSumSqMs += mk * mk, this.frameIntervalCount++)
        }
        this.dropNextInterval = !1, this.prevRenderTickBeginMs = kk, this.renderTickStartMs = kk
      }
      onFrameEnd(kk) {
        this.onFrameCpu(kk - this.renderTickStartMs)
      }
      onFrameCpu(kk) {
        document.hidden || this.renderTickStartMs < 0 ? this.renderTickStartMs = -1 : (this.renderTickStartMs = -1, kk >= 0 && kk < 100 ? (this.cpuFrameMsSum += kk, this.cpuFrameMsCount++) : kk >= 100 && (this.dropNextInterval = !0))
      }
      onGpuSampleStarted() {
        this.limiterTelemetry.onGpuSampleStarted()
      }
      pC(kk) {
        this.isSampling() && this.limiterTelemetry.pC(kk)
      }
      onVisibilityChange() {
        this.resetRenderTickChain(), this.discardRefreshWindow()
      }
      snapshotAndReset() {
        var kk;
        const mk = this.cpuFrameMsCount > 0 ? this.cpuFrameMsSum / this.cpuFrameMsCount : null;
        this.cpuFrameMsSum = 0, this.cpuFrameMsCount = 0;
        let Gk = null;
        this.isSampling() || this.discardRefreshWindow(), this.adjacentPairs >= 30 && (Gk = function(kk) {
          const mk = Math.max(3, Math.floor(.1 * (kk.length - 1))),
            Gk = DM(1e3 / kk[mk]),
            Qk = function(kk) {
              const mk = 3,
                Gk = 1.1 * kk[mk];
              let Qk = mk + 1;
              for (; Qk < kk.length && kk[Qk] <= Gk;) Qk++;
              return kk[mk + Math.floor((Qk - 1 - mk) / 2)]
            }(kk),
            hk = DM(1e3 / Qk);
          if (hk <= Gk) return Gk;
          const ck = kk.every((kk => Number.isInteger(kk)));
          return function(kk, mk) {
            const Gk = Math.max(.1 * mk, 1);
            let Qk = 0;
            for (const hk of kk) {
              const kk = Math.max(1, Math.round(hk / mk));
              Math.abs(hk - kk * mk) <= Gk && Qk++
            }
            return Qk / kk.length
          }(kk, ck ? 1e3 / hk : Qk) >= .9 ? hk : Gk
        }(this.adjacentPairMaxMs.subarray(0, this.adjacentPairs).sort()));
        let Qk = null,
          hk = null;
        if (this.frameIntervalCount >= 30 && (Qk = this.frameIntervalSumMs / this.frameIntervalCount, Qk > 0)) {
          const kk = Qk * Qk,
            mk = Math.max(0, this.frameIntervalSumSqMs / this.frameIntervalCount - kk);
          hk = Math.sqrt(mk) / Qk
        }
        var ck;
        null !== Gk && this.refreshRateVoteCounts.set(Gk, (null !== (ck = this.refreshRateVoteCounts.get(Gk)) && void 0 !== ck ? ck : 0) + 1);
        this.latchedRefreshHz = this.computeHighestConfirmedRefreshHz();
        const xk = null === Gk ? null : this.latchedRefreshHz;
        let Hk = null;
        if (null !== xk && null !== Qk && null !== mk) {
          1e3 / Qk < .85 * xk && (Hk = Math.min(1, Math.max(0, mk / Qk)))
        }
        this.adjacentPairs = 0, this.frameIntervalSumMs = 0, this.frameIntervalSumSqMs = 0, this.frameIntervalCount = 0;
        const Jk = this.limiterTelemetry.snapshotAndReset(null !== (kk = this.latchedRefreshHz) && void 0 !== kk ? kk : this.provisionalRefreshHz(), Gk);
        return this.refreshDrops.onWindow(Gk, this.latchedRefreshHz, mk, Jk.tickMs), {
          cpuFrameMs: mk,
          refreshHz: xk,
          cpuBottleneck: Hk,
          frameIntervalCv: hk,
          ...Jk
        }
      }
      provisionalRefreshHz() {
        let kk = null,
          mk = 2;
        for (const [Gk, Qk] of this.refreshRateVoteCounts) Qk > mk && (kk = Gk, mk = Qk);
        return kk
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
        let kk = 0;
        for (const Gk of this.refreshRateVoteCounts.values()) kk += Gk;
        if (kk < 20) return this.latchedRefreshHz;
        let mk = this.latchedRefreshHz;
        for (const [Gk, Qk] of this.refreshRateVoteCounts) {
          Qk >= 5 && Qk >= .05 * kk && (null === mk || Gk > mk) && (mk = Gk)
        }
        return mk
      }
    }

    function DM(kk) {
      let mk = JM.c[0],
        Gk = Math.abs(kk - mk);
      for (const Qk of JM.c) {
        const hk = Math.abs(kk - Qk);
        hk < Gk && (mk = Qk, Gk = hk)
      }
      return mk
    }
    var aM = Gk(5812),
      wM = Gk(5828),
      EM = Gk(1731);
    class YM {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, MJ.p)(Dx.I, (kk => {
          this.onReply((0, jJ.d)(Dx.I, kk), performance.now())
        }))
      }
      onFrame(kk, mk) {
        null === this.id ? this.id = kk : kk !== this.id && (this.id = kk, this.sentMs = document.hidden ? null : mk)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(kk, mk) {
        kk === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(mk - this.sentMs), (0, EM.i)(this.roundTripMs, mk), this.sentMs = null)
      }
      take() {
        const kk = this.roundTripMs;
        return this.roundTripMs = null, kk
      }
      stop() {
        this.stopReplies()
      }
    }
    class OM {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(kk, mk, Gk, Qk) {
        const hk = kk - this.sampled >>> 0,
          ck = mk - this.timed >>> 0,
          xk = Gk - this.frameUs >>> 0,
          Hk = this.primed;
        return this.sampled = kk, this.timed = mk, this.frameUs = Gk, this.primed = !0, !(!Hk || hk > 64 || ck > 64) && (Qk && xk <= 1e6 * ck && (this.windowTimed += ck, this.windowUs += xk), Qk && hk > 0)
      }
      reset() {}
      snapshotAndReset() {
        const kk = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: kk,
          submitToDoneMs: null
        }
      }
    }
    const KM = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class bM {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(kk, mk) {
        const Gk = Math.min(4096, this.count + mk);
        this.samples.fill(kk, this.count, Gk), this.count = Gk
      }
      clear() {
        this.count = 0
      }
      take() {
        const kk = this.count;
        if (this.count = 0, kk < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const mk = this.samples.subarray(0, kk).sort(),
          Gk = Gk => mk[Math.min(kk - 1, Math.floor(Gk * kk))];
        return {
          lagP50Ms: Gk(.5),
          lagP90Ms: Gk(.9)
        }
      }
    }
    class tM {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(kk) {
        "held" === kk ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const kk = this.held + this.drawn,
          mk = kk >= 60 ? this.held / kk : null;
        return this.clear(), mk
      }
    }
    class BM {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new bM, this.frames = new tM
      }
      onFrame(kk, mk, Gk) {
        const Qk = kk.headerWord(cx.R.Pacing),
          hk = kk.headerWord(cx.R.PacingLagUs),
          ck = (Qk >>> cx.hb.LagsShift) - (this.word >>> cx.hb.LagsShift) & cx.hb.CountMask,
          xk = ck > 0 ? (hk - this.lagUs >>> 0) / ck / 1e3 : 0,
          Hk = this.primed && ck <= 64 && xk <= 6e4;
        this.word = Qk, this.lagUs = hk, this.primed = !0, mk && this.atDefault() && (Hk && ck > 0 && this.lags.add(xk, ck), "paced" === Gk ? this.frames.add("held") : "drawn" === Gk && this.frames.add("drawn"))
      }
      onPeekHeld(kk) {
        kk && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & cx.hb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(kk) {
        return kk ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), KM)
      }
    }
    var NM = Gk(54220);
    const WM = {
      busyness: null,
      tasksPerMin: null,
      keptPerMin: null,
      replacedPerMin: null
    };
    class VM {
      constructor(kk) {
        this.source = kk, this.now = {
          results: 0,
          workerMs: 0,
          Sj: 0,
          replaced: 0
        }, this.before = {
          results: 0,
          workerMs: 0,
          Sj: 0,
          replaced: 0
        }, this.beforeMs = -1, this.generated = !1
      }
      snapshot(kk, mk) {
        if (!this.source(this.now)) return this.beforeMs = -1, WM;
        const {
          now: Gk,
          before: Qk
        } = this, hk = kk - this.beforeMs, ck = this.beforeMs < 0;
        if (this.before = Gk, this.now = Qk, this.beforeMs = kk, this.generated ||= Gk.results > 0, ck || hk <= 0 || !mk || !this.generated) return WM;
        const xk = kk => 6e4 * kk / hk,
          Hk = (0, NM.b)(Gk.Sj, Qk.Sj),
          Jk = (0, NM.b)(Gk.replaced, Qk.replaced),
          dk = Hk + Jk > 0;
        return {
          busyness: Math.min(1, (0, NM.b)(Gk.workerMs, Qk.workerMs) / hk),
          tasksPerMin: xk((0, NM.b)(Gk.results, Qk.results)),
          keptPerMin: dk ? xk(Hk) : null,
          replacedPerMin: dk ? xk(Jk) : null
        }
      }
    }
    var zM = Gk(44169);
    class AM {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
        this.tracker = kk, this.stalled = mk, this.lastBlockingLinkRead = Gk, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new zM.d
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
      drawn(kk) {
        this.endGap(kk, !0)
      }
      unloading() {
        this.endGap(performance.now(), !1), this.reset()
      }
      paused(kk) {
        this.lastDrawnMs >= 0 && this.endGap(kk, !0, !1), this.reset()
      }
      endGap(kk, mk) {
        if ((!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !this.tracker.isSampling()) return void this.reset();
        const Gk = this.tracker.limiterTelemetry.longAnimationFrameTracker,
          Qk = this.lastDrawnMs < 0 ? 0 : kk - this.lastDrawnMs;
        this.lastDrawnMs = kk, mk && this.firstDrawnMs < 0 && (this.firstDrawnMs = kk);
        const hk = !this.stallPending && Qk > 5e3,
          ck = this.firstDrawnMs >= 0 && kk - this.firstDrawnMs <= 3e4,
          xk = hk ? this.gap.words(mk, kk, this.lastBlockingLinkRead(kk), ck) : "",
          Hk = hk ? this.gap.seenTimers(kk) : null;
        this.gap.restart(kk), this.stallPending || (null !== Hk ? (this.stallPending = !0, setTimeout((() => {
          this.stallPending = !1, this.stalled(Qk, Gk.blockingSinceMark(), xk, Hk)
        }), 0)) : Gk.markFrame(kk))
      }
      stop() {
        this.gap.stop()
      }
    }
    var yM = Gk(54224);
    class FM {
      constructor() {
        this.steps = [], this.cancel = null, this.waitingSinceMs = 0, this.onIdle = kk => {
          this.cancel = null;
          const mk = !0 === kk.didTimeout || performance.now() - this.waitingSinceMs >= 500;
          let Gk = !1;
          for (; this.steps.length > 0 && (kk.timeRemaining() >= 4 || !Gk && mk) && (this.runStep(), Gk = !0, (0, Gh.e)()););
          Gk && (this.waitingSinceMs = performance.now()), this.schedule()
        }
      }
      start(kk) {
        this.drain(), this.steps = kk, this.waitingSinceMs = performance.now(), this.schedule()
      }
      drain() {
        this.unschedule();
        try {
          for (; this.steps.length > 0;) this.runStep()
        } catch (kk) {
          queueMicrotask((() => {
            throw kk
          }))
        }
      }
      runStep() {
        const kk = this.steps,
          mk = kk.shift();
        if (void 0 !== mk) try {
          mk() || this.steps !== kk || kk.unshift(mk)
        } catch (Gk) {
          throw this.steps = [], Gk
        }
      }
      schedule() {
        if (this.steps.length > 0 && null === this.cancel) {
          let kk = !1;
          const mk = Math.max(1, 500 - (performance.now() - this.waitingSinceMs)),
            Gk = (0, Gh.h)((mk => {
              kk = !0, this.onIdle(mk)
            }), {
              timeoutMs: mk
            });
          kk || (this.cancel = Gk)
        }
      }
      unschedule() {
        var kk;
        null === (kk = this.cancel) || void 0 === kk || kk.call(this), this.cancel = null
      }
    }
    var fM = Gk(2113),
      rM = Gk(990),
      sM = Gk(7777),
      kn = Gk(44338);
    const mn = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class Gn {
      constructor(kk) {
        this.deps = kk, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = kk.startedHiddenAtMs, this.hiddenFromStart = kk.startedHiddenAtMs >= 0
      }
      visibilityChanged(kk, mk) {
        if (kk) return this.end(mk, !0), this.hiddenAtMs = mk, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const Gk = mk - this.hiddenAtMs,
          Qk = this.hiddenFromStart,
          hk = Qk ? kn.i : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(mk);
        const ck = this.deps.menuOpen(),
          xk = ck && !this.menuSeen;
        this.menuSeen ||= ck, !this.deps.sampled || Gk < 1e3 || this.sent >= 5 || (this.show = {
          showMs: mk,
          hiddenMs: Gk,
          showIndex: this.shows,
          hideCause: hk,
          startedHidden: Qk,
          menuOpen: ck,
          firstMenuShow: xk,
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
      animationFrame(kk) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const mk = this.show;
        if (null !== mk) {
          if (mk.firstRafMs < 0) mk.firstRafMs = kk;
          else {
            const Gk = kk - mk.lastRafMs;
            mk.firstGapMs < 0 && (mk.firstGapMs = Gk), mk.longestGapMs = Math.max(mk.longestGapMs, Gk)
          }
          mk.lastRafMs = kk, kk - mk.showMs >= 2e3 && this.end(kk, !1)
        }
      }
      frameRan(kk, mk) {
        const Gk = this.show;
        null !== Gk && ("skipped" === mk ? Gk.frameSkipped = !0 : (0, sM.e)(mk) && Gk.coreRenderUs < 0 && (Gk.coreRenderUs = kk.headerWord(cx.R.RenderUs)))
      }
      stop() {
        var kk, mk;
        null === (kk = this.show) || void 0 === kk || null === (mk = kk.longFrames) || void 0 === mk || mk.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(kk, mk) {
        const Gk = this.show;
        if (null === Gk) return;
        this.show = null, this.sent++;
        const Qk = {
          hidden_ms: Math.round(Gk.hiddenMs),
          window_ms: Math.round(kk - Gk.showMs),
          show_index: Gk.showIndex
        };
        Number.isNaN(Gk.hideCause.blurToHideMs) || (Qk.blur_to_hide_ms = Math.round(Gk.hideCause.blurToHideMs)), Number.isNaN(Gk.hideCause.lockLossToHideMs) || (Qk.lock_loss_to_hide_ms = Math.round(Gk.hideCause.lockLossToHideMs)), Gk.firstRafMs >= 0 && (Qk.show_to_first_raf_ms = Math.round(Math.max(0, Gk.firstRafMs - Gk.showMs))), Gk.firstGapMs >= 0 && (Qk.first_gap_ms = Math.round(Gk.firstGapMs), Qk.longest_gap_2s_ms = Math.round(Gk.longestGapMs)), null !== Gk.longFrames && (Qk.loaf_blocking_2s_ms = Math.round(Gk.longFrames.blockingBetween(Gk.showMs, Math.min(kk, Gk.showMs + 2e3))), Gk.longFrames.stop()), Gk.coreRenderUs >= 0 && (Qk.core_render_us = Gk.coreRenderUs), this.deps.send({
          values: Qk,
          context: {
            client: "wasm",
            renderer: mn[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== Gk.lossesAtShow),
            frame_skipped: String(Gk.frameSkipped),
            menu_open_at_show: String(Gk.menuOpen),
            first_menu_show_this_page: String(Gk.firstMenuShow),
            in_game: String(Gk.inGame),
            rehid: String(mk),
            started_hidden: String(Gk.startedHidden),
            hide_reason: Gk.hideCause.reason
          }
        })
      }
    }

    function Qn() {
      var kk, mk;
      if ("undefined" === typeof PerformanceObserver || null === (kk = null === (mk = PerformanceObserver.supportedEntryTypes) || void 0 === mk ? void 0 : mk.includes("long-animation-frame")) || void 0 === kk || !kk) return null;
      const Gk = [],
        Qk = kk => {
          Gk.push(...kk)
        },
        hk = new PerformanceObserver((kk => {
          Qk(kk.getEntries())
        }));
      return hk.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(kk, mk) {
          Qk(hk.takeRecords());
          let ck = 0;
          for (const Qk of Gk) Qk.startTime + Qk.duration > kk && Qk.startTime < mk && (ck += Qk.blockingDuration);
          return ck
        },
        stop() {
          hk.disconnect()
        }
      }
    }
    var hn = Gk(39032),
      cn = Gk(44155);
    var xn = Gk(6038),
      Hn = Gk(3876),
      Jn = Gk(818),
      dn = Gk(898),
      Zn = Gk(939),
      jn = Gk(948),
      Mn = Gk(6810),
      nn = Gk(6782),
      en = Gk(780),
      Xn = Gk(5885),
      Un = Gk(7279),
      gn = Gk(42072),
      pn = Gk(5823),
      qn = Gk(41889),
      Cn = Gk(41830),
      Rn = Gk(39030);
    const Pn = {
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
    class Ln {
      constructor(kk) {
        this.update = kk, this.data = {}, this.fields = (In ??= (0, Hn.g)(), In), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Mn.d)({
          refreshHz: kk.frame.refreshHz,
          msaa: kk.shell.msaa(),
          autoMsaaOff: (0, Rn.e)()
        })
      }
      step(kk) {
        const mk = Math.min(this.fields.length, this.next + kk);
        for (; this.next < mk; this.next++) {
          const kk = this.fields[this.next].name;
          this.data[kk] = Tn(kk, this.update, this.deviceLabels)
        }
        return this.next === this.fields.length
      }
    }
    let In = null;

    function Tn(kk, mk, Gk) {
      var Qk, hk, ck, xk, Hk;
      const {
        shell: Jk,
        frame: dk,
        pacing: Zk,
        fps: jk,
        initialFps: Mk,
        lightFailures: nk,
        colyseusPing: ek,
        page: Xk,
        spotDrawn: Uk,
        worn: gk,
        worldgen: lk
      } = mk, {
        canvas: pk
      } = Jk;
      let qk;
      if ((0, Jn.Tb)(kk)) qk = (0, aM.d)(kk);
      else if ((0, aM.h)(kk)) qk = Xk[kk];
      else if ((0, Mn.h)(kk)) qk = Gk[kk];
      else switch (kk) {
        case "fps":
          qk = jk;
          break;
        case "yJ":
          qk = Mk;
          break;
        case "kd":
          qk = (0, zj.D)((0, cn.g)().n);
          break;
        case "Gd":
          qk = Math.max(pk.width, pk.height);
          break;
        case "Qd":
          qk = Math.min(pk.width, pk.height);
          break;
        case "hd":
          qk = navigator.hardwareConcurrency || null;
          break;
        case "xd":
          qk = (0, lJ.getWebGpuSupported)();
          break;
        case "Hd":
          qk = null === Jk.fallbackReason ? null : Pn[Jk.fallbackReason];
          break;
        case "Jd":
          qk = dk.cpuFrameMs;
          break;
        case "dd":
          qk = dk.refreshHz;
          break;
        case "Zd":
          qk = dk.cpuBottleneck;
          break;
        case "jd":
          qk = dk.frameIntervalCv;
          break;
        case "Md":
          qk = dk.frameMs;
          break;
        case "nd":
          qk = dk.tickMs;
          break;
        case "pd":
          qk = dk.mainBusyShare;
          break;
        case "qd":
          qk = dk.mainProbeDelayMs;
          break;
        case "ed":
          qk = dk.longAnimationFramesPerMin;
          break;
        case "Xd":
          qk = dk.longAnimationFrameTimeShare;
          break;
        case "Ud":
          qk = dk.longAnimationFrameScriptShare;
          break;
        case "gd":
          qk = dk.framesOver50msPerMin;
          break;
        case "ld":
          qk = dk.framesOver100msPerMin;
          break;
        case "Cd":
          qk = dk.gpuPassMs;
          break;
        case "od":
          qk = dk.gpuSubmitToDoneMs;
          break;
        case "Rd":
          qk = Zk.lagP50Ms;
          break;
        case "Pd":
          qk = Zk.lagP90Ms;
          break;
        case "Ld":
          qk = Zk.heldShare;
          break;
        case "bd":
          qk = (0, JM.f)(nk);
          break;
        case "sJ":
          qk = ek;
          break;
        case "Id":
        case "Td":
        case "vd":
        case "Sd":
        case "ud":
        case "Dd":
        case "wd":
        case "Ed":
        case "Yd":
        case "Od":
        case "Kd":
        case "zd":
        case "Ad":
          qk = null;
          break;
        case "Bd":
          qk = lk.busyness;
          break;
        case "Nd":
          qk = lk.tasksPerMin;
          break;
        case "Wd":
          qk = lk.keptPerMin;
          break;
        case "Vd":
          qk = lk.replacedPerMin;
          break;
        case "yd":
          qk = gk.wearers;
          break;
        case "nZ":
          qk = (0, lJ.getPlatformType)();
          break;
        case "eZ":
          qk = (0, lJ.getGpuVendor)();
          break;
        case "XZ":
          qk = qn.e[Jk.backend];
          break;
        case "UZ":
          qk = (0, en.b)();
          break;
        case "gZ":
          qk = (0, lJ.getOperatingSystem)();
          break;
        case "lZ":
          qk = (0, lJ.getTrafficSource)();
          break;
        case "pZ":
          qk = null !== (Qk = BQ.b.get("gameEntrySource")) && void 0 !== Qk ? Qk : dn.l;
          break;
        case "qZ":
          qk = null !== (hk = dk.frameLimiter) && void 0 !== hk ? hk : dn.l;
          break;
        case "CZ":
          qk = (0, Zn.i)();
          break;
        case "oZ":
          qk = null !== (ck = (0, jn.g)()) && void 0 !== ck ? ck : dn.l;
          break;
        case "RZ":
          qk = (0, Zn.d)(pk.width, pk.height);
          break;
        case "PZ":
          qk = (0, Hn.j)(-(new Date).getTimezoneOffset());
          break;
        case "DZ":
          qk = null !== (xk = Jk.fallbackReason) && void 0 !== xk ? xk : dn.l;
          break;
        case "EZ":
          qk = "ready";
          break;
        case "YZ":
          qk = (0, lJ.getSoftwareRenderer)();
          break;
        case "iZ":
          qk = (0, Xn.c)();
          break;
        case "IZ":
          qk = (0, Un.e)().replayState;
          break;
        case "TZ":
          qk = (0, Un.e)().replaySelection;
          break;
        case "vZ":
          qk = null !== Jk.shaderPackReach() ? "true" : "false";
          break;
        case "SZ":
          qk = gn.shaderPackPage.presetLabel(null !== Jk.shaderPackReach());
          break;
        case "uZ": {
          const kk = Jk.shaderPackImpl();
          qk = null === kk ? "none" : (0, Cn.l)(kk, Uk);
          break
        }
        case "OZ":
          qk = null !== (Hk = Jk.shaderPackReach()) && void 0 !== Hk && Hk.sceneDepth ? "true" : "false";
          break;
        case "KZ": {
          const kk = Jk.shaderPackReach();
          qk = null !== kk && void 0 !== kk && kk.sunShadow ? "all" : null !== kk && void 0 !== kk && kk.airShadow ? "air" : "none";
          break
        }
        case "bZ":
          qk = (0, pn.d)();
          break;
        case "tZ":
          qk = rM.J;
          break;
        case "yZ":
          qk = (0, aM.i)();
          break;
        case "FZ":
          qk = nn.c;
          break;
        case "fZ":
          qk = gk.shownBand;
          break;
        case "rZ":
          qk = gk.nearBand;
          break;
        case "LZ": {
          const kk = Jk.wW();
          qk = null === kk ? dn.l : String(kk);
          break
        }
        case "aZ":
        case "wZ":
          qk = dn.l;
          break;
        default:
          throw new Error(`Unhandled field name: ${kk}`)
      }
      if (void 0 === qk) throw new Error(`Metric ${kk} has no value`);
      return qk
    }

    function vn(kk) {
      return new Sn(kk)
    }
    class Sn {
      constructor(kk) {
        var mk, Qk, hk;
        this.shell = kk, this.tracker = new uM, this.gpu = new OM, this.pacing = new BM, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new FM, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new YM, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new AM(this.tracker, ((kk, mk, Gk, Qk) => {
          this.shell.mainStalled(kk, mk, Gk, Qk)
        }), (kk => this.shell.zW(kk))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = kk => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, kk.timeStamp), document.hidden && (this.ranSinceFlush = !1, this.sending.drain(), this.shell.sendWrittenCmds())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.onPageHide = () => {
          this.sending.drain()
        }, this.showFrames = function(kk) {
          const mk = UM.thisPageLoadSampled;
          let Gk = 0;
          mk && "webgpu" !== kk.backend && kk.canvas.addEventListener("webglcontextlost", (() => {
            Gk++
          }));
          const Qk = new kn.e,
            hk = new Gn({
              sampled: mk,
              backend: kk.backend,
              menuOpen: fM.p,
              inGame: () => kk.inGame(),
              renderLosses: () => Gk + rM.M.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: Qn,
              hideCauses: Qk,
              send: kk => {
                let {
                  values: mk,
                  context: Gk
                } = kk;
                (0, UM.logClientMeasurement)("tab_show_frames", mk, Gk)
              }
            });
          return mk && Qk.listen(), hk
        }(kk), this.worldgen = new VM(kk.readWorldgenCounts), (0, hn.c)(kk.backend, kk.canvas, kk.adapterVendor), this.tracker.start((() => !kk.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("pagehide", this.onPageHide, {
          capture: !0
        }), mk = "wasm", Qk = () => {
          const {
            n: mk,
            sampleCount: Gk
          } = (0, cn.g)();
          return `${kk.backend}, quality steps aim at up to ${xn.e.target.maxFps} fps, pixel n ${mk}, msaa ${Gk}`
        }, hk = mk => {
          mk.setLoadCounts(kk.readLoadCounts), this.frameDebug = mk
        }, (0, lh.u)("frame") && Gk.e(44).then((() => Gk(65352))).then((kk => {
          let {
            startFrameDebug: Gk
          } = kk;
          hk(Gk(mk, Qk()))
        }), (kk => {
          console.error("[debug:frame] the frame topic didn't load", kk)
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(kk) {
        var mk;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(kk), this.tracker.onAnimationFrame(kk), null === (mk = this.frameDebug) || void 0 === mk || mk.animationFrame()
      }
      sendsWent(kk, mk, Gk) {
        this.ping.onFrame(kk.headerWord(cx.R.PingSent), mk), this.sendsStartMs = mk, this.sendsEndMs = Gk
      }
      frameRan(kk, mk, Gk, Qk) {
        var hk;
        this.ping.onFrame(kk.headerWord(cx.R.PingSent), Gk);
        const ck = this.tracker;
        this.pacing.onFrame(kk, ck.isSampling(), Qk);
        const xk = kk.headerWord(cx.R.TickUs) / 1e3 + (0, Xx.Q)();
        var Hk;
        (ck.pC(xk), this.showFrames.frameRan(kk, Qk), null === (hk = this.frameDebug) || void 0 === hk || hk.wasmFrame(kk, mk, Gk, Qk, ck.isSampling(), xk), null !== this.game) && (null === (Hk = this.frameDebug) || void 0 === Hk || Hk.inGame());
        const Jk = this.sendsStartMs >= mk ? this.sendsEndMs - this.sendsStartMs : 0,
          dk = Math.max(0, Gk - mk - xk - Jk);
        if ("drawn" !== Qk) return void("paced" === Qk ? (this.pacedCpuMs += dk, this.mainStall.paced()) : "skipped" === Qk && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(mk), ck.onFrameStart(mk);
        this.gpu.onFrame(kk.headerWord(cx.R.GpuSampled), kk.headerWord(cx.R.GpuTimed), kk.headerWord(cx.R.GpuFrameUs), ck.isSampling()) && ck.onGpuSampleStarted(), ck.onFrameCpu(dk + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(mk)
      }
      framePaced() {
        var kk;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (kk = this.frameDebug) || void 0 === kk || kk.wasmPeekPaced(this.tracker.isSampling())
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
        const kk = this.shell.joinedGame();
        if (kk !== this.game) {
          const Gk = null === this.game;
          var mk;
          if (this.game = kk, null !== kk) null === (mk = this.frameDebug) || void 0 === mk || mk.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Gk ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== kk
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(kk) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = kk
        }
        this.fpsFrames++;
        const mk = kk - this.fpsSpanStartMs;
        if (!(mk < wM.e)) {
          if (!document.hidden) {
            const Gk = 1e3 * this.fpsFrames / mk;
            this.firstSpanFps ??= Gk, this.initialFps = this.firstSpanFps, this.fpsOverTime = Gk, (0, EM.g)(Gk, kk)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = kk
        }
      }
      flush() {
        this.sending.drain();
        const kk = this.followGame(),
          {
            cpuFrameMs: mk,
            refreshHz: Gk,
            cpuBottleneck: Qk,
            frameIntervalCv: hk,
            ...ck
          } = this.tracker.snapshotAndReset(),
          xk = this.shell.inGame(),
          Hk = xk && this.inGameAtLastFlush,
          Jk = Hk ? ck : function(kk) {
            let {
              frameLimiter: mk
            } = kk;
            return {
              ...IM,
              frameLimiter: null === mk ? null : "unknown"
            }
          }(ck),
          dk = this.pacing.snapshotAndReset(Hk),
          Zk = (0, yM.i)();
        this.inGameAtLastFlush = xk;
        const jk = this.shell.canSend(),
          Mk = this.worldgen.snapshot(performance.now(), this.ranSinceFlush && jk);
        this.ranSinceFlush = !document.hidden && jk, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const nk = this.shell.shaderPackSpotFrames(),
          ek = this.spotFramesAtLastFlush,
          Xk = null !== nk && null !== ek && nk !== ek && nk > 0;
        if (this.spotFramesAtLastFlush = nk, !kk || !jk) return;
        const Uk = performance.now(),
          gk = (0, aM.x)((0, aM.t)(Uk), this.unsentPage),
          pk = new Ln({
            shell: this.shell,
            frame: {
              cpuFrameMs: mk,
              refreshHz: Gk,
              cpuBottleneck: Qk,
              frameIntervalCv: hk,
              ...Jk
            },
            pacing: dk,
            fps: this.fpsOverTime,
            initialFps: this.initialFps,
            lightFailures: this.pendingLightFailures,
            colyseusPing: this.ping.take(),
            page: gk,
            spotDrawn: Xk,
            worn: Zk,
            worldgen: Mk
          }),
          qk = this.game;
        let Ck = null,
          Rk = !1;
        this.sending.start([() => pk.step(40), () => (Ck = function(kk) {
          const mk = (0, iG.h)((0, cc.g)(kk)),
            Gk = new Uint8Array(lk.Qd.BYTES + mk.length);
          return new DataView(Gk.buffer).setUint16(0, cc.b.AnalyticsUpdate, !0), Gk.set(mk, lk.Qd.BYTES), Gk
        }(pk.data), !0), () => (Rk = null !== Ck && this.send(qk, gk, Ck), !0), () => (Rk && (0, aM.p)(pk.data, "wasm", Uk), !0)]), document.hidden && this.sending.drain()
      }
      send(kk, mk, Gk) {
        return this.shell.joinedGame() === kk && this.shell.canSend() ? function(kk, mk, Gk) {
          return (0, Qc.c)(), kk(lk.k.Send, mk, Gk)
        }(this.shell.writeCmd, Uk.Jd, Gk) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, JM.d), !0) : (this.unsentPage = mk, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"), !1) : (this.unsentPage = mk, !1)
      }
    }
    var un = Gk(60),
      Dn = Gk(1830),
      an = Gk(1858),
      wn = Gk(1183),
      En = Gk(822),
      Yn = Gk(42333),
      On = Gk(7637);
    const Kn = new Set(["forward", "backward", "left", "right"].flatMap((kk => un.m[kk]))),
      bn = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class tn {
      constructor(kk) {
        this.deps = kk, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(kk, mk, Gk) {
        const Qk = Bn(kk, mk);
        !this.reported && null !== Qk && this.deps.inTouchLayout() && (this.held.add(Qk), this.keys.add(`${kk||"none"}/${mk}`), this.since ??= Gk)
      }
      keyUp(kk, mk) {
        const Gk = Bn(kk, mk);
        null !== Gk && this.held.delete(Gk), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(kk) {
        if (this.reported || null === this.since) return;
        const mk = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === mk) return void this.releaseAll();
        if (kk - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, mk)), this.padInHold ||= this.deps.padActive(), kk - this.since < 1500) return;
        const Gk = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, Gk || this.stillHolds++, (Gk || this.stillHolds >= 3) && (this.reported = !0, this.deps.Ej({
          moved: Gk,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (Gk ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function Bn(kk, mk) {
      if ("" !== kk) return Kn.has(kk) ? kk : null;
      const Gk = mk.toLowerCase();
      return bn.has(Gk) ? Gk : null
    }

    function Nn() {
      const kk = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((kk => kk ? [kk.id.slice(0, 60)] : []));
      return kk.length > 0 ? kk.join(" | ") : "none"
    }

    function Wn(kk) {
      const mk = kk.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, UM.logClientLineFromEveryPage)(mk, {
        ...(0, wn.b)(),
        client: "wasm",
        keys: kk.keys.slice(0, 120),
        holds: String(kk.holds),
        max_speed: kk.maxSpeed.toFixed(2),
        active_device: BQ.b.get("activeInputDevice"),
        pads: Nn().slice(0, 160),
        pad_holds: String(kk.padHolds),
        focused: String(document.hasFocus()),
        site: En.siteUsed,
        mobile: String((0, lJ.isMobile)()),
        UZ: (0, en.b)(),
        android: String((0, an.c)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, an.f)(navigator.userAgent))
      })
    }

    function Vn(kk) {
      const mk = new tn({
        speed: () => function(kk) {
          if (null === kk || void 0 === kk || !kk.isCoreRunning || !kk.localPlayerAlive()) return null;
          const mk = kk.api.apiView;
          return Math.hypot(lk.r.localVel(mk, 0, 0), lk.r.localVel(mk, 0, 2))
        }(kk()),
        inTouchLayout: () => BQ.b.get("isTouchScreen") && "inGame" === BQ.b.get("gameState") && !(0, fM.p)(),
        joystickPushed: Yn.h,
        padActive: Dn.j,
        Ej: Wn
      });
      let Gk = 0;
      const Qk = () => {
          window.clearInterval(Gk), Gk = 0
        },
        hk = kk => {
          kk.repeat || (0, On.f)(kk.target) || (mk.keyDown(kk.code, kk.key, performance.now()), mk.timing && 0 === Gk && (Gk = window.setInterval((() => {
            mk.sample(performance.now()), mk.done ? Hk() : mk.timing || Qk()
          }), 100)))
        },
        ck = kk => {
          mk.keyUp(kk.code, kk.key)
        },
        xk = () => {
          mk.releaseAll()
        };
      window.addEventListener("keydown", hk, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", ck, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", xk);
      const Hk = () => {
        Qk(), window.removeEventListener("keydown", hk, {
          capture: !0
        }), window.removeEventListener("keyup", ck, {
          capture: !0
        }), window.removeEventListener("blur", xk)
      };
      return Hk
    }
    var zn = Gk(9792);
    const An = (0, QQ.h)("Noticeboard"),
      yn = (0, QQ.h)("Standing Noticeboard|meta|rot4|lrud");

    function Fn(kk) {
      return An <= kk && kk <= yn
    }
    const fn = new Uint8Array(yn - An + 1);
    for (let Te = An; Te <= yn; Te++) fn[Te - An] = (0, zn.n)(QQ.g[Te].meta.metaStr);
    const rn = 64,
      sn = rn * rn,
      [ke, me, Ge, Qe] = [0, 1, 2, 3];

    function he(kk) {
      var mk, Gk;
      return "string" === typeof(null === kk || void 0 === kk || null === (mk = kk.persisted) || void 0 === mk || null === (Gk = mk.shared) || void 0 === Gk ? void 0 : Gk.text)
    }

    function ce(kk, mk) {
      let [Gk, , Qk] = mk;
      const [hk, , ck] = zn.t[kk][me];
      return Gk * hk + Qk * ck
    }

    function xe(kk, mk, Gk) {
      return Gk[1] - mk[1] || ce(kk, mk) - ce(kk, Gk)
    }

    function He(kk, mk, Gk, Qk, hk) {
      var ck;
      let xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk(mk[0], mk[1], mk[2]);
      if (!(fn[xk - An] & 1 << Gk)) return null;
      const [Hk, Jk, dk] = zn.t[hk][Gk], Zk = [mk[0] + Hk, mk[1] + Jk, mk[2] + dk], jk = kk(Zk[0], Zk[1], Zk[2]), Mk = null === (ck = QQ.g[jk]) || void 0 === ck ? void 0 : ck.meta;
      return (null === Mk || void 0 === Mk ? void 0 : Mk.rootId) === Qk && Mk.rot === hk && fn[jk - An] & 1 << (1 ^ Gk) ? Zk : null
    }

    function Je(kk, mk, Gk, Qk) {
      const hk = kk(mk, Gk, Qk);
      if (!Fn(hk)) return null;
      const {
        rootId: ck,
        rot: xk
      } = QQ.g[hk].meta, Hk = (mk, Gk) => {
        let Qk = mk,
          hk = 1;
        for (let Hk = He(kk, Qk, Gk, ck, xk); Hk && hk < rn; Hk = He(kk, Qk, Gk, ck, xk)) Qk = Hk, hk++;
        return {
          end: Qk,
          cells: hk
        }
      }, Jk = Hk(Hk([mk, Gk, Qk], ke).end, Ge).end, dk = Hk(Jk, me).cells, [Zk, , jk] = zn.t[xk][me];
      let Mk = 1;
      kk: for (; Mk < rn; Mk++)
        for (let mk = 0; mk < dk; mk++)
          if (!He(kk, [Jk[0] + Zk * mk, Jk[1] - Mk + 1, Jk[2] + jk * mk], Qe, ck, xk)) break kk;
      return {
        anchor: Jk,
        rootId: ck,
        rot: xk,
        width: dk,
        height: Mk
      }
    }

    function de(kk, mk) {
      for (const Gk of function(kk) {
          let {
            anchor: mk,
            rot: Gk,
            width: Qk,
            height: hk
          } = kk;
          const [ck, , xk] = zn.t[Gk][me], Hk = [];
          for (let Jk = 0; Jk < hk; Jk++)
            for (let kk = 0; kk < Qk; kk++) Hk.push([mk[0] + ck * kk, mk[1] - Jk, mk[2] + xk * kk]);
          return Hk
        }(kk))
        if (he(mk(Gk[0], Gk[1], Gk[2]))) return Gk;
      return null
    }

    function Ze(kk, mk, Gk, Qk, hk) {
      const ck = kk(Gk, Qk, hk);
      if (!Fn(ck)) return null;
      const {
        rootId: xk,
        rot: Hk
      } = QQ.g[ck].meta, Jk = [
        [Gk, Qk, hk]
      ], dk = new Set([Jk[0].join()]);
      let Zk = Jk[0],
        jk = null;
      for (let Mk = 0; Mk < Jk.length; Mk++) {
        const Gk = Jk[Mk];
        if (xe(Hk, Gk, Zk) < 0 && (Zk = Gk), he(mk(Gk[0], Gk[1], Gk[2]))) {
          const mk = Je(kk, Gk[0], Gk[1], Gk[2]);
          (!jk || xe(Hk, mk.anchor, jk.anchor) < 0) && (jk = mk)
        }
        for (let mk = 0; mk < 4 && Jk.length < sn; mk++) {
          const Qk = He(kk, Gk, mk, xk, Hk);
          Qk && !dk.has(Qk.join()) && (dk.add(Qk.join()), Jk.push(Qk))
        }
      }
      return jk ??= Je(kk, Zk[0], Zk[1], Zk[2]), {
        cells: Jk,
        topLeft: Zk,
        rect: jk,
        textCell: de(jk, mk)
      }
    }

    function je(kk, mk, Gk) {
      const Qk = new Map;
      return function(kk, mk, Gk) {
        var Qk, hk, ck, xk, Hk, Jk, dk;
        const Zk = Ze(kk, mk, Gk[0], Gk[1], Gk[2]),
          jk = Zk ? null !== (Qk = Zk.textCell) && void 0 !== Qk ? Qk : Zk.rect.anchor : Gk,
          Mk = mk(jk[0], jk[1], jk[2]);
        return {
          pos: [Gk[0], Gk[1], Gk[2]],
          noticeboardSpan: Zk && {
            width: Zk.rect.width,
            height: Zk.rect.height
          },
          text: null !== (hk = null === Mk || void 0 === Mk || null === (ck = Mk.persisted) || void 0 === ck || null === (xk = ck.shared) || void 0 === xk ? void 0 : xk.text) && void 0 !== hk ? hk : "",
          textSize: null !== (Hk = null === Mk || void 0 === Mk || null === (Jk = Mk.persisted) || void 0 === Jk || null === (dk = Jk.shared) || void 0 === dk ? void 0 : dk.textSize) && void 0 !== Hk ? Hk : null
        }
      }(((kk, Gk, Qk) => mk.vH(kk, Gk, Qk)), ((mk, Gk, hk) => {
        const ck = `${mk},${Gk},${hk}`;
        return Qk.has(ck) || Qk.set(ck, (0, Ah.d)(kk, mk, Gk, hk)), Qk.get(ck)
      }), Gk)
    }

    function Me(kk) {
      if (kk === LH.b) return 0;
      const mk = (0, vH.e)(kk);
      if (void 0 !== mk && mk <= ex.MAX_BLOCK_ID) return mk;
      const Gk = (0, vH.e)(kk.split("|")[0]);
      if (void 0 !== Gk && Gk <= ex.MAX_BLOCK_ID && (0, ex.rootMetaDescOf)(Gk) === kk) return Gk;
      throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var ne = Gk(44150);

    function ee(kk) {
      const mk = null !== kk && 0 !== (lk.r.playerFlags(kk.api.apiView, 0) & lk.Dd.CursorAim);
      mk !== (0, ne.o)() && (0, ne.K)(mk, null !== kk)
    }

    function Xe(kk) {
      return (0, ux.c)(Dx.E, kk)
    }
    var Ue = Gk(44352);
    const ge = new class {
      constructor(kk) {
        this.importGame = kk, this.loads = new Map, this.loaded = new Map
      }
      load(kk) {
        const mk = (0, xk.Cb)(kk);
        if (!Hk.has(mk)) return Promise.resolve(void 0);
        let Gk = this.loads.get(mk);
        return Gk || (Gk = this.importGame(mk).then((kk => {
          const Gk = kk.default;
          if ("function" !== typeof Gk) throw new Error(`${mk}'s client code has no default-exported factory`);
          return this.loaded.set(mk, Gk), Gk
        })).catch((kk => {
          throw this.loads.delete(mk), kk
        })), this.loads.set(mk, Gk)), Gk
      }
      loadedFactory(kk) {
        const mk = (0, xk.Cb)(kk);
        if (!Hk.has(mk)) return;
        const Gk = this.loaded.get(mk);
        if (!Gk) throw new Error(`${mk}'s client code started before it loaded`);
        return Gk
      }
    }((kk => Gk(54227)(`./${kk}/${kk}Client`)));
    let le = null,
      pe = null;
    async function qe(kk) {
      le ??= Promise.all([Gk.e(127), Gk.e(36)]).then((() => Gk(65287))).then((kk => {
        pe = kk.createDefaultClientPlugins
      }), (kk => {
        throw le = null, kk
      })), await Promise.all([ge.load(kk), le])
    }

    function Ce(kk) {
      kk.load(new Wh(nH, new UH, void 0, dH.j))
    }
    let oe = !1;
    const Re = new WeakMap;

    function Pe(kk) {
      try {
        kk()
      } catch (mk) {
        console.error("[bloxd-wasm-client] a session-end step failed", mk)
      }
    }

    function Le(kk, mk) {
      ! function() {
        var kk, mk;
        mh.Howler.volume();
        const Gk = mh.Howler;
        null === (kk = Gk._autoResume) || void 0 === kk || kk.call(Gk), null === (mk = Gk._autoSuspend) || void 0 === mk || mk.call(Gk)
      }();
      const Gk = new Lk(mk.core, mk.memory, mk.audio);
      let xk;
      try {
        xk = new OH(Gk, mk.options)
      } catch (nk) {
        return kk.crash(bH.C, nk), null
      }(0, Zk.d)(KH(Gk, xk));
      const Hk = new qj({
        running: kk,
        api: Gk,
        core: mk.core,
        memory: mk.memory,
        staleOr: mk.staleOr,
        reportFault: mk.reportReplayFault,
        options: mk.options,
        sessionInfo: mk.sessionInfo,
        replayShaderPack: mk.replayShaderPack
      });
      (0, Xx.F)();
      const Mk = new sx({
        api: Gk,
        tables: xk,
        sessionInfo: mk.sessionInfo,
        gameFactory: kk => ge.loadedFactory(kk),
        defaultPlugins: (kk, mk, Gk, Qk) => {
          if (null === pe) throw new Error("The default plugins started before they loaded");
          return pe(kk, mk, Gk, Qk)
        },
        serverOptions: mk.options,
        onNetEvent: kk => {
          Hk.netEvent(kk), mk.onNetEvent(kk)
        },
        playSound: (kk, Gk, Qk, hk, ck, xk, Hk) => mk.audio.playGame(kk, Gk, Qk, hk, ck, xk, Hk),
        preloadSounds: kk => {
          mk.audio.preload(Eh(kk))
        },
        onSessionEnd: () => {
          Pe(ck.k), Pe(RH), Pe((() => {
            hk.f.closeDialog()
          })), Pe((() => {
            mk.audio.endSession()
          }))
        },
        beforeWrite: mk.beforeWrite,
        beforeOp: mk.beforeOp,
        cameraScreen: oH,
        showCameraFacing: PH,
        reportCameraFault: mk.reportCameraFault,
        onEventOverflow: mk.onEventOverflow,
        screenBandY: dk.g,
        replayEntities: Hk.entityHooks,
        hasPackModel: mk.hasPackModel,
        connectionSuspended: mk.connectionSuspended,
        batchUpdates: kk => {
          (0, Qk.unstable_batchedUpdates)(kk)
        }
      });
      return Mk.attach(kk), Re.set(Mk, Hk), QH(Mk.items, mk.audio), mk.audio.preload(Eh(JH)),
        function(kk) {
          kk.setClientFreeCameraGrant("isDev", !1);
          const mk = mk => {
            kk.setClientFreeCameraGrant("hasDeveloperRank", mk.playerHasRank("developer"))
          };
          Ie.set(kk, (0, Jk.n)("userContextUpdated", mk))
        }(Mk), oe || (oe = !0, (0, Jk.n)("appManagerUpdated|menuStack", (kk => {
          0 === kk.length && (0, jk.v)().includes(jk.h) && (0, jk.y)(jk.h)
        }))), Mk
    }

    function ie(kk) {
      try {
        kk.closeGame()
      } finally {
        var mk, Gk;
        null === (mk = Re.get(kk)) || void 0 === mk || mk.stop(), Re.delete(kk), null === (Gk = Ie.get(kk)) || void 0 === Gk || Gk(), Ie.delete(kk)
      }
    }
    const Ie = new WeakMap
  },
  54200: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      e: () => Hk
    });
    var Qk = Gk(9784),
      hk = Gk(9761),
      ck = Gk(450),
      xk = Gk(6221);
    const Hk = {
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
      ...Jk("White"),
      ...Jk("Orange"),
      ...Jk("Magenta"),
      ...Jk("Light Blue"),
      ...Jk("Yellow"),
      ...Jk("Lime"),
      ...Jk("Pink"),
      ...Jk("Gray"),
      ...Jk("Light Gray"),
      ...Jk("Cyan"),
      ...Jk("Purple"),
      ...Jk("Blue"),
      ...Jk("Brown"),
      ...Jk("Green"),
      ...Jk("Red"),
      ...Jk("Black"),
      ...Jk("Draugr"),
      ...Jk("Skull"),
      ...Jk("Rainbow"),
      ...dk("Sheep"),
      ...dk("Cow"),
      ...dk("Pig"),
      ...dk("Horse"),
      ...dk("Camel"),
      ...dk("Wolf"),
      ...dk("Deer"),
      ...dk("Wildcat"),
      ...Zk("Radar"),
      ...Zk("Inactive Radar"),
      ...Zk("Active Radar"),
      ...jk("Magenta"),
      ...jk("Light Gray"),
      ...jk("Red"),
      ...jk("White"),
      ...jk("Orange"),
      ...jk("Light Blue"),
      ...jk("Yellow"),
      ...jk("Lime"),
      ...jk("Pink"),
      ...jk("Gray"),
      ...jk("Cyan"),
      ...jk("Purple"),
      ...jk("Blue"),
      ...jk("Brown"),
      ...jk("Green"),
      ...jk("Black"),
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
        const kk = "Lunite Auto Miner";
        return {
          [kk]: {
            positions: [{
              block: kk,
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
          [`${kk}|meta|rot2`]: {
            positions: [{
              block: `${kk}|meta|rot2`,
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
          [`${kk}|meta|rot3`]: {
            positions: [{
              block: `${kk}|meta|rot3`,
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
          [`${kk}|meta|rot4`]: {
            positions: [{
              block: `${kk}|meta|rot4`,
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
        const kk = {
            1: kk => ({
              x: 0,
              z: kk
            }),
            2: kk => ({
              x: kk,
              z: 0
            }),
            3: kk => ({
              x: 0,
              z: -kk
            }),
            4: kk => ({
              x: -kk,
              z: 0
            })
          },
          mk = {};
        for (let Gk = 1; Gk <= 4; Gk++) {
          const hk = 1 === Gk ? "" : `|meta|rot${Gk}`;
          mk[`${Qk.d[0].block}${hk}`] = {
            positions: Qk.d.map((mk => {
              let {
                block: Qk,
                y: ck,
                z: xk
              } = mk;
              return {
                block: `${Qk}${hk}`,
                y: ck,
                ...kk[Gk](xk)
              }
            }))
          }
        }
        return mk
      }(),
      ... function() {
        const kk = {};
        for (let mk = 1; mk <= Qk.n; mk++) {
          const Gk = (0, Qk.Yb)(mk),
            hk = Qk.p[mk - 1],
            ck = [{
              block: Gk,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const kk of Qk.k)
            for (let mk = 1; mk <= hk; mk++) {
              if ("southwest" === kk && 1 === mk) continue;
              const {
                x: Gk,
                z: hk
              } = Qk.l[kk];
              ck.push({
                block: (0, Qk.Wb)(kk, mk),
                x: Gk,
                y: mk - 1,
                z: hk
              })
            }
          kk[Gk] = {
            positions: ck
          }
        }
        return kk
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
        const kk = {};
        for (const mk in hk.g) {
          const {
            model: Gk,
            meta: Qk
          } = hk.g[mk];
          if ("door" === Gk && !mk.includes("|") && !mk.startsWith("_") && mk === Qk.rootName)
            for (let hk = 1; hk <= 4; hk++)
              for (const Gk of [!1, !0]) {
                const Qk = (0, xk.k)(mk, hk, Gk);
                kk[Qk] = {
                  positions: [{
                    block: Qk,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, xk.k)(`_${mk} Top`, hk, Gk),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return kk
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

    function Jk(kk) {
      return {
        [`${kk} Banner`]: {
          positions: [{
            block: `${kk} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${kk} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${kk} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${kk} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${kk} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${kk} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${kk} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${kk} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function dk(kk) {
      const mk = (0, ck.Kb)(kk);
      return {
        [mk]: {
          positions: [{
            block: mk,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mk} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mk} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${mk} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${mk}|meta|rot2`]: {
          positions: [{
            block: `${mk}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mk} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mk} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${mk} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${mk}|meta|rot3`]: {
          positions: [{
            block: `${mk}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mk} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mk} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${mk} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${mk}|meta|rot4`]: {
          positions: [{
            block: `${mk}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${mk} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${mk} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${mk} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function Zk(kk) {
      const mk = `_${kk} Back`,
        Gk = `_${kk} Dish`;
      return {
        [kk]: {
          positions: [{
            block: kk,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: mk,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: Gk,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${kk}|meta|rot2`]: {
          positions: [{
            block: `${kk}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${mk}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${Gk}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${kk}|meta|rot3`]: {
          positions: [{
            block: `${kk}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${mk}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${Gk}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${kk}|meta|rot4`]: {
          positions: [{
            block: `${kk}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${mk}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${Gk}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function jk(kk) {
      const mk = `Small ${kk} Pod`;
      return {
        [mk]: {
          positions: [{
            block: mk,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${kk} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${kk} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const nk in Hk) {
      for (const kk of Hk[nk].positions)
        if (kk.id = hk.g[kk.block].id, nk === kk.block && (0 !== kk.x || 0 !== kk.y || 0 !== kk.z)) throw new Error(`Multiblock "${nk}" has main block "${kk.block}" at non-origin position (${kk.x}, ${kk.y}, ${kk.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      Hk[hk.g[nk].id] = Hk[nk]
    }
    const Mk = {};
    for (const nk in Hk)
      for (const {
          block: kk,
          x: mk,
          y: Gk,
          z: Qk
        }
        of Hk[nk].positions) {
        const ck = {
          mainMultiblock: nk,
          compX: mk,
          compY: Gk,
          compZ: Qk
        };
        Mk[kk] = ck, Mk[hk.g[kk].id] = ck
      }
  },
  38738: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => Hk,
      h: () => xk,
      i: () => hk,
      j: () => Qk
    });
    const Qk = {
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
      hk = "/textures/dayNight/sun.png",
      ck = "/textures/dayNight/moon.png",
      xk = "/textures/dayNight/stars",
      Hk = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  45253: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => ck,
      i: () => Hk,
      l: () => xk,
      n: () => dk
    });
    const Qk = 64,
      hk = 8e3,
      ck = 20,
      xk = 10,
      Hk = 5e3,
      Jk = Hk + 3e3;

    function dk(kk, mk) {
      const Gk = JSON.stringify(mk);
      return 0 === kk.length || kk.length > Qk || Gk.length > hk ? (console.error(`Not sending game message ${JSON.stringify(kk.slice(0,Qk))}: its type must be 1-${Qk} characters and its data's JSON at most ${hk} (${Gk.length})`), null) : {
        YJ: kk,
        OJ: Gk
      }
    }
  },
  44042: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      f: () => Hk
    });
    var Qk = Gk(450),
      hk = Gk(9852);
    const ck = new Set(hk.k),
      xk = new Map;

    function Hk(kk, mk) {
      let Gk = xk.get(mk);
      void 0 === Gk && (Gk = new Map, xk.set(mk, Gk));
      let hk = Gk.get(kk);
      return void 0 === hk && (hk = `${kk}${(0,Qk.o)(mk)}`, Gk.set(kk, hk)), hk
    }
  },
  54207: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    const Qk = {
      ZJ: 1,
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
for (const kk in modules) Object.freeze(modules[kk]);
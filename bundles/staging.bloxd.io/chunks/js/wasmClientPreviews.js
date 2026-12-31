export const id = 85;
export const ids = [85, 365];
export const modules = {
  55682: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      g: () => dU
    });
    var EU = aU(4816);

    function cU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function XU(UU) {
      const pU = UU.particles;
      return {
        opts: {
          texture: pU.texture,
          capacity: pU.capacity,
          minLifeTime: pU.minLifeTime,
          maxLifeTime: pU.maxLifeTime,
          minSize: pU.minSize,
          maxSize: pU.maxSize,
          minEmitPower: pU.minEmitPower,
          maxEmitPower: pU.maxEmitPower,
          emitRate: pU.emitRate,
          gravity: cU(pU.gravity),
          dir1: cU(pU.dir1),
          dir2: cU(pU.dir2),
          colorGradients: pU.colorGradients,
          blendMode: pU.blendMode
        },
        half: [pU.width / 2, pU.height / 2, pU.depth / 2]
      }
    }

    function dU(UU, pU) {
      const aU = aU => {
        switch (UU.blendMode) {
          case EU.e.OneOne:
            return [aU[0] * pU, aU[1] * pU, aU[2] * pU, aU[3]];
          case EU.e.Multiply:
            return [255 - (255 - aU[0]) * pU, 255 - (255 - aU[1]) * pU, 255 - (255 - aU[2]) * pU, aU[3]];
          default:
            return [aU[0], aU[1], aU[2], aU[3] * pU]
        }
      };
      return {
        ...UU,
        colorGradients: UU.colorGradients.map((UU => ({
          ...UU,
          minColor: aU(UU.minColor),
          ...UU.maxColor && {
            maxColor: aU(UU.maxColor)
          }
        })))
      }
    }
  },
  40413: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      h: () => sU,
      k: () => HU
    });
    var EU = aU(139);
    const cU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let XU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      dU = cU;
    new Map, new Map, new Map;

    function HU(UU) {
      var pU;
      return null !== (pU = (0, EU.c)(XU, UU)) && void 0 !== pU ? pU : null
    }

    function sU(UU) {
      var pU;
      return null !== (pU = (0, EU.c)(dU, UU)) && void 0 !== pU ? pU : null
    }

    function hU(UU, pU) {
      const aU = UU[pU];
      return void 0 === aU || null === ("pet" === pU ? HU(aU) : sU(aU)) ? null : aU
    }
  },
  43185: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      f: () => XU
    });
    const EU = new WeakMap;

    function cU(UU, pU) {
      return EU.set(UU, pU), UU
    }

    function XU(UU) {
      var pU;
      return null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : null
    }
  },
  42557: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      e: () => cU,
      g: () => dU
    });
    const EU = 4e5,
      cU = 16e5,
      XU = 2;

    function dU(UU, pU, aU) {
      let [cU, dU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, pU], HU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EU, sU = Math.min(Number.isFinite(aU) && aU > 0 ? aU : 1, XU);
      const hU = Math.max(0, cU, UU) * Math.max(0, dU, pU) * sU * sU;
      return hU > HU && (sU *= Math.sqrt(HU / hU)), [Math.max(1, Math.floor(Math.max(0, UU) * sU)), Math.max(1, Math.floor(Math.max(0, pU) * sU))]
    }
  },
  55657: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      fetchAndDecode: () => HU,
      gunzipped: () => dU,
      moduleBuild: () => XU,
      reportDataLoadFailureLater: () => sU
    });
    var EU = aU(463);
    const cU = "[bloxd-wasm-client]";

    function XU(UU) {
      const pU = {
        wasm: "unknown",
        client: String(EU.b)
      };
      try {
        var aU;
        pU.wasm = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.cn()) && void 0 !== aU ? aU : pU.wasm
      } catch {}
      return pU
    }
    async function dU(UU) {
      if (UU.length < 2 || 31 !== UU[0] || 139 !== UU[1]) return UU;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: pU
        } = await aU.e(336).then((() => aU(43656)));
        return pU(UU)
      }
      const pU = new Blob([UU]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(pU).arrayBuffer())
    }
    async function HU(UU, pU) {
      let aU;
      try {
        aU = await UU()
      } catch (EU) {
        return {
          stage: "fetch",
          error: EU
        }
      }
      try {
        return pU(aU) ? null : {
          stage: "decode",
          error: null
        }
      } catch (EU) {
        return {
          stage: "decode",
          error: EU
        }
      }
    }

    function sU(UU, pU, EU, XU) {
      Promise.all([aU.e(107), aU.e(311), aU.e(153), aU.e(173)]).then((() => aU(42826))).then((aU => {
        let {
          reportDataLoadFailure: cU
        } = aU;
        cU(UU, pU, EU, XU)
      }), (pU => {
        console.warn(`${cU} ${UU} didn't load, and the report couldn't be sent`, EU.error, pU)
      }))
    }
  },
  55653: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      WasmPreviewHost: () => na,
      pageBuiltInAnimationPack: () => sU,
      pagePreviews: () => Rp,
      previewModule: () => Ap
    });
    var EU = aU(4233),
      cU = aU(55657);
    const XU = [3e4, 12e4, 3e5];
    class dU {
      constructor(UU) {
        this.deps = UU, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((UU => {
          this.resolveSet = UU
        }))
      }
      provide(UU) {
        return this.loading ??= this.load(UU), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(UU) {
        if (null !== this.setBytes) {
          if (UU.bS(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const pU = this.instance,
          aU = (0, cU.moduleBuild)(UU),
          EU = await (0, cU.fetchAndDecode)((() => this.deps.fetch()), (aU => {
            if (pU !== this.instance) return this.setBytes = aU, !0;
            const EU = UU.bS(aU);
            return EU && (this.setBytes = aU, this.resolveSet(aU)), EU
          }));
        if (null !== EU && pU === this.instance) {
          if ("fetch" === EU.stage) {
            this.loading = null;
            const aU = XU[this.retries++];
            void 0 !== aU && this.deps.later((() => {
              pU === this.instance && this.provide(UU)
            }), aU)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(EU, aU))
        }
      }
    }
    let HU = null;

    function sU() {
      return HU ??= new dU({
        fetch: async () => (0, cU.gunzipped)(await (0, EU.J)(hU(), {
          priority: "low"
        })),
        onFailed: (UU, pU) => {
          (0, cU.reportDataLoadFailureLater)("builtInAnimations", hU(), UU, pU)
        },
        later: (UU, pU) => {
          setTimeout(UU, pU)
        }
      }), HU
    }

    function hU() {
      return aU(55665)
    }
    var DU = aU(4231),
      vU = aU(1577),
      AU = aU(2387),
      nU = aU(7771);
    const MU = "taken";

    function KU(UU) {
      return `previewDraws${UU}`
    }

    function VU(UU) {
      return !0 === UU ? "on" : !1 === UU ? "off" : "default"
    }

    function bU(UU, pU, aU, EU, cU) {
      const XU = null === cU ? "unknown" : VU(cU.lifeformFold),
        dU = null === cU ? "unknown" : !0 === cU.iosWebKit15 ? "yes" : "no";
      return `open ${UU} framing ${pU} ${aU[0]}x${aU[1]} backend ${null!==EU&&void 0!==EU?EU:"none"} lifeformFold ${XU} iosWebKit15 ${dU}`
    }
    const CU = ", frame not whole";
    class rU {
      constructor(UU, pU) {
        this.id = UU, this.openedAt = pU, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(UU) {
        this.look(UU, "shown")
      }
      held(UU) {
        this.look(UU, "held")
      }
      note() {
        var UU;
        const pU = null === (UU = window.bloxdRenderDebug) || void 0 === UU ? void 0 : UU[KU(this.id)];
        return void 0 === pU || pU === MU ? null : pU
      }
      look(UU, pU) {
        if (this.done) return;
        "shown" === pU ? this.shownAt ??= UU : this.heldAt ??= UU;
        const aU = this.note();
        null === aU || aU.endsWith(CU) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", UU, aU)
      }
      timedOut() {
        var UU;
        const pU = this.note(),
          aU = !(null !== pU && !pU.endsWith(CU)) && null !== this.heldAt,
          EU = aU ? this.heldAt : null !== (UU = this.shownAt) && void 0 !== UU ? UU : this.heldAt;
        this.log(aU ? "held" : "shown", null !== EU && void 0 !== EU ? EU : this.openedAt, null !== pU && void 0 !== pU ? pU : "no renderer note in 5 s")
      }
      log(UU, pU, aU) {
        this.stop();
        const EU = window.bloxdRenderDebug;
        void 0 !== EU && (EU[KU(this.id)] = MU), (0, AU.h)("preview", `${UU} ${this.id} after ${Math.round(pU-this.openedAt)} ms: ${aU}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var UU;
        this.stop(), null === (UU = window.bloxdRenderDebug) || void 0 === UU || delete UU[KU(this.id)]
      }
    }

    function TU(UU, pU, aU, EU, cU) {
      return cU.catch((() => null)).then((cU => {
        (0, AU.h)("preview", bU(UU, pU, aU, EU, cU))
      })), new rU(UU, performance.now())
    }
    var fU = aU(1045),
      WU = aU(7515),
      qU = aU(5679),
      lU = aU(1041),
      RU = aU(2597),
      FU = aU(8668),
      PU = aU(42720),
      IU = aU(42771),
      ZU = aU(45193),
      xU = aU(45294),
      zU = (aU(42877), aU(42555));
    var BU = aU(42977),
      uU = aU(42990),
      YU = aU(42998),
      NU = aU(42730),
      LU = aU(45270),
      GU = aU(45274),
      SU = aU(42715),
      iU = aU(45055),
      jU = aU(45108),
      eU = aU(43036),
      QU = aU(45127),
      tU = aU(45129),
      JU = aU(45125),
      yU = aU(45206),
      kU = aU(42588),
      oU = aU(42517),
      gU = aU(4229),
      mU = aU(42557),
      wU = aU(7081);
    const OU = "[bloxd-previews]",
      Up = "their module trapped elsewhere",
      pp = "it has no renderer build",
      ap = 0,
      Ep = 1,
      cp = 2,
      Xp = 3,
      dp = 1,
      Hp = 2,
      sp = 3,
      hp = 0,
      Dp = 1,
      vp = 2;

    function Ap(UU) {
      const pU = UU,
        aU = (0, PU.hb)(UU),
        EU = (0, PU.v)(UU);
      return null !== aU && null !== EU && "function" === typeof pU.xG && "function" === typeof pU.iG && "function" === typeof pU.wG && "function" === typeof pU.kS ? pU : null
    }

    function np() {
      const UU = (0, uU.v)(vU.clientSideServerUrls.staticUrl, {
        packUrl: UU => {
          var pU, aU;
          return null !== (pU = null === (aU = LU.g.current) || void 0 === aU ? void 0 : aU.modelUrl(UU)) && void 0 !== pU ? pU : null
        }
      });
      return {
        loadModule: Tp,
        startModels: async UU => {
          const {
            pageModelPool: pU
          } = await aU.e(61).then((() => aU(56655))), {
            pool: EU
          } = pU(UU);
          return (UU, pU) => EU.build(UU, pU)
        },
        fetchAnimations: async () => (0, cU.gunzipped)(await (0, EU.J)(Mp())),
        playerFile: async () => (await (0, uU.r)()).PLAYER_FILE,
        onAnimationsFailed: (UU, pU) => {
          (0, cU.reportDataLoadFailureLater)("previewAnimations", Mp(), UU, pU)
        },
        provideBuiltInAnimationPack: UU => {
          sU().provide(UU)
        },
        openExtras: SU.L,
        files: UU,
        images: (0, LU.l)((0, ZU.n)(UU.url), (() => LU.g.current)),
        pack: LU.g,
        game: GU.b,
        fetchModel: UU => (0, uU.k)(UU),
        createCanvas: () => document.createElement("canvas"),
        dpr: () => window.devicePixelRatio,
        now: () => performance.now(),
        requestFrame: UU => requestAnimationFrame(UU),
        cancelFrame: UU => {
          cancelAnimationFrame(UU)
        },
        onRenderFailed: Kp,
        onFatal: (UU, pU) => {
          console.error(`${OU} the previews stopped: renderer error ${UU} (detail ${pU})`)
        },
        onPageCanvas: UU => {
          QU.e.watch(UU, SU.O)
        },
        onDeviceLost: () => {
          if ((0, SU.O)() === eU.d.webgpu) {
            const UU = (0, IU.d)((0, DU.K)() ? (0, PU.hb)((0, DU.t)()) : null);
            QU.e.lost(eU.d.webgpu, null === UU || void 0 === UU ? void 0 : UU.message, null === UU || void 0 === UU ? void 0 : UU.reason), lU.D.lost(), JU.c.lost((0, DU.K)() ? (0, DU.t)() : null)
          }
        },
        onDrew: UU => {
          lU.D.drew(), QU.e.drew(), (0, zU.y)(UU)
        },
        frameDue: zU.D,
        heldLow: zU.z
      }
    }

    function Mp() {
      return aU(55674)
    }
    async function Kp(UU, pU, EU) {
      var cU;
      let XU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === UU && (0, SU.H)();
      const dU = GU.b.inGame(),
        HU = await (0, SU.$)();
      if (null === HU || (0, PU.z)(HU) || (0, SU.i)()) return;
      const sU = "webgpu" === HU.backend;
      if (!sU && "lost" !== UU) return;
      const hU = sU && (0, lU.n)(HU.adapter, null !== EU && void 0 !== EU ? EU : null, "lost" === UU, XU),
        vU = null !== (cU = "lost" === UU ? (0, IU.g)((0, DU.K)() ? (0, PU.hb)((0, DU.t)()) : null) : void 0) && void 0 !== cU ? cU : pU,
        AU = sU ? (0, PU.Cb)(UU, void 0, (0, IU.b)(vU)) : (0, RU.i)() ? null : RU.f;
      if (null === AU) {
        (0, SU.z)(), dU && (0, WU.f)();
        try {
          await bp(HU, UU, vU, null !== EU && void 0 !== EU ? EU : "start_failed" === UU ? 0 : 1, {
            from: dU ? "game" : "home",
            restoreLost: XU,
            adapterRemembered: hU
          })
        } catch (MU) {
          console.warn(`${OU} ${HU.backend} failed at home (${UU}), and its report couldn't be sent`, MU)
        }
        await (0, qU.k)(), (0, jU.j)()
      } else {
        var nU;
        const pU = Vp(HU, UU, vU),
          EU = `${sU?"WebGPU":"WebGL"} failed at home (${UU}${void 0===pU.error?"":`: ${pU.error instanceof Error?pU.error.message:(0,oU.h)(pU.error)}`}) and ${AU}`;
        console.warn(`${OU} ${EU}: the previews stop`, null !== (nU = pU.error) && void 0 !== nU ? nU : ""), (0, SU.B)({
          why: EU,
          webgpu: sU
        });
        try {
          const {
            countRenderLost: EU
          } = await Promise.resolve().then((() => aU(42826)));
          EU(UU, pU.error, pU.context)
        } catch (KU) {
          console.warn(`${OU} ${HU.backend} failed at home (${UU}), and its count couldn't be sent`, KU)
        }
      }
    }

    function Vp(UU, pU, aU) {
      let {
        adapter: EU
      } = UU;
      return {
        error: aU,
        context: {
          adapter: EU,
          boundAtMs: "start_failed" === pU ? null : (0, SU.Q)(),
          indirectHangs: (0, SU.I)(),
          restoresSkipped: (0, SU.X)()
        }
      }
    }
    async function bp(UU, pU, EU, XU, dU) {
      let {
        from: HU,
        restoreLost: sU,
        adapterRemembered: hU
      } = dU;
      const vU = (0, DU.K)(),
        {
          flushCrashReports: AU,
          reportRenderReload: nU
        } = await Promise.resolve().then((() => aU(42826)));
      nU(UU.backend, XU, (0, cU.moduleBuild)(vU ? (0, DU.t)() : null), {
        from: HU,
        cause: pU,
        restoreLost: sU,
        adapterRemembered: hU,
        hiddenRestores: JU.c.restored,
        ...Vp(UU, pU, EU)
      }), await AU(jU.d)
    }

    function Cp(UU) {
      return (0, PU.A)(UU) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${UU.missing.join(", ")}`
    }
    let rp = pp;
    async function Tp(UU) {
      if (!(0, DU.K)()) {
        await (null === UU || void 0 === UU ? void 0 : UU("renderer pick", {
          longStep: !0
        }));
        const pU = await (0, SU.$)();
        if (null === pU) return rp = pp, null;
        if ((0, PU.z)(pU)) return rp = Cp(pU), null;
        const aU = await pU.load();
        if (await (null === UU || void 0 === UU ? void 0 : UU("renderer instantiation", {
            longStep: !0
          })), await (0, iU.e)(aU), !(0, DU.K)()) return rp = `its ${pU.backend} renderer build didn't load`, null
      }
      const pU = Ap((0, DU.t)());
      return null === pU && (rp = "its module has no previews"), pU
    }
    class fp {
      constructor(UU, pU, aU, EU, cU, XU) {
        this.page = UU, this.host = pU, this.id = aU, this.canvas = EU, this.size = cU, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const dU = {
            ...XU.images,
            glbUrl: UU => {
              var pU;
              return null !== (pU = this.models.drawnUrl(UU)) && void 0 !== pU ? pU : XU.images.glbUrl(UU)
            }
          },
          HU = pU => UU.modelFile(pU),
          sU = () => {
            this.loadUnseen = !0, this.changed()
          };
        this.images = new ZU.h(dU, (UU => {
          console.warn(`${OU} image ${UU.key.kind}:${UU.key.index}:${UU.key.word} failed`, UU.error)
        }), {
          fetchFile: HU,
          fetchImage: pU => UU.imageFile(pU),
          onLateAnswer: sU
        }), UU.startModels(), this.models = new BU.g(XU.files, ((pU, aU) => UU.buildModel(pU, aU)), (UU => {
          console.warn(`${OU} model file ${UU.file} (${UU.url}) failed`, UU.error)
        }), {
          fetchFile: HU,
          onWritten: (UU, pU) => {
            this.images.glbWritten(UU, pU)
          },
          onTaken: (UU, pU) => {
            this.images.glbTaken(UU, pU)
          },
          onLateFile: sU,
          coreRests: !0
        }), this.write = (UU, pU, aU) => {
          if (this.closed) return !0;
          if (UU === BU.b) {
            const UU = new DataView(aU.buffer, aU.byteOffset, YU.e),
              EU = UU.getUint32(0, !0),
              cU = UU.getUint32(YU.f, !0),
              XU = this.page.hostCall(vp, (() => this.host.aUU(this.id, EU, pU, aU.subarray(YU.e))));
            return this.outcomes.push([cU, XU]), !0
          }
          return UU === ZU.e && (this.page.hostCall(void 0, (() => {
            this.host.cUU(this.id, aU)
          })), !0)
        }
      }
      get isClosed() {
        return this.closed
      }
      get isStopped() {
        return this.page.isStopped
      }
      get cantDraw() {
        return this.page.isStopped || this.page.modelsUnavailable
      }
      get whyStopped() {
        return this.page.whyStopped
      }
      resize(UU, pU, aU, EU) {
        if (this.closed) return;
        this.shownAt = [UU, pU, aU, EU];
        const cU = this.drawScale,
          [XU, dU] = null === cU ? (0, mU.g)(UU, pU, this.page.dpr(), aU, EU) : [Math.max(1, Math.floor(UU * cU)), Math.max(1, Math.floor(pU * cU))];
        XU === this.size[0] && dU === this.size[1] || (this.size = [XU, dU], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, XU, dU)
        })), this.changed())
      }
      drawAt(UU) {
        this.drawScale = UU, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(UU, pU, aU, EU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.DUU(this.id, UU, pU, aU, EU))))
      }
      setPet(UU, pU, aU, EU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.nUU(this.id, UU, pU, aU, EU))))
      }
      setPlayer(UU, pU, aU) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.HUU(this.id, UU, pU, aU))))
      }
      setCompanions(UU) {
        var pU;
        let {
          pet: aU,
          aura: EU
        } = UU;
        if (this.closed) return;
        const cU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.model) && void 0 !== pU ? pU : -1,
          XU = new Float64Array(aU ? [aU.scale, ...aU.offset, aU.yawOffset, aU.bobAmplitude, aU.bobHz] : []),
          dU = new Float64Array(EU ? [...EU.offset, ...EU.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var UU, pU;
          this.host.dUU(this.id, cU, XU, null !== (UU = null === aU || void 0 === aU ? void 0 : aU.flyClip) && void 0 !== UU ? UU : "", null !== (pU = null === EU || void 0 === EU ? void 0 : EU.opts) && void 0 !== pU ? pU : "", dU)
        }))
      }
      setScene(UU) {
        if (this.closed) return;
        const pU = new Float64Array(UU ? [UU.scale, ...UU.offset, UU.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var aU;
          this.host.MUU(this.id, null !== (aU = null === UU || void 0 === UU ? void 0 : UU.model) && void 0 !== aU ? aU : -1, pU)
        }))
      }
      turn(UU) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, UU)
        })))
      }
      setNametag(UU, pU, aU) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.vUU(this.id, UU, pU, aU)
        })))
      }
      setFigure(UU, pU, aU, EU) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.sUU(this.id, UU, pU, aU, EU))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const UU = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === UU || UU.length < 3 ? null : {
          alpha: UU[0],
          beta: UU[1],
          radius: UU[2]
        }
      }
      setOrbit(UU) {
        let {
          alpha: pU,
          beta: aU,
          radius: EU
        } = UU;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.AUU(this.id, pU, aU, EU)
        })))
      }
      get skipsFrames() {
        return this.parked && !this.restaging || this.still && !this.parked && this.holdsPicture
      }
      get isSettled() {
        return this.quiet >= 3 && !this.changedSinceFrame
      }
      get holdsPicture() {
        return !!this.isSettled && (this.shownWhole || this.page.lastFrameDrew && this.unshownMs >= 1e4)
      }
      get idleParked() {
        return this.skipsFrames && !this.loading
      }
      get loading() {
        return (this.page.modelsUnavailable ? 0 : this.models.asking + this.models.unanswered) > 0 || this.images.waiting > 0 || this.images.inFlight > 0
      }
      setParked(UU) {
        this.closed || UU === this.parked || (this.parked = UU, UU ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(UU) {
        this.closed || UU === this.still || (this.still = UU, UU || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((UU => {
          this.settled.push(UU)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((UU => {
          this.shownWaits.push(UU), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const UU = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || UU ? "capped" : "whole"
      }
      drawWaitState() {
        return {
          quietFrames: String(this.quiet),
          modelsAsking: String(this.models.asking),
          modelsUnanswered: String(this.models.unanswered),
          modelsUnavailable: String(this.page.modelsUnavailable),
          imagesWaiting: String(this.images.waiting),
          imagesInFlight: String(this.images.inFlight),
          lastFrameDrew: String(this.page.lastFrameDrew),
          lastFrameShown: String(this.page.lastFrameShown),
          shownWhole: String(this.shownWhole),
          lacksImage: String(this.images.lacksImage),
          lacksModel: String(this.models.lacksModel),
          unshownMs: String(Math.round(this.unshownMs)),
          parked: String(this.parked),
          still: String(this.still),
          stopped: String(this.page.isStopped),
          closed: String(this.closed)
        }
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, LU.h)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, zU.u)(), this.page.wake()
      }
      endRestage() {
        var UU;
        this.restaging = !1, null === (UU = this.restageHold) || void 0 === UU || UU.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [UU, pU] of this.outcomes) {
          const aU = pU === hp ? [] : [pU === Dp ? UU : (UU | BU.e) >>> 0];
          this.models.taken(UU, aU)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(UU) {
        let pU = !1;
        if (UU) {
          const UU = this.host.bUU(this.id);
          for (const pU of UU) this.models.request(pU);
          const aU = this.host.VUU(this.id);
          aU.length > 0 && this.images.onEvent(aU), pU = UU.length > 0 || aU.length > 0
        }
        this.changedSinceFrame = !1;
        const aU = pU || this.loading;
        this.quiet = aU ? 0 : this.quiet + 1;
        const EU = performance.now(),
          cU = null === this.collectedAt ? 0 : Math.min(Math.max(EU - this.collectedAt, 0), 100);
        if (this.collectedAt = EU, aU) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var XU;
          this.shownWhole = !0, this.unshownMs = 0, null === (XU = this.debugWatch) || void 0 === XU || XU.shown(EU)
        } else {
          var dU;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += cU, this.unshownMs >= 1e4) null === (dU = this.debugWatch) || void 0 === dU || dU.held(EU)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.models.stop(), this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(UU) {
        var pU;
        this.page.hostCall(void 0, (() => {
          const pU = this.host.close(this.id);
          pU.length > 0 && this.images.onEvent(pU), this.page.isBroken || UU.wG(this.id)
        })), this.images.dispose(), this.models.stop(), this.canvas.remove(), null === (pU = this.debugWatch) || void 0 === pU || pU.close()
      }
      resolveSettled() {
        this.settled = Wp(this.settled)
      }
      resolveShown() {
        this.shownWaits = Wp(this.shownWaits)
      }
    }

    function Wp(UU) {
      for (const pU of UU) pU();
      return []
    }
    class qp {
      constructor(UU) {
        this.deps = UU, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = pp, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: UU => {
            this.modelsFailed(UU)
          },
          onWorkerLost: UU => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${OU} a model worker was lost: ${UU}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.EM = {
          setShaderPack: (UU, pU, aU, EU, cU) => this.takeShaderPack((XU => XU.i_(UU, pU, aU, EU, cU))),
          setShaderPackPreset: (UU, pU) => this.takeShaderPack((aU => aU.SF(UU, pU)))
        }, this.frame = UU => {
          this.frameId = null;
          const pU = this.host;
          if (!(null === pU || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(UU)) try {
              this.drawFrame(pU, UU)
            } catch (aU) {
              this.stopIfBroken(aU) || this.stop(`their frame threw: ${(0,oU.h)(aU)}`), console.warn(`${OU} the previews stopped: their frame threw`, aU)
            } else this.startFrames()
        }, UU.pack.onChange((() => {
          this.packChanged()
        })), UU.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const UU of this.previews.values()) UU.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const UU of this.previews.values()) UU.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var UU, pU;
        return null !== (UU = null === (pU = this.host) || void 0 === pU ? void 0 : pU.attached()) && void 0 !== UU && UU
      }
      get KA() {
        return null !== this.frameId
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((UU, pU) => UU + pU), 0) / this.costs.length
      }
      async bindSession(UU, pU, aU) {
        const EU = this.binding,
          cU = this.sessionEnds;
        try {
          const XU = this.hostOf(UU);
          if (!XU.EUU()) {
            const pU = (0, tU.g)().sampleCount,
              dU = await aU(pU);
            if (this.sessionEnds !== cU) return this.keepRendererOfEndedSession(UU, XU, dU, pU, EU), pU;
            if (!XU.L_(dU)) throw new Error("the page has a renderer already");
            (0, SU.F)(performance.now()), this.samples = pU, (0, wU.c)(pU), (0, yU.k)((0, PU.v)(UU))
          }
          if (!XU.attach(pU)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === EU && this.endBinding()
        }
      }
      keepRendererOfEndedSession(UU, pU, aU, EU, cU) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== cU) try {
          aU.free()
        } catch (XU) {
          console.warn(`${OU} an ended session's renderer didn't free`, XU)
        } else pU.L_(aU) && ((0, SU.F)(performance.now()), this.samples = EU, (0, wU.c)(EU), (0, yU.k)(this.registryOf(UU)))
      }
      async beginSession() {
        var UU;
        let pU = () => {};
        const aU = new Promise((UU => {
          pU = UU
        }));
        this.binding = {
          done: aU,
          release: pU
        }, await (null === (UU = this.opening) || void 0 === UU ? void 0 : UU.catch((() => null)));
        const EU = this.pageCanvas;
        return this.pageCanvas = null, EU
      }
      endSession(UU) {
        var pU, aU;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = UU, this.endBinding(), UU) {
          try {
            var EU;
            null === (EU = this.host) || void 0 === EU || EU.detach()
          } catch (cU) {
            return void console.warn(`${OU} the session's core kept the page's renderer`, cU)
          }!0 === (null === (pU = this.host) || void 0 === pU ? void 0 : pU.attached()) && console.warn(`${OU} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (aU = this.host) || void 0 === aU ? void 0 : aU.EUU()) && (0, yU.k)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(UU) {
        return this.idleListeners.add(UU), this.noteIdle(), () => {
          this.idleListeners.delete(UU)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const UU = [...this.idleListeners];
        this.idleListeners.clear();
        for (const aU of UU) try {
          aU()
        } catch (pU) {
          console.warn(`${OU} a wait for the previews to close threw`, pU)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const UU = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, yU.k)(null);
        try {
          null === UU || void 0 === UU || UU.free()
        } catch (pU) {
          console.warn(`${OU} the previews' host didn't free as the core recycled`, pU)
        }
        return !0
      }
      endBinding() {
        var UU;
        null === (UU = this.binding) || void 0 === UU || UU.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(UU, pU, aU, EU) {
        const cU = await this.renderingHost(),
          XU = this.module;
        if (null === cU || null === XU) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(cU), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(XU)
        }));
        const dU = this.nextId++,
          HU = this.deps.createCanvas(),
          [sU, hU] = (0, mU.g)(pU, aU, this.deps.dpr(), EU);
        HU.width = sU, HU.height = hU;
        const DU = !!(0, AU.m)("preview") && ((0, nU.e)().previewNotes = "1", !0);
        if (!this.guarded((() => (XU.iG(dU, HU), cU.open(dU, sU, hU, UU))))) throw this.hostCall(void 0, (() => {
          XU.wG(dU)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const vU = new fp(this, cU, dU, HU, [sU, hU], this.deps);
        return DU && (vU.debugWatch = TU(dU, UU, [sU, hU], (0, SU.O)(), this.deps.openExtras())), this.previews.set(dU, vU), this.startFrames(), vU
      }
      prefetch(UU) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(UU) : Promise.resolve(this.module)).then((async pU => {
          null !== pU && (await (null === UU || void 0 === UU ? void 0 : UU("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(UU) {
        return this.prefetchedOr(UU, this.deps.fetchModel)
      }
      imageFile(UU) {
        return this.prefetchedOr(UU, EU.J)
      }
      prefetchedOr(UU, pU) {
        const aU = this.prefetchedFiles.get(UU);
        return void 0 === aU ? pU(UU) : aU.catch((() => pU(UU)))
      }
      async prefetchPlayerFiles() {
        const UU = this.deps.playerFile().then((UU => this.deps.files.url(UU))),
          pU = await Promise.all([UU, this.deps.images.lifeformAtlasUrl(LU.e)]).catch((() => null));
        if (null === pU) return;
        const [aU, EU] = pU, cU = (UU, pU) => {
          if (null === UU) return;
          const aU = pU(UU);
          this.prefetchedFiles.set(UU, aU), aU.catch((() => {
            this.prefetchedFiles.delete(UU)
          }))
        };
        cU(aU, (UU => this.modelFile(UU))), cU(EU, (UU => this.imageFile(UU)))
      }
      loadModule(UU) {
        return this.moduleLoad ??= this.deps.loadModule(UU).then((UU => (null === UU && (this.moduleLoad = null), UU)), (UU => {
          throw this.moduleLoad = null, UU
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((UU => {
          throw this.animationTable = null, UU
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((UU => (this.modelsFailed(UU), () => new Promise((() => {})))))
      }
      buildModel(UU, pU) {
        return this.startModels(), this.models.then((aU => aU(UU, pU))).then((UU => this.unavailable ? new Promise((() => {})) : UU))
      }
      restartModelsIfFailed() {
        const UU = [...this.previews.values()].some((UU => !UU.idleParked));
        !this.unavailable || this.modelsRestarted || UU || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(UU) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${OU} the model workers didn't start: models won't draw in the previews`, UU))
      }
      called(UU) {
        return 0 !== UU && this.logError(UU, 0), UU
      }
      closePreview(UU) {
        this.previews.delete(UU.id), null !== this.module && UU.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const UU = this.host;
        if (null === UU || this.stopped) return;
        let pU;
        try {
          pU = this.guarded((() => UU.K8(this.deps.now())))
        } catch {
          return
        }
        pU >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(pU) + 1))
      }
      hostOf(UU) {
        if (null !== this.module && this.module !== UU) throw new Error("a second renderer module on one page");
        return this.module = UU, null === this.host && (this.host = this.guarded((() => new UU.xG)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: UU
        } = this;
        null !== UU && this.outsideCall("the game's start or end", (() => {
          UU.hUU(this.deps.game.inGame())
        }))
      }
      takeShaderPack(UU) {
        return this.shaderPackCall = UU, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: UU,
          shaderPackCall: pU
        } = this;
        null !== UU && null !== pU && (this.outsideCall("the shader pack's hand-over", (() => {
          pU(UU) || console.warn(`${OU} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(UU, pU) {
        try {
          this.hostCall(void 0, pU)
        } catch (aU) {
          this.stop(`${UU} threw: ${(0,oU.h)(aU)}`), console.warn(`${OU} the previews stopped: ${UU} threw`, aU)
        }
      }
      async loadAnimations(UU) {
        const pU = (0, cU.moduleBuild)(null),
          aU = this.module;
        try {
          pU.wasm = null === aU ? pU.wasm : this.hostCall(pU.wasm, (() => aU.cn()))
        } catch {}
        let EU, XU;
        try {
          EU = await this.fetchAnimationTable()
        } catch (dU) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: dU
          }, pU)
        }
        if (!this.settleIfBroken()) {
          try {
            XU = UU.XUU(EU)
          } catch (dU) {
            if (this.stopIfBroken(dU)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: dU
            }, pU)
          }
          XU || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, pU)
        }
      }
      async renderingHost() {
        var UU;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (UU = this.whyStopped) && void 0 !== UU ? UU : Up, null;
        const pU = this.host;
        return null !== pU && this.guarded((() => pU.EUU())) ? pU : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var UU;
        const pU = null !== (UU = this.module) && void 0 !== UU ? UU : await this.loadModule();
        if (null === pU) return this.noHostWhy = rp, null;
        const aU = this.hostOf(pU),
          EU = () => this.guarded((() => aU.EUU()));
        if (EU()) return aU;
        const cU = (0, SU.P)();
        if (null !== cU || (0, SU.i)()) return this.noHostWhy = null !== cU ? `its renderer was lost at home: ${cU.why}` : "it is reloading", null;
        const XU = this.deps.createCanvas();
        XU.width = 1, XU.height = 1, this.deps.onPageCanvas(XU);
        const dU = await this.deps.openExtras();
        var HU;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (HU = this.whyStopped) && void 0 !== HU ? HU : Up, null;
        const sU = (0, tU.g)().sampleCount;
        let hU;
        try {
          hU = await (0, PU.J)(pU, "previewRenderer", XU, sU, kU.e, dU)
        } catch (DU) {
          throw (0, PU.F)(DU) ? await this.deps.onRenderFailed("start_failed", DU) : DU instanceof NU.c && this.stopForTrap(DU), DU
        }
        return this.guarded((() => aU.L_(hU))) ? ((0, SU.F)(performance.now()), this.samples = sU, (0, wU.c)(sU), this.pageCanvas = XU, (0, yU.k)(this.registryOf(pU)), aU) : EU() ? aU : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const UU of this.previews.values())
          if (!UU.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(UU, pU) {
        for (const HU of this.previews.values()) HU.feed();
        if (this.stopped) return;
        this.module.kS(this.deps.heldLow()), JU.c.beforeFrame(this.module, pU, "home");
        const aU = this.deps.now(),
          EU = UU.frame(pU);
        (0, xU.d)(this.module);
        const cU = this.deps.now() - aU + UU.Z2();
        this.costs.push(cU), this.costs.length > 120 && this.costs.shift();
        const XU = 0 !== (256 & EU),
          dU = 255 & EU;
        this.lastFrameDrew = 0 !== (512 & EU), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & EU);
        for (const HU of this.previews.values()) {
          if (this.stopped) return;
          HU.collect(XU)
        }
        if (!this.stopped) {
          if (0 !== (512 & EU) && this.deps.onDrew(cU), XU) {
            const pU = UU.KUU();
            for (let UU = 0; UU + 1 < pU.length; UU += 2) pU[UU] === FU.$.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(pU[UU], pU[UU + 1])
          }
          if (dU === dp) {
            const pU = UU.pUU(),
              aU = pU[2] === FU.xd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${aU})`), void this.deps.onRenderFailed(aU, void 0, pU[1], pU[2] === FU.xd.RESTORE_LOST)
          }
          if (dU === Hp) return this.stop(`renderer error ${UU.W8()} (detail ${UU.UUU()})`), void this.deps.onFatal(UU.W8(), UU.UUU());
          if (dU === sp) return this.stop("the page's renderer went with its session"), void console.warn(`${OU} the previews stopped: the page's renderer went with its session`);
          (0, fU.d)(pU), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Up : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, SU.i)() && null === (0, SU.P)()
      }
      get isTrapped() {
        return null !== this.module && ((0, NU.i)(this.module) || "failed" === (0, DU.s)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(UU, pU) {
        if (this.settleIfBroken()) return UU;
        try {
          return pU()
        } catch (aU) {
          if (this.stopIfBroken(aU)) return UU;
          throw aU
        }
      }
      guarded(UU) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return UU()
        } catch (pU) {
          throw this.stopIfBroken(pU), pU
        }
      }
      registryOf(UU) {
        return {
          YG: (pU, aU) => {
            this.hostCall(void 0, (() => {
              UU.YG(pU, aU)
            }))
          },
          mG: pU => {
            this.hostCall(void 0, (() => {
              UU.mG(pU)
            }))
          },
          ...void 0 === UU.JG ? {} : {
            JG: (pU, aU) => {
              this.hostCall(void 0, (() => {
                var EU;
                null === (EU = UU.JG) || void 0 === EU || EU.call(UU, pU, aU)
              }))
            }
          },
          ...void 0 === UU.uG ? {} : {
            uG: pU => {
              this.hostCall(void 0, (() => {
                var aU;
                null === (aU = UU.uG) || void 0 === aU || aU.call(UU, pU)
              }))
            }
          },
          ...void 0 === UU.fUU ? {} : {
            fUU: (pU, aU, EU, cU) => {
              this.hostCall(void 0, (() => {
                var XU;
                null === (XU = UU.fUU) || void 0 === XU || XU.call(UU, pU, aU, EU, cU)
              }))
            }
          },
          ...void 0 === UU.TUU ? {} : {
            TUU: (pU, aU, EU, cU) => {
              this.hostCall(void 0, (() => {
                var XU;
                null === (XU = UU.TUU) || void 0 === XU || XU.call(UU, pU, aU, EU, cU)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Up), (0, yU.k)(null)), !0)
      }
      stopIfBroken(UU) {
        return (0, PU.C)(UU) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,oU.h)(UU)}`), (0, yU.k)(null), this.deps.onRenderFailed("frames_refused", UU), !0) : !(null === this.module || !(0, NU.l)(this.module, UU)) && (this.stopForTrap(UU), !0)
      }
      stopForTrap(UU) {
        this.stop(`their module trapped: ${(0,oU.h)(UU)}`), (0, yU.k)(null), (0, gU.e)("previews", UU)
      }
      stop(UU) {
        this.stopped = !0, this.stopCause ??= UU;
        for (const pU of this.previews.values()) pU.abandon();
        this.noteIdle()
      }
      logError(UU, pU) {
        const aU = `${UU}:${pU}`;
        this.loggedErrors.has(aU) || (this.loggedErrors.add(aU), console.warn(`${OU} error ${UU} (detail ${pU})`))
      }
    }
    let lp = null;

    function Rp() {
      return lp ??= new qp(np()), lp
    }
    var Fp = aU(438),
      Pp = aU(3828),
      Ip = aU(43185);
    const Zp = {
        wave: 0,
        clap: 1,
        point: 2,
        shrug: 3,
        cheer: 4,
        sit: 5,
        beeFly: 6,
        bow: 7,
        jesterDance: 8,
        shiver: 9,
        snowAngel: 10,
        mobIdle: 11,
        caveGolem: 12,
        magmaGolem: 13,
        frostWraith: 14,
        tikiTerror: 15,
        gunReady: 16,
        gunAimed: 17
      },
      xp = "[bloxd-previews]";

    function zp(UU, pU) {
      const {
        canvas: aU
      } = pU;
      aU.style.width = "100%", aU.style.height = "100%", aU.style.display = "block", UU.appendChild(aU)
    }

    function Bp(UU) {
      const pU = UU.getBoundingClientRect();
      return [pU.width, pU.height]
    }
    const Yp = new WeakSet;

    function Np(UU) {
      const pU = (0, Ip.f)(UU),
        aU = null === pU ? -1 : Gp(pU);
      return -1 !== aU ? aU : (Yp.has(UU) || (Yp.add(UU), console.warn(`${xp} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Lp(UU) {
      return null === UU ? -1 : Gp(UU)
    }

    function Gp(UU) {
      var pU;
      return null !== (pU = Zp[UU]) && void 0 !== pU ? pU : -1
    }
    var Sp = aU(55682),
      ip = aU(40413),
      jp = aU(46359);
    const ep = function(UU, pU) {
        const aU = jp.COSMETIC_MODEL_KEYS.get(UU);
        if (void 0 === aU) return console.warn(`[bloxd-previews] scene model ${UU} isn't a Player attachment model`), null;
        return {
          model: aU,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: pU
        }
      }("preview_scene", Pp.g),
      Qp = {
        min: 32,
        max: {
          alpha: Pp.e.yaw,
          beta: Pp.e.pitch,
          radius: Pp.e.radius
        }.radius
      };
    class tp {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.petMirrored = UU, this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(UU, pU) {
        const aU = void 0 === UU ? null : (0, ip.k)(UU),
          EU = void 0 === pU ? null : (0, ip.h)(pU);
        return aU === this.pet && EU === this.aura || (this.pet = aU, this.aura = EU, this.companions = {
          pet: aU && Jp(aU, this.petMirrored),
          aura: EU && yp(EU)
        }), this.companions
      }
    }

    function Jp(UU, pU) {
      var aU;
      const EU = jp.COSMETIC_MODEL_KEYS.get(UU.model);
      if (void 0 === EU) return console.warn(`[bloxd-previews] pet model ${UU.model} isn't a Player attachment model`), null;
      const {
        scale: cU,
        followOffset: XU,
        yawOffset: dU,
        bobAmplitude: HU,
        bobHz: sU,
        clips: hU
      } = UU, [DU, vU, AU] = XU;
      return {
        model: EU,
        scale: cU,
        offset: pU ? [-DU, vU, AU] : XU,
        yawOffset: pU ? -dU : dU,
        bobAmplitude: HU,
        bobHz: sU,
        flyClip: null !== (aU = null === hU || void 0 === hU ? void 0 : hU.fly) && void 0 !== aU ? aU : null
      }
    }

    function yp(UU) {
      const {
        opts: pU,
        half: aU
      } = (0, Sp.e)(UU);
      return {
        opts: JSON.stringify(pU),
        offset: UU.offset,
        half: aU
      }
    }
    var kp = aU(6452),
      op = aU(42668);

    function gp(UU) {
      if (0 === UU.width || 0 === UU.height) return null;
      const pU = document.createElement("canvas");
      pU.width = UU.width, pU.height = UU.height;
      const aU = pU.getContext("2d");
      return aU ? (aU.drawImage(UU, 0, 0), pU) : null
    }

    function mp(UU, pU, aU) {
      return new Promise((EU => {
        const cU = setTimeout((() => {
            XU(), EU(null)
          }), aU),
          XU = pU((() => {
            clearTimeout(cU);
            const pU = UU();
            EU(null === pU ? null : gp(pU))
          }))
      }))
    }
    var wp = aU(7096);
    const Op = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };

    function Ua(UU) {
      let {
        animation: pU,
        size: aU
      } = UU;
      const {
        aimed: EU,
        ready: cU
      } = Op;
      return (Np(pU) === Zp.gunAimed ? EU : cU) * aU
    }

    function pa(UU, pU, aU, EU) {
      let [cU, XU] = EU;
      const dU = (UU + .5) * cU / pU,
        HU = Math.min(Math.max(cU / pU, 2 * aU * XU), 2 * Math.max(dU, cU - dU));
      return {
        left: dU - HU / 2,
        width: HU
      }
    }

    function aa(UU) {
      return JSON.stringify(Object.fromEntries(UU.cosmetics))
    }

    function Ea(UU, pU) {
      return String(Math.round(1e3 * UU) + pU)
    }
    class ca {
      constructor(UU, pU, aU, EU, cU) {
        this.onDrawn = cU, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, UU(aU.width, EU[1], EU).then((UU => {
          if (this.closed) return void UU.close();
          zp(pU, UU);
          const {
            style: aU
          } = UU.canvas;
          aU.position = "absolute", aU.top = "0", aU.visibility = "hidden", this.preview = UU, this.apply()
        })).catch((UU => {
          console.error(`${xp} couldn't open a lineup figure`, UU)
        }))
      }
      isDrawn(UU) {
        return this.loaded && this.given === UU
      }
      update(UU, pU, aU, EU, cU, XU) {
        this.figure = UU, this.emote = pU, this.shown = aU, this.order = EU, this.span = cU, this.lineup = XU, this.apply()
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.preview) || void 0 === UU || UU.close(), this.preview = null
      }
      apply() {
        var UU;
        const {
          preview: pU,
          figure: aU,
          lineup: EU
        } = this;
        if (null === pU || null === aU) return;
        this.given !== aU ? (this.given = aU, this.loaded = !1, this.setFigure(pU, aU), pU.untilSettled().then((() => {
          this.given !== aU || this.closed || pU.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(pU, aU);
        const {
          left: cU,
          width: XU
        } = this.span;
        pU.resize(XU, EU[1], EU);
        const {
          style: dU
        } = pU.canvas;
        dU.top = -(null !== (UU = aU.lift) && void 0 !== UU ? UU : 0) * EU[1] + "px", dU.left = `${cU}px`, dU.width = `${XU}px`, dU.zIndex = this.order, dU.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(UU, pU) {
        var aU;
        this.givenEmote = this.emote;
        const EU = null === pU.oR ? 0 : null !== (aU = (0, wp.e)(pU.oR)) && void 0 !== aU ? aU : 0,
          cU = null === this.emote ? Np(pU.animation) : Lp(this.emote);
        UU.setFigure(aa(pU), EU, cU, pU.size)
      }
    }
    class Xa {
      constructor(UU, pU) {
        this.open = pU, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Bp(UU), this.layer = document.createElement("div");
        const {
          style: aU
        } = this.layer;
        aU.position = "relative", aU.isolation = "isolate", aU.overflow = "hidden", aU.width = "100%", aU.height = "100%", aU.pointerEvents = "none", UU.appendChild(this.layer)
      }
      show(UU) {
        this.view = UU, this.place()
      }
      resize(UU, pU) {
        this.size = [UU, pU], this.place()
      }
      close() {
        for (const UU of this.figures) UU.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: UU,
          shown: pU,
          emotes: aU
        } = this.view;
        for (const cU of this.figures.splice(UU.length)) cU.close();
        const {
          size: EU
        } = this;
        UU.forEach(((cU, XU) => {
          var dU, HU;
          const sU = pa(XU, UU.length, Ua(cU), EU);
          this.figures[XU] ??= new ca(this.open, this.layer, sU, EU, (() => {
            this.checkDrawn()
          })), this.figures[XU].update(cU, null !== (dU = null === aU || void 0 === aU ? void 0 : aU[XU]) && void 0 !== dU ? dU : null, null !== (HU = pU[XU]) && void 0 !== HU && HU, Ea(cU.size, XU), sU, EU)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: UU
        } = this;
        var pU;
        UU.figures.every(((pU, aU) => !UU.shown[aU] || this.figures[aU].isDrawn(pU))) && this.drawnView !== UU && (this.drawnView = UU, null === (pU = UU.onDrawn) || void 0 === pU || pU.call(UU))
      }
    }
    const da = new Uint32Array(5);

    function Ha(UU) {
      return Fp.d.indexOf(UU)
    }
    class sa {
      constructor(UU, pU) {
        this.preview = UU, this.showView = pU
      }
      show(UU) {
        this.showView(this.preview, UU)
      }
      resize(UU, pU) {
        this.preview.resize(UU, pU)
      }
      close() {
        this.preview.close()
      }
    }
    class ha {
      constructor(UU, pU) {
        this.preview = UU, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = da, this.tunings = void 0, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.nametagSet = Promise.resolve(), this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.roomHidden = !1, this.turned = 0, this.tunings = new tp("inventory" === pU), "inventory" === pU && this.setOrbit(Pp.b.inventory), this.detachControls = (0, kp.g)(UU, (() => {
          var UU;
          return this.roomDrawn ? Qp : null !== (UU = this.zoom) && void 0 !== UU ? UU : kp.d
        }), (() => this.roomDrawn), (pU => {
          this.turned += pU, UU.turn(pU)
        })), this.dev = {
          canvas: () => UU.canvas,
          captureFrame: pU => mp((() => UU.isClosed ? null : UU.canvas), zU.c, pU),
          isolateHead: () => {
            console.warn(`${xp} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${xp} isolatePet: noa's character preview only`)
          },
          fitOutfit: UU => {
            this.hideRoom(!UU), UU || console.warn(`${xp} fitOutfit: a tall outfit still moves the camera out for this capture`)
          },
          drawAt: pU => {
            UU.drawAt(pU)
          }
        }, this.apply(), this.ready = UU.untilSettled().then((() => {
          if (UU.isStopped) throw new Error(`${xp} the previews stopped before the character drew: ${UU.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(UU, pU) {
        this.cosmetics[UU] = pU, this.apply()
      }
      setArmour(UU) {
        UU.length === this.armour.length && UU.every(((UU, pU) => UU === this.armour[pU])) || (this.armour = UU, this.apply())
      }
      get roomDrawn() {
        return this.sceneShown && !this.roomHidden
      }
      showScene(UU) {
        UU !== this.sceneShown && (this.sceneShown = UU, this.roomHidden || this.placeRoom(UU))
      }
      hideRoom(UU) {
        UU !== this.roomHidden && (this.roomHidden = UU, this.sceneShown && (this.placeRoom(!UU), this.preview.turn(UU ? -this.turned : this.turned), UU && this.setOrbit(Pp.b.player)))
      }
      placeRoom(UU) {
        this.preview.setScene(UU ? ep : null), UU && this.setOrbit(Pp.e)
      }
      setParked(UU) {
        this.preview.setParked(UU)
      }
      setStill(UU) {
        this.preview.setStill(UU)
      }
      setNametag(UU) {
        var pU;
        if (this.nametag = UU, null === (pU = this.stopRasteringNametag) || void 0 === pU || pU.call(this), this.stopRasteringNametag = null, null === UU || void 0 === UU || !UU.name) return this.preview.setNametag("", "null", "null"), void(this.nametagSet = Promise.resolve());
        const aU = () => {
          this.preview.setNametag(UU.name, JSON.stringify(UU.nameColour), JSON.stringify(UU.ranks))
        };
        this.nametagSet = op.i.untilLoadedFor(UU.name).then((() => {
          this.nametag !== UU || this.preview.isClosed || (aU(), this.stopRasteringNametag = (0, op.f)(aU))
        }))
      }
      async untilNametagSet() {
        const UU = this.nametagSet;
        await UU, this.nametagSet !== UU && await this.untilNametagSet()
      }
      playEmote(UU) {
        null === UU || UU !== this.emote ? (this.emote = UU, this.apply()) : this.preview.replay()
      }
      untilDrawn(UU) {
        return this.preview.untilSettled()
      }
      untilShown() {
        return this.preview.untilShown()
      }
      lastShown() {
        return this.preview.lastShown
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(UU) {
        let {
          yaw: pU,
          pitch: aU,
          radius: EU
        } = UU;
        const cU = this.preview.orbit;
        null !== cU && this.preview.setOrbit({
          alpha: pU,
          beta: aU,
          radius: null !== EU && void 0 !== EU ? EU : cU.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(UU) {
        this.zoom = UU;
        const pU = this.preview.orbit;
        null !== UU && null !== pU && this.preview.setOrbit({
          ...pU,
          radius: UU.radius
        })
      }
      resize(UU, pU, aU) {
        this.preview.resize(UU, pU, void 0, aU)
      }
      close() {
        var UU;
        null === (UU = this.stopRasteringNametag) || void 0 === UU || UU.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Lp(this.emote));
        const UU = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        UU !== this.companions && (this.companions = UU, this.preview.setCompanions(UU))
      }
    }

    function Da(UU, pU) {
      let {
        mobType: aU,
        variation: EU,
        animation: cU
      } = pU;
      UU.setMob(Ha(aU), null !== EU && void 0 !== EU ? EU : "", 1, Np(cU))
    }

    function va(UU, pU) {
      let {
        mobType: aU,
        variation: EU,
        metaInfo: cU,
        tamed: XU
      } = pU;
      UU.setPet(Ha(aU), EU, cU, XU)
    }
    const Aa = {
      player: Ep,
      store: cp,
      showcase: Xp,
      inventory: Ep
    };
    class na {
      constructor(UU) {
        this.page = UU, this.client = "wasm"
      }
      async openMob(UU) {
        return new sa(await this.open(UU, ap), Da)
      }
      async openPet(UU) {
        return new sa(await this.open(UU, ap), va)
      }
      openMobLineup(UU) {
        return new Xa(UU, ((UU, pU, aU) => this.page.openPreview(ap, UU, pU, aU)))
      }
      async openCharacter(UU, pU) {
        return new ha(await this.open(UU, Aa[pU]), pU)
      }
      async open(UU, pU) {
        const [aU, EU] = Bp(UU), cU = await this.page.openPreview(pU, aU, EU);
        return zp(UU, cU), cU
      }
    }
  },
  55665: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55674: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
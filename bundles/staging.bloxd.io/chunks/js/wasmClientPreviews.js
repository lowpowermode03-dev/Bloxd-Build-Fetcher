export const id = 85;
export const ids = [85, 361];
export const modules = {
  55350: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      f: () => Dm
    });
    var dm = Um(4714);

    function xm(mm) {
      return void 0 === mm ? void 0 : [mm[0], mm[1], mm[2]]
    }

    function Am(mm) {
      const Hm = mm.particles;
      return {
        opts: {
          texture: Hm.texture,
          capacity: Hm.capacity,
          minLifeTime: Hm.minLifeTime,
          maxLifeTime: Hm.maxLifeTime,
          minSize: Hm.minSize,
          maxSize: Hm.maxSize,
          minEmitPower: Hm.minEmitPower,
          maxEmitPower: Hm.maxEmitPower,
          emitRate: Hm.emitRate,
          gravity: xm(Hm.gravity),
          dir1: xm(Hm.dir1),
          dir2: xm(Hm.dir2),
          colorGradients: Hm.colorGradients,
          blendMode: Hm.blendMode
        },
        half: [Hm.width / 2, Hm.height / 2, Hm.depth / 2]
      }
    }

    function Dm(mm, Hm) {
      const Um = Um => {
        switch (mm.blendMode) {
          case dm.d.OneOne:
            return [Um[0] * Hm, Um[1] * Hm, Um[2] * Hm, Um[3]];
          case dm.d.Multiply:
            return [255 - (255 - Um[0]) * Hm, 255 - (255 - Um[1]) * Hm, 255 - (255 - Um[2]) * Hm, Um[3]];
          default:
            return [Um[0], Um[1], Um[2], Um[3] * Hm]
        }
      };
      return {
        ...mm,
        colorGradients: mm.colorGradients.map((mm => ({
          ...mm,
          minColor: Um(mm.minColor),
          ...mm.maxColor && {
            maxColor: Um(mm.maxColor)
          }
        })))
      }
    }
  },
  40100: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm,
      g: () => Pm,
      k: () => Bm
    });
    var dm = Um(135);
    const xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Am = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Dm = xm;
    new Map, new Map, new Map;

    function Bm(mm) {
      var Hm;
      return null !== (Hm = (0, dm.c)(Am, mm)) && void 0 !== Hm ? Hm : null
    }

    function Pm(mm) {
      var Hm;
      return null !== (Hm = (0, dm.c)(Dm, mm)) && void 0 !== Hm ? Hm : null
    }

    function Lm(mm, Hm) {
      const Um = mm[Hm];
      return void 0 === Um || null === ("pet" === Hm ? Bm(Um) : Pm(Um)) ? null : Um
    }
  },
  42975: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      g: () => Am
    });
    const dm = new WeakMap;

    function xm(mm, Hm) {
      return dm.set(mm, Hm), mm
    }

    function Am(mm) {
      var Hm;
      return null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : null
    }
  },
  42364: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      e: () => xm,
      i: () => Dm
    });
    const dm = 4e5,
      xm = 16e5,
      Am = 2;

    function Dm(mm, Hm, Um) {
      let [xm, Dm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, Hm], Bm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm, Pm = Math.min(Number.isFinite(Um) && Um > 0 ? Um : 1, Am);
      const Lm = Math.max(0, xm, mm) * Math.max(0, Dm, Hm) * Pm * Pm;
      return Lm > Bm && (Pm *= Math.sqrt(Bm / Lm)), [Math.max(1, Math.floor(Math.max(0, mm) * Pm)), Math.max(1, Math.floor(Math.max(0, Hm) * Pm))]
    }
  },
  55333: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      fetchAndDecode: () => Bm,
      gunzipped: () => Dm,
      moduleBuild: () => Am,
      reportDataLoadFailureLater: () => Pm
    });
    var dm = Um(478);
    const xm = "[bloxd-wasm-client]";

    function Am(mm) {
      const Hm = {
        wasm: "unknown",
        client: String(dm.d)
      };
      try {
        var Um;
        Hm.wasm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.Ha()) && void 0 !== Um ? Um : Hm.wasm
      } catch {}
      return Hm
    }
    async function Dm(mm) {
      if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: Hm
        } = await Um.e(332).then((() => Um(43448)));
        return Hm(mm)
      }
      const Hm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(Hm).arrayBuffer())
    }
    async function Bm(mm, Hm) {
      let Um;
      try {
        Um = await mm()
      } catch (dm) {
        return {
          stage: "fetch",
          error: dm
        }
      }
      try {
        return Hm(Um) ? null : {
          stage: "decode",
          error: null
        }
      } catch (dm) {
        return {
          stage: "decode",
          error: dm
        }
      }
    }

    function Pm(mm, Hm, dm, Am) {
      Promise.all([Um.e(106), Um.e(308), Um.e(152), Um.e(172)]).then((() => Um(42636))).then((Um => {
        let {
          reportDataLoadFailure: xm
        } = Um;
        xm(mm, Hm, dm, Am)
      }), (Hm => {
        console.warn(`${xm} ${mm} didn't load, and the report couldn't be sent`, dm.error, Hm)
      }))
    }
  },
  55324: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      WasmPreviewHost: () => UU,
      pageBuiltInAnimationPack: () => Pm,
      pagePreviews: () => pH,
      previewModule: () => FH
    });
    var dm = Um(4164),
      xm = Um(55333);
    const Am = [3e4, 12e4, 3e5];
    class Dm {
      constructor(mm) {
        this.deps = mm, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((mm => {
          this.resolveSet = mm
        }))
      }
      provide(mm) {
        return this.loading ??= this.load(mm), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(mm) {
        if (null !== this.setBytes) {
          if (mm.YG(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const Hm = this.instance,
          Um = (0, xm.moduleBuild)(mm),
          dm = await (0, xm.fetchAndDecode)((() => this.deps.fetch()), (Um => {
            if (Hm !== this.instance) return this.setBytes = Um, !0;
            const dm = mm.YG(Um);
            return dm && (this.setBytes = Um, this.resolveSet(Um)), dm
          }));
        if (null !== dm && Hm === this.instance) {
          if ("fetch" === dm.stage) {
            this.loading = null;
            const Um = Am[this.retries++];
            void 0 !== Um && this.deps.later((() => {
              Hm === this.instance && this.provide(mm)
            }), Um)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(dm, Um))
        }
      }
    }
    let Bm = null;

    function Pm() {
      return Bm ??= new Dm({
        fetch: async () => (0, xm.gunzipped)(await (0, dm.J)(Lm(), {
          priority: "low"
        })),
        onFailed: (mm, Hm) => {
          (0, xm.reportDataLoadFailureLater)("builtInAnimations", Lm(), mm, Hm)
        },
        later: (mm, Hm) => {
          setTimeout(mm, Hm)
        }
      }), Bm
    }

    function Lm() {
      return Um(55340)
    }
    var Fm = Um(4159),
      hm = Um(1478),
      bm = Um(2342),
      am = Um(7604);
    const km = "taken";

    function Rm(mm) {
      return `previewDraws${mm}`
    }
    const lm = ", frame not whole";
    class Im {
      constructor(mm, Hm) {
        this.id = mm, this.openedAt = Hm, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(mm) {
        this.look(mm, "shown")
      }
      held(mm) {
        this.look(mm, "held")
      }
      note() {
        var mm;
        const Hm = null === (mm = window.bloxdRenderDebug) || void 0 === mm ? void 0 : mm[Rm(this.id)];
        return void 0 === Hm || Hm === km ? null : Hm
      }
      look(mm, Hm) {
        if (this.done) return;
        "shown" === Hm ? this.shownAt ??= mm : this.heldAt ??= mm;
        const Um = this.note();
        null === Um || Um.endsWith(lm) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", mm, Um)
      }
      timedOut() {
        var mm;
        const Hm = this.note(),
          Um = !(null !== Hm && !Hm.endsWith(lm)) && null !== this.heldAt,
          dm = Um ? this.heldAt : null !== (mm = this.shownAt) && void 0 !== mm ? mm : this.heldAt;
        this.log(Um ? "held" : "shown", null !== dm && void 0 !== dm ? dm : this.openedAt, null !== Hm && void 0 !== Hm ? Hm : "no renderer note in 5 s")
      }
      log(mm, Hm, Um) {
        this.stop();
        const dm = window.bloxdRenderDebug;
        void 0 !== dm && (dm[Rm(this.id)] = km), (0, bm.j)("preview", `${mm} ${this.id} after ${Math.round(Hm-this.openedAt)} ms: ${Um}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var mm;
        this.stop(), null === (mm = window.bloxdRenderDebug) || void 0 === mm || delete mm[Rm(this.id)]
      }
    }
    var Nm = Um(986),
      sm = Um(7338),
      pm = Um(5455),
      Mm = Um(977),
      Km = Um(2544),
      Qm = Um(8570),
      qm = Um(42528),
      cm = Um(42572),
      Xm = Um(45007),
      tm = Um(45100),
      jm = (Um(42682), Um(42356));
    var Zm = Um(42773),
      Cm = Um(42783),
      nm = Um(42787),
      om = Um(42539),
      zm = Um(45078),
      Jm = Um(45085),
      um = Um(42521),
      Tm = Um(44866),
      em = Um(44901),
      Sm = Um(42829),
      rm = Um(44928),
      gm = Um(44935),
      ym = Um(44921),
      Em = Um(45013),
      Vm = Um(42394),
      Wm = Um(42338),
      Om = Um(4157),
      fm = Um(42364),
      Gm = Um(6878);
    const wm = "[bloxd-previews]",
      Ym = "their module trapped elsewhere",
      im = "it has no renderer build",
      mH = 0,
      HH = 1,
      UH = 2,
      dH = 3,
      xH = 1,
      AH = 2,
      DH = 3,
      BH = 0,
      PH = 1,
      LH = 2;

    function FH(mm) {
      const Hm = mm,
        Um = (0, qm.ob)(mm),
        dm = (0, qm.C)(mm);
      return null !== Um && null !== dm && "function" === typeof Hm.pG && "function" === typeof Hm.uG && "function" === typeof Hm.wG && "function" === typeof Hm.iG ? Hm : null
    }

    function hH() {
      return Um(55343)
    }
    async function bH(mm, Hm, dm) {
      var Am;
      let Dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === mm && (0, um.H)();
      const Bm = Jm.e.inGame(),
        Pm = await (0, um.hb)();
      if (null === Pm || (0, qm.D)(Pm) || (0, um.g)()) return;
      const Lm = "webgpu" === Pm.backend;
      if (!Lm && "lost" !== mm) return;
      const hm = Lm && (0, Mm.m)(Pm.adapter, null !== dm && void 0 !== dm ? dm : null, "lost" === mm, Dm),
        bm = null !== (Am = "lost" === mm ? (0, cm.j)((0, Fm.V)() ? (0, qm.ob)((0, Fm.D)()) : null) : void 0) && void 0 !== Am ? Am : Hm,
        am = Lm ? (0, qm.Jb)(mm, void 0, (0, cm.b)(bm)) : (0, Km.k)() ? null : Km.d;
      if (null === am) {
        (0, um.A)(), Bm && (0, sm.f)();
        try {
          await async function(mm, Hm, dm, Am, Dm) {
            let {
              from: Bm,
              restoreLost: Pm,
              adapterRemembered: Lm
            } = Dm;
            const hm = (0, Fm.V)(),
              {
                flushCrashReports: bm,
                reportRenderReload: am
              } = await Promise.resolve().then((() => Um(42636)));
            am(mm.backend, Am, (0, xm.moduleBuild)(hm ? (0, Fm.D)() : null), {
              from: Bm,
              cause: Hm,
              restoreLost: Pm,
              adapterRemembered: Lm,
              hiddenRestores: ym.c.restored,
              ...aH(mm, Hm, dm)
            }), await bm(em.e)
          }(Pm, mm, bm, null !== dm && void 0 !== dm ? dm : "start_failed" === mm ? 0 : 1, {
            from: Bm ? "game" : "home",
            restoreLost: Dm,
            adapterRemembered: hm
          })
        } catch (Rm) {
          console.warn(`${wm} ${Pm.backend} failed at home (${mm}), and its report couldn't be sent`, Rm)
        }
        await (0, pm.f)(), (0, em.j)()
      } else {
        var km;
        const Hm = aH(Pm, mm, bm),
          dm = `${Lm?"WebGPU":"WebGL"} failed at home (${mm}${void 0===Hm.error?"":`: ${Hm.error instanceof Error?Hm.error.message:(0,Wm.g)(Hm.error)}`}) and ${am}`;
        console.warn(`${wm} ${dm}: the previews stop`, null !== (km = Hm.error) && void 0 !== km ? km : ""), (0, um.C)({
          why: dm,
          webgpu: Lm
        });
        try {
          const {
            countRenderLost: dm
          } = await Promise.resolve().then((() => Um(42636)));
          dm(mm, Hm.error, Hm.context)
        } catch (lm) {
          console.warn(`${wm} ${Pm.backend} failed at home (${mm}), and its count couldn't be sent`, lm)
        }
      }
    }

    function aH(mm, Hm, Um) {
      let {
        adapter: dm
      } = mm;
      return {
        error: Um,
        context: {
          adapter: dm,
          boundAtMs: "start_failed" === Hm ? null : (0, um.Z)(),
          indirectHangs: (0, um.J)(),
          restoresSkipped: (0, um.db)()
        }
      }
    }
    let kH = im;
    async function RH(mm) {
      if (!(0, Fm.V)()) {
        await (null === mm || void 0 === mm ? void 0 : mm("renderer pick", {
          longStep: !0
        }));
        const Hm = await (0, um.hb)();
        if (null === Hm) return kH = im, null;
        if ((0, qm.D)(Hm)) return kH = function(mm) {
          return (0, qm.G)(mm) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${mm.missing.join(", ")}`
        }(Hm), null;
        const Um = await Hm.load();
        if (await (null === mm || void 0 === mm ? void 0 : mm("renderer instantiation", {
            longStep: !0
          })), await (0, Tm.e)(Um), !(0, Fm.V)()) return kH = `its ${Hm.backend} renderer build didn't load`, null
      }
      const Hm = FH((0, Fm.D)());
      return null === Hm && (kH = "its module has no previews"), Hm
    }
    class lH {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.page = mm, this.host = Hm, this.id = Um, this.canvas = dm, this.size = xm, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const Dm = {
            ...Am.images,
            glbUrl: mm => {
              var Hm;
              return null !== (Hm = this.models.drawnUrl(mm)) && void 0 !== Hm ? Hm : Am.images.glbUrl(mm)
            }
          },
          Bm = Hm => mm.modelFile(Hm);
        this.images = new Xm.h(Dm, (mm => {
          console.warn(`${wm} image ${mm.key.kind}:${mm.key.index}:${mm.key.word} failed`, mm.error)
        }), {
          fetchFile: Bm,
          fetchImage: Hm => mm.imageFile(Hm),
          onLateAnswer: () => {
            this.loadUnseen = !0, this.changed()
          }
        }), mm.startModels(), this.models = new Zm.i(Am.files, ((Hm, Um) => mm.buildModel(Hm, Um)), (mm => {
          console.warn(`${wm} model file ${mm.file} (${mm.url}) failed`, mm.error)
        }), {
          fetchFile: Bm,
          onWritten: (mm, Hm) => {
            this.images.glbWritten(mm, Hm)
          },
          onTaken: (mm, Hm) => {
            this.images.glbTaken(mm, Hm)
          }
        }), this.write = (mm, Hm, Um) => {
          if (this.closed) return !0;
          if (mm === Zm.d) {
            const mm = new DataView(Um.buffer, Um.byteOffset, nm.d),
              dm = mm.getUint32(0, !0),
              xm = mm.getUint32(nm.g, !0),
              Am = this.page.hostCall(LH, (() => this.host.Smm(this.id, dm, Hm, Um.subarray(nm.d))));
            return this.outcomes.push([xm, Am]), !0
          }
          return mm === Xm.e && (this.page.hostCall(void 0, (() => {
            this.host.gmm(this.id, Um)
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
      resize(mm, Hm, Um, dm) {
        if (this.closed) return;
        this.shownAt = [mm, Hm, Um, dm];
        const xm = this.drawScale,
          [Am, Dm] = null === xm ? (0, fm.i)(mm, Hm, this.page.dpr(), Um, dm) : [Math.max(1, Math.floor(mm * xm)), Math.max(1, Math.floor(Hm * xm))];
        Am === this.size[0] && Dm === this.size[1] || (this.size = [Am, Dm], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Am, Dm)
        })), this.changed())
      }
      drawAt(mm) {
        this.drawScale = mm, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(mm, Hm, Um, dm) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.fmm(this.id, mm, Hm, Um, dm))))
      }
      setPet(mm, Hm, Um, dm) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Ymm(this.id, mm, Hm, Um, dm))))
      }
      setPlayer(mm, Hm, Um) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Vmm(this.id, mm, Hm, Um))))
      }
      setCompanions(mm) {
        var Hm;
        let {
          pet: Um,
          aura: dm
        } = mm;
        if (this.closed) return;
        const xm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.model) && void 0 !== Hm ? Hm : -1,
          Am = new Float64Array(Um ? [Um.scale, ...Um.offset, Um.yawOffset, Um.bobAmplitude, Um.bobHz] : []),
          Dm = new Float64Array(dm ? [...dm.offset, ...dm.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var mm, Hm;
          this.host.Emm(this.id, xm, Am, null !== (mm = null === Um || void 0 === Um ? void 0 : Um.flyClip) && void 0 !== mm ? mm : "", null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.opts) && void 0 !== Hm ? Hm : "", Dm)
        }))
      }
      setScene(mm) {
        if (this.closed) return;
        const Hm = new Float64Array(mm ? [mm.scale, ...mm.offset, mm.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Um;
          this.host.imm(this.id, null !== (Um = null === mm || void 0 === mm ? void 0 : mm.model) && void 0 !== Um ? Um : -1, Hm)
        }))
      }
      turn(mm) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, mm)
        })))
      }
      setNametag(mm, Hm, Um) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Gmm(this.id, mm, Hm, Um)
        })))
      }
      setFigure(mm, Hm, Um, dm) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Wmm(this.id, mm, Hm, Um, dm))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const mm = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === mm || mm.length < 3 ? null : {
          alpha: mm[0],
          beta: mm[1],
          radius: mm[2]
        }
      }
      setOrbit(mm) {
        let {
          alpha: Hm,
          beta: Um,
          radius: dm
        } = mm;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.wmm(this.id, Hm, Um, dm)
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
      setParked(mm) {
        this.closed || mm === this.parked || (this.parked = mm, mm ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(mm) {
        this.closed || mm === this.still || (this.still = mm, mm || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((mm => {
          this.settled.push(mm)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((mm => {
          this.shownWaits.push(mm), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const mm = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || mm ? "capped" : "whole"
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, zm.i)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, jm.y)(), this.page.wake()
      }
      endRestage() {
        var mm;
        this.restaging = !1, null === (mm = this.restageHold) || void 0 === mm || mm.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [mm, Hm] of this.outcomes) {
          const Um = Hm === BH ? [] : [Hm === PH ? mm : (mm | Zm.g) >>> 0];
          this.models.taken(mm, Um)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(mm) {
        let Hm = !1;
        if (mm) {
          const mm = this.host.UHm(this.id);
          for (const Hm of mm) this.models.request(Hm);
          const Um = this.host.HHm(this.id);
          Um.length > 0 && this.images.onEvent(Um), Hm = mm.length > 0 || Um.length > 0
        }
        this.changedSinceFrame = !1;
        const Um = Hm || this.loading;
        this.quiet = Um ? 0 : this.quiet + 1;
        const dm = performance.now(),
          xm = null === this.collectedAt ? 0 : Math.min(Math.max(dm - this.collectedAt, 0), 100);
        if (this.collectedAt = dm, Um) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var Am;
          this.shownWhole = !0, this.unshownMs = 0, null === (Am = this.debugWatch) || void 0 === Am || Am.shown(dm)
        } else {
          var Dm;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += xm, this.unshownMs >= 1e4) null === (Dm = this.debugWatch) || void 0 === Dm || Dm.held(dm)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(mm) {
        var Hm;
        this.page.hostCall(void 0, (() => {
          const Hm = this.host.close(this.id);
          Hm.length > 0 && this.images.onEvent(Hm), this.page.isBroken || mm.wG(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (Hm = this.debugWatch) || void 0 === Hm || Hm.close()
      }
      resolveSettled() {
        this.settled = IH(this.settled)
      }
      resolveShown() {
        this.shownWaits = IH(this.shownWaits)
      }
    }

    function IH(mm) {
      for (const Hm of mm) Hm();
      return []
    }
    class NH {
      constructor(mm) {
        this.deps = mm, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = im, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: mm => {
            this.modelsFailed(mm)
          },
          onWorkerLost: mm => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${wm} a model worker was lost: ${mm}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.ya = {
          setShaderPack: (mm, Hm, Um, dm, xm) => this.takeShaderPack((Am => Am.lmm(mm, Hm, Um, dm, xm))),
          setShaderPackPreset: (mm, Hm) => this.takeShaderPack((Um => Um.JC(mm, Hm)))
        }, this.frame = mm => {
          this.frameId = null;
          const Hm = this.host;
          if (!(null === Hm || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(mm)) try {
              this.drawFrame(Hm, mm)
            } catch (Um) {
              this.stopIfBroken(Um) || this.stop(`their frame threw: ${(0,Wm.g)(Um)}`), console.warn(`${wm} the previews stopped: their frame threw`, Um)
            } else this.startFrames()
        }, mm.pack.onChange((() => {
          this.packChanged()
        })), mm.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const mm of this.previews.values()) mm.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const mm of this.previews.values()) mm.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.host) || void 0 === Hm ? void 0 : Hm.attached()) && void 0 !== mm && mm
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((mm, Hm) => mm + Hm), 0) / this.costs.length
      }
      async bindSession(mm, Hm, Um) {
        const dm = this.binding,
          xm = this.sessionEnds;
        try {
          const Am = this.hostOf(mm);
          if (!Am.rmm()) {
            const Hm = (0, gm.f)().sampleCount,
              Dm = await Um(Hm);
            if (this.sessionEnds !== xm) return this.keepRendererOfEndedSession(mm, Am, Dm, Hm, dm), Hm;
            if (!Am.kmm(Dm)) throw new Error("the page has a renderer already");
            (0, um.G)(performance.now()), this.samples = Hm, (0, Gm.e)(Hm), (0, Em.i)((0, qm.C)(mm))
          }
          if (!Am.attach(Hm)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === dm && this.endBinding()
        }
      }
      keepRendererOfEndedSession(mm, Hm, Um, dm, xm) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== xm) try {
          Um.free()
        } catch (Am) {
          console.warn(`${wm} an ended session's renderer didn't free`, Am)
        } else Hm.kmm(Um) && ((0, um.G)(performance.now()), this.samples = dm, (0, Gm.e)(dm), (0, Em.i)(this.registryOf(mm)))
      }
      async beginSession() {
        var mm;
        let Hm = () => {};
        const Um = new Promise((mm => {
          Hm = mm
        }));
        this.binding = {
          done: Um,
          release: Hm
        }, await (null === (mm = this.opening) || void 0 === mm ? void 0 : mm.catch((() => null)));
        const dm = this.pageCanvas;
        return this.pageCanvas = null, dm
      }
      endSession(mm) {
        var Hm, Um;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = mm, this.endBinding(), mm) {
          try {
            var dm;
            null === (dm = this.host) || void 0 === dm || dm.detach()
          } catch (xm) {
            return void console.warn(`${wm} the session's core kept the page's renderer`, xm)
          }!0 === (null === (Hm = this.host) || void 0 === Hm ? void 0 : Hm.attached()) && console.warn(`${wm} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Um = this.host) || void 0 === Um ? void 0 : Um.rmm()) && (0, Em.i)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(mm) {
        return this.idleListeners.add(mm), this.noteIdle(), () => {
          this.idleListeners.delete(mm)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const mm = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Um of mm) try {
          Um()
        } catch (Hm) {
          console.warn(`${wm} a wait for the previews to close threw`, Hm)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const mm = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Em.i)(null);
        try {
          null === mm || void 0 === mm || mm.free()
        } catch (Hm) {
          console.warn(`${wm} the previews' host didn't free as the core recycled`, Hm)
        }
        return !0
      }
      endBinding() {
        var mm;
        null === (mm = this.binding) || void 0 === mm || mm.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(mm, Hm, Um, dm) {
        const xm = await this.renderingHost(),
          Am = this.module;
        if (null === xm || null === Am) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(xm), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Am)
        }));
        const Dm = this.nextId++,
          Bm = this.deps.createCanvas(),
          [Pm, Lm] = (0, fm.i)(Hm, Um, this.deps.dpr(), dm);
        Bm.width = Pm, Bm.height = Lm;
        const Fm = !!(0, bm.q)("preview") && ((0, am.c)().previewNotes = "1", !0);
        if (!this.guarded((() => (Am.uG(Dm, Bm), xm.open(Dm, Pm, Lm, mm))))) throw this.hostCall(void 0, (() => {
          Am.wG(Dm)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const hm = new lH(this, xm, Dm, Bm, [Pm, Lm], this.deps);
        return Fm && (hm.debugWatch = function(mm, Hm, Um, dm, xm) {
          return xm.catch((() => null)).then((xm => {
            (0, bm.j)("preview", function(mm, Hm, Um, dm, xm) {
              const Am = null === xm ? "unknown" : function(mm) {
                  return !0 === mm ? "on" : !1 === mm ? "off" : "default"
                }(xm.lifeformFold),
                Dm = null === xm ? "unknown" : !0 === xm.iosWebKit15 ? "yes" : "no";
              return `open ${mm} framing ${Hm} ${Um[0]}x${Um[1]} backend ${null!==dm&&void 0!==dm?dm:"none"} lifeformFold ${Am} iosWebKit15 ${Dm}`
            }(mm, Hm, Um, dm, xm))
          })), new Im(mm, performance.now())
        }(Dm, mm, [Pm, Lm], (0, um.T)(), this.deps.openExtras())), this.previews.set(Dm, hm), this.startFrames(), hm
      }
      prefetch(mm) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(mm) : Promise.resolve(this.module)).then((async Hm => {
          null !== Hm && (await (null === mm || void 0 === mm ? void 0 : mm("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(mm) {
        return this.prefetchedOr(mm, this.deps.fetchModel)
      }
      imageFile(mm) {
        return this.prefetchedOr(mm, dm.J)
      }
      prefetchedOr(mm, Hm) {
        const Um = this.prefetchedFiles.get(mm);
        return void 0 === Um ? Hm(mm) : Um.catch((() => Hm(mm)))
      }
      async prefetchPlayerFiles() {
        const mm = this.deps.playerFile().then((mm => this.deps.files.url(mm))),
          Hm = await Promise.all([mm, this.deps.images.lifeformAtlasUrl(zm.d)]).catch((() => null));
        if (null === Hm) return;
        const [Um, dm] = Hm, xm = (mm, Hm) => {
          if (null === mm) return;
          const Um = Hm(mm);
          this.prefetchedFiles.set(mm, Um), Um.catch((() => {
            this.prefetchedFiles.delete(mm)
          }))
        };
        xm(Um, (mm => this.modelFile(mm))), xm(dm, (mm => this.imageFile(mm)))
      }
      loadModule(mm) {
        return this.moduleLoad ??= this.deps.loadModule(mm).then((mm => (null === mm && (this.moduleLoad = null), mm)), (mm => {
          throw this.moduleLoad = null, mm
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((mm => {
          throw this.animationTable = null, mm
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((mm => (this.modelsFailed(mm), () => new Promise((() => {})))))
      }
      buildModel(mm, Hm) {
        return this.startModels(), this.models.then((Um => Um(mm, Hm))).then((mm => this.unavailable ? new Promise((() => {})) : mm))
      }
      restartModelsIfFailed() {
        const mm = [...this.previews.values()].some((mm => !mm.idleParked));
        !this.unavailable || this.modelsRestarted || mm || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(mm) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${wm} the model workers didn't start: models won't draw in the previews`, mm))
      }
      called(mm) {
        return 0 !== mm && this.logError(mm, 0), mm
      }
      closePreview(mm) {
        this.previews.delete(mm.id), null !== this.module && mm.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const mm = this.host;
        if (null === mm || this.stopped) return;
        let Hm;
        try {
          Hm = this.guarded((() => mm.zmm(this.deps.now())))
        } catch {
          return
        }
        Hm >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(Hm) + 1))
      }
      hostOf(mm) {
        if (null !== this.module && this.module !== mm) throw new Error("a second renderer module on one page");
        return this.module = mm, null === this.host && (this.host = this.guarded((() => new mm.pG)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: mm
        } = this;
        null !== mm && this.outsideCall("the game's start or end", (() => {
          mm.Omm(this.deps.game.inGame())
        }))
      }
      takeShaderPack(mm) {
        return this.shaderPackCall = mm, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: mm,
          shaderPackCall: Hm
        } = this;
        null !== mm && null !== Hm && (this.outsideCall("the shader pack's hand-over", (() => {
          Hm(mm) || console.warn(`${wm} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(mm, Hm) {
        try {
          this.hostCall(void 0, Hm)
        } catch (Um) {
          this.stop(`${mm} threw: ${(0,Wm.g)(Um)}`), console.warn(`${wm} the previews stopped: ${mm} threw`, Um)
        }
      }
      async loadAnimations(mm) {
        const Hm = (0, xm.moduleBuild)(null),
          Um = this.module;
        try {
          Hm.wasm = null === Um ? Hm.wasm : this.hostCall(Hm.wasm, (() => Um.Ha()))
        } catch {}
        let dm, Am;
        try {
          dm = await this.fetchAnimationTable()
        } catch (Dm) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Dm
          }, Hm)
        }
        if (!this.settleIfBroken()) {
          try {
            Am = mm.ymm(dm)
          } catch (Dm) {
            if (this.stopIfBroken(Dm)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Dm
            }, Hm)
          }
          Am || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, Hm)
        }
      }
      async renderingHost() {
        var mm;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (mm = this.whyStopped) && void 0 !== mm ? mm : Ym, null;
        const Hm = this.host;
        return null !== Hm && this.guarded((() => Hm.rmm())) ? Hm : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var mm;
        const Hm = null !== (mm = this.module) && void 0 !== mm ? mm : await this.loadModule();
        if (null === Hm) return this.noHostWhy = kH, null;
        const Um = this.hostOf(Hm),
          dm = () => this.guarded((() => Um.rmm()));
        if (dm()) return Um;
        const xm = (0, um.V)();
        if (null !== xm || (0, um.g)()) return this.noHostWhy = null !== xm ? `its renderer was lost at home: ${xm.why}` : "it is reloading", null;
        const Am = this.deps.createCanvas();
        Am.width = 1, Am.height = 1, this.deps.onPageCanvas(Am);
        const Dm = await this.deps.openExtras();
        var Bm;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (Bm = this.whyStopped) && void 0 !== Bm ? Bm : Ym, null;
        const Pm = (0, gm.f)().sampleCount;
        let Lm;
        try {
          Lm = await (0, qm.Q)(Hm, "previewRenderer", Am, Pm, Vm.b, Dm)
        } catch (Fm) {
          throw (0, qm.M)(Fm) ? await this.deps.onRenderFailed("start_failed", Fm) : Fm instanceof om.d && this.stopForTrap(Fm), Fm
        }
        return this.guarded((() => Um.kmm(Lm))) ? ((0, um.G)(performance.now()), this.samples = Pm, (0, Gm.e)(Pm), this.pageCanvas = Am, (0, Em.i)(this.registryOf(Hm)), Um) : dm() ? Um : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const mm of this.previews.values())
          if (!mm.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(mm, Hm) {
        for (const Bm of this.previews.values()) Bm.feed();
        if (this.stopped) return;
        this.module.iG(this.deps.heldLow()), ym.c.beforeFrame(this.module, Hm, "home");
        const Um = this.deps.now(),
          dm = mm.frame(Hm);
        (0, tm.b)(this.module);
        const xm = this.deps.now() - Um + mm.omm();
        this.costs.push(xm), this.costs.length > 120 && this.costs.shift();
        const Am = 0 !== (256 & dm),
          Dm = 255 & dm;
        this.lastFrameDrew = 0 !== (512 & dm), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & dm);
        for (const Bm of this.previews.values()) {
          if (this.stopped) return;
          Bm.collect(Am)
        }
        if (!this.stopped) {
          if (0 !== (512 & dm) && this.deps.onDrew(xm), Am) {
            const Hm = mm.mHm();
            for (let mm = 0; mm + 1 < Hm.length; mm += 2) Hm[mm] === Qm.Q.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(Hm[mm], Hm[mm + 1])
          }
          if (Dm === xH) {
            const Hm = mm.emm(),
              Um = Hm[2] === Qm.id.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Um})`), void this.deps.onRenderFailed(Um, void 0, Hm[1], Hm[2] === Qm.id.RESTORE_LOST)
          }
          if (Dm === AH) return this.stop(`renderer error ${mm.Jmm()} (detail ${mm.Tmm()})`), void this.deps.onFatal(mm.Jmm(), mm.Tmm());
          if (Dm === DH) return this.stop("the page's renderer went with its session"), void console.warn(`${wm} the previews stopped: the page's renderer went with its session`);
          (0, Nm.e)(Hm), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Ym : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, um.g)() && null === (0, um.V)()
      }
      get isTrapped() {
        return null !== this.module && ((0, om.i)(this.module) || "failed" === (0, Fm.z)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(mm, Hm) {
        if (this.settleIfBroken()) return mm;
        try {
          return Hm()
        } catch (Um) {
          if (this.stopIfBroken(Um)) return mm;
          throw Um
        }
      }
      guarded(mm) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return mm()
        } catch (Hm) {
          throw this.stopIfBroken(Hm), Hm
        }
      }
      registryOf(mm) {
        return {
          vG: (Hm, Um) => {
            this.hostCall(void 0, (() => {
              mm.vG(Hm, Um)
            }))
          },
          WG: Hm => {
            this.hostCall(void 0, (() => {
              mm.WG(Hm)
            }))
          },
          ...void 0 === mm.rG ? {} : {
            rG: (Hm, Um) => {
              this.hostCall(void 0, (() => {
                var dm;
                null === (dm = mm.rG) || void 0 === dm || dm.call(mm, Hm, Um)
              }))
            }
          },
          ...void 0 === mm.QG ? {} : {
            QG: Hm => {
              this.hostCall(void 0, (() => {
                var Um;
                null === (Um = mm.QG) || void 0 === Um || Um.call(mm, Hm)
              }))
            }
          },
          ...void 0 === mm.DHm ? {} : {
            DHm: (Hm, Um, dm, xm) => {
              this.hostCall(void 0, (() => {
                var Am;
                null === (Am = mm.DHm) || void 0 === Am || Am.call(mm, Hm, Um, dm, xm)
              }))
            }
          },
          ...void 0 === mm.AHm ? {} : {
            AHm: (Hm, Um, dm, xm) => {
              this.hostCall(void 0, (() => {
                var Am;
                null === (Am = mm.AHm) || void 0 === Am || Am.call(mm, Hm, Um, dm, xm)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Ym), (0, Em.i)(null)), !0)
      }
      stopIfBroken(mm) {
        return (0, qm.I)(mm) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,Wm.g)(mm)}`), (0, Em.i)(null), this.deps.onRenderFailed("frames_refused", mm), !0) : !(null === this.module || !(0, om.j)(this.module, mm)) && (this.stopForTrap(mm), !0)
      }
      stopForTrap(mm) {
        this.stop(`their module trapped: ${(0,Wm.g)(mm)}`), (0, Em.i)(null), (0, Om.b)("previews", mm)
      }
      stop(mm) {
        this.stopped = !0, this.stopCause ??= mm;
        for (const Hm of this.previews.values()) Hm.abandon();
        this.noteIdle()
      }
      logError(mm, Hm) {
        const Um = `${mm}:${Hm}`;
        this.loggedErrors.has(Um) || (this.loggedErrors.add(Um), console.warn(`${wm} error ${mm} (detail ${Hm})`))
      }
    }
    let sH = null;

    function pH() {
      return sH ??= new NH(function() {
        const mm = (0, Cm.q)(hm.clientSideServerUrls.staticUrl, {
          packUrl: mm => {
            var Hm, Um;
            return null !== (Hm = null === (Um = zm.h.current) || void 0 === Um ? void 0 : Um.modelUrl(mm)) && void 0 !== Hm ? Hm : null
          }
        });
        return {
          loadModule: RH,
          startModels: async mm => {
            const {
              pageModelPool: Hm
            } = await Um.e(61).then((() => Um(56220))), {
              pool: dm
            } = Hm(mm);
            return (mm, Hm) => dm.build(mm, Hm)
          },
          fetchAnimations: async () => (0, xm.gunzipped)(await (0, dm.J)(hH())),
          playerFile: async () => (await (0, Cm.o)()).PLAYER_FILE,
          onAnimationsFailed: (mm, Hm) => {
            (0, xm.reportDataLoadFailureLater)("previewAnimations", hH(), mm, Hm)
          },
          provideBuiltInAnimationPack: mm => {
            Pm().provide(mm)
          },
          openExtras: um.R,
          files: mm,
          images: (0, zm.m)((0, Xm.p)(mm.url), (() => zm.h.current)),
          pack: zm.h,
          game: Jm.e,
          fetchModel: mm => (0, Cm.j)(mm),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: mm => requestAnimationFrame(mm),
          cancelFrame: mm => {
            cancelAnimationFrame(mm)
          },
          onRenderFailed: bH,
          onFatal: (mm, Hm) => {
            console.error(`${wm} the previews stopped: renderer error ${mm} (detail ${Hm})`)
          },
          onPageCanvas: mm => {
            rm.d.watch(mm, um.T)
          },
          onDeviceLost: () => {
            if ((0, um.T)() === Sm.c.webgpu) {
              const mm = (0, cm.f)((0, Fm.V)() ? (0, qm.ob)((0, Fm.D)()) : null);
              rm.d.lost(Sm.c.webgpu, null === mm || void 0 === mm ? void 0 : mm.message, null === mm || void 0 === mm ? void 0 : mm.reason), Mm.G.lost(), ym.c.lost((0, Fm.V)() ? (0, Fm.D)() : null)
            }
          },
          onDrew: mm => {
            Mm.G.drew(), rm.d.drew(), (0, jm.C)(mm)
          },
          frameDue: jm.H,
          heldLow: jm.D
        }
      }()), sH
    }
    var MH = Um(456),
      KH = Um(42975);
    const QH = {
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
      qH = "[bloxd-previews]";

    function cH(mm, Hm) {
      const {
        canvas: Um
      } = Hm;
      Um.style.width = "100%", Um.style.height = "100%", Um.style.display = "block", mm.appendChild(Um)
    }

    function vH(mm) {
      const Hm = mm.getBoundingClientRect();
      return [Hm.width, Hm.height]
    }
    const XH = new WeakSet;

    function tH(mm) {
      const Hm = (0, KH.g)(mm),
        Um = null === Hm ? -1 : ZH(Hm);
      return -1 !== Um ? Um : (XH.has(mm) || (XH.add(mm), console.warn(`${qH} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function jH(mm) {
      return null === mm ? -1 : ZH(mm)
    }

    function ZH(mm) {
      var Hm;
      return null !== (Hm = QH[mm]) && void 0 !== Hm ? Hm : -1
    }
    var CH = Um(55350),
      nH = Um(40100),
      oH = Um(46135);
    const zH = function(mm, Hm) {
        const Um = oH.COSMETIC_MODEL_KEYS.get(mm);
        if (void 0 === Um) return console.warn(`[bloxd-previews] scene model ${mm} isn't a Player attachment model`), null;
        return {
          model: Um,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: Hm
        }
      }("preview_scene", -.35),
      JH = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      },
      uH = {
        min: 32,
        max: JH.radius
      };
    class TH {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(mm, Hm) {
        const Um = void 0 === mm ? null : (0, nH.k)(mm),
          dm = void 0 === Hm ? null : (0, nH.g)(Hm);
        return Um === this.pet && dm === this.aura || (this.pet = Um, this.aura = dm, this.companions = {
          pet: Um && eH(Um),
          aura: dm && SH(dm)
        }), this.companions
      }
    }

    function eH(mm) {
      var Hm;
      const Um = oH.COSMETIC_MODEL_KEYS.get(mm.model);
      if (void 0 === Um) return console.warn(`[bloxd-previews] pet model ${mm.model} isn't a Player attachment model`), null;
      const {
        scale: dm,
        followOffset: xm,
        yawOffset: Am,
        bobAmplitude: Dm,
        bobHz: Bm,
        clips: Pm
      } = mm;
      return {
        model: Um,
        scale: dm,
        offset: xm,
        yawOffset: Am,
        bobAmplitude: Dm,
        bobHz: Bm,
        flyClip: null !== (Hm = null === Pm || void 0 === Pm ? void 0 : Pm.fly) && void 0 !== Hm ? Hm : null
      }
    }

    function SH(mm) {
      const {
        opts: Hm,
        half: Um
      } = (0, CH.c)(mm);
      return {
        opts: JSON.stringify(Hm),
        offset: mm.offset,
        half: Um
      }
    }
    var rH = Um(6256),
      gH = Um(42476);

    function yH(mm, Hm, Um) {
      return new Promise((dm => {
        const xm = setTimeout((() => {
            Am(), dm(null)
          }), Um),
          Am = Hm((() => {
            clearTimeout(xm);
            const Hm = mm();
            dm(null === Hm ? null : function(mm) {
              if (0 === mm.width || 0 === mm.height) return null;
              const Hm = document.createElement("canvas");
              Hm.width = mm.width, Hm.height = mm.height;
              const Um = Hm.getContext("2d");
              return Um ? (Um.drawImage(mm, 0, 0), Hm) : null
            }(Hm))
          }))
      }))
    }
    var EH = Um(6897);
    const VH = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class WH {
      constructor(mm, Hm, Um, dm, xm) {
        this.onDrawn = xm, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, mm(Um.width, dm[1], dm).then((mm => {
          if (this.closed) return void mm.close();
          cH(Hm, mm);
          const {
            style: Um
          } = mm.canvas;
          Um.position = "absolute", Um.top = "0", Um.visibility = "hidden", this.preview = mm, this.apply()
        })).catch((mm => {
          console.error(`${qH} couldn't open a lineup figure`, mm)
        }))
      }
      isDrawn(mm) {
        return this.loaded && this.given === mm
      }
      update(mm, Hm, Um, dm, xm, Am) {
        this.figure = mm, this.emote = Hm, this.shown = Um, this.order = dm, this.span = xm, this.lineup = Am, this.apply()
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.preview) || void 0 === mm || mm.close(), this.preview = null
      }
      apply() {
        var mm;
        const {
          preview: Hm,
          figure: Um,
          lineup: dm
        } = this;
        if (null === Hm || null === Um) return;
        this.given !== Um ? (this.given = Um, this.loaded = !1, this.setFigure(Hm, Um), Hm.untilSettled().then((() => {
          this.given !== Um || this.closed || Hm.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(Hm, Um);
        const {
          left: xm,
          width: Am
        } = this.span;
        Hm.resize(Am, dm[1], dm);
        const {
          style: Dm
        } = Hm.canvas;
        Dm.top = -(null !== (mm = Um.lift) && void 0 !== mm ? mm : 0) * dm[1] + "px", Dm.left = `${xm}px`, Dm.width = `${Am}px`, Dm.zIndex = this.order, Dm.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(mm, Hm) {
        var Um;
        this.givenEmote = this.emote;
        const dm = null === Hm.nZ ? 0 : null !== (Um = (0, EH.e)(Hm.nZ)) && void 0 !== Um ? Um : 0,
          xm = null === this.emote ? tH(Hm.animation) : jH(this.emote);
        mm.setFigure(function(mm) {
          return JSON.stringify(Object.fromEntries(mm.cosmetics))
        }(Hm), dm, xm, Hm.size)
      }
    }
    class OH {
      constructor(mm, Hm) {
        this.open = Hm, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = vH(mm), this.layer = document.createElement("div");
        const {
          style: Um
        } = this.layer;
        Um.position = "relative", Um.isolation = "isolate", Um.overflow = "hidden", Um.width = "100%", Um.height = "100%", Um.pointerEvents = "none", mm.appendChild(this.layer)
      }
      show(mm) {
        this.view = mm, this.place()
      }
      resize(mm, Hm) {
        this.size = [mm, Hm], this.place()
      }
      close() {
        for (const mm of this.figures) mm.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: mm,
          shown: Hm,
          emotes: Um
        } = this.view;
        for (const xm of this.figures.splice(mm.length)) xm.close();
        const {
          size: dm
        } = this;
        mm.forEach(((xm, Am) => {
          var Dm, Bm;
          const Pm = function(mm, Hm, Um, dm) {
            let [xm, Am] = dm;
            const Dm = (mm + .5) * xm / Hm,
              Bm = Math.min(Math.max(xm / Hm, 2 * Um * Am), 2 * Math.max(Dm, xm - Dm));
            return {
              left: Dm - Bm / 2,
              width: Bm
            }
          }(Am, mm.length, function(mm) {
            let {
              animation: Hm,
              size: Um
            } = mm;
            const {
              aimed: dm,
              ready: xm
            } = VH;
            return (tH(Hm) === QH.gunAimed ? dm : xm) * Um
          }(xm), dm);
          this.figures[Am] ??= new WH(this.open, this.layer, Pm, dm, (() => {
            this.checkDrawn()
          })), this.figures[Am].update(xm, null !== (Dm = null === Um || void 0 === Um ? void 0 : Um[Am]) && void 0 !== Dm ? Dm : null, null !== (Bm = Hm[Am]) && void 0 !== Bm && Bm, function(mm, Hm) {
            return String(Math.round(1e3 * mm) + Hm)
          }(xm.size, Am), Pm, dm)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: mm
        } = this;
        var Hm;
        mm.figures.every(((Hm, Um) => !mm.shown[Um] || this.figures[Um].isDrawn(Hm))) && this.drawnView !== mm && (this.drawnView = mm, null === (Hm = mm.onDrawn) || void 0 === Hm || Hm.call(mm))
      }
    }
    const fH = new Uint32Array(5);

    function GH(mm) {
      return MH.j.indexOf(mm)
    }
    class wH {
      constructor(mm, Hm) {
        this.preview = mm, this.showView = Hm
      }
      show(mm) {
        this.showView(this.preview, mm)
      }
      resize(mm, Hm) {
        this.preview.resize(mm, Hm)
      }
      close() {
        this.preview.close()
      }
    }
    class YH {
      constructor(mm) {
        this.preview = mm, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = fH, this.tunings = new TH, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, rH.g)(mm, (() => {
          var mm;
          return this.sceneShown ? uH : null !== (mm = this.zoom) && void 0 !== mm ? mm : rH.e
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => mm.canvas,
          captureFrame: Hm => yH((() => mm.isClosed ? null : mm.canvas), jm.e, Hm),
          isolateHead: () => {
            console.warn(`${qH} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${qH} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${qH} fitOutfit: noa's character preview only`)
          },
          drawAt: Hm => {
            mm.drawAt(Hm)
          }
        }, this.apply(), this.ready = mm.untilSettled().then((() => {
          if (mm.isStopped) throw new Error(`${qH} the previews stopped before the character drew: ${mm.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(mm, Hm) {
        this.cosmetics[mm] = Hm, this.apply()
      }
      setArmour(mm) {
        mm.length === this.armour.length && mm.every(((mm, Hm) => mm === this.armour[Hm])) || (this.armour = mm, this.apply())
      }
      showScene(mm) {
        if (mm !== this.sceneShown && (this.sceneShown = mm, this.preview.setScene(mm ? zH : null), mm)) {
          const {
            alpha: mm,
            beta: Hm,
            radius: Um
          } = JH;
          this.preview.setOrbit({
            alpha: mm,
            beta: Hm,
            radius: Um
          })
        }
      }
      setParked(mm) {
        this.preview.setParked(mm)
      }
      setStill(mm) {
        this.preview.setStill(mm)
      }
      setNametag(mm) {
        var Hm;
        if (this.nametag = mm, null === (Hm = this.stopRasteringNametag) || void 0 === Hm || Hm.call(this), this.stopRasteringNametag = null, null === mm || void 0 === mm || !mm.name) return void this.preview.setNametag("", "null", "null");
        const Um = () => {
          this.preview.setNametag(mm.name, JSON.stringify(mm.nameColour), JSON.stringify(mm.ranks))
        };
        gH.l.untilLoadedFor(mm.name).then((() => {
          this.nametag !== mm || this.preview.isClosed || (Um(), this.stopRasteringNametag = (0, gH.j)(Um))
        }))
      }
      playEmote(mm) {
        null === mm || mm !== this.emote ? (this.emote = mm, this.apply()) : this.preview.replay()
      }
      untilDrawn(mm) {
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
      setOrbit(mm) {
        let {
          yaw: Hm,
          pitch: Um,
          radius: dm
        } = mm;
        const xm = this.preview.orbit;
        null !== xm && this.preview.setOrbit({
          alpha: Hm,
          beta: Um,
          radius: null !== dm && void 0 !== dm ? dm : xm.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(mm) {
        this.zoom = mm;
        const Hm = this.preview.orbit;
        null !== mm && null !== Hm && this.preview.setOrbit({
          ...Hm,
          radius: mm.radius
        })
      }
      resize(mm, Hm, Um) {
        this.preview.resize(mm, Hm, void 0, Um)
      }
      close() {
        var mm;
        null === (mm = this.stopRasteringNametag) || void 0 === mm || mm.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, jH(this.emote));
        const mm = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        mm !== this.companions && (this.companions = mm, this.preview.setCompanions(mm))
      }
    }

    function iH(mm, Hm) {
      let {
        mobType: Um,
        variation: dm,
        animation: xm
      } = Hm;
      mm.setMob(GH(Um), null !== dm && void 0 !== dm ? dm : "", 1, tH(xm))
    }

    function mU(mm, Hm) {
      let {
        mobType: Um,
        variation: dm,
        metaInfo: xm,
        tamed: Am
      } = Hm;
      mm.setPet(GH(Um), dm, xm, Am)
    }
    const HU = {
      player: HH,
      store: UH,
      showcase: dH
    };
    class UU {
      constructor(mm) {
        this.page = mm, this.client = "wasm"
      }
      async openMob(mm) {
        return new wH(await this.open(mm, mH), iH)
      }
      async openPet(mm) {
        return new wH(await this.open(mm, mH), mU)
      }
      openMobLineup(mm) {
        return new OH(mm, ((mm, Hm, Um) => this.page.openPreview(mH, mm, Hm, Um)))
      }
      async openCharacter(mm, Hm) {
        return new YH(await this.open(mm, HU[Hm]))
      }
      async open(mm, Hm) {
        const [Um, dm] = vH(mm), xm = await this.page.openPreview(Hm, Um, dm);
        return cH(mm, xm), xm
      }
    }
  },
  55340: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55343: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
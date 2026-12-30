export const id = 85;
export const ids = [85, 363];
export const modules = {
  55053: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      g: () => nm
    });
    var am = Qm(4797);

    function Xm(mm) {
      return void 0 === mm ? void 0 : [mm[0], mm[1], mm[2]]
    }

    function Om(mm) {
      const xm = mm.particles;
      return {
        opts: {
          texture: xm.texture,
          capacity: xm.capacity,
          minLifeTime: xm.minLifeTime,
          maxLifeTime: xm.maxLifeTime,
          minSize: xm.minSize,
          maxSize: xm.maxSize,
          minEmitPower: xm.minEmitPower,
          maxEmitPower: xm.maxEmitPower,
          emitRate: xm.emitRate,
          gravity: Xm(xm.gravity),
          dir1: Xm(xm.dir1),
          dir2: Xm(xm.dir2),
          colorGradients: xm.colorGradients,
          blendMode: xm.blendMode
        },
        half: [xm.width / 2, xm.height / 2, xm.depth / 2]
      }
    }

    function nm(mm, xm) {
      const Qm = Qm => {
        switch (mm.blendMode) {
          case am.d.OneOne:
            return [Qm[0] * xm, Qm[1] * xm, Qm[2] * xm, Qm[3]];
          case am.d.Multiply:
            return [255 - (255 - Qm[0]) * xm, 255 - (255 - Qm[1]) * xm, 255 - (255 - Qm[2]) * xm, Qm[3]];
          default:
            return [Qm[0], Qm[1], Qm[2], Qm[3] * xm]
        }
      };
      return {
        ...mm,
        colorGradients: mm.colorGradients.map((mm => ({
          ...mm,
          minColor: Qm(mm.minColor),
          ...mm.maxColor && {
            maxColor: Qm(mm.maxColor)
          }
        })))
      }
    }
  },
  39816: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm,
      i: () => Ym,
      l: () => gm
    });
    var am = Qm(123);
    const Xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Om = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      nm = Xm;
    new Map, new Map, new Map;

    function gm(mm) {
      var xm;
      return null !== (xm = (0, am.b)(Om, mm)) && void 0 !== xm ? xm : null
    }

    function Ym(mm) {
      var xm;
      return null !== (xm = (0, am.b)(nm, mm)) && void 0 !== xm ? xm : null
    }

    function cm(mm, xm) {
      const Qm = mm[xm];
      return void 0 === Qm || null === ("pet" === xm ? gm(Qm) : Ym(Qm)) ? null : Qm
    }
  },
  42552: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      h: () => Om
    });
    const am = new WeakMap;

    function Xm(mm, xm) {
      return am.set(mm, xm), mm
    }

    function Om(mm) {
      var xm;
      return null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
    }
  },
  41964: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => Xm,
      i: () => nm
    });
    const am = 4e5,
      Xm = 16e5,
      Om = 2;

    function nm(mm, xm, Qm) {
      let [Xm, nm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, xm], gm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am, Ym = Math.min(Number.isFinite(Qm) && Qm > 0 ? Qm : 1, Om);
      const cm = Math.max(0, Xm, mm) * Math.max(0, nm, xm) * Ym * Ym;
      return cm > gm && (Ym *= Math.sqrt(gm / cm)), [Math.max(1, Math.floor(Math.max(0, mm) * Ym)), Math.max(1, Math.floor(Math.max(0, xm) * Ym))]
    }
  },
  55031: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      fetchAndDecode: () => gm,
      gunzipped: () => nm,
      moduleBuild: () => Om,
      reportDataLoadFailureLater: () => Ym
    });
    var am = Qm(451);
    const Xm = "[bloxd-wasm-client]";

    function Om(mm) {
      const xm = {
        wasm: "unknown",
        client: String(am.c)
      };
      try {
        var Qm;
        xm.wasm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.Ye()) && void 0 !== Qm ? Qm : xm.wasm
      } catch {}
      return xm
    }
    async function nm(mm) {
      if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: xm
        } = await Qm.e(334).then((() => Qm(43068)));
        return xm(mm)
      }
      const xm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(xm).arrayBuffer())
    }
    async function gm(mm, xm) {
      let Qm;
      try {
        Qm = await mm()
      } catch (am) {
        return {
          stage: "fetch",
          error: am
        }
      }
      try {
        return xm(Qm) ? null : {
          stage: "decode",
          error: null
        }
      } catch (am) {
        return {
          stage: "decode",
          error: am
        }
      }
    }

    function Ym(mm, xm, am, Om) {
      Promise.all([Qm.e(107), Qm.e(310), Qm.e(153), Qm.e(173)]).then((() => Qm(42237))).then((Qm => {
        let {
          reportDataLoadFailure: Xm
        } = Qm;
        Xm(mm, xm, am, Om)
      }), (xm => {
        console.warn(`${Xm} ${mm} didn't load, and the report couldn't be sent`, am.error, xm)
      }))
    }
  },
  55024: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      WasmPreviewHost: () => QQ,
      pageBuiltInAnimationPack: () => Ym,
      pagePreviews: () => tx,
      previewModule: () => cx
    });
    var am = Qm(4176),
      Xm = Qm(55031);
    const Om = [3e4, 12e4, 3e5];
    class nm {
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
          if (mm.zW(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const xm = this.instance,
          Qm = (0, Xm.moduleBuild)(mm),
          am = await (0, Xm.fetchAndDecode)((() => this.deps.fetch()), (Qm => {
            if (xm !== this.instance) return this.setBytes = Qm, !0;
            const am = mm.zW(Qm);
            return am && (this.setBytes = Qm, this.resolveSet(Qm)), am
          }));
        if (null !== am && xm === this.instance) {
          if ("fetch" === am.stage) {
            this.loading = null;
            const Qm = Om[this.retries++];
            void 0 !== Qm && this.deps.later((() => {
              xm === this.instance && this.provide(mm)
            }), Qm)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(am, Qm))
        }
      }
    }
    let gm = null;

    function Ym() {
      return gm ??= new nm({
        fetch: async () => (0, Xm.gunzipped)(await (0, am.C)(cm(), {
          priority: "low"
        })),
        onFailed: (mm, xm) => {
          (0, Xm.reportDataLoadFailureLater)("builtInAnimations", cm(), mm, xm)
        },
        later: (mm, xm) => {
          setTimeout(mm, xm)
        }
      }), gm
    }

    function cm() {
      return Qm(55040)
    }
    var Km = Qm(4168),
      ym = Qm(1485),
      em = Qm(2338),
      Fm = Qm(7614);
    const bm = "taken";

    function Vm(mm) {
      return `previewDraws${mm}`
    }
    const Dm = ", frame not whole";
    class um {
      constructor(mm, xm) {
        this.id = mm, this.openedAt = xm, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(mm) {
        this.look(mm, "shown")
      }
      held(mm) {
        this.look(mm, "held")
      }
      note() {
        var mm;
        const xm = null === (mm = window.bloxdRenderDebug) || void 0 === mm ? void 0 : mm[Vm(this.id)];
        return void 0 === xm || xm === bm ? null : xm
      }
      look(mm, xm) {
        if (this.done) return;
        "shown" === xm ? this.shownAt ??= mm : this.heldAt ??= mm;
        const Qm = this.note();
        null === Qm || Qm.endsWith(Dm) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", mm, Qm)
      }
      timedOut() {
        var mm;
        const xm = this.note(),
          Qm = !(null !== xm && !xm.endsWith(Dm)) && null !== this.heldAt,
          am = Qm ? this.heldAt : null !== (mm = this.shownAt) && void 0 !== mm ? mm : this.heldAt;
        this.log(Qm ? "held" : "shown", null !== am && void 0 !== am ? am : this.openedAt, null !== xm && void 0 !== xm ? xm : "no renderer note in 5 s")
      }
      log(mm, xm, Qm) {
        this.stop();
        const am = window.bloxdRenderDebug;
        void 0 !== am && (am[Vm(this.id)] = bm), (0, em.j)("preview", `${mm} ${this.id} after ${Math.round(xm-this.openedAt)} ms: ${Qm}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var mm;
        this.stop(), null === (mm = window.bloxdRenderDebug) || void 0 === mm || delete mm[Vm(this.id)]
      }
    }
    var Pm = Qm(998),
      tm = Qm(7371),
      Jm = Qm(5628),
      Am = Qm(989),
      Zm = Qm(2552),
      km = Qm(8528),
      om = Qm(42137),
      Sm = Qm(42185),
      Tm = Qm(44630),
      rm = Qm(44721),
      dm = (Qm(42279), Qm(41957));
    var sm = Qm(42351),
      Gm = Qm(42361),
      fm = Qm(42369),
      hm = Qm(42145),
      Um = Qm(44700),
      Nm = Qm(44704),
      wm = Qm(42129),
      Im = Qm(44511),
      Em = Qm(44537),
      Bm = Qm(42395),
      pm = Qm(44558),
      lm = Qm(44563),
      Mm = Qm(44550),
      im = Qm(44638),
      Wm = Qm(41997),
      jm = Qm(41938),
      qm = Qm(4166),
      zm = Qm(41964),
      Lm = Qm(6936);
    const Cm = "[bloxd-previews]",
      Rm = "their module trapped elsewhere",
      Hm = "it has no renderer build",
      mx = 0,
      xx = 1,
      Qx = 2,
      ax = 3,
      Xx = 1,
      Ox = 2,
      nx = 3,
      gx = 0,
      Yx = 1,
      vx = 2;

    function cx(mm) {
      const xm = mm,
        Qm = (0, om.ib)(mm),
        am = (0, om.w)(mm);
      return null !== Qm && null !== am && "function" === typeof xm.DW && "function" === typeof xm.wW && "function" === typeof xm.qW && "function" === typeof xm.mq ? xm : null
    }

    function Kx() {
      return Qm(55047)
    }
    async function yx(mm, xm, am) {
      var Om;
      let nm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === mm && (0, wm.y)();
      const gm = Nm.b.inGame(),
        Ym = await (0, wm.Q)();
      if (null === Ym || (0, om.y)(Ym) || (0, wm.g)()) return;
      const cm = "webgpu" === Ym.backend;
      if (!cm && "lost" !== mm) return;
      const ym = cm && (0, Am.n)(Ym.adapter, null !== am && void 0 !== am ? am : null, "lost" === mm, nm),
        em = null !== (Om = "lost" === mm ? (0, Sm.m)((0, Km.Q)() ? (0, om.ib)((0, Km.A)()) : null) : void 0) && void 0 !== Om ? Om : xm,
        Fm = cm ? (0, om.Hb)(mm, void 0, (0, Sm.b)(em)) : (0, Zm.j)() ? null : Zm.e;
      if (null === Fm) {
        (0, wm.u)(), gm && (0, tm.d)();
        try {
          await async function(mm, xm, am, Om, nm) {
            let {
              from: gm,
              restoreLost: Ym,
              adapterRemembered: cm
            } = nm;
            const ym = (0, Km.Q)(),
              {
                flushCrashReports: em,
                reportRenderReload: Fm
              } = await Promise.resolve().then((() => Qm(42237)));
            Fm(mm.backend, Om, (0, Xm.moduleBuild)(ym ? (0, Km.A)() : null), {
              from: gm,
              cause: xm,
              restoreLost: Ym,
              adapterRemembered: cm,
              hiddenRestores: Mm.e.restored,
              ...ex(mm, xm, am)
            }), await em(Em.d)
          }(Ym, mm, em, null !== am && void 0 !== am ? am : "start_failed" === mm ? 0 : 1, {
            from: gm ? "game" : "home",
            restoreLost: nm,
            adapterRemembered: ym
          })
        } catch (Vm) {
          console.warn(`${Cm} ${Ym.backend} failed at home (${mm}), and its report couldn't be sent`, Vm)
        }
        await (0, Jm.h)(), (0, Em.g)()
      } else {
        var bm;
        const xm = ex(Ym, mm, em),
          am = `${cm?"WebGPU":"WebGL"} failed at home (${mm}${void 0===xm.error?"":`: ${xm.error instanceof Error?xm.error.message:(0,jm.d)(xm.error)}`}) and ${Fm}`;
        console.warn(`${Cm} ${am}: the previews stop`, null !== (bm = xm.error) && void 0 !== bm ? bm : ""), (0, wm.w)({
          why: am,
          webgpu: cm
        });
        try {
          const {
            countRenderLost: am
          } = await Promise.resolve().then((() => Qm(42237)));
          am(mm, xm.error, xm.context)
        } catch (Dm) {
          console.warn(`${Cm} ${Ym.backend} failed at home (${mm}), and its count couldn't be sent`, Dm)
        }
      }
    }

    function ex(mm, xm, Qm) {
      let {
        adapter: am
      } = mm;
      return {
        error: Qm,
        context: {
          adapter: am,
          boundAtMs: "start_failed" === xm ? null : (0, wm.L)(),
          indirectHangs: (0, wm.z)(),
          restoresSkipped: (0, wm.N)()
        }
      }
    }
    let Fx = Hm;
    async function bx(mm) {
      if (!(0, Km.Q)()) {
        await (null === mm || void 0 === mm ? void 0 : mm("renderer pick", {
          longStep: !0
        }));
        const xm = await (0, wm.Q)();
        if (null === xm) return Fx = Hm, null;
        if ((0, om.y)(xm)) return Fx = function(mm) {
          return (0, om.C)(mm) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${mm.missing.join(", ")}`
        }(xm), null;
        const Qm = await xm.load();
        if (await (null === mm || void 0 === mm ? void 0 : mm("renderer instantiation", {
            longStep: !0
          })), await (0, Im.c)(Qm), !(0, Km.Q)()) return Fx = `its ${xm.backend} renderer build didn't load`, null
      }
      const xm = cx((0, Km.A)());
      return null === xm && (Fx = "its module has no previews"), xm
    }
    class Vx {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.page = mm, this.host = xm, this.id = Qm, this.canvas = am, this.size = Xm, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const nm = {
            ...Om.images,
            glbUrl: mm => {
              var xm;
              return null !== (xm = this.models.drawnUrl(mm)) && void 0 !== xm ? xm : Om.images.glbUrl(mm)
            }
          },
          gm = xm => mm.modelFile(xm),
          Ym = () => {
            this.loadUnseen = !0, this.changed()
          };
        this.images = new Tm.i(nm, (mm => {
          console.warn(`${Cm} image ${mm.key.kind}:${mm.key.index}:${mm.key.word} failed`, mm.error)
        }), {
          fetchFile: gm,
          fetchImage: xm => mm.imageFile(xm),
          onLateAnswer: Ym
        }), mm.startModels(), this.models = new sm.k(Om.files, ((xm, Qm) => mm.buildModel(xm, Qm)), (mm => {
          console.warn(`${Cm} model file ${mm.file} (${mm.url}) failed`, mm.error)
        }), {
          fetchFile: gm,
          onWritten: (mm, xm) => {
            this.images.glbWritten(mm, xm)
          },
          onTaken: (mm, xm) => {
            this.images.glbTaken(mm, xm)
          },
          onLateFile: Ym,
          coreRests: !0
        }), this.write = (mm, xm, Qm) => {
          if (this.closed) return !0;
          if (mm === sm.e) {
            const mm = new DataView(Qm.buffer, Qm.byteOffset, fm.b),
              am = mm.getUint32(0, !0),
              Xm = mm.getUint32(fm.c, !0),
              Om = this.page.hostCall(vx, (() => this.host.Y1(this.id, am, xm, Qm.subarray(fm.b))));
            return this.outcomes.push([Xm, Om]), !0
          }
          return mm === Tm.e && (this.page.hostCall(void 0, (() => {
            this.host.K8(this.id, Qm)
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
      resize(mm, xm, Qm, am) {
        if (this.closed) return;
        this.shownAt = [mm, xm, Qm, am];
        const Xm = this.drawScale,
          [Om, nm] = null === Xm ? (0, zm.i)(mm, xm, this.page.dpr(), Qm, am) : [Math.max(1, Math.floor(mm * Xm)), Math.max(1, Math.floor(xm * Xm))];
        Om === this.size[0] && nm === this.size[1] || (this.size = [Om, nm], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Om, nm)
        })), this.changed())
      }
      drawAt(mm) {
        this.drawScale = mm, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(mm, xm, Qm, am) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Xmm(this.id, mm, xm, Qm, am))))
      }
      setPet(mm, xm, Qm, am) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.gmm(this.id, mm, xm, Qm, am))))
      }
      setPlayer(mm, xm, Qm) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xmm(this.id, mm, xm, Qm))))
      }
      setCompanions(mm) {
        var xm;
        let {
          pet: Qm,
          aura: am
        } = mm;
        if (this.closed) return;
        const Xm = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.model) && void 0 !== xm ? xm : -1,
          Om = new Float64Array(Qm ? [Qm.scale, ...Qm.offset, Qm.yawOffset, Qm.bobAmplitude, Qm.bobHz] : []),
          nm = new Float64Array(am ? [...am.offset, ...am.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var mm, xm;
          this.host.mmm(this.id, Xm, Om, null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.flyClip) && void 0 !== mm ? mm : "", null !== (xm = null === am || void 0 === am ? void 0 : am.opts) && void 0 !== xm ? xm : "", nm)
        }))
      }
      setScene(mm) {
        if (this.closed) return;
        const xm = new Float64Array(mm ? [mm.scale, ...mm.offset, mm.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Qm;
          this.host.Ymm(this.id, null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.model) && void 0 !== Qm ? Qm : -1, xm)
        }))
      }
      turn(mm) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, mm)
        })))
      }
      setNametag(mm, xm, Qm) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Omm(this.id, mm, xm, Qm)
        })))
      }
      setFigure(mm, xm, Qm, am) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Qmm(this.id, mm, xm, Qm, am))))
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
          alpha: xm,
          beta: Qm,
          radius: am
        } = mm;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.nmm(this.id, xm, Qm, am)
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Um.h)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, dm.s)(), this.page.wake()
      }
      endRestage() {
        var mm;
        this.restaging = !1, null === (mm = this.restageHold) || void 0 === mm || mm.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [mm, xm] of this.outcomes) {
          const Qm = xm === gx ? [] : [xm === Yx ? mm : (mm | sm.i) >>> 0];
          this.models.taken(mm, Qm)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(mm) {
        let xm = !1;
        if (mm) {
          const mm = this.host.Kmm(this.id);
          for (const xm of mm) this.models.request(xm);
          const Qm = this.host.cmm(this.id);
          Qm.length > 0 && this.images.onEvent(Qm), xm = mm.length > 0 || Qm.length > 0
        }
        this.changedSinceFrame = !1;
        const Qm = xm || this.loading;
        this.quiet = Qm ? 0 : this.quiet + 1;
        const am = performance.now(),
          Xm = null === this.collectedAt ? 0 : Math.min(Math.max(am - this.collectedAt, 0), 100);
        if (this.collectedAt = am, Qm) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var Om;
          this.shownWhole = !0, this.unshownMs = 0, null === (Om = this.debugWatch) || void 0 === Om || Om.shown(am)
        } else {
          var nm;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += Xm, this.unshownMs >= 1e4) null === (nm = this.debugWatch) || void 0 === nm || nm.held(am)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.models.stop(), this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(mm) {
        var xm;
        this.page.hostCall(void 0, (() => {
          const xm = this.host.close(this.id);
          xm.length > 0 && this.images.onEvent(xm), this.page.isBroken || mm.qW(this.id)
        })), this.images.dispose(), this.models.stop(), this.canvas.remove(), null === (xm = this.debugWatch) || void 0 === xm || xm.close()
      }
      resolveSettled() {
        this.settled = Dx(this.settled)
      }
      resolveShown() {
        this.shownWaits = Dx(this.shownWaits)
      }
    }

    function Dx(mm) {
      for (const xm of mm) xm();
      return []
    }
    class ux {
      constructor(mm) {
        this.deps = mm, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = Hm, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: mm => {
            this.modelsFailed(mm)
          },
          onWorkerLost: mm => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Cm} a model worker was lost: ${mm}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.mF = {
          setShaderPack: (mm, xm, Qm, am, Xm) => this.takeShaderPack((Om => Om.e_(mm, xm, Qm, am, Xm))),
          setShaderPackPreset: (mm, xm) => this.takeShaderPack((Qm => Qm.IG(mm, xm)))
        }, this.frame = mm => {
          this.frameId = null;
          const xm = this.host;
          if (!(null === xm || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(mm)) try {
              this.drawFrame(xm, mm)
            } catch (Qm) {
              this.stopIfBroken(Qm) || this.stop(`their frame threw: ${(0,jm.d)(Qm)}`), console.warn(`${Cm} the previews stopped: their frame threw`, Qm)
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
        var mm, xm;
        return null !== (mm = null === (xm = this.host) || void 0 === xm ? void 0 : xm.attached()) && void 0 !== mm && mm
      }
      get Fy() {
        return null !== this.frameId
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((mm, xm) => mm + xm), 0) / this.costs.length
      }
      async bindSession(mm, xm, Qm) {
        const am = this.binding,
          Xm = this.sessionEnds;
        try {
          const Om = this.hostOf(mm);
          if (!Om.E1()) {
            const xm = (0, lm.c)().sampleCount,
              nm = await Qm(xm);
            if (this.sessionEnds !== Xm) return this.keepRendererOfEndedSession(mm, Om, nm, xm, am), xm;
            if (!Om.Y_(nm)) throw new Error("the page has a renderer already");
            (0, wm.x)(performance.now()), this.samples = xm, (0, Lm.d)(xm), (0, im.h)((0, om.w)(mm))
          }
          if (!Om.attach(xm)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === am && this.endBinding()
        }
      }
      keepRendererOfEndedSession(mm, xm, Qm, am, Xm) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Xm) try {
          Qm.free()
        } catch (Om) {
          console.warn(`${Cm} an ended session's renderer didn't free`, Om)
        } else xm.Y_(Qm) && ((0, wm.x)(performance.now()), this.samples = am, (0, Lm.d)(am), (0, im.h)(this.registryOf(mm)))
      }
      async beginSession() {
        var mm;
        let xm = () => {};
        const Qm = new Promise((mm => {
          xm = mm
        }));
        this.binding = {
          done: Qm,
          release: xm
        }, await (null === (mm = this.opening) || void 0 === mm ? void 0 : mm.catch((() => null)));
        const am = this.pageCanvas;
        return this.pageCanvas = null, am
      }
      endSession(mm) {
        var xm, Qm;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = mm, this.endBinding(), mm) {
          try {
            var am;
            null === (am = this.host) || void 0 === am || am.detach()
          } catch (Xm) {
            return void console.warn(`${Cm} the session's core kept the page's renderer`, Xm)
          }!0 === (null === (xm = this.host) || void 0 === xm ? void 0 : xm.attached()) && console.warn(`${Cm} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Qm = this.host) || void 0 === Qm ? void 0 : Qm.E1()) && (0, im.h)(this.registryOf(this.module))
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
        for (const Qm of mm) try {
          Qm()
        } catch (xm) {
          console.warn(`${Cm} a wait for the previews to close threw`, xm)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const mm = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, im.h)(null);
        try {
          null === mm || void 0 === mm || mm.free()
        } catch (xm) {
          console.warn(`${Cm} the previews' host didn't free as the core recycled`, xm)
        }
        return !0
      }
      endBinding() {
        var mm;
        null === (mm = this.binding) || void 0 === mm || mm.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(mm, xm, Qm, am) {
        const Xm = await this.renderingHost(),
          Om = this.module;
        if (null === Xm || null === Om) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Xm), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Om)
        }));
        const nm = this.nextId++,
          gm = this.deps.createCanvas(),
          [Ym, cm] = (0, zm.i)(xm, Qm, this.deps.dpr(), am);
        gm.width = Ym, gm.height = cm;
        const Km = !!(0, em.o)("preview") && ((0, Fm.f)().previewNotes = "1", !0);
        if (!this.guarded((() => (Om.wW(nm, gm), Xm.open(nm, Ym, cm, mm))))) throw this.hostCall(void 0, (() => {
          Om.qW(nm)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const ym = new Vx(this, Xm, nm, gm, [Ym, cm], this.deps);
        return Km && (ym.debugWatch = function(mm, xm, Qm, am, Xm) {
          return Xm.catch((() => null)).then((Xm => {
            (0, em.j)("preview", function(mm, xm, Qm, am, Xm) {
              const Om = null === Xm ? "unknown" : function(mm) {
                  return !0 === mm ? "on" : !1 === mm ? "off" : "default"
                }(Xm.lifeformFold),
                nm = null === Xm ? "unknown" : !0 === Xm.iosWebKit15 ? "yes" : "no";
              return `open ${mm} framing ${xm} ${Qm[0]}x${Qm[1]} backend ${null!==am&&void 0!==am?am:"none"} lifeformFold ${Om} iosWebKit15 ${nm}`
            }(mm, xm, Qm, am, Xm))
          })), new um(mm, performance.now())
        }(nm, mm, [Ym, cm], (0, wm.F)(), this.deps.openExtras())), this.previews.set(nm, ym), this.startFrames(), ym
      }
      prefetch(mm) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(mm) : Promise.resolve(this.module)).then((async xm => {
          null !== xm && (await (null === mm || void 0 === mm ? void 0 : mm("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(mm) {
        return this.prefetchedOr(mm, this.deps.fetchModel)
      }
      imageFile(mm) {
        return this.prefetchedOr(mm, am.C)
      }
      prefetchedOr(mm, xm) {
        const Qm = this.prefetchedFiles.get(mm);
        return void 0 === Qm ? xm(mm) : Qm.catch((() => xm(mm)))
      }
      async prefetchPlayerFiles() {
        const mm = this.deps.playerFile().then((mm => this.deps.files.url(mm))),
          xm = await Promise.all([mm, this.deps.images.lifeformAtlasUrl(Um.b)]).catch((() => null));
        if (null === xm) return;
        const [Qm, am] = xm, Xm = (mm, xm) => {
          if (null === mm) return;
          const Qm = xm(mm);
          this.prefetchedFiles.set(mm, Qm), Qm.catch((() => {
            this.prefetchedFiles.delete(mm)
          }))
        };
        Xm(Qm, (mm => this.modelFile(mm))), Xm(am, (mm => this.imageFile(mm)))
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
      buildModel(mm, xm) {
        return this.startModels(), this.models.then((Qm => Qm(mm, xm))).then((mm => this.unavailable ? new Promise((() => {})) : mm))
      }
      restartModelsIfFailed() {
        const mm = [...this.previews.values()].some((mm => !mm.idleParked));
        !this.unavailable || this.modelsRestarted || mm || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(mm) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Cm} the model workers didn't start: models won't draw in the previews`, mm))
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
        let xm;
        try {
          xm = this.guarded((() => mm.M_(this.deps.now())))
        } catch {
          return
        }
        xm >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(xm) + 1))
      }
      hostOf(mm) {
        if (null !== this.module && this.module !== mm) throw new Error("a second renderer module on one page");
        return this.module = mm, null === this.host && (this.host = this.guarded((() => new mm.DW)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: mm
        } = this;
        null !== mm && this.outsideCall("the game's start or end", (() => {
          mm.amm(this.deps.game.inGame())
        }))
      }
      takeShaderPack(mm) {
        return this.shaderPackCall = mm, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: mm,
          shaderPackCall: xm
        } = this;
        null !== mm && null !== xm && (this.outsideCall("the shader pack's hand-over", (() => {
          xm(mm) || console.warn(`${Cm} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(mm, xm) {
        try {
          this.hostCall(void 0, xm)
        } catch (Qm) {
          this.stop(`${mm} threw: ${(0,jm.d)(Qm)}`), console.warn(`${Cm} the previews stopped: ${mm} threw`, Qm)
        }
      }
      async loadAnimations(mm) {
        const xm = (0, Xm.moduleBuild)(null),
          Qm = this.module;
        try {
          xm.wasm = null === Qm ? xm.wasm : this.hostCall(xm.wasm, (() => Qm.Ye()))
        } catch {}
        let am, Om;
        try {
          am = await this.fetchAnimationTable()
        } catch (nm) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: nm
          }, xm)
        }
        if (!this.settleIfBroken()) {
          try {
            Om = mm.W8(am)
          } catch (nm) {
            if (this.stopIfBroken(nm)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: nm
            }, xm)
          }
          Om || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, xm)
        }
      }
      async renderingHost() {
        var mm;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (mm = this.whyStopped) && void 0 !== mm ? mm : Rm, null;
        const xm = this.host;
        return null !== xm && this.guarded((() => xm.E1())) ? xm : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var mm;
        const xm = null !== (mm = this.module) && void 0 !== mm ? mm : await this.loadModule();
        if (null === xm) return this.noHostWhy = Fx, null;
        const Qm = this.hostOf(xm),
          am = () => this.guarded((() => Qm.E1()));
        if (am()) return Qm;
        const Xm = (0, wm.I)();
        if (null !== Xm || (0, wm.g)()) return this.noHostWhy = null !== Xm ? `its renderer was lost at home: ${Xm.why}` : "it is reloading", null;
        const Om = this.deps.createCanvas();
        Om.width = 1, Om.height = 1, this.deps.onPageCanvas(Om);
        const nm = await this.deps.openExtras();
        var gm;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (gm = this.whyStopped) && void 0 !== gm ? gm : Rm, null;
        const Ym = (0, lm.c)().sampleCount;
        let cm;
        try {
          cm = await (0, om.I)(xm, "previewRenderer", Om, Ym, Wm.b, nm)
        } catch (Km) {
          throw (0, om.F)(Km) ? await this.deps.onRenderFailed("start_failed", Km) : Km instanceof hm.d && this.stopForTrap(Km), Km
        }
        return this.guarded((() => Qm.Y_(cm))) ? ((0, wm.x)(performance.now()), this.samples = Ym, (0, Lm.d)(Ym), this.pageCanvas = Om, (0, im.h)(this.registryOf(xm)), Qm) : am() ? Qm : (this.noHostWhy = "its host refused the renderer it opened", null)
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
      drawFrame(mm, xm) {
        for (const gm of this.previews.values()) gm.feed();
        if (this.stopped) return;
        this.module.mq(this.deps.heldLow()), Mm.e.beforeFrame(this.module, xm, "home");
        const Qm = this.deps.now(),
          am = mm.frame(xm);
        (0, rm.b)(this.module);
        const Xm = this.deps.now() - Qm + mm.l_();
        this.costs.push(Xm), this.costs.length > 120 && this.costs.shift();
        const Om = 0 !== (256 & am),
          nm = 255 & am;
        this.lastFrameDrew = 0 !== (512 & am), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & am);
        for (const gm of this.previews.values()) {
          if (this.stopped) return;
          gm.collect(Om)
        }
        if (!this.stopped) {
          if (0 !== (512 & am) && this.deps.onDrew(Xm), Om) {
            const xm = mm.vmm();
            for (let mm = 0; mm + 1 < xm.length; mm += 2) xm[mm] === km.R.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(xm[mm], xm[mm + 1])
          }
          if (nm === Xx) {
            const xm = mm.R_(),
              Qm = xm[2] === km.dd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Qm})`), void this.deps.onRenderFailed(Qm, void 0, xm[1], xm[2] === km.dd.RESTORE_LOST)
          }
          if (nm === Ox) return this.stop(`renderer error ${mm.j_()} (detail ${mm.L_()})`), void this.deps.onFatal(mm.j_(), mm.L_());
          if (nm === nx) return this.stop("the page's renderer went with its session"), void console.warn(`${Cm} the previews stopped: the page's renderer went with its session`);
          (0, Pm.d)(xm), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Rm : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, wm.g)() && null === (0, wm.I)()
      }
      get isTrapped() {
        return null !== this.module && ((0, hm.j)(this.module) || "failed" === (0, Km.y)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(mm, xm) {
        if (this.settleIfBroken()) return mm;
        try {
          return xm()
        } catch (Qm) {
          if (this.stopIfBroken(Qm)) return mm;
          throw Qm
        }
      }
      guarded(mm) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return mm()
        } catch (xm) {
          throw this.stopIfBroken(xm), xm
        }
      }
      registryOf(mm) {
        return {
          UW: (xm, Qm) => {
            this.hostCall(void 0, (() => {
              mm.UW(xm, Qm)
            }))
          },
          jW: xm => {
            this.hostCall(void 0, (() => {
              mm.jW(xm)
            }))
          },
          ...void 0 === mm.iW ? {} : {
            iW: (xm, Qm) => {
              this.hostCall(void 0, (() => {
                var am;
                null === (am = mm.iW) || void 0 === am || am.call(mm, xm, Qm)
              }))
            }
          },
          ...void 0 === mm.dW ? {} : {
            dW: xm => {
              this.hostCall(void 0, (() => {
                var Qm;
                null === (Qm = mm.dW) || void 0 === Qm || Qm.call(mm, xm)
              }))
            }
          },
          ...void 0 === mm.bmm ? {} : {
            bmm: (xm, Qm, am, Xm) => {
              this.hostCall(void 0, (() => {
                var Om;
                null === (Om = mm.bmm) || void 0 === Om || Om.call(mm, xm, Qm, am, Xm)
              }))
            }
          },
          ...void 0 === mm.Fmm ? {} : {
            Fmm: (xm, Qm, am, Xm) => {
              this.hostCall(void 0, (() => {
                var Om;
                null === (Om = mm.Fmm) || void 0 === Om || Om.call(mm, xm, Qm, am, Xm)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Rm), (0, im.h)(null)), !0)
      }
      stopIfBroken(mm) {
        return (0, om.D)(mm) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,jm.d)(mm)}`), (0, im.h)(null), this.deps.onRenderFailed("frames_refused", mm), !0) : !(null === this.module || !(0, hm.l)(this.module, mm)) && (this.stopForTrap(mm), !0)
      }
      stopForTrap(mm) {
        this.stop(`their module trapped: ${(0,jm.d)(mm)}`), (0, im.h)(null), (0, qm.d)("previews", mm)
      }
      stop(mm) {
        this.stopped = !0, this.stopCause ??= mm;
        for (const xm of this.previews.values()) xm.abandon();
        this.noteIdle()
      }
      logError(mm, xm) {
        const Qm = `${mm}:${xm}`;
        this.loggedErrors.has(Qm) || (this.loggedErrors.add(Qm), console.warn(`${Cm} error ${mm} (detail ${xm})`))
      }
    }
    let Px = null;

    function tx() {
      return Px ??= new ux(function() {
        const mm = (0, Gm.s)(ym.clientSideServerUrls.staticUrl, {
          packUrl: mm => {
            var xm, Qm;
            return null !== (xm = null === (Qm = Um.e.current) || void 0 === Qm ? void 0 : Qm.modelUrl(mm)) && void 0 !== xm ? xm : null
          }
        });
        return {
          loadModule: bx,
          startModels: async mm => {
            const {
              pageModelPool: xm
            } = await Qm.e(61).then((() => Qm(55972))), {
              pool: am
            } = xm(mm);
            return (mm, xm) => am.build(mm, xm)
          },
          fetchAnimations: async () => (0, Xm.gunzipped)(await (0, am.C)(Kx())),
          playerFile: async () => (await (0, Gm.q)()).PLAYER_FILE,
          onAnimationsFailed: (mm, xm) => {
            (0, Xm.reportDataLoadFailureLater)("previewAnimations", Kx(), mm, xm)
          },
          provideBuiltInAnimationPack: mm => {
            Ym().provide(mm)
          },
          openExtras: wm.D,
          files: mm,
          images: (0, Um.j)((0, Tm.q)(mm.url), (() => Um.e.current)),
          pack: Um.e,
          game: Nm.b,
          fetchModel: mm => (0, Gm.k)(mm),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: mm => requestAnimationFrame(mm),
          cancelFrame: mm => {
            cancelAnimationFrame(mm)
          },
          onRenderFailed: yx,
          onFatal: (mm, xm) => {
            console.error(`${Cm} the previews stopped: renderer error ${mm} (detail ${xm})`)
          },
          onPageCanvas: mm => {
            pm.c.watch(mm, wm.F)
          },
          onDeviceLost: () => {
            if ((0, wm.F)() === Bm.c.webgpu) {
              const mm = (0, Sm.e)((0, Km.Q)() ? (0, om.ib)((0, Km.A)()) : null);
              pm.c.lost(Bm.c.webgpu, null === mm || void 0 === mm ? void 0 : mm.message, null === mm || void 0 === mm ? void 0 : mm.reason), Am.E.lost(), Mm.e.lost((0, Km.Q)() ? (0, Km.A)() : null)
            }
          },
          onDrew: mm => {
            Am.E.drew(), pm.c.drew(), (0, dm.w)(mm)
          },
          frameDue: dm.A,
          heldLow: dm.z
        }
      }()), Px
    }
    var Jx = Qm(436),
      Ax = Qm(3804),
      Zx = Qm(42552);
    const kx = {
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
      ox = "[bloxd-previews]";

    function Sx(mm, xm) {
      const {
        canvas: Qm
      } = xm;
      Qm.style.width = "100%", Qm.style.height = "100%", Qm.style.display = "block", mm.appendChild(Qm)
    }

    function Tx(mm) {
      const xm = mm.getBoundingClientRect();
      return [xm.width, xm.height]
    }
    const rx = new WeakSet;

    function dx(mm) {
      const xm = (0, Zx.h)(mm),
        Qm = null === xm ? -1 : Gx(xm);
      return -1 !== Qm ? Qm : (rx.has(mm) || (rx.add(mm), console.warn(`${ox} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function sx(mm) {
      return null === mm ? -1 : Gx(mm)
    }

    function Gx(mm) {
      var xm;
      return null !== (xm = kx[mm]) && void 0 !== xm ? xm : -1
    }
    var fx = Qm(55053),
      hx = Qm(39816),
      Ux = Qm(45712);
    const Nx = function(mm, xm) {
        const Qm = Ux.COSMETIC_MODEL_KEYS.get(mm);
        if (void 0 === Qm) return console.warn(`[bloxd-previews] scene model ${mm} isn't a Player attachment model`), null;
        return {
          model: Qm,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: xm
        }
      }("preview_scene", Ax.g),
      wx = {
        min: 32,
        max: {
          alpha: Ax.e.yaw,
          beta: Ax.e.pitch,
          radius: Ax.e.radius
        }.radius
      };
    class Ix {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(mm, xm) {
        const Qm = void 0 === mm ? null : (0, hx.l)(mm),
          am = void 0 === xm ? null : (0, hx.i)(xm);
        return Qm === this.pet && am === this.aura || (this.pet = Qm, this.aura = am, this.companions = {
          pet: Qm && Ex(Qm),
          aura: am && Bx(am)
        }), this.companions
      }
    }

    function Ex(mm) {
      var xm;
      const Qm = Ux.COSMETIC_MODEL_KEYS.get(mm.model);
      if (void 0 === Qm) return console.warn(`[bloxd-previews] pet model ${mm.model} isn't a Player attachment model`), null;
      const {
        scale: am,
        followOffset: Xm,
        yawOffset: Om,
        bobAmplitude: nm,
        bobHz: gm,
        clips: Ym
      } = mm;
      return {
        model: Qm,
        scale: am,
        offset: Xm,
        yawOffset: Om,
        bobAmplitude: nm,
        bobHz: gm,
        flyClip: null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.fly) && void 0 !== xm ? xm : null
      }
    }

    function Bx(mm) {
      const {
        opts: xm,
        half: Qm
      } = (0, fx.d)(mm);
      return {
        opts: JSON.stringify(xm),
        offset: mm.offset,
        half: Qm
      }
    }
    var px = Qm(6352),
      lx = Qm(42078);

    function Mx(mm, xm, Qm) {
      return new Promise((am => {
        const Xm = setTimeout((() => {
            Om(), am(null)
          }), Qm),
          Om = xm((() => {
            clearTimeout(Xm);
            const xm = mm();
            am(null === xm ? null : function(mm) {
              if (0 === mm.width || 0 === mm.height) return null;
              const xm = document.createElement("canvas");
              xm.width = mm.width, xm.height = mm.height;
              const Qm = xm.getContext("2d");
              return Qm ? (Qm.drawImage(mm, 0, 0), xm) : null
            }(xm))
          }))
      }))
    }
    var ix = Qm(6955);
    const Wx = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class jx {
      constructor(mm, xm, Qm, am, Xm) {
        this.onDrawn = Xm, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, mm(Qm.width, am[1], am).then((mm => {
          if (this.closed) return void mm.close();
          Sx(xm, mm);
          const {
            style: Qm
          } = mm.canvas;
          Qm.position = "absolute", Qm.top = "0", Qm.visibility = "hidden", this.preview = mm, this.apply()
        })).catch((mm => {
          console.error(`${ox} couldn't open a lineup figure`, mm)
        }))
      }
      isDrawn(mm) {
        return this.loaded && this.given === mm
      }
      update(mm, xm, Qm, am, Xm, Om) {
        this.figure = mm, this.emote = xm, this.shown = Qm, this.order = am, this.span = Xm, this.lineup = Om, this.apply()
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.preview) || void 0 === mm || mm.close(), this.preview = null
      }
      apply() {
        var mm;
        const {
          preview: xm,
          figure: Qm,
          lineup: am
        } = this;
        if (null === xm || null === Qm) return;
        this.given !== Qm ? (this.given = Qm, this.loaded = !1, this.setFigure(xm, Qm), xm.untilSettled().then((() => {
          this.given !== Qm || this.closed || xm.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(xm, Qm);
        const {
          left: Xm,
          width: Om
        } = this.span;
        xm.resize(Om, am[1], am);
        const {
          style: nm
        } = xm.canvas;
        nm.top = -(null !== (mm = Qm.lift) && void 0 !== mm ? mm : 0) * am[1] + "px", nm.left = `${Xm}px`, nm.width = `${Om}px`, nm.zIndex = this.order, nm.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(mm, xm) {
        var Qm;
        this.givenEmote = this.emote;
        const am = null === xm.nG ? 0 : null !== (Qm = (0, ix.e)(xm.nG)) && void 0 !== Qm ? Qm : 0,
          Xm = null === this.emote ? dx(xm.animation) : sx(this.emote);
        mm.setFigure(function(mm) {
          return JSON.stringify(Object.fromEntries(mm.cosmetics))
        }(xm), am, Xm, xm.size)
      }
    }
    class qx {
      constructor(mm, xm) {
        this.open = xm, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Tx(mm), this.layer = document.createElement("div");
        const {
          style: Qm
        } = this.layer;
        Qm.position = "relative", Qm.isolation = "isolate", Qm.overflow = "hidden", Qm.width = "100%", Qm.height = "100%", Qm.pointerEvents = "none", mm.appendChild(this.layer)
      }
      show(mm) {
        this.view = mm, this.place()
      }
      resize(mm, xm) {
        this.size = [mm, xm], this.place()
      }
      close() {
        for (const mm of this.figures) mm.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: mm,
          shown: xm,
          emotes: Qm
        } = this.view;
        for (const Xm of this.figures.splice(mm.length)) Xm.close();
        const {
          size: am
        } = this;
        mm.forEach(((Xm, Om) => {
          var nm, gm;
          const Ym = function(mm, xm, Qm, am) {
            let [Xm, Om] = am;
            const nm = (mm + .5) * Xm / xm,
              gm = Math.min(Math.max(Xm / xm, 2 * Qm * Om), 2 * Math.max(nm, Xm - nm));
            return {
              left: nm - gm / 2,
              width: gm
            }
          }(Om, mm.length, function(mm) {
            let {
              animation: xm,
              size: Qm
            } = mm;
            const {
              aimed: am,
              ready: Xm
            } = Wx;
            return (dx(xm) === kx.gunAimed ? am : Xm) * Qm
          }(Xm), am);
          this.figures[Om] ??= new jx(this.open, this.layer, Ym, am, (() => {
            this.checkDrawn()
          })), this.figures[Om].update(Xm, null !== (nm = null === Qm || void 0 === Qm ? void 0 : Qm[Om]) && void 0 !== nm ? nm : null, null !== (gm = xm[Om]) && void 0 !== gm && gm, function(mm, xm) {
            return String(Math.round(1e3 * mm) + xm)
          }(Xm.size, Om), Ym, am)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: mm
        } = this;
        var xm;
        mm.figures.every(((xm, Qm) => !mm.shown[Qm] || this.figures[Qm].isDrawn(xm))) && this.drawnView !== mm && (this.drawnView = mm, null === (xm = mm.onDrawn) || void 0 === xm || xm.call(mm))
      }
    }
    const zx = new Uint32Array(5);

    function Lx(mm) {
      return Jx.f.indexOf(mm)
    }
    class Cx {
      constructor(mm, xm) {
        this.preview = mm, this.showView = xm
      }
      show(mm) {
        this.showView(this.preview, mm)
      }
      resize(mm, xm) {
        this.preview.resize(mm, xm)
      }
      close() {
        this.preview.close()
      }
    }
    class Rx {
      constructor(mm) {
        this.preview = mm, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = zx, this.tunings = new Ix, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, px.j)(mm, (() => {
          var mm;
          return this.sceneShown ? wx : null !== (mm = this.zoom) && void 0 !== mm ? mm : px.h
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => mm.canvas,
          captureFrame: xm => Mx((() => mm.isClosed ? null : mm.canvas), dm.c, xm),
          isolateHead: () => {
            console.warn(`${ox} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${ox} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${ox} fitOutfit: noa's character preview only`)
          },
          drawAt: xm => {
            mm.drawAt(xm)
          }
        }, this.apply(), this.ready = mm.untilSettled().then((() => {
          if (mm.isStopped) throw new Error(`${ox} the previews stopped before the character drew: ${mm.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(mm, xm) {
        this.cosmetics[mm] = xm, this.apply()
      }
      setArmour(mm) {
        mm.length === this.armour.length && mm.every(((mm, xm) => mm === this.armour[xm])) || (this.armour = mm, this.apply())
      }
      showScene(mm) {
        mm !== this.sceneShown && (this.sceneShown = mm, this.preview.setScene(mm ? Nx : null), mm && this.setOrbit(Ax.e))
      }
      setParked(mm) {
        this.preview.setParked(mm)
      }
      setStill(mm) {
        this.preview.setStill(mm)
      }
      setNametag(mm) {
        var xm;
        if (this.nametag = mm, null === (xm = this.stopRasteringNametag) || void 0 === xm || xm.call(this), this.stopRasteringNametag = null, null === mm || void 0 === mm || !mm.name) return void this.preview.setNametag("", "null", "null");
        const Qm = () => {
          this.preview.setNametag(mm.name, JSON.stringify(mm.nameColour), JSON.stringify(mm.ranks))
        };
        lx.l.untilLoadedFor(mm.name).then((() => {
          this.nametag !== mm || this.preview.isClosed || (Qm(), this.stopRasteringNametag = (0, lx.i)(Qm))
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
          yaw: xm,
          pitch: Qm,
          radius: am
        } = mm;
        const Xm = this.preview.orbit;
        null !== Xm && this.preview.setOrbit({
          alpha: xm,
          beta: Qm,
          radius: null !== am && void 0 !== am ? am : Xm.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(mm) {
        this.zoom = mm;
        const xm = this.preview.orbit;
        null !== mm && null !== xm && this.preview.setOrbit({
          ...xm,
          radius: mm.radius
        })
      }
      resize(mm, xm, Qm) {
        this.preview.resize(mm, xm, void 0, Qm)
      }
      close() {
        var mm;
        null === (mm = this.stopRasteringNametag) || void 0 === mm || mm.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, sx(this.emote));
        const mm = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        mm !== this.companions && (this.companions = mm, this.preview.setCompanions(mm))
      }
    }

    function Hx(mm, xm) {
      let {
        mobType: Qm,
        variation: am,
        animation: Xm
      } = xm;
      mm.setMob(Lx(Qm), null !== am && void 0 !== am ? am : "", 1, dx(Xm))
    }

    function mQ(mm, xm) {
      let {
        mobType: Qm,
        variation: am,
        metaInfo: Xm,
        tamed: Om
      } = xm;
      mm.setPet(Lx(Qm), am, Xm, Om)
    }
    const xQ = {
      player: xx,
      store: Qx,
      showcase: ax
    };
    class QQ {
      constructor(mm) {
        this.page = mm, this.client = "wasm"
      }
      async openMob(mm) {
        return new Cx(await this.open(mm, mx), Hx)
      }
      async openPet(mm) {
        return new Cx(await this.open(mm, mx), mQ)
      }
      openMobLineup(mm) {
        return new qx(mm, ((mm, xm, Qm) => this.page.openPreview(mx, mm, xm, Qm)))
      }
      async openCharacter(mm, xm) {
        return new Rx(await this.open(mm, xQ[xm]))
      }
      async open(mm, xm) {
        const [Qm, am] = Tx(mm), Xm = await this.page.openPreview(xm, Qm, am);
        return Sx(mm, Xm), Xm
      }
    }
  },
  55040: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55047: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);
export const id = 83;
export const ids = [83];
export const modules = {
  53964: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      d: () => lE
    });
    var uE = XE(3930);

    function OE(EE) {
      return void 0 === EE ? void 0 : [EE[0], EE[1], EE[2]]
    }

    function pE(EE) {
      const mE = EE.particles;
      return {
        opts: {
          texture: mE.texture,
          capacity: mE.capacity,
          minLifeTime: mE.minLifeTime,
          maxLifeTime: mE.maxLifeTime,
          minSize: mE.minSize,
          maxSize: mE.maxSize,
          minEmitPower: mE.minEmitPower,
          maxEmitPower: mE.maxEmitPower,
          emitRate: mE.emitRate,
          gravity: OE(mE.gravity),
          dir1: OE(mE.dir1),
          dir2: OE(mE.dir2),
          colorGradients: mE.colorGradients,
          blendMode: mE.blendMode
        },
        half: [mE.width / 2, mE.height / 2, mE.depth / 2]
      }
    }

    function lE(EE, mE) {
      const XE = XE => {
        switch (EE.blendMode) {
          case uE.c.OneOne:
            return [XE[0] * mE, XE[1] * mE, XE[2] * mE, XE[3]];
          case uE.c.Multiply:
            return [255 - (255 - XE[0]) * mE, 255 - (255 - XE[1]) * mE, 255 - (255 - XE[2]) * mE, XE[3]];
          default:
            return [XE[0], XE[1], XE[2], XE[3] * mE]
        }
      };
      return {
        ...EE,
        colorGradients: EE.colorGradients.map((EE => ({
          ...EE,
          minColor: XE(EE.minColor),
          ...EE.maxColor && {
            maxColor: XE(EE.maxColor)
          }
        })))
      }
    }
  },
  38891: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      g: () => DE,
      k: () => UE
    });
    var uE = XE(170);
    const OE = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let pE = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      lE = OE;
    new Map, new Map, new Map;

    function UE(EE) {
      var mE;
      return null !== (mE = (0, uE.e)(pE, EE)) && void 0 !== mE ? mE : null
    }

    function DE(EE) {
      var mE;
      return null !== (mE = (0, uE.e)(lE, EE)) && void 0 !== mE ? mE : null
    }

    function qE(EE, mE) {
      const XE = EE[mE];
      return void 0 === XE || null === ("pet" === mE ? UE(XE) : DE(XE)) ? null : XE
    }
  },
  41649: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      f: () => pE
    });
    const uE = new WeakMap;

    function OE(EE, mE) {
      return uE.set(EE, mE), EE
    }

    function pE(EE) {
      var mE;
      return null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : null
    }
  },
  41123: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      i: () => pE
    });
    const uE = 4e5,
      OE = 2;

    function pE(EE, mE, XE) {
      let [pE, lE] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [EE, mE], UE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uE, DE = Math.min(Number.isFinite(XE) && XE > 0 ? XE : 1, OE);
      const qE = Math.max(0, pE, EE) * Math.max(0, lE, mE) * DE * DE;
      return qE > UE && (DE *= Math.sqrt(UE / qE)), [Math.max(1, Math.floor(Math.max(0, EE) * DE)), Math.max(1, Math.floor(Math.max(0, mE) * DE))]
    }
  },
  41116: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => bE,
      D: () => hE,
      b: () => RE,
      f: () => JE,
      j: () => sE,
      l: () => jE,
      n: () => yE,
      p: () => HE,
      q: () => TE,
      u: () => BE,
      w: () => zE,
      z: () => QE
    });
    var uE = XE(7189);
    const OE = 30,
      pE = 4,
      lE = 10,
      UE = 5,
      DE = 3;
    let qE = 0,
      CE = [],
      IE = !1,
      cE = !1,
      LE = null,
      ME = !1,
      eE = Number.NEGATIVE_INFINITY,
      AE = [],
      PE = [],
      oE = [];

    function JE() {
      0 === qE && (IE = !1, cE = !1, LE = null, ME = !1), qE++;
      let EE = !1;
      return () => {
        EE || (EE = !0, qE--)
      }
    }

    function TE() {
      var EE;
      let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE,
        XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      qE + CE.length === 0 && (IE = !1);
      const uE = {
        fps: mE,
        costAware: null !== (EE = XE.costAware) && void 0 !== EE && EE
      };
      return uE.costAware && !CE.some(SE) && (PE = []), CE.push(uE), () => {
        const EE = CE.indexOf(uE);
        EE >= 0 && CE.splice(EE, 1)
      }
    }

    function yE(EE) {
      EE && !cE && (cE = !0, LE = performance.now())
    }

    function bE() {
      return LE
    }

    function HE(EE) {
      ME = EE
    }

    function hE() {
      return ME
    }

    function jE(EE) {
      IE = EE
    }

    function zE() {
      return qE > 0
    }

    function QE(EE) {
      if ((0, uE.d)(EE), qE + CE.length > 0) {
        const mE = iE() ? PE.length < DE ? 0 : Math.min(...PE) : 0;
        if (IE || EE - eE < function(EE, mE) {
            return Math.max(1e3 / EE, lE * mE)
          }(Math.min(qE > 0 ? OE : 1 / 0, ...CE.map((EE => EE.fps))), mE) - pE) return !1
      }
      return eE = EE, !0
    }

    function SE(EE) {
      return EE.costAware
    }

    function iE() {
      return 0 === qE && CE.length > 0 && CE.every(SE)
    }

    function sE() {
      const EE = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return oE.push(EE), () => (oE = oE.filter((mE => mE !== EE)), EE)
    }

    function RE(EE) {
      return AE.push(EE), () => {
        AE = AE.filter((mE => mE !== EE))
      }
    }

    function BE(EE) {
      iE() && (PE.push(EE), PE.length > UE && PE.shift());
      for (const uE of oE) uE.draws++, uE.costMs += EE, uE.maxMs = Math.max(uE.maxMs, EE);
      if (0 === AE.length) return;
      const mE = AE;
      AE = [];
      for (const uE of mE) try {
        uE()
      } catch (XE) {
        console.warn("[bloxd-previews] an after-draw callback threw", XE)
      }
    }
  },
  53950: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      WasmPreviewHost: () => EX,
      pageBuiltInAnimationPack: () => cE,
      pagePreviews: () => om,
      previewModule: () => Dm
    });
    var uE = XE(3375),
      OE = XE(765);
    const pE = "[bloxd-wasm-client]";

    function lE(EE) {
      const mE = {
        wasm: "unknown",
        client: String(OE.d)
      };
      try {
        var XE;
        mE.wasm = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.Hc()) && void 0 !== XE ? XE : mE.wasm
      } catch {}
      return mE
    }
    async function UE(EE) {
      if (EE.length < 2 || 31 !== EE[0] || 139 !== EE[1]) return EE;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: mE
        } = await Promise.resolve().then((() => XE(5843)));
        return mE(EE)
      }
      const mE = new Blob([EE]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(mE).arrayBuffer())
    }

    function DE(EE, mE, uE, OE) {
      Promise.resolve().then((() => XE(41354))).then((XE => {
        let {
          reportDataLoadFailure: pE
        } = XE;
        pE(EE, mE, uE, OE)
      }), (mE => {
        console.warn(`${pE} ${EE} didn't load, and the report couldn't be sent`, uE.error, mE)
      }))
    }
    const qE = [3e4, 12e4, 3e5];
    class CE {
      constructor(EE) {
        this.deps = EE, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((EE => {
          this.resolveSet = EE
        }))
      }
      provide(EE) {
        return this.loading ??= this.load(EE), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(EE) {
        if (null !== this.setBytes) {
          if (EE.y_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const mE = this.instance,
          XE = lE(EE),
          uE = await async function(EE, mE) {
            let XE;
            try {
              XE = await EE()
            } catch (uE) {
              return {
                stage: "fetch",
                error: uE
              }
            }
            try {
              return mE(XE) ? null : {
                stage: "decode",
                error: null
              }
            } catch (uE) {
              return {
                stage: "decode",
                error: uE
              }
            }
          }((() => this.deps.fetch()), (XE => {
            if (mE !== this.instance) return this.setBytes = XE, !0;
            const uE = EE.y_(XE);
            return uE && (this.setBytes = XE, this.resolveSet(XE)), uE
          }));
        if (null !== uE && mE === this.instance) {
          if ("fetch" === uE.stage) {
            this.loading = null;
            const XE = qE[this.retries++];
            void 0 !== XE && this.deps.later((() => {
              mE === this.instance && this.provide(EE)
            }), XE)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(uE, XE))
        }
      }
    }
    let IE = null;

    function cE() {
      return IE ??= new CE({
        fetch: async () => UE(await (0, uE.F)(LE(), {
          priority: "low"
        })),
        onFailed: (EE, mE) => {
          DE("builtInAnimations", LE(), EE, mE)
        },
        later: (EE, mE) => {
          setTimeout(EE, mE)
        }
      }), IE
    }

    function LE() {
      return XE(53952)
    }
    var ME = XE(3369),
      eE = XE(1547),
      AE = XE(1726),
      PE = XE(6978);
    const oE = "taken";

    function JE(EE) {
      return `previewDraws${EE}`
    }
    const TE = ", frame not whole";
    class yE {
      constructor(EE, mE) {
        this.id = EE, this.openedAt = mE, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(EE) {
        this.look(EE, "shown")
      }
      held(EE) {
        this.look(EE, "held")
      }
      note() {
        var EE;
        const mE = null === (EE = window.bloxdRenderDebug) || void 0 === EE ? void 0 : EE[JE(this.id)];
        return void 0 === mE || mE === oE ? null : mE
      }
      look(EE, mE) {
        if (this.done) return;
        "shown" === mE ? this.shownAt ??= EE : this.heldAt ??= EE;
        const XE = this.note();
        null === XE || XE.endsWith(TE) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", EE, XE)
      }
      timedOut() {
        var EE;
        const mE = this.note(),
          XE = !(null !== mE && !mE.endsWith(TE)) && null !== this.heldAt,
          uE = XE ? this.heldAt : null !== (EE = this.shownAt) && void 0 !== EE ? EE : this.heldAt;
        this.log(XE ? "held" : "shown", null !== uE && void 0 !== uE ? uE : this.openedAt, null !== mE && void 0 !== mE ? mE : "no renderer note in 5 s")
      }
      log(EE, mE, XE) {
        this.stop();
        const uE = window.bloxdRenderDebug;
        void 0 !== uE && (uE[JE(this.id)] = oE), (0, AE.f)("preview", `${EE} ${this.id} after ${Math.round(mE-this.openedAt)} ms: ${XE}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var EE;
        this.stop(), null === (EE = window.bloxdRenderDebug) || void 0 === EE || delete EE[JE(this.id)]
      }
    }
    var bE = XE(1052),
      HE = XE(1048),
      hE = XE(2501),
      jE = XE(7843),
      zE = XE(41268),
      QE = XE(41308),
      SE = XE(43782),
      iE = (XE(41396), XE(41116));
    var sE = XE(41459),
      RE = XE(41474),
      BE = XE(41478),
      fE = XE(41281),
      KE = XE(43831),
      gE = XE(43839),
      WE = XE(41261),
      xE = XE(43664),
      NE = XE(43700),
      FE = XE(41515),
      wE = XE(43713),
      GE = XE(43709),
      vE = XE(43797),
      nE = XE(41151),
      VE = XE(41095),
      YE = XE(3361),
      kE = XE(41123);
    const rE = "[bloxd-previews]",
      ZE = "their module trapped elsewhere",
      dE = "it has no renderer build",
      aE = 0,
      tE = 1,
      Em = 2,
      mm = 3,
      Xm = 1,
      um = 2,
      Om = 3,
      pm = 0,
      lm = 1,
      Um = 2;

    function Dm(EE) {
      const mE = EE,
        XE = (0, zE.lb)(EE),
        uE = (0, zE.v)(EE);
      return null !== XE && null !== uE && "function" === typeof mE.q_ && "function" === typeof mE.e_ && "function" === typeof mE.T_ && "function" === typeof mE.b_ ? mE : null
    }

    function qm() {
      return XE(53960)
    }
    async function Cm(EE, mE, uE) {
      var OE;
      let pE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === EE && (0, WE.D)();
      const UE = await (0, WE.Z)();
      if (null === UE || (0, zE.x)(UE) || (0, WE.g)()) return;
      const DE = "webgpu" === UE.backend;
      if (!DE && "lost" !== EE) return;
      const qE = DE && (0, HE.o)(UE.adapter, null !== uE && void 0 !== uE ? uE : null, "lost" === EE, pE),
        CE = null !== (OE = "lost" === EE ? (0, QE.n)((0, ME.M)() ? (0, zE.lb)((0, ME.C)()) : null) : void 0) && void 0 !== OE ? OE : mE,
        IE = DE ? (0, zE.Fb)(EE, void 0, (0, QE.e)(CE)) : (0, hE.k)() ? null : hE.h;
      if (null === IE) {
        (0, WE.w)();
        try {
          await async function(EE, mE, uE, OE, pE) {
            let {
              restoreLost: UE,
              adapterRemembered: DE
            } = pE;
            const qE = (0, ME.M)(),
              {
                flushCrashReports: CE,
                reportRenderReload: IE
              } = await Promise.resolve().then((() => XE(41354)));
            IE(EE.backend, OE, lE(qE ? (0, ME.C)() : null), {
              from: "home",
              cause: mE,
              restoreLost: UE,
              adapterRemembered: DE,
              hiddenRestores: GE.d.restored,
              ...Im(EE, mE, uE)
            }), await CE(NE.d)
          }(UE, EE, CE, null !== uE && void 0 !== uE ? uE : "start_failed" === EE ? 0 : 1, {
            restoreLost: pE,
            adapterRemembered: qE
          })
        } catch (LE) {
          console.warn(`${rE} ${UE.backend} failed at home (${EE}), and its report couldn't be sent`, LE)
        }(0, NE.i)()
      } else {
        var cE;
        const mE = Im(UE, EE, CE),
          uE = `${DE?"WebGPU":"WebGL"} failed at home (${EE}${void 0===mE.error?"":`: ${mE.error instanceof Error?mE.error.message:(0,VE.k)(mE.error)}`}) and ${IE}`;
        console.warn(`${rE} ${uE}: the previews stop`, null !== (cE = mE.error) && void 0 !== cE ? cE : ""), (0, WE.A)({
          why: uE,
          webgpu: DE
        });
        try {
          const {
            countRenderLost: uE
          } = await Promise.resolve().then((() => XE(41354)));
          uE(EE, mE.error, mE.context)
        } catch (eE) {
          console.warn(`${rE} ${UE.backend} failed at home (${EE}), and its count couldn't be sent`, eE)
        }
      }
    }

    function Im(EE, mE, XE) {
      let {
        adapter: uE
      } = EE;
      return {
        error: XE,
        context: {
          adapter: uE,
          boundAtMs: "start_failed" === mE ? null : (0, WE.Q)(),
          indirectHangs: (0, WE.H)(),
          restoresSkipped: (0, WE.X)()
        }
      }
    }
    let cm = dE;
    async function Lm(EE) {
      if (!(0, ME.M)()) {
        await (null === EE || void 0 === EE ? void 0 : EE("renderer pick", {
          longStep: !0
        }));
        const mE = await (0, WE.Z)();
        if (null === mE) return cm = dE, null;
        if ((0, zE.x)(mE)) return cm = function(EE) {
          return (0, zE.z)(EE) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${EE.missing.join(", ")}`
        }(mE), null;
        const XE = await mE.load();
        if (await (null === EE || void 0 === EE ? void 0 : EE("renderer instantiation", {
            longStep: !0
          })), await (0, xE.b)(XE), !(0, ME.M)()) return cm = `its ${mE.backend} renderer build didn't load`, null
      }
      const mE = Dm((0, ME.C)());
      return null === mE && (cm = "its module has no previews"), mE
    }
    class Mm {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.page = EE, this.host = mE, this.id = XE, this.canvas = uE, this.size = OE, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const lE = {
            ...pE.images,
            glbUrl: EE => {
              var mE;
              return null !== (mE = this.models.drawnUrl(EE)) && void 0 !== mE ? mE : pE.images.glbUrl(EE)
            }
          },
          UE = mE => EE.modelFile(mE);
        this.images = new SE.h(lE, (EE => {
          console.warn(`${rE} image ${EE.key.kind}:${EE.key.index}:${EE.key.word} failed`, EE.error)
        }), {
          fetchFile: UE,
          fetchImage: mE => EE.imageFile(mE)
        }), EE.startModels(), this.models = new sE.g(pE.files, ((mE, XE) => EE.buildModel(mE, XE)), (EE => {
          console.warn(`${rE} model file ${EE.file} (${EE.url}) failed`, EE.error)
        }), {
          fetchFile: UE,
          onWritten: (EE, mE) => {
            this.images.glbWritten(EE, mE)
          },
          onTaken: (EE, mE) => {
            this.images.glbTaken(EE, mE)
          }
        }), this.write = (EE, mE, XE) => {
          if (this.closed) return !0;
          if (EE === sE.d) {
            const EE = new DataView(XE.buffer, XE.byteOffset, BE.d),
              uE = EE.getUint32(0, !0),
              OE = EE.getUint32(BE.h, !0),
              pE = this.page.hostCall(Um, (() => this.host.CmE(this.id, uE, mE, XE.subarray(BE.d))));
            return this.outcomes.push([OE, pE]), !0
          }
          return EE === SE.d && (this.page.hostCall(void 0, (() => {
            this.host.cmE(this.id, XE)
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
      resize(EE, mE, XE, uE) {
        if (this.closed) return;
        this.shownAt = [EE, mE, XE, uE];
        const OE = this.drawScale,
          [pE, lE] = null === OE ? (0, kE.i)(EE, mE, this.page.dpr(), XE, uE) : [Math.max(1, Math.floor(EE * OE)), Math.max(1, Math.floor(mE * OE))];
        pE === this.size[0] && lE === this.size[1] || (this.size = [pE, lE], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, pE, lE)
        })), this.changed())
      }
      drawAt(EE) {
        this.drawScale = EE, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(EE, mE, XE, uE) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.omE(this.id, EE, mE, XE, uE))))
      }
      setPet(EE, mE, XE, uE) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.ymE(this.id, EE, mE, XE, uE))))
      }
      setPlayer(EE, mE, XE) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.emE(this.id, EE, mE, XE))))
      }
      setCompanions(EE) {
        var mE;
        let {
          pet: XE,
          aura: uE
        } = EE;
        if (this.closed) return;
        const OE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.model) && void 0 !== mE ? mE : -1,
          pE = new Float64Array(XE ? [XE.scale, ...XE.offset, XE.yawOffset, XE.bobAmplitude, XE.bobHz] : []),
          lE = new Float64Array(uE ? [...uE.offset, ...uE.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var EE, mE;
          this.host.MmE(this.id, OE, pE, null !== (EE = null === XE || void 0 === XE ? void 0 : XE.flyClip) && void 0 !== EE ? EE : "", null !== (mE = null === uE || void 0 === uE ? void 0 : uE.opts) && void 0 !== mE ? mE : "", lE)
        }))
      }
      setScene(EE) {
        if (this.closed) return;
        const mE = new Float64Array(EE ? [EE.scale, ...EE.offset, EE.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var XE;
          this.host.bmE(this.id, null !== (XE = null === EE || void 0 === EE ? void 0 : EE.model) && void 0 !== XE ? XE : -1, mE)
        }))
      }
      turn(EE) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, EE)
        })))
      }
      setNametag(EE, mE, XE) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.JmE(this.id, EE, mE, XE)
        })))
      }
      setFigure(EE, mE, XE, uE) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.AmE(this.id, EE, mE, XE, uE))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const EE = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === EE || EE.length < 3 ? null : {
          alpha: EE[0],
          beta: EE[1],
          radius: EE[2]
        }
      }
      setOrbit(EE) {
        let {
          alpha: mE,
          beta: XE,
          radius: uE
        } = EE;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.TmE(this.id, mE, XE, uE)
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
      setParked(EE) {
        this.closed || EE === this.parked || (this.parked = EE, EE ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(EE) {
        this.closed || EE === this.still || (this.still = EE, EE || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((EE => {
          this.settled.push(EE)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((EE => {
          this.shownWaits.push(EE), this.page.wake()
        }))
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
          unshownMs: String(Math.round(this.unshownMs)),
          parked: String(this.parked),
          still: String(this.still),
          stopped: String(this.page.isStopped),
          closed: String(this.closed)
        }
      }
      packChanged() {
        this.changed(), this.quiet = 0, this.models.refresh(), (0, KE.i)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, iE.q)(), this.page.wake()
      }
      endRestage() {
        var EE;
        this.restaging = !1, null === (EE = this.restageHold) || void 0 === EE || EE.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [EE, mE] of this.outcomes) {
          const XE = mE === pm ? [] : [mE === lm ? EE : (EE | sE.e) >>> 0];
          this.models.taken(EE, XE)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(EE) {
        let mE = !1;
        if (EE) {
          const EE = this.host.jmE(this.id);
          for (const mE of EE) this.models.request(mE);
          const XE = this.host.hmE(this.id);
          XE.length > 0 && this.images.onEvent(XE), mE = EE.length > 0 || XE.length > 0
        }
        this.changedSinceFrame = !1;
        const XE = mE || this.loading;
        this.quiet = XE ? 0 : this.quiet + 1;
        const uE = performance.now(),
          OE = null === this.collectedAt ? 0 : Math.min(Math.max(uE - this.collectedAt, 0), 100);
        if (this.collectedAt = uE, XE) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var pE;
          this.shownWhole = !0, this.unshownMs = 0, null === (pE = this.debugWatch) || void 0 === pE || pE.shown(uE)
        } else {
          var lE;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += OE, this.unshownMs >= 1e4) null === (lE = this.debugWatch) || void 0 === lE || lE.held(uE)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(EE) {
        var mE;
        this.page.hostCall(void 0, (() => {
          const mE = this.host.close(this.id);
          mE.length > 0 && this.images.onEvent(mE), this.page.isTrapped || EE.T_(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (mE = this.debugWatch) || void 0 === mE || mE.close()
      }
      resolveSettled() {
        this.settled = em(this.settled)
      }
      resolveShown() {
        this.shownWaits = em(this.shownWaits)
      }
    }

    function em(EE) {
      for (const mE of EE) mE();
      return []
    }
    class Am {
      constructor(EE) {
        this.deps = EE, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = dE, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: EE => {
            this.modelsFailed(EE)
          },
          onWorkerLost: EE => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${rE} a model worker was lost: ${EE}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.rc = {
          setShaderPack: (EE, mE, XE, uE, OE) => this.takeShaderPack((pE => pE.nEE(EE, mE, XE, uE, OE))),
          setShaderPackPreset: (EE, mE) => this.takeShaderPack((XE => XE.zN(EE, mE)))
        }, this.frame = EE => {
          this.frameId = null;
          const mE = this.host;
          if (!(null === mE || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(EE)) try {
              this.drawFrame(mE, EE)
            } catch (XE) {
              if (!this.stopIfTrapped(XE) && (this.stop(`their frame threw: ${(0,VE.k)(XE)}`), (0, zE.D)(XE))) return void this.deps.onRenderFailed("frames_refused", XE);
              console.warn(`${rE} the previews stopped: their frame threw`, XE)
            } else this.startFrames()
        }, EE.pack.onChange((() => {
          this.packChanged()
        })), EE.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const EE of this.previews.values()) EE.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const EE of this.previews.values()) EE.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var EE, mE;
        return null !== (EE = null === (mE = this.host) || void 0 === mE ? void 0 : mE.attached()) && void 0 !== EE && EE
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((EE, mE) => EE + mE), 0) / this.costs.length
      }
      async bindSession(EE, mE, XE) {
        const uE = this.binding,
          OE = this.sessionEnds;
        try {
          const pE = this.hostOf(EE);
          if (!pE.ImE()) {
            const mE = (0, wE.f)().sampleCount,
              lE = await XE(mE);
            if (this.sessionEnds !== OE) return this.keepRendererOfEndedSession(EE, pE, lE, mE, uE), mE;
            if (!pE.vEE(lE)) throw new Error("the page has a renderer already");
            (0, WE.C)(performance.now()), this.samples = mE, (0, vE.g)((0, zE.v)(EE))
          }
          if (!pE.attach(mE)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === uE && this.endBinding()
        }
      }
      keepRendererOfEndedSession(EE, mE, XE, uE, OE) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== OE) try {
          XE.free()
        } catch (pE) {
          console.warn(`${rE} an ended session's renderer didn't free`, pE)
        } else mE.vEE(XE) && ((0, WE.C)(performance.now()), this.samples = uE, (0, vE.g)(this.registryOf(EE)))
      }
      async beginSession() {
        var EE;
        let mE = () => {};
        const XE = new Promise((EE => {
          mE = EE
        }));
        this.binding = {
          done: XE,
          release: mE
        }, await (null === (EE = this.opening) || void 0 === EE ? void 0 : EE.catch((() => null)));
        const uE = this.pageCanvas;
        return this.pageCanvas = null, uE
      }
      endSession(EE) {
        var mE, XE;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = EE, this.endBinding(), EE) {
          try {
            var uE;
            null === (uE = this.host) || void 0 === uE || uE.detach()
          } catch (OE) {
            return void console.warn(`${rE} the session's core kept the page's renderer`, OE)
          }!0 === (null === (mE = this.host) || void 0 === mE ? void 0 : mE.attached()) && console.warn(`${rE} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (XE = this.host) || void 0 === XE ? void 0 : XE.ImE()) && (0, vE.g)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(EE) {
        return this.idleListeners.add(EE), this.noteIdle(), () => {
          this.idleListeners.delete(EE)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const EE = [...this.idleListeners];
        this.idleListeners.clear();
        for (const XE of EE) try {
          XE()
        } catch (mE) {
          console.warn(`${rE} a wait for the previews to close threw`, mE)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const EE = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, vE.g)(null);
        try {
          null === EE || void 0 === EE || EE.free()
        } catch (mE) {
          console.warn(`${rE} the previews' host didn't free as the core recycled`, mE)
        }
        return !0
      }
      endBinding() {
        var EE;
        null === (EE = this.binding) || void 0 === EE || EE.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(EE, mE, XE, uE) {
        const OE = await this.renderingHost(),
          pE = this.module;
        if (null === OE || null === pE) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(OE), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(pE)
        }));
        const lE = this.nextId++,
          UE = this.deps.createCanvas(),
          [DE, qE] = (0, kE.i)(mE, XE, this.deps.dpr(), uE);
        UE.width = DE, UE.height = qE;
        const CE = !!(0, AE.k)("preview") && ((0, PE.d)().previewNotes = "1", !0);
        if (!this.guarded((() => (pE.e_(lE, UE), OE.open(lE, DE, qE, EE))))) throw this.hostCall(void 0, (() => {
          pE.T_(lE)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const IE = new Mm(this, OE, lE, UE, [DE, qE], this.deps);
        return CE && (IE.debugWatch = function(EE, mE, XE, uE, OE) {
          return OE.catch((() => null)).then((OE => {
            (0, AE.f)("preview", function(EE, mE, XE, uE, OE) {
              const pE = null === OE ? "unknown" : function(EE) {
                  return !0 === EE ? "on" : !1 === EE ? "off" : "default"
                }(OE.lifeformFold),
                lE = null === OE ? "unknown" : !0 === OE.iosWebKit15 ? "yes" : "no";
              return `open ${EE} framing ${mE} ${XE[0]}x${XE[1]} backend ${null!==uE&&void 0!==uE?uE:"none"} lifeformFold ${pE} iosWebKit15 ${lE}`
            }(EE, mE, XE, uE, OE))
          })), new yE(EE, performance.now())
        }(lE, EE, [DE, qE], (0, WE.M)(), this.deps.openExtras())), this.previews.set(lE, IE), this.startFrames(), IE
      }
      prefetch(EE) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(EE) : Promise.resolve(this.module)).then((async mE => {
          null !== mE && (await (null === EE || void 0 === EE ? void 0 : EE("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(EE) {
        return this.prefetchedOr(EE, this.deps.fetchModel)
      }
      imageFile(EE) {
        return this.prefetchedOr(EE, uE.F)
      }
      prefetchedOr(EE, mE) {
        const XE = this.prefetchedFiles.get(EE);
        return void 0 === XE ? mE(EE) : XE.catch((() => mE(EE)))
      }
      async prefetchPlayerFiles() {
        const EE = this.deps.playerFile().then((EE => this.deps.files.url(EE))),
          mE = await Promise.all([EE, this.deps.images.lifeformAtlasUrl(KE.c)]).catch((() => null));
        if (null === mE) return;
        const [XE, uE] = mE, OE = (EE, mE) => {
          if (null === EE) return;
          const XE = mE(EE);
          this.prefetchedFiles.set(EE, XE), XE.catch((() => {
            this.prefetchedFiles.delete(EE)
          }))
        };
        OE(XE, (EE => this.modelFile(EE))), OE(uE, (EE => this.imageFile(EE)))
      }
      loadModule(EE) {
        return this.moduleLoad ??= this.deps.loadModule(EE).then((EE => (null === EE && (this.moduleLoad = null), EE)), (EE => {
          throw this.moduleLoad = null, EE
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((EE => {
          throw this.animationTable = null, EE
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((EE => (this.modelsFailed(EE), () => new Promise((() => {})))))
      }
      buildModel(EE, mE) {
        return this.startModels(), this.models.then((XE => XE(EE, mE))).then((EE => this.unavailable ? new Promise((() => {})) : EE))
      }
      restartModelsIfFailed() {
        const EE = [...this.previews.values()].some((EE => !EE.idleParked));
        !this.unavailable || this.modelsRestarted || EE || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(EE) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${rE} the model workers didn't start: models won't draw in the previews`, EE))
      }
      called(EE) {
        return 0 !== EE && this.logError(EE, 0), EE
      }
      closePreview(EE) {
        this.previews.delete(EE.id), null !== this.module && EE.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const EE = this.host;
        if (null === EE || this.stopped) return;
        let mE;
        try {
          mE = this.guarded((() => EE.lmE(this.deps.now())))
        } catch {
          return
        }
        mE >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(mE) + 1))
      }
      hostOf(EE) {
        if (null !== this.module && this.module !== EE) throw new Error("a second renderer module on one page");
        return this.module = EE, null === this.host && (this.host = this.guarded((() => new EE.q_)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: EE
        } = this;
        null !== EE && this.outsideCall("the game's start or end", (() => {
          EE.PmE(this.deps.game.inGame())
        }))
      }
      takeShaderPack(EE) {
        return this.shaderPackCall = EE, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: EE,
          shaderPackCall: mE
        } = this;
        null !== EE && null !== mE && (this.outsideCall("the shader pack's hand-over", (() => {
          mE(EE) || console.warn(`${rE} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(EE, mE) {
        try {
          this.hostCall(void 0, mE)
        } catch (XE) {
          this.stop(`${EE} threw: ${(0,VE.k)(XE)}`), console.warn(`${rE} the previews stopped: ${EE} threw`, XE)
        }
      }
      async loadAnimations(EE) {
        const mE = lE(null),
          XE = this.module;
        try {
          mE.wasm = null === XE ? mE.wasm : this.hostCall(mE.wasm, (() => XE.Hc()))
        } catch {}
        let uE, OE;
        try {
          uE = await this.fetchAnimationTable()
        } catch (pE) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: pE
          }, mE)
        }
        if (!this.settleIfTrapped()) {
          try {
            OE = EE.LmE(uE)
          } catch (pE) {
            if (this.stopIfTrapped(pE)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: pE
            }, mE)
          }
          OE || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, mE)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = ZE, null;
        const EE = this.host;
        return null !== EE && this.guarded((() => EE.ImE())) ? EE : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var EE;
        const mE = null !== (EE = this.module) && void 0 !== EE ? EE : await this.loadModule();
        if (null === mE) return this.noHostWhy = cm, null;
        const XE = this.hostOf(mE),
          uE = () => this.guarded((() => XE.ImE()));
        if (uE()) return XE;
        const OE = (0, WE.N)();
        if (null !== OE || (0, WE.g)()) return this.noHostWhy = null !== OE ? `its renderer was lost at home: ${OE.why}` : "it is reloading", null;
        const pE = this.deps.createCanvas();
        pE.width = 1, pE.height = 1;
        const lE = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = ZE, null;
        const UE = (0, wE.f)().sampleCount;
        let DE;
        try {
          DE = await (0, zE.H)(mE, "previewRenderer", pE, UE, nE.d, lE)
        } catch (qE) {
          throw qE instanceof fE.c ? this.stopForTrap(qE) : (0, zE.E)(qE) && await this.deps.onRenderFailed("start_failed", qE), qE
        }
        return this.guarded((() => XE.vEE(DE))) ? ((0, WE.C)(performance.now()), this.samples = UE, this.pageCanvas = pE, (0, vE.g)(this.registryOf(mE)), XE) : uE() ? XE : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const EE of this.previews.values())
          if (!EE.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(EE, mE) {
        for (const UE of this.previews.values()) UE.feed();
        if (this.stopped) return;
        this.module.b_(this.deps.heldLow()), GE.d.beforeFrame(this.module, mE, "home");
        const XE = this.deps.now(),
          uE = EE.frame(mE),
          OE = this.deps.now() - XE + EE.pmE();
        this.costs.push(OE), this.costs.length > 120 && this.costs.shift();
        const pE = 0 !== (256 & uE),
          lE = 255 & uE;
        this.lastFrameDrew = 0 !== (512 & uE), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & uE);
        for (const UE of this.previews.values()) {
          if (this.stopped) return;
          UE.collect(pE)
        }
        if (!this.stopped) {
          if (0 !== (512 & uE) && this.deps.onDrew(OE), pE) {
            const mE = EE.HmE();
            for (let EE = 0; EE + 1 < mE.length; EE += 2) mE[EE] === jE.W.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(mE[EE], mE[EE + 1])
          }
          if (lE === Xm) {
            const mE = EE.qmE(),
              XE = mE[2] === jE.kd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${XE})`), void this.deps.onRenderFailed(XE, void 0, mE[1], mE[2] === jE.kd.RESTORE_LOST)
          }
          if (lE === um) return this.stop(`renderer error ${EE.UmE()} (detail ${EE.DmE()})`), void this.deps.onFatal(EE.UmE(), EE.DmE());
          if (lE === Om) return this.stop("the page's renderer went with its session"), void console.warn(`${rE} the previews stopped: the page's renderer went with its session`);
          (0, bE.e)(mE), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? ZE : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, WE.g)() && null === (0, WE.N)()
      }
      get isTrapped() {
        return null !== this.module && ((0, fE.j)(this.module) || "failed" === (0, ME.y)())
      }
      hostCall(EE, mE) {
        if (this.settleIfTrapped()) return EE;
        try {
          return mE()
        } catch (XE) {
          if (this.stopIfTrapped(XE)) return EE;
          throw XE
        }
      }
      guarded(EE) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return EE()
        } catch (mE) {
          throw this.stopIfTrapped(mE), mE
        }
      }
      registryOf(EE) {
        return {
          M_: (mE, XE) => {
            this.hostCall(void 0, (() => {
              EE.M_(mE, XE)
            }))
          },
          J_: mE => {
            this.hostCall(void 0, (() => {
              EE.J_(mE)
            }))
          },
          ...void 0 === EE.o_ ? {} : {
            o_: (mE, XE) => {
              this.hostCall(void 0, (() => {
                var uE;
                null === (uE = EE.o_) || void 0 === uE || uE.call(EE, mE, XE)
              }))
            }
          },
          ...void 0 === EE.L_ ? {} : {
            L_: mE => {
              this.hostCall(void 0, (() => {
                var XE;
                null === (XE = EE.L_) || void 0 === XE || XE.call(EE, mE)
              }))
            }
          },
          ...void 0 === EE.SmE ? {} : {
            SmE: (mE, XE, uE, OE) => {
              this.hostCall(void 0, (() => {
                var pE;
                null === (pE = EE.SmE) || void 0 === pE || pE.call(EE, mE, XE, uE, OE)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(ZE), (0, vE.g)(null)), !0)
      }
      stopIfTrapped(EE) {
        return !(null === this.module || !(0, fE.l)(this.module, EE)) && (this.stopForTrap(EE), !0)
      }
      stopForTrap(EE) {
        this.stop(`their module trapped: ${(0,VE.k)(EE)}`), (0, vE.g)(null), (0, YE.d)("previews", EE)
      }
      stop(EE) {
        this.stopped = !0, this.stopCause ??= EE;
        for (const mE of this.previews.values()) mE.abandon();
        this.noteIdle()
      }
      logError(EE, mE) {
        const XE = `${EE}:${mE}`;
        this.loggedErrors.has(XE) || (this.loggedErrors.add(XE), console.warn(`${rE} error ${EE} (detail ${mE})`))
      }
    }
    let Pm = null;

    function om() {
      return Pm ??= new Am(function() {
        const EE = (0, RE.o)(eE.clientSideServerUrls.staticUrl, {
          packUrl: EE => {
            var mE, XE;
            return null !== (mE = null === (XE = KE.g.current) || void 0 === XE ? void 0 : XE.modelUrl(EE)) && void 0 !== mE ? mE : null
          }
        });
        return {
          loadModule: Lm,
          startModels: async EE => {
            const {
              pageModelPool: mE
            } = await XE.e(59).then((() => XE(54857))), {
              pool: uE
            } = mE(EE);
            return (EE, mE) => uE.build(EE, mE)
          },
          fetchAnimations: async () => UE(await (0, uE.F)(qm())),
          playerFile: async () => (await (0, RE.m)()).PLAYER_FILE,
          onAnimationsFailed: (EE, mE) => {
            DE("previewAnimations", qm(), EE, mE)
          },
          provideBuiltInAnimationPack: EE => {
            cE().provide(EE)
          },
          openExtras: WE.J,
          files: EE,
          images: (0, KE.m)((0, SE.l)(EE.url), (() => KE.g.current)),
          pack: KE.g,
          game: gE.e,
          fetchModel: EE => (0, RE.j)(EE),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: EE => requestAnimationFrame(EE),
          cancelFrame: EE => {
            cancelAnimationFrame(EE)
          },
          onRenderFailed: Cm,
          onFatal: (EE, mE) => {
            console.error(`${rE} the previews stopped: renderer error ${EE} (detail ${mE})`)
          },
          onDeviceLost: () => {
            (0, WE.M)() === FE.e.webgpu && ((0, QE.i)((0, ME.M)() ? (0, zE.lb)((0, ME.C)()) : null), HE.L.lost(), GE.d.lost((0, ME.M)() ? (0, ME.C)() : null))
          },
          onDrew: EE => {
            HE.L.drew(), (0, iE.u)(EE)
          },
          frameDue: iE.z,
          heldLow: iE.w
        }
      }()), Pm
    }
    var Jm = XE(743),
      Tm = XE(41649);
    const ym = {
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
      bm = "[bloxd-previews]";

    function Hm(EE, mE) {
      const {
        canvas: XE
      } = mE;
      XE.style.width = "100%", XE.style.height = "100%", XE.style.display = "block", EE.appendChild(XE)
    }

    function hm(EE) {
      const mE = EE.getBoundingClientRect();
      return [mE.width, mE.height]
    }
    const jm = new WeakSet;

    function zm(EE) {
      const mE = (0, Tm.f)(EE),
        XE = null === mE ? -1 : Sm(mE);
      return -1 !== XE ? XE : (jm.has(EE) || (jm.add(EE), console.warn(`${bm} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Qm(EE) {
      return null === EE ? -1 : Sm(EE)
    }

    function Sm(EE) {
      var mE;
      return null !== (mE = ym[EE]) && void 0 !== mE ? mE : -1
    }
    var im = XE(53964),
      sm = XE(38891),
      Rm = XE(44838);
    const Bm = function(EE, mE) {
        const XE = Rm.COSMETIC_MODEL_KEYS.get(EE);
        if (void 0 === XE) return console.warn(`[bloxd-previews] scene model ${EE} isn't a Player attachment model`), null;
        return {
          model: XE,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: mE
        }
      }("preview_scene", -.35),
      fm = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class Km {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(EE, mE) {
        const XE = void 0 === EE ? null : (0, sm.k)(EE),
          uE = void 0 === mE ? null : (0, sm.g)(mE);
        return XE === this.pet && uE === this.aura || (this.pet = XE, this.aura = uE, this.companions = {
          pet: XE && gm(XE),
          aura: uE && Wm(uE)
        }), this.companions
      }
    }

    function gm(EE) {
      var mE;
      const XE = Rm.COSMETIC_MODEL_KEYS.get(EE.model);
      if (void 0 === XE) return console.warn(`[bloxd-previews] pet model ${EE.model} isn't a Player attachment model`), null;
      const {
        scale: uE,
        followOffset: OE,
        yawOffset: pE,
        bobAmplitude: lE,
        bobHz: UE,
        clips: DE
      } = EE;
      return {
        model: XE,
        scale: uE,
        offset: OE,
        yawOffset: pE,
        bobAmplitude: lE,
        bobHz: UE,
        flyClip: null !== (mE = null === DE || void 0 === DE ? void 0 : DE.fly) && void 0 !== mE ? mE : null
      }
    }

    function Wm(EE) {
      const {
        opts: mE,
        half: XE
      } = (0, im.c)(EE);
      return {
        opts: JSON.stringify(mE),
        offset: EE.offset,
        half: XE
      }
    }
    var xm = XE(5626),
      Nm = XE(41221);

    function Fm(EE, mE, XE) {
      return new Promise((uE => {
        const OE = setTimeout((() => {
            pE(), uE(null)
          }), XE),
          pE = mE((() => {
            clearTimeout(OE);
            const mE = EE();
            uE(null === mE ? null : function(EE) {
              if (0 === EE.width || 0 === EE.height) return null;
              const mE = document.createElement("canvas");
              mE.width = EE.width, mE.height = EE.height;
              const XE = mE.getContext("2d");
              return XE ? (XE.drawImage(EE, 0, 0), mE) : null
            }(mE))
          }))
      }))
    }
    var wm = XE(6334);
    const Gm = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class nm {
      constructor(EE, mE, XE, uE, OE) {
        this.onDrawn = OE, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, EE(XE.width, uE[1], uE).then((EE => {
          if (this.closed) return void EE.close();
          Hm(mE, EE);
          const {
            style: XE
          } = EE.canvas;
          XE.position = "absolute", XE.top = "0", XE.visibility = "hidden", this.preview = EE, this.apply()
        })).catch((EE => {
          console.error(`${bm} couldn't open a lineup figure`, EE)
        }))
      }
      isDrawn(EE) {
        return this.loaded && this.given === EE
      }
      update(EE, mE, XE, uE, OE, pE) {
        this.figure = EE, this.emote = mE, this.shown = XE, this.order = uE, this.span = OE, this.lineup = pE, this.apply()
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.preview) || void 0 === EE || EE.close(), this.preview = null
      }
      apply() {
        var EE;
        const {
          preview: mE,
          figure: XE,
          lineup: uE
        } = this;
        if (null === mE || null === XE) return;
        this.given !== XE ? (this.given = XE, this.loaded = !1, this.setFigure(mE, XE), mE.untilSettled().then((() => {
          this.given !== XE || this.closed || mE.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(mE, XE);
        const {
          left: OE,
          width: pE
        } = this.span;
        mE.resize(pE, uE[1], uE);
        const {
          style: lE
        } = mE.canvas;
        lE.top = -(null !== (EE = XE.lift) && void 0 !== EE ? EE : 0) * uE[1] + "px", lE.left = `${OE}px`, lE.width = `${pE}px`, lE.zIndex = this.order, lE.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(EE, mE) {
        var XE;
        this.givenEmote = this.emote;
        const uE = null === mE.bK ? 0 : null !== (XE = (0, wm.c)(mE.bK)) && void 0 !== XE ? XE : 0,
          OE = null === this.emote ? zm(mE.animation) : Qm(this.emote);
        EE.setFigure(function(EE) {
          return JSON.stringify(Object.fromEntries(EE.cosmetics))
        }(mE), uE, OE, mE.size)
      }
    }
    class Vm {
      constructor(EE, mE) {
        this.open = mE, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = hm(EE), this.layer = document.createElement("div");
        const {
          style: XE
        } = this.layer;
        XE.position = "relative", XE.isolation = "isolate", XE.overflow = "hidden", XE.width = "100%", XE.height = "100%", XE.pointerEvents = "none", EE.appendChild(this.layer)
      }
      show(EE) {
        this.view = EE, this.place()
      }
      resize(EE, mE) {
        this.size = [EE, mE], this.place()
      }
      close() {
        for (const EE of this.figures) EE.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: EE,
          shown: mE,
          emotes: XE
        } = this.view;
        for (const OE of this.figures.splice(EE.length)) OE.close();
        const {
          size: uE
        } = this;
        EE.forEach(((OE, pE) => {
          var lE, UE;
          const DE = function(EE, mE, XE, uE) {
            let [OE, pE] = uE;
            const lE = (EE + .5) * OE / mE,
              UE = Math.min(Math.max(OE / mE, 2 * XE * pE), 2 * Math.max(lE, OE - lE));
            return {
              left: lE - UE / 2,
              width: UE
            }
          }(pE, EE.length, function(EE) {
            let {
              animation: mE,
              size: XE
            } = EE;
            const {
              aimed: uE,
              ready: OE
            } = Gm;
            return (zm(mE) === ym.gunAimed ? uE : OE) * XE
          }(OE), uE);
          this.figures[pE] ??= new nm(this.open, this.layer, DE, uE, (() => {
            this.checkDrawn()
          })), this.figures[pE].update(OE, null !== (lE = null === XE || void 0 === XE ? void 0 : XE[pE]) && void 0 !== lE ? lE : null, null !== (UE = mE[pE]) && void 0 !== UE && UE, function(EE, mE) {
            return String(Math.round(1e3 * EE) + mE)
          }(OE.size, pE), DE, uE)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: EE
        } = this;
        var mE;
        EE.figures.every(((mE, XE) => !EE.shown[XE] || this.figures[XE].isDrawn(mE))) && this.drawnView !== EE && (this.drawnView = EE, null === (mE = EE.onDrawn) || void 0 === mE || mE.call(EE))
      }
    }
    const Ym = new Uint32Array(5);

    function km(EE) {
      return Jm.g.indexOf(EE)
    }
    class rm {
      constructor(EE, mE) {
        this.preview = EE, this.showView = mE
      }
      show(EE) {
        this.showView(this.preview, EE)
      }
      resize(EE, mE) {
        this.preview.resize(EE, mE)
      }
      close() {
        this.preview.close()
      }
    }
    class Zm {
      constructor(EE) {
        this.preview = EE, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Ym, this.tunings = new Km, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, xm.g)(EE, (() => {
          var EE;
          return null !== (EE = this.zoom) && void 0 !== EE ? EE : xm.f
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => EE.canvas,
          captureFrame: mE => Fm((() => EE.isClosed ? null : EE.canvas), iE.b, mE),
          isolateHead: () => {
            console.warn(`${bm} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${bm} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${bm} fitOutfit: noa's character preview only`)
          },
          drawAt: mE => {
            EE.drawAt(mE)
          }
        }, this.apply(), this.ready = EE.untilSettled().then((() => {
          if (EE.isStopped) throw new Error(`${bm} the previews stopped before the character drew: ${EE.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(EE, mE) {
        this.cosmetics[EE] = mE, this.apply()
      }
      setArmour(EE) {
        EE.length === this.armour.length && EE.every(((EE, mE) => EE === this.armour[mE])) || (this.armour = EE, this.apply())
      }
      showScene(EE) {
        if (EE !== this.sceneShown && (this.sceneShown = EE, this.preview.setScene(EE ? Bm : null), EE)) {
          const {
            alpha: EE,
            beta: mE,
            radius: XE
          } = fm;
          this.preview.setOrbit({
            alpha: EE,
            beta: mE,
            radius: XE
          })
        }
      }
      setParked(EE) {
        this.preview.setParked(EE)
      }
      setStill(EE) {
        this.preview.setStill(EE)
      }
      setNametag(EE) {
        var mE;
        if (this.nametag = EE, null === (mE = this.stopRasteringNametag) || void 0 === mE || mE.call(this), this.stopRasteringNametag = null, null === EE || void 0 === EE || !EE.name) return void this.preview.setNametag("", "null", "null");
        const XE = () => {
          this.preview.setNametag(EE.name, JSON.stringify(EE.nameColour), JSON.stringify(EE.ranks))
        };
        Nm.n.untilLoadedFor(EE.name).then((() => {
          this.nametag !== EE || this.preview.isClosed || (XE(), this.stopRasteringNametag = (0, Nm.k)(XE))
        }))
      }
      playEmote(EE) {
        null === EE || EE !== this.emote ? (this.emote = EE, this.apply()) : this.preview.replay()
      }
      untilDrawn(EE) {
        return this.preview.untilSettled()
      }
      untilShown() {
        return this.preview.untilShown()
      }
      drawWaitState() {
        return this.preview.drawWaitState()
      }
      cantDraw() {
        return this.preview.cantDraw
      }
      setOrbit(EE) {
        let {
          yaw: mE,
          pitch: XE,
          radius: uE
        } = EE;
        const OE = this.preview.orbit;
        null !== OE && this.preview.setOrbit({
          alpha: mE,
          beta: XE,
          radius: null !== uE && void 0 !== uE ? uE : OE.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(EE) {
        this.zoom = EE;
        const mE = this.preview.orbit;
        null !== EE && null !== mE && this.preview.setOrbit({
          ...mE,
          radius: EE.radius
        })
      }
      resize(EE, mE, XE) {
        this.preview.resize(EE, mE, void 0, XE)
      }
      close() {
        var EE;
        null === (EE = this.stopRasteringNametag) || void 0 === EE || EE.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Qm(this.emote));
        const EE = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        EE !== this.companions && (this.companions = EE, this.preview.setCompanions(EE))
      }
    }

    function dm(EE, mE) {
      let {
        mobType: XE,
        variation: uE,
        animation: OE
      } = mE;
      EE.setMob(km(XE), null !== uE && void 0 !== uE ? uE : "", 1, zm(OE))
    }

    function am(EE, mE) {
      let {
        mobType: XE,
        variation: uE,
        metaInfo: OE,
        tamed: pE
      } = mE;
      EE.setPet(km(XE), uE, OE, pE)
    }
    const tm = {
      player: tE,
      store: Em,
      showcase: mm
    };
    class EX {
      constructor(EE) {
        this.page = EE, this.client = "wasm"
      }
      async openMob(EE) {
        return new rm(await this.open(EE, aE), dm)
      }
      async openPet(EE) {
        return new rm(await this.open(EE, aE), am)
      }
      openMobLineup(EE) {
        return new Vm(EE, ((EE, mE, XE) => this.page.openPreview(aE, EE, mE, XE)))
      }
      async openCharacter(EE, mE) {
        return new Zm(await this.open(EE, tm[mE]))
      }
      async open(EE, mE) {
        const [XE, uE] = hm(EE), OE = await this.page.openPreview(mE, XE, uE);
        return Hm(EE, OE), OE
      }
    }
  },
  53952: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  53960: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
export const id = 83;
export const ids = [83];
export const modules = {
  54652: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      h: () => KI
    });
    var AI = eI(3831);

    function XI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function aI(II) {
      const LI = II.particles;
      return {
        opts: {
          texture: LI.texture,
          capacity: LI.capacity,
          minLifeTime: LI.minLifeTime,
          maxLifeTime: LI.maxLifeTime,
          minSize: LI.minSize,
          maxSize: LI.maxSize,
          minEmitPower: LI.minEmitPower,
          maxEmitPower: LI.maxEmitPower,
          emitRate: LI.emitRate,
          gravity: XI(LI.gravity),
          dir1: XI(LI.dir1),
          dir2: XI(LI.dir2),
          colorGradients: LI.colorGradients,
          blendMode: LI.blendMode
        },
        half: [LI.width / 2, LI.height / 2, LI.depth / 2]
      }
    }

    function KI(II, LI) {
      const eI = eI => {
        switch (II.blendMode) {
          case AI.d.OneOne:
            return [eI[0] * LI, eI[1] * LI, eI[2] * LI, eI[3]];
          case AI.d.Multiply:
            return [255 - (255 - eI[0]) * LI, 255 - (255 - eI[1]) * LI, 255 - (255 - eI[2]) * LI, eI[3]];
          default:
            return [eI[0], eI[1], eI[2], eI[3] * LI]
        }
      };
      return {
        ...II,
        colorGradients: II.colorGradients.map((II => ({
          ...II,
          minColor: eI(II.minColor),
          ...II.maxColor && {
            maxColor: eI(II.maxColor)
          }
        })))
      }
    }
  },
  39243: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => fI,
      h: () => SI
    });
    var AI = eI(162);
    const XI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let aI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      KI = XI;
    new Map, new Map, new Map;

    function SI(II) {
      var LI;
      return null !== (LI = (0, AI.b)(aI, II)) && void 0 !== LI ? LI : null
    }

    function fI(II) {
      var LI;
      return null !== (LI = (0, AI.b)(KI, II)) && void 0 !== LI ? LI : null
    }

    function GI(II, LI) {
      const eI = II[LI];
      return void 0 === eI || null === ("pet" === LI ? SI(eI) : fI(eI)) ? null : eI
    }
  },
  42047: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => aI
    });
    const AI = new WeakMap;

    function XI(II, LI) {
      return AI.set(II, LI), II
    }

    function aI(II) {
      var LI;
      return null !== (LI = AI.get(II)) && void 0 !== LI ? LI : null
    }
  },
  41473: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      d: () => aI
    });
    const AI = 4e5,
      XI = 2;

    function aI(II, LI, eI) {
      let [aI, KI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, LI], SI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AI, fI = Math.min(Number.isFinite(eI) && eI > 0 ? eI : 1, XI);
      const GI = Math.max(0, aI, II) * Math.max(0, KI, LI) * fI * fI;
      return GI > SI && (fI *= Math.sqrt(SI / GI)), [Math.max(1, Math.floor(Math.max(0, II) * fI)), Math.max(1, Math.floor(Math.max(0, LI) * fI))]
    }
  },
  54631: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      WasmPreviewHost: () => oL,
      pageBuiltInAnimationPack: () => TI,
      pagePreviews: () => hL,
      previewModule: () => fL
    });
    var AI = eI(3263),
      XI = eI(728);
    const aI = "[bloxd-wasm-client]";

    function KI(II) {
      const LI = {
        wasm: "unknown",
        client: String(XI.b)
      };
      try {
        var eI;
        LI.wasm = null !== (eI = null === II || void 0 === II ? void 0 : II.DT()) && void 0 !== eI ? eI : LI.wasm
      } catch {}
      return LI
    }
    async function SI(II) {
      if (II.length < 2 || 31 !== II[0] || 139 !== II[1]) return II;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: LI
        } = await eI.e(328).then((() => eI(42664)));
        return LI(II)
      }
      const LI = new Blob([II]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(LI).arrayBuffer())
    }

    function fI(II, LI, AI, XI) {
      Promise.resolve().then((() => eI(41746))).then((eI => {
        let {
          reportDataLoadFailure: aI
        } = eI;
        aI(II, LI, AI, XI)
      }), (LI => {
        console.warn(`${aI} ${II} didn't load, and the report couldn't be sent`, AI.error, LI)
      }))
    }
    const GI = [3e4, 12e4, 3e5];
    class uI {
      constructor(II) {
        this.deps = II, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((II => {
          this.resolveSet = II
        }))
      }
      provide(II) {
        return this.loading ??= this.load(II), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(II) {
        if (null !== this.setBytes) {
          if (II.mq(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const LI = this.instance,
          eI = KI(II),
          AI = await async function(II, LI) {
            let eI;
            try {
              eI = await II()
            } catch (AI) {
              return {
                stage: "fetch",
                error: AI
              }
            }
            try {
              return LI(eI) ? null : {
                stage: "decode",
                error: null
              }
            } catch (AI) {
              return {
                stage: "decode",
                error: AI
              }
            }
          }((() => this.deps.fetch()), (eI => {
            if (LI !== this.instance) return this.setBytes = eI, !0;
            const AI = II.mq(eI);
            return AI && (this.setBytes = eI, this.resolveSet(eI)), AI
          }));
        if (null !== AI && LI === this.instance) {
          if ("fetch" === AI.stage) {
            this.loading = null;
            const eI = GI[this.retries++];
            void 0 !== eI && this.deps.later((() => {
              LI === this.instance && this.provide(II)
            }), eI)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(AI, eI))
        }
      }
    }
    let yI = null;

    function TI() {
      return yI ??= new uI({
        fetch: async () => SI(await (0, AI.A)(HI(), {
          priority: "low"
        })),
        onFailed: (II, LI) => {
          fI("builtInAnimations", HI(), II, LI)
        },
        later: (II, LI) => {
          setTimeout(II, LI)
        }
      }), yI
    }

    function HI() {
      return eI(54636)
    }
    var vI = eI(3261),
      cI = eI(1451),
      JI = eI(1615),
      BI = eI(6790);
    const hI = "taken";

    function pI(II) {
      return `previewDraws${II}`
    }
    const zI = ", frame not whole";
    class dI {
      constructor(II, LI) {
        this.id = II, this.openedAt = LI, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(II) {
        this.look(II, "shown")
      }
      held(II) {
        this.look(II, "held")
      }
      note() {
        var II;
        const LI = null === (II = window.bloxdRenderDebug) || void 0 === II ? void 0 : II[pI(this.id)];
        return void 0 === LI || LI === hI ? null : LI
      }
      look(II, LI) {
        if (this.done) return;
        "shown" === LI ? this.shownAt ??= II : this.heldAt ??= II;
        const eI = this.note();
        null === eI || eI.endsWith(zI) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", II, eI)
      }
      timedOut() {
        var II;
        const LI = this.note(),
          eI = !(null !== LI && !LI.endsWith(zI)) && null !== this.heldAt,
          AI = eI ? this.heldAt : null !== (II = this.shownAt) && void 0 !== II ? II : this.heldAt;
        this.log(eI ? "held" : "shown", null !== AI && void 0 !== AI ? AI : this.openedAt, null !== LI && void 0 !== LI ? LI : "no renderer note in 5 s")
      }
      log(II, LI, eI) {
        this.stop();
        const AI = window.bloxdRenderDebug;
        void 0 !== AI && (AI[pI(this.id)] = hI), (0, JI.l)("preview", `${II} ${this.id} after ${Math.round(LI-this.openedAt)} ms: ${eI}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var II;
        this.stop(), null === (II = window.bloxdRenderDebug) || void 0 === II || delete II[pI(this.id)]
      }
    }
    var CI = eI(988),
      wI = eI(986),
      mI = eI(2383),
      UI = eI(7670),
      sI = eI(41652),
      WI = eI(41700),
      FI = eI(44160),
      lI = (eI(41779), eI(41471));
    var nI = eI(41857),
      DI = eI(41865),
      OI = eI(41873),
      MI = eI(41666),
      NI = eI(44214),
      ZI = eI(44219),
      jI = eI(41643),
      QI = eI(44033),
      iI = eI(44077),
      VI = eI(41908),
      EI = eI(44096),
      xI = eI(44090),
      YI = eI(44169),
      rI = eI(41510),
      RI = eI(41447),
      qI = eI(3253),
      tI = eI(41473);
    const gI = "[bloxd-previews]",
      PI = "their module trapped elsewhere",
      bI = "it has no renderer build",
      kI = 0,
      oI = 1,
      IL = 2,
      LL = 3,
      eL = 1,
      AL = 2,
      XL = 3,
      aL = 0,
      KL = 1,
      SL = 2;

    function fL(II) {
      const LI = II,
        eI = (0, sI.mb)(II),
        AI = (0, sI.z)(II);
      return null !== eI && null !== AI && "function" === typeof LI.iR && "function" === typeof LI.bR && "function" === typeof LI.Aq && "function" === typeof LI.Zq ? LI : null
    }

    function GL() {
      return eI(54644)
    }
    async function uL(II, LI, AI) {
      var XI;
      let aI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === II && (0, jI.z)();
      const SI = await (0, jI.U)();
      if (null === SI || (0, sI.D)(SI) || (0, jI.h)()) return;
      const fI = "webgpu" === SI.backend;
      if (!fI && "lost" !== II) return;
      const GI = fI && (0, wI.n)(SI.adapter, null !== AI && void 0 !== AI ? AI : null, "lost" === II, aI),
        uI = null !== (XI = "lost" === II ? (0, WI.i)((0, vI.B)() ? (0, sI.mb)((0, vI.u)()) : null) : void 0) && void 0 !== XI ? XI : LI,
        yI = fI ? (0, sI.Eb)(II, void 0, (0, WI.e)(uI)) : (0, mI.j)() ? null : mI.e;
      if (null === yI) {
        (0, jI.t)();
        try {
          await async function(II, LI, AI, XI, aI) {
            let {
              restoreLost: SI,
              adapterRemembered: fI
            } = aI;
            const GI = (0, vI.B)(),
              {
                flushCrashReports: uI,
                reportRenderReload: yI
              } = await Promise.resolve().then((() => eI(41746)));
            yI(II.backend, XI, KI(GI ? (0, vI.u)() : null), {
              from: "home",
              cause: LI,
              restoreLost: SI,
              adapterRemembered: fI,
              hiddenRestores: xI.e.restored,
              ...yL(II, LI, AI)
            }), await uI(iI.d)
          }(SI, II, uI, null !== AI && void 0 !== AI ? AI : "start_failed" === II ? 0 : 1, {
            restoreLost: aI,
            adapterRemembered: GI
          })
        } catch (HI) {
          console.warn(`${gI} ${SI.backend} failed at home (${II}), and its report couldn't be sent`, HI)
        }(0, iI.h)()
      } else {
        var TI;
        const LI = yL(SI, II, uI),
          AI = `${fI?"WebGPU":"WebGL"} failed at home (${II}${void 0===LI.error?"":`: ${LI.error instanceof Error?LI.error.message:(0,RI.f)(LI.error)}`}) and ${yI}`;
        console.warn(`${gI} ${AI}: the previews stop`, null !== (TI = LI.error) && void 0 !== TI ? TI : ""), (0, jI.u)({
          why: AI,
          webgpu: fI
        });
        try {
          const {
            countRenderLost: AI
          } = await Promise.resolve().then((() => eI(41746)));
          AI(II, LI.error, LI.context)
        } catch (cI) {
          console.warn(`${gI} ${SI.backend} failed at home (${II}), and its count couldn't be sent`, cI)
        }
      }
    }

    function yL(II, LI, eI) {
      let {
        adapter: AI
      } = II;
      return {
        error: eI,
        context: {
          adapter: AI,
          boundAtMs: "start_failed" === LI ? null : (0, jI.M)(),
          indirectHangs: (0, jI.D)(),
          restoresSkipped: (0, jI.R)()
        }
      }
    }
    let TL = bI;
    async function HL(II) {
      if (!(0, vI.B)()) {
        await (null === II || void 0 === II ? void 0 : II("renderer pick", {
          longStep: !0
        }));
        const LI = await (0, jI.U)();
        if (null === LI) return TL = bI, null;
        if ((0, sI.D)(LI)) return TL = function(II) {
          return (0, sI.G)(II) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${II.missing.join(", ")}`
        }(LI), null;
        const eI = await LI.load();
        if (await (null === II || void 0 === II ? void 0 : II("renderer instantiation", {
            longStep: !0
          })), await (0, QI.c)(eI), !(0, vI.B)()) return TL = `its ${LI.backend} renderer build didn't load`, null
      }
      const LI = fL((0, vI.u)());
      return null === LI && (TL = "its module has no previews"), LI
    }
    class vL {
      constructor(II, LI, eI, AI, XI, aI) {
        this.page = II, this.host = LI, this.id = eI, this.canvas = AI, this.size = XI, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const KI = {
            ...aI.images,
            glbUrl: II => {
              var LI;
              return null !== (LI = this.models.drawnUrl(II)) && void 0 !== LI ? LI : aI.images.glbUrl(II)
            }
          },
          SI = LI => II.modelFile(LI);
        this.images = new FI.c(KI, (II => {
          console.warn(`${gI} image ${II.key.kind}:${II.key.index}:${II.key.word} failed`, II.error)
        }), {
          fetchFile: SI,
          fetchImage: LI => II.imageFile(LI)
        }), II.startModels(), this.models = new nI.j(aI.files, ((LI, eI) => II.buildModel(LI, eI)), (II => {
          console.warn(`${gI} model file ${II.file} (${II.url}) failed`, II.error)
        }), {
          fetchFile: SI,
          onWritten: (II, LI) => {
            this.images.glbWritten(II, LI)
          },
          onTaken: (II, LI) => {
            this.images.glbTaken(II, LI)
          }
        }), this.write = (II, LI, eI) => {
          if (this.closed) return !0;
          if (II === nI.e) {
            const II = new DataView(eI.buffer, eI.byteOffset, OI.c),
              AI = II.getUint32(0, !0),
              XI = II.getUint32(OI.f, !0),
              aI = this.page.hostCall(SL, (() => this.host.FII(this.id, AI, LI, eI.subarray(OI.c))));
            return this.outcomes.push([XI, aI]), !0
          }
          return II === FI.b && (this.page.hostCall(void 0, (() => {
            this.host.nII(this.id, eI)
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
      resize(II, LI, eI, AI) {
        if (this.closed) return;
        this.shownAt = [II, LI, eI, AI];
        const XI = this.drawScale,
          [aI, KI] = null === XI ? (0, tI.d)(II, LI, this.page.dpr(), eI, AI) : [Math.max(1, Math.floor(II * XI)), Math.max(1, Math.floor(LI * XI))];
        aI === this.size[0] && KI === this.size[1] || (this.size = [aI, KI], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, aI, KI)
        })), this.changed())
      }
      drawAt(II) {
        this.drawScale = II, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(II, LI, eI, AI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.jII(this.id, II, LI, eI, AI))))
      }
      setPet(II, LI, eI, AI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.EII(this.id, II, LI, eI, AI))))
      }
      setPlayer(II, LI, eI) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.MII(this.id, II, LI, eI))))
      }
      setCompanions(II) {
        var LI;
        let {
          pet: eI,
          aura: AI
        } = II;
        if (this.closed) return;
        const XI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.model) && void 0 !== LI ? LI : -1,
          aI = new Float64Array(eI ? [eI.scale, ...eI.offset, eI.yawOffset, eI.bobAmplitude, eI.bobHz] : []),
          KI = new Float64Array(AI ? [...AI.offset, ...AI.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var II, LI;
          this.host.OII(this.id, XI, aI, null !== (II = null === eI || void 0 === eI ? void 0 : eI.flyClip) && void 0 !== II ? II : "", null !== (LI = null === AI || void 0 === AI ? void 0 : AI.opts) && void 0 !== LI ? LI : "", KI)
        }))
      }
      setScene(II) {
        if (this.closed) return;
        const LI = new Float64Array(II ? [II.scale, ...II.offset, II.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var eI;
          this.host.xII(this.id, null !== (eI = null === II || void 0 === II ? void 0 : II.model) && void 0 !== eI ? eI : -1, LI)
        }))
      }
      turn(II) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, II)
        })))
      }
      setNametag(II, LI, eI) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.QII(this.id, II, LI, eI)
        })))
      }
      setFigure(II, LI, eI, AI) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.NII(this.id, II, LI, eI, AI))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const II = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === II || II.length < 3 ? null : {
          alpha: II[0],
          beta: II[1],
          radius: II[2]
        }
      }
      setOrbit(II) {
        let {
          alpha: LI,
          beta: eI,
          radius: AI
        } = II;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.iII(this.id, LI, eI, AI)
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
      setParked(II) {
        this.closed || II === this.parked || (this.parked = II, II ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(II) {
        this.closed || II === this.still || (this.still = II, II || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((II => {
          this.settled.push(II)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((II => {
          this.shownWaits.push(II), this.page.wake()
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, NI.k)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, lI.s)(), this.page.wake()
      }
      endRestage() {
        var II;
        this.restaging = !1, null === (II = this.restageHold) || void 0 === II || II.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [II, LI] of this.outcomes) {
          const eI = LI === aL ? [] : [LI === KL ? II : (II | nI.h) >>> 0];
          this.models.taken(II, eI)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(II) {
        let LI = !1;
        if (II) {
          const II = this.host.RII(this.id);
          for (const LI of II) this.models.request(LI);
          const eI = this.host.rII(this.id);
          eI.length > 0 && this.images.onEvent(eI), LI = II.length > 0 || eI.length > 0
        }
        this.changedSinceFrame = !1;
        const eI = LI || this.loading;
        this.quiet = eI ? 0 : this.quiet + 1;
        const AI = performance.now(),
          XI = null === this.collectedAt ? 0 : Math.min(Math.max(AI - this.collectedAt, 0), 100);
        if (this.collectedAt = AI, eI) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var aI;
          this.shownWhole = !0, this.unshownMs = 0, null === (aI = this.debugWatch) || void 0 === aI || aI.shown(AI)
        } else {
          var KI;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += XI, this.unshownMs >= 1e4) null === (KI = this.debugWatch) || void 0 === KI || KI.held(AI)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(II) {
        var LI;
        this.page.hostCall(void 0, (() => {
          const LI = this.host.close(this.id);
          LI.length > 0 && this.images.onEvent(LI), this.page.isTrapped || II.Aq(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (LI = this.debugWatch) || void 0 === LI || LI.close()
      }
      resolveSettled() {
        this.settled = cL(this.settled)
      }
      resolveShown() {
        this.shownWaits = cL(this.shownWaits)
      }
    }

    function cL(II) {
      for (const LI of II) LI();
      return []
    }
    class JL {
      constructor(II) {
        this.deps = II, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = bI, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: II => {
            this.modelsFailed(II)
          },
          onWorkerLost: II => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${gI} a model worker was lost: ${II}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.zH = {
          setShaderPack: (II, LI, eI, AI, XI) => this.takeShaderPack((aI => aI.GII(II, LI, eI, AI, XI))),
          setShaderPackPreset: (II, LI) => this.takeShaderPack((eI => eI.cD(II, LI)))
        }, this.frame = II => {
          this.frameId = null;
          const LI = this.host;
          if (!(null === LI || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(II)) try {
              this.drawFrame(LI, II)
            } catch (eI) {
              if (!this.stopIfTrapped(eI) && (this.stop(`their frame threw: ${(0,RI.f)(eI)}`), (0, sI.J)(eI))) return void this.deps.onRenderFailed("frames_refused", eI);
              console.warn(`${gI} the previews stopped: their frame threw`, eI)
            } else this.startFrames()
        }, II.pack.onChange((() => {
          this.packChanged()
        })), II.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const II of this.previews.values()) II.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const II of this.previews.values()) II.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var II, LI;
        return null !== (II = null === (LI = this.host) || void 0 === LI ? void 0 : LI.attached()) && void 0 !== II && II
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((II, LI) => II + LI), 0) / this.costs.length
      }
      async bindSession(II, LI, eI) {
        const AI = this.binding,
          XI = this.sessionEnds;
        try {
          const aI = this.hostOf(II);
          if (!aI.lII()) {
            const LI = (0, EI.i)().sampleCount,
              KI = await eI(LI);
            if (this.sessionEnds !== XI) return this.keepRendererOfEndedSession(II, aI, KI, LI, AI), LI;
            if (!aI.SII(KI)) throw new Error("the page has a renderer already");
            (0, jI.v)(performance.now()), this.samples = LI, (0, YI.g)((0, sI.z)(II))
          }
          if (!aI.attach(LI)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === AI && this.endBinding()
        }
      }
      keepRendererOfEndedSession(II, LI, eI, AI, XI) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== XI) try {
          eI.free()
        } catch (aI) {
          console.warn(`${gI} an ended session's renderer didn't free`, aI)
        } else LI.SII(eI) && ((0, jI.v)(performance.now()), this.samples = AI, (0, YI.g)(this.registryOf(II)))
      }
      async beginSession() {
        var II;
        let LI = () => {};
        const eI = new Promise((II => {
          LI = II
        }));
        this.binding = {
          done: eI,
          release: LI
        }, await (null === (II = this.opening) || void 0 === II ? void 0 : II.catch((() => null)));
        const AI = this.pageCanvas;
        return this.pageCanvas = null, AI
      }
      endSession(II) {
        var LI, eI;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = II, this.endBinding(), II) {
          try {
            var AI;
            null === (AI = this.host) || void 0 === AI || AI.detach()
          } catch (XI) {
            return void console.warn(`${gI} the session's core kept the page's renderer`, XI)
          }!0 === (null === (LI = this.host) || void 0 === LI ? void 0 : LI.attached()) && console.warn(`${gI} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (eI = this.host) || void 0 === eI ? void 0 : eI.lII()) && (0, YI.g)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(II) {
        return this.idleListeners.add(II), this.noteIdle(), () => {
          this.idleListeners.delete(II)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const II = [...this.idleListeners];
        this.idleListeners.clear();
        for (const eI of II) try {
          eI()
        } catch (LI) {
          console.warn(`${gI} a wait for the previews to close threw`, LI)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const II = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, YI.g)(null);
        try {
          null === II || void 0 === II || II.free()
        } catch (LI) {
          console.warn(`${gI} the previews' host didn't free as the core recycled`, LI)
        }
        return !0
      }
      endBinding() {
        var II;
        null === (II = this.binding) || void 0 === II || II.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(II, LI, eI, AI) {
        const XI = await this.renderingHost(),
          aI = this.module;
        if (null === XI || null === aI) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(XI), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(aI)
        }));
        const KI = this.nextId++,
          SI = this.deps.createCanvas(),
          [fI, GI] = (0, tI.d)(LI, eI, this.deps.dpr(), AI);
        SI.width = fI, SI.height = GI;
        const uI = !!(0, JI.q)("preview") && ((0, BI.f)().previewNotes = "1", !0);
        if (!this.guarded((() => (aI.bR(KI, SI), XI.open(KI, fI, GI, II))))) throw this.hostCall(void 0, (() => {
          aI.Aq(KI)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const yI = new vL(this, XI, KI, SI, [fI, GI], this.deps);
        return uI && (yI.debugWatch = function(II, LI, eI, AI, XI) {
          return XI.catch((() => null)).then((XI => {
            (0, JI.l)("preview", function(II, LI, eI, AI, XI) {
              const aI = null === XI ? "unknown" : function(II) {
                  return !0 === II ? "on" : !1 === II ? "off" : "default"
                }(XI.lifeformFold),
                KI = null === XI ? "unknown" : !0 === XI.iosWebKit15 ? "yes" : "no";
              return `open ${II} framing ${LI} ${eI[0]}x${eI[1]} backend ${null!==AI&&void 0!==AI?AI:"none"} lifeformFold ${aI} iosWebKit15 ${KI}`
            }(II, LI, eI, AI, XI))
          })), new dI(II, performance.now())
        }(KI, II, [fI, GI], (0, jI.I)(), this.deps.openExtras())), this.previews.set(KI, yI), this.startFrames(), yI
      }
      prefetch(II) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(II) : Promise.resolve(this.module)).then((async LI => {
          null !== LI && (await (null === II || void 0 === II ? void 0 : II("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(II) {
        return this.prefetchedOr(II, this.deps.fetchModel)
      }
      imageFile(II) {
        return this.prefetchedOr(II, AI.A)
      }
      prefetchedOr(II, LI) {
        const eI = this.prefetchedFiles.get(II);
        return void 0 === eI ? LI(II) : eI.catch((() => LI(II)))
      }
      async prefetchPlayerFiles() {
        const II = this.deps.playerFile().then((II => this.deps.files.url(II))),
          LI = await Promise.all([II, this.deps.images.lifeformAtlasUrl(NI.d)]).catch((() => null));
        if (null === LI) return;
        const [eI, AI] = LI, XI = (II, LI) => {
          if (null === II) return;
          const eI = LI(II);
          this.prefetchedFiles.set(II, eI), eI.catch((() => {
            this.prefetchedFiles.delete(II)
          }))
        };
        XI(eI, (II => this.modelFile(II))), XI(AI, (II => this.imageFile(II)))
      }
      loadModule(II) {
        return this.moduleLoad ??= this.deps.loadModule(II).then((II => (null === II && (this.moduleLoad = null), II)), (II => {
          throw this.moduleLoad = null, II
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((II => {
          throw this.animationTable = null, II
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((II => (this.modelsFailed(II), () => new Promise((() => {})))))
      }
      buildModel(II, LI) {
        return this.startModels(), this.models.then((eI => eI(II, LI))).then((II => this.unavailable ? new Promise((() => {})) : II))
      }
      restartModelsIfFailed() {
        const II = [...this.previews.values()].some((II => !II.idleParked));
        !this.unavailable || this.modelsRestarted || II || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(II) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${gI} the model workers didn't start: models won't draw in the previews`, II))
      }
      called(II) {
        return 0 !== II && this.logError(II, 0), II
      }
      closePreview(II) {
        this.previews.delete(II.id), null !== this.module && II.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const II = this.host;
        if (null === II || this.stopped) return;
        let LI;
        try {
          LI = this.guarded((() => II.mII(this.deps.now())))
        } catch {
          return
        }
        LI >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(LI) + 1))
      }
      hostOf(II) {
        if (null !== this.module && this.module !== II) throw new Error("a second renderer module on one page");
        return this.module = II, null === this.host && (this.host = this.guarded((() => new II.iR)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: II
        } = this;
        null !== II && this.outsideCall("the game's start or end", (() => {
          II.ZII(this.deps.game.inGame())
        }))
      }
      takeShaderPack(II) {
        return this.shaderPackCall = II, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: II,
          shaderPackCall: LI
        } = this;
        null !== II && null !== LI && (this.outsideCall("the shader pack's hand-over", (() => {
          LI(II) || console.warn(`${gI} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(II, LI) {
        try {
          this.hostCall(void 0, LI)
        } catch (eI) {
          this.stop(`${II} threw: ${(0,RI.f)(eI)}`), console.warn(`${gI} the previews stopped: ${II} threw`, eI)
        }
      }
      async loadAnimations(II) {
        const LI = KI(null),
          eI = this.module;
        try {
          LI.wasm = null === eI ? LI.wasm : this.hostCall(LI.wasm, (() => eI.DT()))
        } catch {}
        let AI, XI;
        try {
          AI = await this.fetchAnimationTable()
        } catch (aI) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: aI
          }, LI)
        }
        if (!this.settleIfTrapped()) {
          try {
            XI = II.DII(AI)
          } catch (aI) {
            if (this.stopIfTrapped(aI)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: aI
            }, LI)
          }
          XI || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, LI)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = PI, null;
        const II = this.host;
        return null !== II && this.guarded((() => II.lII())) ? II : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var II;
        const LI = null !== (II = this.module) && void 0 !== II ? II : await this.loadModule();
        if (null === LI) return this.noHostWhy = TL, null;
        const eI = this.hostOf(LI),
          AI = () => this.guarded((() => eI.lII()));
        if (AI()) return eI;
        const XI = (0, jI.K)();
        if (null !== XI || (0, jI.h)()) return this.noHostWhy = null !== XI ? `its renderer was lost at home: ${XI.why}` : "it is reloading", null;
        const aI = this.deps.createCanvas();
        aI.width = 1, aI.height = 1;
        const KI = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = PI, null;
        const SI = (0, EI.i)().sampleCount;
        let fI;
        try {
          fI = await (0, sI.N)(LI, "previewRenderer", aI, SI, rI.e, KI)
        } catch (GI) {
          throw GI instanceof MI.d ? this.stopForTrap(GI) : (0, sI.L)(GI) && await this.deps.onRenderFailed("start_failed", GI), GI
        }
        return this.guarded((() => eI.SII(fI))) ? ((0, jI.v)(performance.now()), this.samples = SI, this.pageCanvas = aI, (0, YI.g)(this.registryOf(LI)), eI) : AI() ? eI : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const II of this.previews.values())
          if (!II.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(II, LI) {
        for (const SI of this.previews.values()) SI.feed();
        if (this.stopped) return;
        this.module.Zq(this.deps.heldLow()), xI.e.beforeFrame(this.module, LI, "home");
        const eI = this.deps.now(),
          AI = II.frame(LI),
          XI = this.deps.now() - eI + II.wII();
        this.costs.push(XI), this.costs.length > 120 && this.costs.shift();
        const aI = 0 !== (256 & AI),
          KI = 255 & AI;
        this.lastFrameDrew = 0 !== (512 & AI), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & AI);
        for (const SI of this.previews.values()) {
          if (this.stopped) return;
          SI.collect(aI)
        }
        if (!this.stopped) {
          if (0 !== (512 & AI) && this.deps.onDrew(XI), aI) {
            const LI = II.YII();
            for (let II = 0; II + 1 < LI.length; II += 2) LI[II] === UI.W.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(LI[II], LI[II + 1])
          }
          if (KI === eL) {
            const LI = II.WII(),
              eI = LI[2] === UI.Pc.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${eI})`), void this.deps.onRenderFailed(eI, void 0, LI[1], LI[2] === UI.Pc.RESTORE_LOST)
          }
          if (KI === AL) return this.stop(`renderer error ${II.UII()} (detail ${II.sII()})`), void this.deps.onFatal(II.UII(), II.sII());
          if (KI === XL) return this.stop("the page's renderer went with its session"), void console.warn(`${gI} the previews stopped: the page's renderer went with its session`);
          (0, CI.e)(LI), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? PI : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, jI.h)() && null === (0, jI.K)()
      }
      get isTrapped() {
        return null !== this.module && ((0, MI.i)(this.module) || "failed" === (0, vI.t)())
      }
      hostCall(II, LI) {
        if (this.settleIfTrapped()) return II;
        try {
          return LI()
        } catch (eI) {
          if (this.stopIfTrapped(eI)) return II;
          throw eI
        }
      }
      guarded(II) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return II()
        } catch (LI) {
          throw this.stopIfTrapped(LI), LI
        }
      }
      registryOf(II) {
        return {
          gR: (LI, eI) => {
            this.hostCall(void 0, (() => {
              II.gR(LI, eI)
            }))
          },
          oR: LI => {
            this.hostCall(void 0, (() => {
              II.oR(LI)
            }))
          },
          ...void 0 === II.kR ? {} : {
            kR: (LI, eI) => {
              this.hostCall(void 0, (() => {
                var AI;
                null === (AI = II.kR) || void 0 === AI || AI.call(II, LI, eI)
              }))
            }
          },
          ...void 0 === II.rR ? {} : {
            rR: LI => {
              this.hostCall(void 0, (() => {
                var eI;
                null === (eI = II.rR) || void 0 === eI || eI.call(II, LI)
              }))
            }
          },
          ...void 0 === II.gII ? {} : {
            gII: (LI, eI, AI, XI) => {
              this.hostCall(void 0, (() => {
                var aI;
                null === (aI = II.gII) || void 0 === aI || aI.call(II, LI, eI, AI, XI)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(PI), (0, YI.g)(null)), !0)
      }
      stopIfTrapped(II) {
        return !(null === this.module || !(0, MI.m)(this.module, II)) && (this.stopForTrap(II), !0)
      }
      stopForTrap(II) {
        this.stop(`their module trapped: ${(0,RI.f)(II)}`), (0, YI.g)(null), (0, qI.c)("previews", II)
      }
      stop(II) {
        this.stopped = !0, this.stopCause ??= II;
        for (const LI of this.previews.values()) LI.abandon();
        this.noteIdle()
      }
      logError(II, LI) {
        const eI = `${II}:${LI}`;
        this.loggedErrors.has(eI) || (this.loggedErrors.add(eI), console.warn(`${gI} error ${II} (detail ${LI})`))
      }
    }
    let BL = null;

    function hL() {
      return BL ??= new JL(function() {
        const II = (0, DI.n)(cI.clientSideServerUrls.staticUrl, {
          packUrl: II => {
            var LI, eI;
            return null !== (LI = null === (eI = NI.h.current) || void 0 === eI ? void 0 : eI.modelUrl(II)) && void 0 !== LI ? LI : null
          }
        });
        return {
          loadModule: HL,
          startModels: async II => {
            const {
              pageModelPool: LI
            } = await eI.e(59).then((() => eI(55547))), {
              pool: AI
            } = LI(II);
            return (II, LI) => AI.build(II, LI)
          },
          fetchAnimations: async () => SI(await (0, AI.A)(GL())),
          playerFile: async () => (await (0, DI.k)()).PLAYER_FILE,
          onAnimationsFailed: (II, LI) => {
            fI("previewAnimations", GL(), II, LI)
          },
          provideBuiltInAnimationPack: II => {
            TI().provide(II)
          },
          openExtras: jI.E,
          files: II,
          images: (0, NI.o)((0, FI.i)(II.url), (() => NI.h.current)),
          pack: NI.h,
          game: ZI.c,
          fetchModel: II => (0, DI.f)(II),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: II => requestAnimationFrame(II),
          cancelFrame: II => {
            cancelAnimationFrame(II)
          },
          onRenderFailed: uL,
          onFatal: (II, LI) => {
            console.error(`${gI} the previews stopped: renderer error ${II} (detail ${LI})`)
          },
          onDeviceLost: () => {
            (0, jI.I)() === VI.b.webgpu && ((0, WI.g)((0, vI.B)() ? (0, sI.mb)((0, vI.u)()) : null), wI.F.lost(), xI.e.lost((0, vI.B)() ? (0, vI.u)() : null))
          },
          onDrew: II => {
            wI.F.drew(), (0, lI.u)(II)
          },
          frameDue: lI.A,
          heldLow: lI.w
        }
      }()), BL
    }
    var pL = eI(716),
      zL = eI(42047);
    const dL = {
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
      CL = "[bloxd-previews]";

    function wL(II, LI) {
      const {
        canvas: eI
      } = LI;
      eI.style.width = "100%", eI.style.height = "100%", eI.style.display = "block", II.appendChild(eI)
    }

    function mL(II) {
      const LI = II.getBoundingClientRect();
      return [LI.width, LI.height]
    }
    const UL = new WeakSet;

    function sL(II) {
      const LI = (0, zL.g)(II),
        eI = null === LI ? -1 : FL(LI);
      return -1 !== eI ? eI : (UL.has(II) || (UL.add(II), console.warn(`${CL} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function WL(II) {
      return null === II ? -1 : FL(II)
    }

    function FL(II) {
      var LI;
      return null !== (LI = dL[II]) && void 0 !== LI ? LI : -1
    }
    var lL = eI(54652),
      nL = eI(39243),
      DL = eI(45220);
    const OL = function(II, LI) {
        const eI = DL.COSMETIC_MODEL_KEYS.get(II);
        if (void 0 === eI) return console.warn(`[bloxd-previews] scene model ${II} isn't a Player attachment model`), null;
        return {
          model: eI,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: LI
        }
      }("preview_scene", -.35),
      ML = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class NL {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(II, LI) {
        const eI = void 0 === II ? null : (0, nL.h)(II),
          AI = void 0 === LI ? null : (0, nL.f)(LI);
        return eI === this.pet && AI === this.aura || (this.pet = eI, this.aura = AI, this.companions = {
          pet: eI && ZL(eI),
          aura: AI && jL(AI)
        }), this.companions
      }
    }

    function ZL(II) {
      var LI;
      const eI = DL.COSMETIC_MODEL_KEYS.get(II.model);
      if (void 0 === eI) return console.warn(`[bloxd-previews] pet model ${II.model} isn't a Player attachment model`), null;
      const {
        scale: AI,
        followOffset: XI,
        yawOffset: aI,
        bobAmplitude: KI,
        bobHz: SI,
        clips: fI
      } = II;
      return {
        model: eI,
        scale: AI,
        offset: XI,
        yawOffset: aI,
        bobAmplitude: KI,
        bobHz: SI,
        flyClip: null !== (LI = null === fI || void 0 === fI ? void 0 : fI.fly) && void 0 !== LI ? LI : null
      }
    }

    function jL(II) {
      const {
        opts: LI,
        half: eI
      } = (0, lL.e)(II);
      return {
        opts: JSON.stringify(LI),
        offset: II.offset,
        half: eI
      }
    }
    var QL = eI(5550),
      iL = eI(41598);

    function VL(II, LI, eI) {
      return new Promise((AI => {
        const XI = setTimeout((() => {
            aI(), AI(null)
          }), eI),
          aI = LI((() => {
            clearTimeout(XI);
            const LI = II();
            AI(null === LI ? null : function(II) {
              if (0 === II.width || 0 === II.height) return null;
              const LI = document.createElement("canvas");
              LI.width = II.width, LI.height = II.height;
              const eI = LI.getContext("2d");
              return eI ? (eI.drawImage(II, 0, 0), LI) : null
            }(LI))
          }))
      }))
    }
    var EL = eI(6120);
    const xL = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class YL {
      constructor(II, LI, eI, AI, XI) {
        this.onDrawn = XI, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, II(eI.width, AI[1], AI).then((II => {
          if (this.closed) return void II.close();
          wL(LI, II);
          const {
            style: eI
          } = II.canvas;
          eI.position = "absolute", eI.top = "0", eI.visibility = "hidden", this.preview = II, this.apply()
        })).catch((II => {
          console.error(`${CL} couldn't open a lineup figure`, II)
        }))
      }
      isDrawn(II) {
        return this.loaded && this.given === II
      }
      update(II, LI, eI, AI, XI, aI) {
        this.figure = II, this.emote = LI, this.shown = eI, this.order = AI, this.span = XI, this.lineup = aI, this.apply()
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.preview) || void 0 === II || II.close(), this.preview = null
      }
      apply() {
        var II;
        const {
          preview: LI,
          figure: eI,
          lineup: AI
        } = this;
        if (null === LI || null === eI) return;
        this.given !== eI ? (this.given = eI, this.loaded = !1, this.setFigure(LI, eI), LI.untilSettled().then((() => {
          this.given !== eI || this.closed || LI.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(LI, eI);
        const {
          left: XI,
          width: aI
        } = this.span;
        LI.resize(aI, AI[1], AI);
        const {
          style: KI
        } = LI.canvas;
        KI.top = -(null !== (II = eI.lift) && void 0 !== II ? II : 0) * AI[1] + "px", KI.left = `${XI}px`, KI.width = `${aI}px`, KI.zIndex = this.order, KI.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(II, LI) {
        var eI;
        this.givenEmote = this.emote;
        const AI = null === LI.vF ? 0 : null !== (eI = (0, EL.d)(LI.vF)) && void 0 !== eI ? eI : 0,
          XI = null === this.emote ? sL(LI.animation) : WL(this.emote);
        II.setFigure(function(II) {
          return JSON.stringify(Object.fromEntries(II.cosmetics))
        }(LI), AI, XI, LI.size)
      }
    }
    class rL {
      constructor(II, LI) {
        this.open = LI, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = mL(II), this.layer = document.createElement("div");
        const {
          style: eI
        } = this.layer;
        eI.position = "relative", eI.isolation = "isolate", eI.overflow = "hidden", eI.width = "100%", eI.height = "100%", eI.pointerEvents = "none", II.appendChild(this.layer)
      }
      show(II) {
        this.view = II, this.place()
      }
      resize(II, LI) {
        this.size = [II, LI], this.place()
      }
      close() {
        for (const II of this.figures) II.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: II,
          shown: LI,
          emotes: eI
        } = this.view;
        for (const XI of this.figures.splice(II.length)) XI.close();
        const {
          size: AI
        } = this;
        II.forEach(((XI, aI) => {
          var KI, SI;
          const fI = function(II, LI, eI, AI) {
            let [XI, aI] = AI;
            const KI = (II + .5) * XI / LI,
              SI = Math.min(Math.max(XI / LI, 2 * eI * aI), 2 * Math.max(KI, XI - KI));
            return {
              left: KI - SI / 2,
              width: SI
            }
          }(aI, II.length, function(II) {
            let {
              animation: LI,
              size: eI
            } = II;
            const {
              aimed: AI,
              ready: XI
            } = xL;
            return (sL(LI) === dL.gunAimed ? AI : XI) * eI
          }(XI), AI);
          this.figures[aI] ??= new YL(this.open, this.layer, fI, AI, (() => {
            this.checkDrawn()
          })), this.figures[aI].update(XI, null !== (KI = null === eI || void 0 === eI ? void 0 : eI[aI]) && void 0 !== KI ? KI : null, null !== (SI = LI[aI]) && void 0 !== SI && SI, function(II, LI) {
            return String(Math.round(1e3 * II) + LI)
          }(XI.size, aI), fI, AI)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: II
        } = this;
        var LI;
        II.figures.every(((LI, eI) => !II.shown[eI] || this.figures[eI].isDrawn(LI))) && this.drawnView !== II && (this.drawnView = II, null === (LI = II.onDrawn) || void 0 === LI || LI.call(II))
      }
    }
    const RL = new Uint32Array(5);

    function qL(II) {
      return pL.i.indexOf(II)
    }
    class tL {
      constructor(II, LI) {
        this.preview = II, this.showView = LI
      }
      show(II) {
        this.showView(this.preview, II)
      }
      resize(II, LI) {
        this.preview.resize(II, LI)
      }
      close() {
        this.preview.close()
      }
    }
    class gL {
      constructor(II) {
        this.preview = II, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = RL, this.tunings = new NL, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, QL.d)(II, (() => {
          var II;
          return null !== (II = this.zoom) && void 0 !== II ? II : QL.c
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => II.canvas,
          captureFrame: LI => VL((() => II.isClosed ? null : II.canvas), lI.c, LI),
          isolateHead: () => {
            console.warn(`${CL} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${CL} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${CL} fitOutfit: noa's character preview only`)
          },
          drawAt: LI => {
            II.drawAt(LI)
          }
        }, this.apply(), this.ready = II.untilSettled().then((() => {
          if (II.isStopped) throw new Error(`${CL} the previews stopped before the character drew: ${II.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(II, LI) {
        this.cosmetics[II] = LI, this.apply()
      }
      setArmour(II) {
        II.length === this.armour.length && II.every(((II, LI) => II === this.armour[LI])) || (this.armour = II, this.apply())
      }
      showScene(II) {
        if (II !== this.sceneShown && (this.sceneShown = II, this.preview.setScene(II ? OL : null), II)) {
          const {
            alpha: II,
            beta: LI,
            radius: eI
          } = ML;
          this.preview.setOrbit({
            alpha: II,
            beta: LI,
            radius: eI
          })
        }
      }
      setParked(II) {
        this.preview.setParked(II)
      }
      setStill(II) {
        this.preview.setStill(II)
      }
      setNametag(II) {
        var LI;
        if (this.nametag = II, null === (LI = this.stopRasteringNametag) || void 0 === LI || LI.call(this), this.stopRasteringNametag = null, null === II || void 0 === II || !II.name) return void this.preview.setNametag("", "null", "null");
        const eI = () => {
          this.preview.setNametag(II.name, JSON.stringify(II.nameColour), JSON.stringify(II.ranks))
        };
        iL.j.untilLoadedFor(II.name).then((() => {
          this.nametag !== II || this.preview.isClosed || (eI(), this.stopRasteringNametag = (0, iL.f)(eI))
        }))
      }
      playEmote(II) {
        null === II || II !== this.emote ? (this.emote = II, this.apply()) : this.preview.replay()
      }
      untilDrawn(II) {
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
      setOrbit(II) {
        let {
          yaw: LI,
          pitch: eI,
          radius: AI
        } = II;
        const XI = this.preview.orbit;
        null !== XI && this.preview.setOrbit({
          alpha: LI,
          beta: eI,
          radius: null !== AI && void 0 !== AI ? AI : XI.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(II) {
        this.zoom = II;
        const LI = this.preview.orbit;
        null !== II && null !== LI && this.preview.setOrbit({
          ...LI,
          radius: II.radius
        })
      }
      resize(II, LI, eI) {
        this.preview.resize(II, LI, void 0, eI)
      }
      close() {
        var II;
        null === (II = this.stopRasteringNametag) || void 0 === II || II.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, WL(this.emote));
        const II = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        II !== this.companions && (this.companions = II, this.preview.setCompanions(II))
      }
    }

    function PL(II, LI) {
      let {
        mobType: eI,
        variation: AI,
        animation: XI
      } = LI;
      II.setMob(qL(eI), null !== AI && void 0 !== AI ? AI : "", 1, sL(XI))
    }

    function bL(II, LI) {
      let {
        mobType: eI,
        variation: AI,
        metaInfo: XI,
        tamed: aI
      } = LI;
      II.setPet(qL(eI), AI, XI, aI)
    }
    const kL = {
      player: oI,
      store: IL,
      showcase: LL
    };
    class oL {
      constructor(II) {
        this.page = II, this.client = "wasm"
      }
      async openMob(II) {
        return new tL(await this.open(II, kI), PL)
      }
      async openPet(II) {
        return new tL(await this.open(II, kI), bL)
      }
      openMobLineup(II) {
        return new rL(II, ((II, LI, eI) => this.page.openPreview(kI, II, LI, eI)))
      }
      async openCharacter(II, LI) {
        return new gL(await this.open(II, kL[LI]))
      }
      async open(II, LI) {
        const [eI, AI] = mL(II), XI = await this.page.openPreview(LI, eI, AI);
        return wL(II, XI), XI
      }
    }
  },
  54636: (II, LI, eI) => {
    II.exports = eI.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54644: (II, LI, eI) => {
    II.exports = eI.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
export const id = 83;
export const ids = [83];
export const modules = {
  54424: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      g: () => fV
    });
    var kV = FV(3972);

    function iV(VV) {
      return void 0 === VV ? void 0 : [VV[0], VV[1], VV[2]]
    }

    function lV(VV) {
      const GV = VV.particles;
      return {
        opts: {
          texture: GV.texture,
          capacity: GV.capacity,
          minLifeTime: GV.minLifeTime,
          maxLifeTime: GV.maxLifeTime,
          minSize: GV.minSize,
          maxSize: GV.maxSize,
          minEmitPower: GV.minEmitPower,
          maxEmitPower: GV.maxEmitPower,
          emitRate: GV.emitRate,
          gravity: iV(GV.gravity),
          dir1: iV(GV.dir1),
          dir2: iV(GV.dir2),
          colorGradients: GV.colorGradients,
          blendMode: GV.blendMode
        },
        half: [GV.width / 2, GV.height / 2, GV.depth / 2]
      }
    }

    function fV(VV, GV) {
      const FV = FV => {
        switch (VV.blendMode) {
          case kV.b.OneOne:
            return [FV[0] * GV, FV[1] * GV, FV[2] * GV, FV[3]];
          case kV.b.Multiply:
            return [255 - (255 - FV[0]) * GV, 255 - (255 - FV[1]) * GV, 255 - (255 - FV[2]) * GV, FV[3]];
          default:
            return [FV[0], FV[1], FV[2], FV[3] * GV]
        }
      };
      return {
        ...VV,
        colorGradients: VV.colorGradients.map((VV => ({
          ...VV,
          minColor: FV(VV.minColor),
          ...VV.maxColor && {
            maxColor: FV(VV.maxColor)
          }
        })))
      }
    }
  },
  39330: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV,
      g: () => yV,
      h: () => KV
    });
    var kV = FV(162);
    const iV = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let lV = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      fV = iV;
    new Map, new Map, new Map;

    function KV(VV) {
      var GV;
      return null !== (GV = (0, kV.d)(lV, VV)) && void 0 !== GV ? GV : null
    }

    function yV(VV) {
      var GV;
      return null !== (GV = (0, kV.d)(fV, VV)) && void 0 !== GV ? GV : null
    }

    function IV(VV, GV) {
      const FV = VV[GV];
      return void 0 === FV || null === ("pet" === GV ? KV(FV) : yV(FV)) ? null : FV
    }
  },
  42055: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      g: () => lV
    });
    const kV = new WeakMap;

    function iV(VV, GV) {
      return kV.set(VV, GV), VV
    }

    function lV(VV) {
      var GV;
      return null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : null
    }
  },
  41497: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      f: () => lV
    });
    const kV = 4e5,
      iV = 2;

    function lV(VV, GV, FV) {
      let [lV, fV] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [VV, GV], KV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kV, yV = Math.min(Number.isFinite(FV) && FV > 0 ? FV : 1, iV);
      const IV = Math.max(0, lV, VV) * Math.max(0, fV, GV) * yV * yV;
      return IV > KV && (yV *= Math.sqrt(KV / IV)), [Math.max(1, Math.floor(Math.max(0, VV) * yV)), Math.max(1, Math.floor(Math.max(0, GV) * yV))]
    }
  },
  54412: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      WasmPreviewHost: () => QG,
      pageBuiltInAnimationPack: () => MV,
      pagePreviews: () => YG,
      previewModule: () => yG
    });
    var kV = FV(3376),
      iV = FV(479);
    const lV = "[bloxd-wasm-client]";

    function fV(VV) {
      const GV = {
        wasm: "unknown",
        client: String(iV.e)
      };
      try {
        var FV;
        GV.wasm = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.xM()) && void 0 !== FV ? FV : GV.wasm
      } catch {}
      return GV
    }
    async function KV(VV) {
      if (VV.length < 2 || 31 !== VV[0] || 139 !== VV[1]) return VV;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: GV
        } = await FV.e(327).then((() => FV(42656)));
        return GV(VV)
      }
      const GV = new Blob([VV]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(GV).arrayBuffer())
    }

    function yV(VV, GV, kV, iV) {
      Promise.resolve().then((() => FV(41744))).then((FV => {
        let {
          reportDataLoadFailure: lV
        } = FV;
        lV(VV, GV, kV, iV)
      }), (GV => {
        console.warn(`${lV} ${VV} didn't load, and the report couldn't be sent`, kV.error, GV)
      }))
    }
    const IV = [3e4, 12e4, 3e5];
    class dV {
      constructor(VV) {
        this.deps = VV, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((VV => {
          this.resolveSet = VV
        }))
      }
      provide(VV) {
        return this.loading ??= this.load(VV), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(VV) {
        if (null !== this.setBytes) {
          if (VV.fN(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const GV = this.instance,
          FV = fV(VV),
          kV = await async function(VV, GV) {
            let FV;
            try {
              FV = await VV()
            } catch (kV) {
              return {
                stage: "fetch",
                error: kV
              }
            }
            try {
              return GV(FV) ? null : {
                stage: "decode",
                error: null
              }
            } catch (kV) {
              return {
                stage: "decode",
                error: kV
              }
            }
          }((() => this.deps.fetch()), (FV => {
            if (GV !== this.instance) return this.setBytes = FV, !0;
            const kV = VV.fN(FV);
            return kV && (this.setBytes = FV, this.resolveSet(FV)), kV
          }));
        if (null !== kV && GV === this.instance) {
          if ("fetch" === kV.stage) {
            this.loading = null;
            const FV = IV[this.retries++];
            void 0 !== FV && this.deps.later((() => {
              GV === this.instance && this.provide(VV)
            }), FV)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(kV, FV))
        }
      }
    }
    let XV = null;

    function MV() {
      return XV ??= new dV({
        fetch: async () => KV(await (0, kV.L)(LV(), {
          priority: "low"
        })),
        onFailed: (VV, GV) => {
          yV("builtInAnimations", LV(), VV, GV)
        },
        later: (VV, GV) => {
          setTimeout(VV, GV)
        }
      }), XV
    }

    function LV() {
      return FV(54414)
    }
    var jV = FV(3374),
      RV = FV(1572),
      eV = FV(1754),
      gV = FV(6982);
    const YV = "taken";

    function wV(VV) {
      return `previewDraws${VV}`
    }
    const oV = ", frame not whole";
    class OV {
      constructor(VV, GV) {
        this.id = VV, this.openedAt = GV, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(VV) {
        this.look(VV, "shown")
      }
      held(VV) {
        this.look(VV, "held")
      }
      note() {
        var VV;
        const GV = null === (VV = window.bloxdRenderDebug) || void 0 === VV ? void 0 : VV[wV(this.id)];
        return void 0 === GV || GV === YV ? null : GV
      }
      look(VV, GV) {
        if (this.done) return;
        "shown" === GV ? this.shownAt ??= VV : this.heldAt ??= VV;
        const FV = this.note();
        null === FV || FV.endsWith(oV) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", VV, FV)
      }
      timedOut() {
        var VV;
        const GV = this.note(),
          FV = !(null !== GV && !GV.endsWith(oV)) && null !== this.heldAt,
          kV = FV ? this.heldAt : null !== (VV = this.shownAt) && void 0 !== VV ? VV : this.heldAt;
        this.log(FV ? "held" : "shown", null !== kV && void 0 !== kV ? kV : this.openedAt, null !== GV && void 0 !== GV ? GV : "no renderer note in 5 s")
      }
      log(VV, GV, FV) {
        this.stop();
        const kV = window.bloxdRenderDebug;
        void 0 !== kV && (kV[wV(this.id)] = YV), (0, eV.l)("preview", `${VV} ${this.id} after ${Math.round(GV-this.openedAt)} ms: ${FV}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var VV;
        this.stop(), null === (VV = window.bloxdRenderDebug) || void 0 === VV || delete VV[wV(this.id)]
      }
    }
    var tV = FV(1042),
      qV = FV(1035),
      AV = FV(2517),
      TV = FV(7861),
      cV = FV(41648),
      pV = FV(41694),
      aV = FV(44193),
      BV = (FV(41788), FV(41492));
    var mV = FV(41872),
      DV = FV(41879),
      CV = FV(41887),
      UV = FV(41665),
      JV = FV(44239),
      EV = FV(44247),
      uV = FV(41639),
      rV = FV(44086),
      ZV = FV(44131),
      WV = FV(41919),
      vV = FV(44142),
      SV = FV(44138),
      PV = FV(44198),
      HV = FV(41531),
      nV = FV(41463),
      xV = FV(3370),
      sV = FV(41497);
    const NV = "[bloxd-previews]",
      zV = "their module trapped elsewhere",
      bV = "it has no renderer build",
      hV = 0,
      QV = 1,
      VG = 2,
      GG = 3,
      FG = 1,
      kG = 2,
      iG = 3,
      lG = 0,
      fG = 1,
      KG = 2;

    function yG(VV) {
      const GV = VV,
        FV = (0, cV.hb)(VV),
        kV = (0, cV.x)(VV);
      return null !== FV && null !== kV && "function" === typeof GV.nH && "function" === typeof GV.Cx && "function" === typeof GV.lN && "function" === typeof GV.yN ? GV : null
    }

    function IG() {
      return FV(54420)
    }
    async function dG(VV, GV, kV) {
      var iV;
      let lV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === VV && (0, uV.H)();
      const KV = await (0, uV._)();
      if (null === KV || (0, cV.A)(KV) || (0, uV.g)()) return;
      const yV = "webgpu" === KV.backend;
      if (!yV && "lost" !== VV) return;
      const IV = yV && (0, qV.s)(KV.adapter, null !== kV && void 0 !== kV ? kV : null, "lost" === VV, lV),
        dV = null !== (iV = "lost" === VV ? (0, pV.k)((0, jV.Q)() ? (0, cV.hb)((0, jV.D)()) : null) : void 0) && void 0 !== iV ? iV : GV,
        XV = yV ? (0, cV.zb)(VV, void 0, (0, pV.c)(dV)) : (0, AV.m)() ? null : AV.f;
      if (null === XV) {
        (0, uV.z)();
        try {
          await async function(VV, GV, kV, iV, lV) {
            let {
              restoreLost: KV,
              adapterRemembered: yV
            } = lV;
            const IV = (0, jV.Q)(),
              {
                flushCrashReports: dV,
                reportRenderReload: XV
              } = await Promise.resolve().then((() => FV(41744)));
            XV(VV.backend, iV, fV(IV ? (0, jV.D)() : null), {
              from: "home",
              cause: GV,
              restoreLost: KV,
              adapterRemembered: yV,
              hiddenRestores: SV.c.restored,
              ...XG(VV, GV, kV)
            }), await dV(ZV.e)
          }(KV, VV, dV, null !== kV && void 0 !== kV ? kV : "start_failed" === VV ? 0 : 1, {
            restoreLost: lV,
            adapterRemembered: IV
          })
        } catch (LV) {
          console.warn(`${NV} ${KV.backend} failed at home (${VV}), and its report couldn't be sent`, LV)
        }(0, ZV.l)()
      } else {
        var MV;
        const GV = XG(KV, VV, dV),
          kV = `${yV?"WebGPU":"WebGL"} failed at home (${VV}${void 0===GV.error?"":`: ${GV.error instanceof Error?GV.error.message:(0,nV.f)(GV.error)}`}) and ${XV}`;
        console.warn(`${NV} ${kV}: the previews stop`, null !== (MV = GV.error) && void 0 !== MV ? MV : ""), (0, uV.B)({
          why: kV,
          webgpu: yV
        });
        try {
          const {
            countRenderLost: kV
          } = await Promise.resolve().then((() => FV(41744)));
          kV(VV, GV.error, GV.context)
        } catch (RV) {
          console.warn(`${NV} ${KV.backend} failed at home (${VV}), and its count couldn't be sent`, RV)
        }
      }
    }

    function XG(VV, GV, FV) {
      let {
        adapter: kV
      } = VV;
      return {
        error: FV,
        context: {
          adapter: kV,
          boundAtMs: "start_failed" === GV ? null : (0, uV.R)(),
          indirectHangs: (0, uV.I)(),
          restoresSkipped: (0, uV.W)()
        }
      }
    }
    let MG = bV;
    async function LG(VV) {
      if (!(0, jV.Q)()) {
        await (null === VV || void 0 === VV ? void 0 : VV("renderer pick", {
          longStep: !0
        }));
        const GV = await (0, uV._)();
        if (null === GV) return MG = bV, null;
        if ((0, cV.A)(GV)) return MG = function(VV) {
          return (0, cV.D)(VV) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${VV.missing.join(", ")}`
        }(GV), null;
        const FV = await GV.load();
        if (await (null === VV || void 0 === VV ? void 0 : VV("renderer instantiation", {
            longStep: !0
          })), await (0, rV.b)(FV), !(0, jV.Q)()) return MG = `its ${GV.backend} renderer build didn't load`, null
      }
      const GV = yG((0, jV.D)());
      return null === GV && (MG = "its module has no previews"), GV
    }
    class jG {
      constructor(VV, GV, FV, kV, iV, lV) {
        this.page = VV, this.host = GV, this.id = FV, this.canvas = kV, this.size = iV, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const fV = {
            ...lV.images,
            glbUrl: VV => {
              var GV;
              return null !== (GV = this.models.drawnUrl(VV)) && void 0 !== GV ? GV : lV.images.glbUrl(VV)
            }
          },
          KV = GV => VV.modelFile(GV);
        this.images = new aV.g(fV, (VV => {
          console.warn(`${NV} image ${VV.key.kind}:${VV.key.index}:${VV.key.word} failed`, VV.error)
        }), {
          fetchFile: KV,
          fetchImage: GV => VV.imageFile(GV),
          onLateAnswer: () => {
            this.changed()
          }
        }), VV.startModels(), this.models = new mV.h(lV.files, ((GV, FV) => VV.buildModel(GV, FV)), (VV => {
          console.warn(`${NV} model file ${VV.file} (${VV.url}) failed`, VV.error)
        }), {
          fetchFile: KV,
          onWritten: (VV, GV) => {
            this.images.glbWritten(VV, GV)
          },
          onTaken: (VV, GV) => {
            this.images.glbTaken(VV, GV)
          }
        }), this.write = (VV, GV, FV) => {
          if (this.closed) return !0;
          if (VV === mV.d) {
            const VV = new DataView(FV.buffer, FV.byteOffset, CV.b),
              kV = VV.getUint32(0, !0),
              iV = VV.getUint32(CV.e, !0),
              lV = this.page.hostCall(KG, (() => this.host.vVV(this.id, kV, GV, FV.subarray(CV.b))));
            return this.outcomes.push([iV, lV]), !0
          }
          return VV === aV.c && (this.page.hostCall(void 0, (() => {
            this.host.PVV(this.id, FV)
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
      resize(VV, GV, FV, kV) {
        if (this.closed) return;
        this.shownAt = [VV, GV, FV, kV];
        const iV = this.drawScale,
          [lV, fV] = null === iV ? (0, sV.f)(VV, GV, this.page.dpr(), FV, kV) : [Math.max(1, Math.floor(VV * iV)), Math.max(1, Math.floor(GV * iV))];
        lV === this.size[0] && fV === this.size[1] || (this.size = [lV, fV], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, lV, fV)
        })), this.changed())
      }
      drawAt(VV) {
        this.drawScale = VV, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(VV, GV, FV, kV) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.zVV(this.id, VV, GV, FV, kV))))
      }
      setPet(VV, GV, FV, kV) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.QVV(this.id, VV, GV, FV, kV))))
      }
      setPlayer(VV, GV, FV) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xVV(this.id, VV, GV, FV))))
      }
      setCompanions(VV) {
        var GV;
        let {
          pet: FV,
          aura: kV
        } = VV;
        if (this.closed) return;
        const iV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.model) && void 0 !== GV ? GV : -1,
          lV = new Float64Array(FV ? [FV.scale, ...FV.offset, FV.yawOffset, FV.bobAmplitude, FV.bobHz] : []),
          fV = new Float64Array(kV ? [...kV.offset, ...kV.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var VV, GV;
          this.host.nVV(this.id, iV, lV, null !== (VV = null === FV || void 0 === FV ? void 0 : FV.flyClip) && void 0 !== VV ? VV : "", null !== (GV = null === kV || void 0 === kV ? void 0 : kV.opts) && void 0 !== GV ? GV : "", fV)
        }))
      }
      setScene(VV) {
        if (this.closed) return;
        const GV = new Float64Array(VV ? [VV.scale, ...VV.offset, VV.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var FV;
          this.host.VGV(this.id, null !== (FV = null === VV || void 0 === VV ? void 0 : VV.model) && void 0 !== FV ? FV : -1, GV)
        }))
      }
      turn(VV) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, VV)
        })))
      }
      setNametag(VV, GV, FV) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.bVV(this.id, VV, GV, FV)
        })))
      }
      setFigure(VV, GV, FV, kV) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.sVV(this.id, VV, GV, FV, kV))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const VV = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === VV || VV.length < 3 ? null : {
          alpha: VV[0],
          beta: VV[1],
          radius: VV[2]
        }
      }
      setOrbit(VV) {
        let {
          alpha: GV,
          beta: FV,
          radius: kV
        } = VV;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.hVV(this.id, GV, FV, kV)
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
      setParked(VV) {
        this.closed || VV === this.parked || (this.parked = VV, VV ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(VV) {
        this.closed || VV === this.still || (this.still = VV, VV || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((VV => {
          this.settled.push(VV)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((VV => {
          this.shownWaits.push(VV), this.page.wake()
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, JV.h)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, BV.v)(), this.page.wake()
      }
      endRestage() {
        var VV;
        this.restaging = !1, null === (VV = this.restageHold) || void 0 === VV || VV.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [VV, GV] of this.outcomes) {
          const FV = GV === lG ? [] : [GV === fG ? VV : (VV | mV.e) >>> 0];
          this.models.taken(VV, FV)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(VV) {
        let GV = !1;
        if (VV) {
          const VV = this.host.kGV(this.id);
          for (const GV of VV) this.models.request(GV);
          const FV = this.host.FGV(this.id);
          FV.length > 0 && this.images.onEvent(FV), GV = VV.length > 0 || FV.length > 0
        }
        this.changedSinceFrame = !1;
        const FV = GV || this.loading;
        this.quiet = FV ? 0 : this.quiet + 1;
        const kV = performance.now(),
          iV = null === this.collectedAt ? 0 : Math.min(Math.max(kV - this.collectedAt, 0), 100);
        if (this.collectedAt = kV, FV) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var lV;
          this.shownWhole = !0, this.unshownMs = 0, null === (lV = this.debugWatch) || void 0 === lV || lV.shown(kV)
        } else {
          var fV;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += iV, this.unshownMs >= 1e4) null === (fV = this.debugWatch) || void 0 === fV || fV.held(kV)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(VV) {
        var GV;
        this.page.hostCall(void 0, (() => {
          const GV = this.host.close(this.id);
          GV.length > 0 && this.images.onEvent(GV), this.page.isTrapped || VV.lN(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (GV = this.debugWatch) || void 0 === GV || GV.close()
      }
      resolveSettled() {
        this.settled = RG(this.settled)
      }
      resolveShown() {
        this.shownWaits = RG(this.shownWaits)
      }
    }

    function RG(VV) {
      for (const GV of VV) GV();
      return []
    }
    class eG {
      constructor(VV) {
        this.deps = VV, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = bV, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: VV => {
            this.modelsFailed(VV)
          },
          onWorkerLost: VV => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${NV} a model worker was lost: ${VV}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.DL = {
          setShaderPack: (VV, GV, FV, kV, iV) => this.takeShaderPack((lV => lV.oVV(VV, GV, FV, kV, iV))),
          setShaderPackPreset: (VV, GV) => this.takeShaderPack((FV => FV.ZC(VV, GV)))
        }, this.frame = VV => {
          this.frameId = null;
          const GV = this.host;
          if (!(null === GV || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(VV)) try {
              this.drawFrame(GV, VV)
            } catch (FV) {
              if (!this.stopIfTrapped(FV) && (this.stop(`their frame threw: ${(0,nV.f)(FV)}`), (0, cV.E)(FV))) return void this.deps.onRenderFailed("frames_refused", FV);
              console.warn(`${NV} the previews stopped: their frame threw`, FV)
            } else this.startFrames()
        }, VV.pack.onChange((() => {
          this.packChanged()
        })), VV.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const VV of this.previews.values()) VV.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const VV of this.previews.values()) VV.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var VV, GV;
        return null !== (VV = null === (GV = this.host) || void 0 === GV ? void 0 : GV.attached()) && void 0 !== VV && VV
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((VV, GV) => VV + GV), 0) / this.costs.length
      }
      async bindSession(VV, GV, FV) {
        const kV = this.binding,
          iV = this.sessionEnds;
        try {
          const lV = this.hostOf(VV);
          if (!lV.SVV()) {
            const GV = (0, vV.f)().sampleCount,
              fV = await FV(GV);
            if (this.sessionEnds !== iV) return this.keepRendererOfEndedSession(VV, lV, fV, GV, kV), GV;
            if (!lV.gVV(fV)) throw new Error("the page has a renderer already");
            (0, uV.E)(performance.now()), this.samples = GV, (0, PV.h)((0, cV.x)(VV))
          }
          if (!lV.attach(GV)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === kV && this.endBinding()
        }
      }
      keepRendererOfEndedSession(VV, GV, FV, kV, iV) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== iV) try {
          FV.free()
        } catch (lV) {
          console.warn(`${NV} an ended session's renderer didn't free`, lV)
        } else GV.gVV(FV) && ((0, uV.E)(performance.now()), this.samples = kV, (0, PV.h)(this.registryOf(VV)))
      }
      async beginSession() {
        var VV;
        let GV = () => {};
        const FV = new Promise((VV => {
          GV = VV
        }));
        this.binding = {
          done: FV,
          release: GV
        }, await (null === (VV = this.opening) || void 0 === VV ? void 0 : VV.catch((() => null)));
        const kV = this.pageCanvas;
        return this.pageCanvas = null, kV
      }
      endSession(VV) {
        var GV, FV;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = VV, this.endBinding(), VV) {
          try {
            var kV;
            null === (kV = this.host) || void 0 === kV || kV.detach()
          } catch (iV) {
            return void console.warn(`${NV} the session's core kept the page's renderer`, iV)
          }!0 === (null === (GV = this.host) || void 0 === GV ? void 0 : GV.attached()) && console.warn(`${NV} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (FV = this.host) || void 0 === FV ? void 0 : FV.SVV()) && (0, PV.h)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(VV) {
        return this.idleListeners.add(VV), this.noteIdle(), () => {
          this.idleListeners.delete(VV)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const VV = [...this.idleListeners];
        this.idleListeners.clear();
        for (const FV of VV) try {
          FV()
        } catch (GV) {
          console.warn(`${NV} a wait for the previews to close threw`, GV)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const VV = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, PV.h)(null);
        try {
          null === VV || void 0 === VV || VV.free()
        } catch (GV) {
          console.warn(`${NV} the previews' host didn't free as the core recycled`, GV)
        }
        return !0
      }
      endBinding() {
        var VV;
        null === (VV = this.binding) || void 0 === VV || VV.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(VV, GV, FV, kV) {
        const iV = await this.renderingHost(),
          lV = this.module;
        if (null === iV || null === lV) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(iV), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(lV)
        }));
        const fV = this.nextId++,
          KV = this.deps.createCanvas(),
          [yV, IV] = (0, sV.f)(GV, FV, this.deps.dpr(), kV);
        KV.width = yV, KV.height = IV;
        const dV = !!(0, eV.o)("preview") && ((0, gV.g)().previewNotes = "1", !0);
        if (!this.guarded((() => (lV.Cx(fV, KV), iV.open(fV, yV, IV, VV))))) throw this.hostCall(void 0, (() => {
          lV.lN(fV)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const XV = new jG(this, iV, fV, KV, [yV, IV], this.deps);
        return dV && (XV.debugWatch = function(VV, GV, FV, kV, iV) {
          return iV.catch((() => null)).then((iV => {
            (0, eV.l)("preview", function(VV, GV, FV, kV, iV) {
              const lV = null === iV ? "unknown" : function(VV) {
                  return !0 === VV ? "on" : !1 === VV ? "off" : "default"
                }(iV.lifeformFold),
                fV = null === iV ? "unknown" : !0 === iV.iosWebKit15 ? "yes" : "no";
              return `open ${VV} framing ${GV} ${FV[0]}x${FV[1]} backend ${null!==kV&&void 0!==kV?kV:"none"} lifeformFold ${lV} iosWebKit15 ${fV}`
            }(VV, GV, FV, kV, iV))
          })), new OV(VV, performance.now())
        }(fV, VV, [yV, IV], (0, uV.O)(), this.deps.openExtras())), this.previews.set(fV, XV), this.startFrames(), XV
      }
      prefetch(VV) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(VV) : Promise.resolve(this.module)).then((async GV => {
          null !== GV && (await (null === VV || void 0 === VV ? void 0 : VV("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(VV) {
        return this.prefetchedOr(VV, this.deps.fetchModel)
      }
      imageFile(VV) {
        return this.prefetchedOr(VV, kV.L)
      }
      prefetchedOr(VV, GV) {
        const FV = this.prefetchedFiles.get(VV);
        return void 0 === FV ? GV(VV) : FV.catch((() => GV(VV)))
      }
      async prefetchPlayerFiles() {
        const VV = this.deps.playerFile().then((VV => this.deps.files.url(VV))),
          GV = await Promise.all([VV, this.deps.images.lifeformAtlasUrl(JV.d)]).catch((() => null));
        if (null === GV) return;
        const [FV, kV] = GV, iV = (VV, GV) => {
          if (null === VV) return;
          const FV = GV(VV);
          this.prefetchedFiles.set(VV, FV), FV.catch((() => {
            this.prefetchedFiles.delete(VV)
          }))
        };
        iV(FV, (VV => this.modelFile(VV))), iV(kV, (VV => this.imageFile(VV)))
      }
      loadModule(VV) {
        return this.moduleLoad ??= this.deps.loadModule(VV).then((VV => (null === VV && (this.moduleLoad = null), VV)), (VV => {
          throw this.moduleLoad = null, VV
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((VV => {
          throw this.animationTable = null, VV
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((VV => (this.modelsFailed(VV), () => new Promise((() => {})))))
      }
      buildModel(VV, GV) {
        return this.startModels(), this.models.then((FV => FV(VV, GV))).then((VV => this.unavailable ? new Promise((() => {})) : VV))
      }
      restartModelsIfFailed() {
        const VV = [...this.previews.values()].some((VV => !VV.idleParked));
        !this.unavailable || this.modelsRestarted || VV || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(VV) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${NV} the model workers didn't start: models won't draw in the previews`, VV))
      }
      called(VV) {
        return 0 !== VV && this.logError(VV, 0), VV
      }
      closePreview(VV) {
        this.previews.delete(VV.id), null !== this.module && VV.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const VV = this.host;
        if (null === VV || this.stopped) return;
        let GV;
        try {
          GV = this.guarded((() => VV.uVV(this.deps.now())))
        } catch {
          return
        }
        GV >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(GV) + 1))
      }
      hostOf(VV) {
        if (null !== this.module && this.module !== VV) throw new Error("a second renderer module on one page");
        return this.module = VV, null === this.host && (this.host = this.guarded((() => new VV.nH)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: VV
        } = this;
        null !== VV && this.outsideCall("the game's start or end", (() => {
          VV.NVV(this.deps.game.inGame())
        }))
      }
      takeShaderPack(VV) {
        return this.shaderPackCall = VV, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: VV,
          shaderPackCall: GV
        } = this;
        null !== VV && null !== GV && (this.outsideCall("the shader pack's hand-over", (() => {
          GV(VV) || console.warn(`${NV} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(VV, GV) {
        try {
          this.hostCall(void 0, GV)
        } catch (FV) {
          this.stop(`${VV} threw: ${(0,nV.f)(FV)}`), console.warn(`${NV} the previews stopped: ${VV} threw`, FV)
        }
      }
      async loadAnimations(VV) {
        const GV = fV(null),
          FV = this.module;
        try {
          GV.wasm = null === FV ? GV.wasm : this.hostCall(GV.wasm, (() => FV.xM()))
        } catch {}
        let kV, iV;
        try {
          kV = await this.fetchAnimationTable()
        } catch (lV) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: lV
          }, GV)
        }
        if (!this.settleIfTrapped()) {
          try {
            iV = VV.HVV(kV)
          } catch (lV) {
            if (this.stopIfTrapped(lV)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: lV
            }, GV)
          }
          iV || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, GV)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = zV, null;
        const VV = this.host;
        return null !== VV && this.guarded((() => VV.SVV())) ? VV : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var VV;
        const GV = null !== (VV = this.module) && void 0 !== VV ? VV : await this.loadModule();
        if (null === GV) return this.noHostWhy = MG, null;
        const FV = this.hostOf(GV),
          kV = () => this.guarded((() => FV.SVV()));
        if (kV()) return FV;
        const iV = (0, uV.P)();
        if (null !== iV || (0, uV.g)()) return this.noHostWhy = null !== iV ? `its renderer was lost at home: ${iV.why}` : "it is reloading", null;
        const lV = this.deps.createCanvas();
        lV.width = 1, lV.height = 1;
        const fV = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = zV, null;
        const KV = (0, vV.f)().sampleCount;
        let yV;
        try {
          yV = await (0, cV.K)(GV, "previewRenderer", lV, KV, HV.d, fV)
        } catch (IV) {
          throw IV instanceof UV.e ? this.stopForTrap(IV) : (0, cV.I)(IV) && await this.deps.onRenderFailed("start_failed", IV), IV
        }
        return this.guarded((() => FV.gVV(yV))) ? ((0, uV.E)(performance.now()), this.samples = KV, this.pageCanvas = lV, (0, PV.h)(this.registryOf(GV)), FV) : kV() ? FV : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const VV of this.previews.values())
          if (!VV.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(VV, GV) {
        for (const KV of this.previews.values()) KV.feed();
        if (this.stopped) return;
        this.module.yN(this.deps.heldLow()), SV.c.beforeFrame(this.module, GV, "home");
        const FV = this.deps.now(),
          kV = VV.frame(GV),
          iV = this.deps.now() - FV + VV.EVV();
        this.costs.push(iV), this.costs.length > 120 && this.costs.shift();
        const lV = 0 !== (256 & kV),
          fV = 255 & kV;
        this.lastFrameDrew = 0 !== (512 & kV), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & kV);
        for (const KV of this.previews.values()) {
          if (this.stopped) return;
          KV.collect(lV)
        }
        if (!this.stopped) {
          if (0 !== (512 & kV) && this.deps.onDrew(iV), lV) {
            const GV = VV.GGV();
            for (let VV = 0; VV + 1 < GV.length; VV += 2) GV[VV] === TV.W.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(GV[VV], GV[VV + 1])
          }
          if (fV === FG) {
            const GV = VV.WVV(),
              FV = GV[2] === TV.id.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${FV})`), void this.deps.onRenderFailed(FV, void 0, GV[1], GV[2] === TV.id.RESTORE_LOST)
          }
          if (fV === kG) return this.stop(`renderer error ${VV.rVV()} (detail ${VV.ZVV()})`), void this.deps.onFatal(VV.rVV(), VV.ZVV());
          if (fV === iG) return this.stop("the page's renderer went with its session"), void console.warn(`${NV} the previews stopped: the page's renderer went with its session`);
          (0, tV.b)(GV), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? zV : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, uV.g)() && null === (0, uV.P)()
      }
      get isTrapped() {
        return null !== this.module && ((0, UV.j)(this.module) || "failed" === (0, jV.B)())
      }
      hostCall(VV, GV) {
        if (this.settleIfTrapped()) return VV;
        try {
          return GV()
        } catch (FV) {
          if (this.stopIfTrapped(FV)) return VV;
          throw FV
        }
      }
      guarded(VV) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return VV()
        } catch (GV) {
          throw this.stopIfTrapped(GV), GV
        }
      }
      registryOf(VV) {
        return {
          Rx: (GV, FV) => {
            this.hostCall(void 0, (() => {
              VV.Rx(GV, FV)
            }))
          },
          Nx: GV => {
            this.hostCall(void 0, (() => {
              VV.Nx(GV)
            }))
          },
          ...void 0 === VV.vx ? {} : {
            vx: (GV, FV) => {
              this.hostCall(void 0, (() => {
                var kV;
                null === (kV = VV.vx) || void 0 === kV || kV.call(VV, GV, FV)
              }))
            }
          },
          ...void 0 === VV.fn ? {} : {
            fn: GV => {
              this.hostCall(void 0, (() => {
                var FV;
                null === (FV = VV.fn) || void 0 === FV || FV.call(VV, GV)
              }))
            }
          },
          ...void 0 === VV.fGV ? {} : {
            fGV: (GV, FV, kV, iV) => {
              this.hostCall(void 0, (() => {
                var lV;
                null === (lV = VV.fGV) || void 0 === lV || lV.call(VV, GV, FV, kV, iV)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(zV), (0, PV.h)(null)), !0)
      }
      stopIfTrapped(VV) {
        return !(null === this.module || !(0, UV.m)(this.module, VV)) && (this.stopForTrap(VV), !0)
      }
      stopForTrap(VV) {
        this.stop(`their module trapped: ${(0,nV.f)(VV)}`), (0, PV.h)(null), (0, xV.c)("previews", VV)
      }
      stop(VV) {
        this.stopped = !0, this.stopCause ??= VV;
        for (const GV of this.previews.values()) GV.abandon();
        this.noteIdle()
      }
      logError(VV, GV) {
        const FV = `${VV}:${GV}`;
        this.loggedErrors.has(FV) || (this.loggedErrors.add(FV), console.warn(`${NV} error ${VV} (detail ${GV})`))
      }
    }
    let gG = null;

    function YG() {
      return gG ??= new eG(function() {
        const VV = (0, DV.n)(RV.clientSideServerUrls.staticUrl, {
          packUrl: VV => {
            var GV, FV;
            return null !== (GV = null === (FV = JV.g.current) || void 0 === FV ? void 0 : FV.modelUrl(VV)) && void 0 !== GV ? GV : null
          }
        });
        return {
          loadModule: LG,
          startModels: async VV => {
            const {
              pageModelPool: GV
            } = await FV.e(59).then((() => FV(55290))), {
              pool: kV
            } = GV(VV);
            return (VV, GV) => kV.build(VV, GV)
          },
          fetchAnimations: async () => KV(await (0, kV.L)(IG())),
          playerFile: async () => (await (0, DV.k)()).PLAYER_FILE,
          onAnimationsFailed: (VV, GV) => {
            yV("previewAnimations", IG(), VV, GV)
          },
          provideBuiltInAnimationPack: VV => {
            MV().provide(VV)
          },
          openExtras: uV.L,
          files: VV,
          images: (0, JV.i)((0, aV.n)(VV.url), (() => JV.g.current)),
          pack: JV.g,
          game: EV.b,
          fetchModel: VV => (0, DV.f)(VV),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: VV => requestAnimationFrame(VV),
          cancelFrame: VV => {
            cancelAnimationFrame(VV)
          },
          onRenderFailed: dG,
          onFatal: (VV, GV) => {
            console.error(`${NV} the previews stopped: renderer error ${VV} (detail ${GV})`)
          },
          onDeviceLost: () => {
            (0, uV.O)() === WV.b.webgpu && ((0, pV.f)((0, jV.Q)() ? (0, cV.hb)((0, jV.D)()) : null), qV.K.lost(), SV.c.lost((0, jV.Q)() ? (0, jV.D)() : null))
          },
          onDrew: VV => {
            qV.K.drew(), (0, BV.z)(VV)
          },
          frameDue: BV.E,
          heldLow: BV.D
        }
      }()), gG
    }
    var wG = FV(460),
      oG = FV(42055);
    const OG = {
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
      tG = "[bloxd-previews]";

    function qG(VV, GV) {
      const {
        canvas: FV
      } = GV;
      FV.style.width = "100%", FV.style.height = "100%", FV.style.display = "block", VV.appendChild(FV)
    }

    function AG(VV) {
      const GV = VV.getBoundingClientRect();
      return [GV.width, GV.height]
    }
    const TG = new WeakSet;

    function cG(VV) {
      const GV = (0, oG.g)(VV),
        FV = null === GV ? -1 : aG(GV);
      return -1 !== FV ? FV : (TG.has(VV) || (TG.add(VV), console.warn(`${tG} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function pG(VV) {
      return null === VV ? -1 : aG(VV)
    }

    function aG(VV) {
      var GV;
      return null !== (GV = OG[VV]) && void 0 !== GV ? GV : -1
    }
    var BG = FV(54424),
      mG = FV(39330),
      DG = FV(45289);
    const CG = function(VV, GV) {
        const FV = DG.COSMETIC_MODEL_KEYS.get(VV);
        if (void 0 === FV) return console.warn(`[bloxd-previews] scene model ${VV} isn't a Player attachment model`), null;
        return {
          model: FV,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: GV
        }
      }("preview_scene", -.35),
      UG = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class JG {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(VV, GV) {
        const FV = void 0 === VV ? null : (0, mG.h)(VV),
          kV = void 0 === GV ? null : (0, mG.g)(GV);
        return FV === this.pet && kV === this.aura || (this.pet = FV, this.aura = kV, this.companions = {
          pet: FV && EG(FV),
          aura: kV && uG(kV)
        }), this.companions
      }
    }

    function EG(VV) {
      var GV;
      const FV = DG.COSMETIC_MODEL_KEYS.get(VV.model);
      if (void 0 === FV) return console.warn(`[bloxd-previews] pet model ${VV.model} isn't a Player attachment model`), null;
      const {
        scale: kV,
        followOffset: iV,
        yawOffset: lV,
        bobAmplitude: fV,
        bobHz: KV,
        clips: yV
      } = VV;
      return {
        model: FV,
        scale: kV,
        offset: iV,
        yawOffset: lV,
        bobAmplitude: fV,
        bobHz: KV,
        flyClip: null !== (GV = null === yV || void 0 === yV ? void 0 : yV.fly) && void 0 !== GV ? GV : null
      }
    }

    function uG(VV) {
      const {
        opts: GV,
        half: FV
      } = (0, BG.e)(VV);
      return {
        opts: JSON.stringify(GV),
        offset: VV.offset,
        half: FV
      }
    }
    var rG = FV(5700),
      ZG = FV(41602);

    function WG(VV, GV, FV) {
      return new Promise((kV => {
        const iV = setTimeout((() => {
            lV(), kV(null)
          }), FV),
          lV = GV((() => {
            clearTimeout(iV);
            const GV = VV();
            kV(null === GV ? null : function(VV) {
              if (0 === VV.width || 0 === VV.height) return null;
              const GV = document.createElement("canvas");
              GV.width = VV.width, GV.height = VV.height;
              const FV = GV.getContext("2d");
              return FV ? (FV.drawImage(VV, 0, 0), GV) : null
            }(GV))
          }))
      }))
    }
    var vG = FV(6317);
    const SG = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class PG {
      constructor(VV, GV, FV, kV, iV) {
        this.onDrawn = iV, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, VV(FV.width, kV[1], kV).then((VV => {
          if (this.closed) return void VV.close();
          qG(GV, VV);
          const {
            style: FV
          } = VV.canvas;
          FV.position = "absolute", FV.top = "0", FV.visibility = "hidden", this.preview = VV, this.apply()
        })).catch((VV => {
          console.error(`${tG} couldn't open a lineup figure`, VV)
        }))
      }
      isDrawn(VV) {
        return this.loaded && this.given === VV
      }
      update(VV, GV, FV, kV, iV, lV) {
        this.figure = VV, this.emote = GV, this.shown = FV, this.order = kV, this.span = iV, this.lineup = lV, this.apply()
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.preview) || void 0 === VV || VV.close(), this.preview = null
      }
      apply() {
        var VV;
        const {
          preview: GV,
          figure: FV,
          lineup: kV
        } = this;
        if (null === GV || null === FV) return;
        this.given !== FV ? (this.given = FV, this.loaded = !1, this.setFigure(GV, FV), GV.untilSettled().then((() => {
          this.given !== FV || this.closed || GV.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(GV, FV);
        const {
          left: iV,
          width: lV
        } = this.span;
        GV.resize(lV, kV[1], kV);
        const {
          style: fV
        } = GV.canvas;
        fV.top = -(null !== (VV = FV.lift) && void 0 !== VV ? VV : 0) * kV[1] + "px", fV.left = `${iV}px`, fV.width = `${lV}px`, fV.zIndex = this.order, fV.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(VV, GV) {
        var FV;
        this.givenEmote = this.emote;
        const kV = null === GV.PD ? 0 : null !== (FV = (0, vG.b)(GV.PD)) && void 0 !== FV ? FV : 0,
          iV = null === this.emote ? cG(GV.animation) : pG(this.emote);
        VV.setFigure(function(VV) {
          return JSON.stringify(Object.fromEntries(VV.cosmetics))
        }(GV), kV, iV, GV.size)
      }
    }
    class HG {
      constructor(VV, GV) {
        this.open = GV, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = AG(VV), this.layer = document.createElement("div");
        const {
          style: FV
        } = this.layer;
        FV.position = "relative", FV.isolation = "isolate", FV.overflow = "hidden", FV.width = "100%", FV.height = "100%", FV.pointerEvents = "none", VV.appendChild(this.layer)
      }
      show(VV) {
        this.view = VV, this.place()
      }
      resize(VV, GV) {
        this.size = [VV, GV], this.place()
      }
      close() {
        for (const VV of this.figures) VV.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: VV,
          shown: GV,
          emotes: FV
        } = this.view;
        for (const iV of this.figures.splice(VV.length)) iV.close();
        const {
          size: kV
        } = this;
        VV.forEach(((iV, lV) => {
          var fV, KV;
          const yV = function(VV, GV, FV, kV) {
            let [iV, lV] = kV;
            const fV = (VV + .5) * iV / GV,
              KV = Math.min(Math.max(iV / GV, 2 * FV * lV), 2 * Math.max(fV, iV - fV));
            return {
              left: fV - KV / 2,
              width: KV
            }
          }(lV, VV.length, function(VV) {
            let {
              animation: GV,
              size: FV
            } = VV;
            const {
              aimed: kV,
              ready: iV
            } = SG;
            return (cG(GV) === OG.gunAimed ? kV : iV) * FV
          }(iV), kV);
          this.figures[lV] ??= new PG(this.open, this.layer, yV, kV, (() => {
            this.checkDrawn()
          })), this.figures[lV].update(iV, null !== (fV = null === FV || void 0 === FV ? void 0 : FV[lV]) && void 0 !== fV ? fV : null, null !== (KV = GV[lV]) && void 0 !== KV && KV, function(VV, GV) {
            return String(Math.round(1e3 * VV) + GV)
          }(iV.size, lV), yV, kV)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: VV
        } = this;
        var GV;
        VV.figures.every(((GV, FV) => !VV.shown[FV] || this.figures[FV].isDrawn(GV))) && this.drawnView !== VV && (this.drawnView = VV, null === (GV = VV.onDrawn) || void 0 === GV || GV.call(VV))
      }
    }
    const nG = new Uint32Array(5);

    function xG(VV) {
      return wG.g.indexOf(VV)
    }
    class sG {
      constructor(VV, GV) {
        this.preview = VV, this.showView = GV
      }
      show(VV) {
        this.showView(this.preview, VV)
      }
      resize(VV, GV) {
        this.preview.resize(VV, GV)
      }
      close() {
        this.preview.close()
      }
    }
    class NG {
      constructor(VV) {
        this.preview = VV, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = nG, this.tunings = new JG, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, rG.i)(VV, (() => {
          var VV;
          return null !== (VV = this.zoom) && void 0 !== VV ? VV : rG.h
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => VV.canvas,
          captureFrame: GV => WG((() => VV.isClosed ? null : VV.canvas), BV.c, GV),
          isolateHead: () => {
            console.warn(`${tG} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${tG} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${tG} fitOutfit: noa's character preview only`)
          },
          drawAt: GV => {
            VV.drawAt(GV)
          }
        }, this.apply(), this.ready = VV.untilSettled().then((() => {
          if (VV.isStopped) throw new Error(`${tG} the previews stopped before the character drew: ${VV.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(VV, GV) {
        this.cosmetics[VV] = GV, this.apply()
      }
      setArmour(VV) {
        VV.length === this.armour.length && VV.every(((VV, GV) => VV === this.armour[GV])) || (this.armour = VV, this.apply())
      }
      showScene(VV) {
        if (VV !== this.sceneShown && (this.sceneShown = VV, this.preview.setScene(VV ? CG : null), VV)) {
          const {
            alpha: VV,
            beta: GV,
            radius: FV
          } = UG;
          this.preview.setOrbit({
            alpha: VV,
            beta: GV,
            radius: FV
          })
        }
      }
      setParked(VV) {
        this.preview.setParked(VV)
      }
      setStill(VV) {
        this.preview.setStill(VV)
      }
      setNametag(VV) {
        var GV;
        if (this.nametag = VV, null === (GV = this.stopRasteringNametag) || void 0 === GV || GV.call(this), this.stopRasteringNametag = null, null === VV || void 0 === VV || !VV.name) return void this.preview.setNametag("", "null", "null");
        const FV = () => {
          this.preview.setNametag(VV.name, JSON.stringify(VV.nameColour), JSON.stringify(VV.ranks))
        };
        ZG.i.untilLoadedFor(VV.name).then((() => {
          this.nametag !== VV || this.preview.isClosed || (FV(), this.stopRasteringNametag = (0, ZG.h)(FV))
        }))
      }
      playEmote(VV) {
        null === VV || VV !== this.emote ? (this.emote = VV, this.apply()) : this.preview.replay()
      }
      untilDrawn(VV) {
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
      setOrbit(VV) {
        let {
          yaw: GV,
          pitch: FV,
          radius: kV
        } = VV;
        const iV = this.preview.orbit;
        null !== iV && this.preview.setOrbit({
          alpha: GV,
          beta: FV,
          radius: null !== kV && void 0 !== kV ? kV : iV.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(VV) {
        this.zoom = VV;
        const GV = this.preview.orbit;
        null !== VV && null !== GV && this.preview.setOrbit({
          ...GV,
          radius: VV.radius
        })
      }
      resize(VV, GV, FV) {
        this.preview.resize(VV, GV, void 0, FV)
      }
      close() {
        var VV;
        null === (VV = this.stopRasteringNametag) || void 0 === VV || VV.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, pG(this.emote));
        const VV = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        VV !== this.companions && (this.companions = VV, this.preview.setCompanions(VV))
      }
    }

    function zG(VV, GV) {
      let {
        mobType: FV,
        variation: kV,
        animation: iV
      } = GV;
      VV.setMob(xG(FV), null !== kV && void 0 !== kV ? kV : "", 1, cG(iV))
    }

    function bG(VV, GV) {
      let {
        mobType: FV,
        variation: kV,
        metaInfo: iV,
        tamed: lV
      } = GV;
      VV.setPet(xG(FV), kV, iV, lV)
    }
    const hG = {
      player: QV,
      store: VG,
      showcase: GG
    };
    class QG {
      constructor(VV) {
        this.page = VV, this.client = "wasm"
      }
      async openMob(VV) {
        return new sG(await this.open(VV, hV), zG)
      }
      async openPet(VV) {
        return new sG(await this.open(VV, hV), bG)
      }
      openMobLineup(VV) {
        return new HG(VV, ((VV, GV, FV) => this.page.openPreview(hV, VV, GV, FV)))
      }
      async openCharacter(VV, GV) {
        return new NG(await this.open(VV, hG[GV]))
      }
      async open(VV, GV) {
        const [FV, kV] = AG(VV), iV = await this.page.openPreview(GV, FV, kV);
        return qG(VV, iV), iV
      }
    }
  },
  54414: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54420: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
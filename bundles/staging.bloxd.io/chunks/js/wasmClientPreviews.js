export const id = 83;
export const ids = [83];
export const modules = {
  54573: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      g: () => ZF
    });
    var EF = yF(3889);

    function VF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function UF(FF) {
      const LF = FF.particles;
      return {
        opts: {
          texture: LF.texture,
          capacity: LF.capacity,
          minLifeTime: LF.minLifeTime,
          maxLifeTime: LF.maxLifeTime,
          minSize: LF.minSize,
          maxSize: LF.maxSize,
          minEmitPower: LF.minEmitPower,
          maxEmitPower: LF.maxEmitPower,
          emitRate: LF.emitRate,
          gravity: VF(LF.gravity),
          dir1: VF(LF.dir1),
          dir2: VF(LF.dir2),
          colorGradients: LF.colorGradients,
          blendMode: LF.blendMode
        },
        half: [LF.width / 2, LF.height / 2, LF.depth / 2]
      }
    }

    function ZF(FF, LF) {
      const yF = yF => {
        switch (FF.blendMode) {
          case EF.c.OneOne:
            return [yF[0] * LF, yF[1] * LF, yF[2] * LF, yF[3]];
          case EF.c.Multiply:
            return [255 - (255 - yF[0]) * LF, 255 - (255 - yF[1]) * LF, 255 - (255 - yF[2]) * LF, yF[3]];
          default:
            return [yF[0], yF[1], yF[2], yF[3] * LF]
        }
      };
      return {
        ...FF,
        colorGradients: FF.colorGradients.map((FF => ({
          ...FF,
          minColor: yF(FF.minColor),
          ...FF.maxColor && {
            maxColor: yF(FF.maxColor)
          }
        })))
      }
    }
  },
  39353: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      f: () => uF,
      i: () => pF
    });
    var EF = yF(144);
    const VF = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let UF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      ZF = VF;
    new Map, new Map, new Map;

    function pF(FF) {
      var LF;
      return null !== (LF = (0, EF.b)(UF, FF)) && void 0 !== LF ? LF : null
    }

    function uF(FF) {
      var LF;
      return null !== (LF = (0, EF.b)(ZF, FF)) && void 0 !== LF ? LF : null
    }

    function HF(FF, LF) {
      const yF = FF[LF];
      return void 0 === yF || null === ("pet" === LF ? pF(yF) : uF(yF)) ? null : yF
    }
  },
  42168: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => UF
    });
    const EF = new WeakMap;

    function VF(FF, LF) {
      return EF.set(FF, LF), FF
    }

    function UF(FF) {
      var LF;
      return null !== (LF = EF.get(FF)) && void 0 !== LF ? LF : null
    }
  },
  41593: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      g: () => UF
    });
    const EF = 4e5,
      VF = 2;

    function UF(FF, LF, yF) {
      let [UF, ZF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, LF], pF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EF, uF = Math.min(Number.isFinite(yF) && yF > 0 ? yF : 1, VF);
      const HF = Math.max(0, UF, FF) * Math.max(0, ZF, LF) * uF * uF;
      return HF > pF && (uF *= Math.sqrt(pF / HF)), [Math.max(1, Math.floor(Math.max(0, FF) * uF)), Math.max(1, Math.floor(Math.max(0, LF) * uF))]
    }
  },
  54557: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      WasmPreviewHost: () => dL,
      pageBuiltInAnimationPack: () => AF,
      pagePreviews: () => vL,
      previewModule: () => uL
    });
    var EF = yF(3371),
      VF = yF(705);
    const UF = "[bloxd-wasm-client]";

    function ZF(FF) {
      const LF = {
        wasm: "unknown",
        client: String(VF.d)
      };
      try {
        var yF;
        LF.wasm = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.nA()) && void 0 !== yF ? yF : LF.wasm
      } catch {}
      return LF
    }
    async function pF(FF) {
      if (FF.length < 2 || 31 !== FF[0] || 139 !== FF[1]) return FF;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: LF
        } = await yF.e(328).then((() => yF(42769)));
        return LF(FF)
      }
      const LF = new Blob([FF]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(LF).arrayBuffer())
    }

    function uF(FF, LF, EF, VF) {
      Promise.resolve().then((() => yF(41842))).then((yF => {
        let {
          reportDataLoadFailure: UF
        } = yF;
        UF(FF, LF, EF, VF)
      }), (LF => {
        console.warn(`${UF} ${FF} didn't load, and the report couldn't be sent`, EF.error, LF)
      }))
    }
    const HF = [3e4, 12e4, 3e5];
    class NF {
      constructor(FF) {
        this.deps = FF, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((FF => {
          this.resolveSet = FF
        }))
      }
      provide(FF) {
        return this.loading ??= this.load(FF), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(FF) {
        if (null !== this.setBytes) {
          if (FF.b_(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const LF = this.instance,
          yF = ZF(FF),
          EF = await async function(FF, LF) {
            let yF;
            try {
              yF = await FF()
            } catch (EF) {
              return {
                stage: "fetch",
                error: EF
              }
            }
            try {
              return LF(yF) ? null : {
                stage: "decode",
                error: null
              }
            } catch (EF) {
              return {
                stage: "decode",
                error: EF
              }
            }
          }((() => this.deps.fetch()), (yF => {
            if (LF !== this.instance) return this.setBytes = yF, !0;
            const EF = FF.b_(yF);
            return EF && (this.setBytes = yF, this.resolveSet(yF)), EF
          }));
        if (null !== EF && LF === this.instance) {
          if ("fetch" === EF.stage) {
            this.loading = null;
            const yF = HF[this.retries++];
            void 0 !== yF && this.deps.later((() => {
              LF === this.instance && this.provide(FF)
            }), yF)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(EF, yF))
        }
      }
    }
    let rF = null;

    function AF() {
      return rF ??= new NF({
        fetch: async () => pF(await (0, EF.A)(CF(), {
          priority: "low"
        })),
        onFailed: (FF, LF) => {
          uF("builtInAnimations", CF(), FF, LF)
        },
        later: (FF, LF) => {
          setTimeout(FF, LF)
        }
      }), rF
    }

    function CF() {
      return yF(54559)
    }
    var JF = yF(3363),
      GF = yF(1484),
      eF = yF(1669),
      bF = yF(6935);
    const vF = "taken";

    function QF(FF) {
      return `previewDraws${FF}`
    }
    const MF = ", frame not whole";
    class wF {
      constructor(FF, LF) {
        this.id = FF, this.openedAt = LF, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(FF) {
        this.look(FF, "shown")
      }
      held(FF) {
        this.look(FF, "held")
      }
      note() {
        var FF;
        const LF = null === (FF = window.bloxdRenderDebug) || void 0 === FF ? void 0 : FF[QF(this.id)];
        return void 0 === LF || LF === vF ? null : LF
      }
      look(FF, LF) {
        if (this.done) return;
        "shown" === LF ? this.shownAt ??= FF : this.heldAt ??= FF;
        const yF = this.note();
        null === yF || yF.endsWith(MF) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", FF, yF)
      }
      timedOut() {
        var FF;
        const LF = this.note(),
          yF = !(null !== LF && !LF.endsWith(MF)) && null !== this.heldAt,
          EF = yF ? this.heldAt : null !== (FF = this.shownAt) && void 0 !== FF ? FF : this.heldAt;
        this.log(yF ? "held" : "shown", null !== EF && void 0 !== EF ? EF : this.openedAt, null !== LF && void 0 !== LF ? LF : "no renderer note in 5 s")
      }
      log(FF, LF, yF) {
        this.stop();
        const EF = window.bloxdRenderDebug;
        void 0 !== EF && (EF[QF(this.id)] = vF), (0, eF.i)("preview", `${FF} ${this.id} after ${Math.round(LF-this.openedAt)} ms: ${yF}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var FF;
        this.stop(), null === (FF = window.bloxdRenderDebug) || void 0 === FF || delete FF[QF(this.id)]
      }
    }
    var aF = yF(967),
      RF = yF(965),
      qF = yF(2484),
      gF = yF(7751),
      fF = yF(41748),
      tF = yF(41795),
      XF = yF(44296),
      kF = (yF(41885), yF(41591));
    var PF = yF(41968),
      nF = yF(41974),
      IF = yF(41982),
      DF = yF(41762),
      WF = yF(44354),
      KF = yF(44361),
      cF = yF(41740),
      mF = yF(44175),
      hF = yF(44221),
      zF = yF(42013),
      BF = yF(44230),
      oF = yF(44226),
      sF = yF(44311),
      SF = yF(41636),
      lF = yF(41559),
      OF = yF(3358),
      jF = yF(41593);
    const YF = "[bloxd-previews]",
      xF = "their module trapped elsewhere",
      TF = "it has no renderer build",
      iF = 0,
      dF = 1,
      FL = 2,
      LL = 3,
      yL = 1,
      EL = 2,
      VL = 3,
      UL = 0,
      ZL = 1,
      pL = 2;

    function uL(FF) {
      const LF = FF,
        yF = (0, fF.sb)(FF),
        EF = (0, fF.H)(FF);
      return null !== yF && null !== EF && "function" === typeof LF.U_ && "function" === typeof LF.r_ && "function" === typeof LF.e_ && "function" === typeof LF.v_ ? LF : null
    }

    function HL() {
      return yF(54565)
    }
    async function NL(FF, LF, EF) {
      var VF;
      let UF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === FF && (0, cF.D)();
      const pF = await (0, cF.Z)();
      if (null === pF || (0, fF.L)(pF) || (0, cF.c)()) return;
      const uF = "webgpu" === pF.backend;
      if (!uF && "lost" !== FF) return;
      const HF = uF && (0, RF.o)(pF.adapter, null !== EF && void 0 !== EF ? EF : null, "lost" === FF, UF),
        NF = null !== (VF = "lost" === FF ? (0, tF.i)((0, JF.N)() ? (0, fF.sb)((0, JF.z)()) : null) : void 0) && void 0 !== VF ? VF : LF,
        rF = uF ? (0, fF.Lb)(FF, void 0, (0, tF.b)(NF)) : (0, qF.j)() ? null : qF.e;
      if (null === rF) {
        (0, cF.w)();
        try {
          await async function(FF, LF, EF, VF, UF) {
            let {
              restoreLost: pF,
              adapterRemembered: uF
            } = UF;
            const HF = (0, JF.N)(),
              {
                flushCrashReports: NF,
                reportRenderReload: rF
              } = await Promise.resolve().then((() => yF(41842)));
            rF(FF.backend, VF, ZF(HF ? (0, JF.z)() : null), {
              from: "home",
              cause: LF,
              restoreLost: pF,
              adapterRemembered: uF,
              hiddenRestores: oF.d.restored,
              ...rL(FF, LF, EF)
            }), await NF(hF.c)
          }(pF, FF, NF, null !== EF && void 0 !== EF ? EF : "start_failed" === FF ? 0 : 1, {
            restoreLost: UF,
            adapterRemembered: HF
          })
        } catch (CF) {
          console.warn(`${YF} ${pF.backend} failed at home (${FF}), and its report couldn't be sent`, CF)
        }(0, hF.i)()
      } else {
        var AF;
        const LF = rL(pF, FF, NF),
          EF = `${uF?"WebGPU":"WebGL"} failed at home (${FF}${void 0===LF.error?"":`: ${LF.error instanceof Error?LF.error.message:(0,lF.i)(LF.error)}`}) and ${rF}`;
        console.warn(`${YF} ${EF}: the previews stop`, null !== (AF = LF.error) && void 0 !== AF ? AF : ""), (0, cF.x)({
          why: EF,
          webgpu: uF
        });
        try {
          const {
            countRenderLost: EF
          } = await Promise.resolve().then((() => yF(41842)));
          EF(FF, LF.error, LF.context)
        } catch (GF) {
          console.warn(`${YF} ${pF.backend} failed at home (${FF}), and its count couldn't be sent`, GF)
        }
      }
    }

    function rL(FF, LF, yF) {
      let {
        adapter: EF
      } = FF;
      return {
        error: yF,
        context: {
          adapter: EF,
          boundAtMs: "start_failed" === LF ? null : (0, cF.T)(),
          indirectHangs: (0, cF.H)(),
          restoresSkipped: (0, cF.Y)()
        }
      }
    }
    let AL = TF;
    async function CL(FF) {
      if (!(0, JF.N)()) {
        await (null === FF || void 0 === FF ? void 0 : FF("renderer pick", {
          longStep: !0
        }));
        const LF = await (0, cF.Z)();
        if (null === LF) return AL = TF, null;
        if ((0, fF.L)(LF)) return AL = function(FF) {
          return (0, fF.P)(FF) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${FF.missing.join(", ")}`
        }(LF), null;
        const yF = await LF.load();
        if (await (null === FF || void 0 === FF ? void 0 : FF("renderer instantiation", {
            longStep: !0
          })), await (0, mF.b)(yF), !(0, JF.N)()) return AL = `its ${LF.backend} renderer build didn't load`, null
      }
      const LF = uL((0, JF.z)());
      return null === LF && (AL = "its module has no previews"), LF
    }
    class JL {
      constructor(FF, LF, yF, EF, VF, UF) {
        this.page = FF, this.host = LF, this.id = yF, this.canvas = EF, this.size = VF, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const ZF = {
            ...UF.images,
            glbUrl: FF => {
              var LF;
              return null !== (LF = this.models.drawnUrl(FF)) && void 0 !== LF ? LF : UF.images.glbUrl(FF)
            }
          },
          pF = LF => FF.modelFile(LF);
        this.images = new XF.e(ZF, (FF => {
          console.warn(`${YF} image ${FF.key.kind}:${FF.key.index}:${FF.key.word} failed`, FF.error)
        }), {
          fetchFile: pF,
          fetchImage: LF => FF.imageFile(LF)
        }), FF.startModels(), this.models = new PF.f(UF.files, ((LF, yF) => FF.buildModel(LF, yF)), (FF => {
          console.warn(`${YF} model file ${FF.file} (${FF.url}) failed`, FF.error)
        }), {
          fetchFile: pF,
          onWritten: (FF, LF) => {
            this.images.glbWritten(FF, LF)
          },
          onTaken: (FF, LF) => {
            this.images.glbTaken(FF, LF)
          }
        }), this.write = (FF, LF, yF) => {
          if (this.closed) return !0;
          if (FF === PF.b) {
            const FF = new DataView(yF.buffer, yF.byteOffset, IF.b),
              EF = FF.getUint32(0, !0),
              VF = FF.getUint32(IF.f, !0),
              UF = this.page.hostCall(pL, (() => this.host.HLF(this.id, EF, LF, yF.subarray(IF.b))));
            return this.outcomes.push([VF, UF]), !0
          }
          return FF === XF.d && (this.page.hostCall(void 0, (() => {
            this.host.rLF(this.id, yF)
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
      resize(FF, LF, yF, EF) {
        if (this.closed) return;
        this.shownAt = [FF, LF, yF, EF];
        const VF = this.drawScale,
          [UF, ZF] = null === VF ? (0, jF.g)(FF, LF, this.page.dpr(), yF, EF) : [Math.max(1, Math.floor(FF * VF)), Math.max(1, Math.floor(LF * VF))];
        UF === this.size[0] && ZF === this.size[1] || (this.size = [UF, ZF], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, UF, ZF)
        })), this.changed())
      }
      drawAt(FF) {
        this.drawScale = FF, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(FF, LF, yF, EF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.vLF(this.id, FF, LF, yF, EF))))
      }
      setPet(FF, LF, yF, EF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.wLF(this.id, FF, LF, yF, EF))))
      }
      setPlayer(FF, LF, yF) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.GLF(this.id, FF, LF, yF))))
      }
      setCompanions(FF) {
        var LF;
        let {
          pet: yF,
          aura: EF
        } = FF;
        if (this.closed) return;
        const VF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.model) && void 0 !== LF ? LF : -1,
          UF = new Float64Array(yF ? [yF.scale, ...yF.offset, yF.yawOffset, yF.bobAmplitude, yF.bobHz] : []),
          ZF = new Float64Array(EF ? [...EF.offset, ...EF.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var FF, LF;
          this.host.JLF(this.id, VF, UF, null !== (FF = null === yF || void 0 === yF ? void 0 : yF.flyClip) && void 0 !== FF ? FF : "", null !== (LF = null === EF || void 0 === EF ? void 0 : EF.opts) && void 0 !== LF ? LF : "", ZF)
        }))
      }
      setScene(FF) {
        if (this.closed) return;
        const LF = new Float64Array(FF ? [FF.scale, ...FF.offset, FF.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var yF;
          this.host.aLF(this.id, null !== (yF = null === FF || void 0 === FF ? void 0 : FF.model) && void 0 !== yF ? yF : -1, LF)
        }))
      }
      turn(FF) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, FF)
        })))
      }
      setNametag(FF, LF, yF) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.QLF(this.id, FF, LF, yF)
        })))
      }
      setFigure(FF, LF, yF, EF) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.eLF(this.id, FF, LF, yF, EF))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const FF = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === FF || FF.length < 3 ? null : {
          alpha: FF[0],
          beta: FF[1],
          radius: FF[2]
        }
      }
      setOrbit(FF) {
        let {
          alpha: LF,
          beta: yF,
          radius: EF
        } = FF;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.MLF(this.id, LF, yF, EF)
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
      setParked(FF) {
        this.closed || FF === this.parked || (this.parked = FF, FF ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(FF) {
        this.closed || FF === this.still || (this.still = FF, FF || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((FF => {
          this.settled.push(FF)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((FF => {
          this.shownWaits.push(FF), this.page.wake()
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, WF.g)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, kF.k)(), this.page.wake()
      }
      endRestage() {
        var FF;
        this.restaging = !1, null === (FF = this.restageHold) || void 0 === FF || FF.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [FF, LF] of this.outcomes) {
          const yF = LF === UL ? [] : [LF === ZL ? FF : (FF | PF.e) >>> 0];
          this.models.taken(FF, yF)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(FF) {
        let LF = !1;
        if (FF) {
          const FF = this.host.gLF(this.id);
          for (const LF of FF) this.models.request(LF);
          const yF = this.host.qLF(this.id);
          yF.length > 0 && this.images.onEvent(yF), LF = FF.length > 0 || yF.length > 0
        }
        this.changedSinceFrame = !1;
        const yF = LF || this.loading;
        this.quiet = yF ? 0 : this.quiet + 1;
        const EF = performance.now(),
          VF = null === this.collectedAt ? 0 : Math.min(Math.max(EF - this.collectedAt, 0), 100);
        if (this.collectedAt = EF, yF) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var UF;
          this.shownWhole = !0, this.unshownMs = 0, null === (UF = this.debugWatch) || void 0 === UF || UF.shown(EF)
        } else {
          var ZF;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += VF, this.unshownMs >= 1e4) null === (ZF = this.debugWatch) || void 0 === ZF || ZF.held(EF)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(FF) {
        var LF;
        this.page.hostCall(void 0, (() => {
          const LF = this.host.close(this.id);
          LF.length > 0 && this.images.onEvent(LF), this.page.isTrapped || FF.e_(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (LF = this.debugWatch) || void 0 === LF || LF.close()
      }
      resolveSettled() {
        this.settled = GL(this.settled)
      }
      resolveShown() {
        this.shownWaits = GL(this.shownWaits)
      }
    }

    function GL(FF) {
      for (const LF of FF) LF();
      return []
    }
    class eL {
      constructor(FF) {
        this.deps = FF, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = TF, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: FF => {
            this.modelsFailed(FF)
          },
          onWorkerLost: FF => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${YF} a model worker was lost: ${FF}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.QC = {
          setShaderPack: (FF, LF, yF, EF, VF) => this.takeShaderPack((UF => UF.BFF(FF, LF, yF, EF, VF))),
          setShaderPackPreset: (FF, LF) => this.takeShaderPack((yF => yF.zD(FF, LF)))
        }, this.frame = FF => {
          this.frameId = null;
          const LF = this.host;
          if (!(null === LF || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(FF)) try {
              this.drawFrame(LF, FF)
            } catch (yF) {
              if (!this.stopIfTrapped(yF) && (this.stop(`their frame threw: ${(0,lF.i)(yF)}`), (0, fF.S)(yF))) return void this.deps.onRenderFailed("frames_refused", yF);
              console.warn(`${YF} the previews stopped: their frame threw`, yF)
            } else this.startFrames()
        }, FF.pack.onChange((() => {
          this.packChanged()
        })), FF.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const FF of this.previews.values()) FF.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const FF of this.previews.values()) FF.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var FF, LF;
        return null !== (FF = null === (LF = this.host) || void 0 === LF ? void 0 : LF.attached()) && void 0 !== FF && FF
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((FF, LF) => FF + LF), 0) / this.costs.length
      }
      async bindSession(FF, LF, yF) {
        const EF = this.binding,
          VF = this.sessionEnds;
        try {
          const UF = this.hostOf(FF);
          if (!UF.NLF()) {
            const LF = (0, BF.e)().sampleCount,
              ZF = await yF(LF);
            if (this.sessionEnds !== VF) return this.keepRendererOfEndedSession(FF, UF, ZF, LF, EF), LF;
            if (!UF.hFF(ZF)) throw new Error("the page has a renderer already");
            (0, cF.A)(performance.now()), this.samples = LF, (0, sF.k)((0, fF.H)(FF))
          }
          if (!UF.attach(LF)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === EF && this.endBinding()
        }
      }
      keepRendererOfEndedSession(FF, LF, yF, EF, VF) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== VF) try {
          yF.free()
        } catch (UF) {
          console.warn(`${YF} an ended session's renderer didn't free`, UF)
        } else LF.hFF(yF) && ((0, cF.A)(performance.now()), this.samples = EF, (0, sF.k)(this.registryOf(FF)))
      }
      async beginSession() {
        var FF;
        let LF = () => {};
        const yF = new Promise((FF => {
          LF = FF
        }));
        this.binding = {
          done: yF,
          release: LF
        }, await (null === (FF = this.opening) || void 0 === FF ? void 0 : FF.catch((() => null)));
        const EF = this.pageCanvas;
        return this.pageCanvas = null, EF
      }
      endSession(FF) {
        var LF, yF;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = FF, this.endBinding(), FF) {
          try {
            var EF;
            null === (EF = this.host) || void 0 === EF || EF.detach()
          } catch (VF) {
            return void console.warn(`${YF} the session's core kept the page's renderer`, VF)
          }!0 === (null === (LF = this.host) || void 0 === LF ? void 0 : LF.attached()) && console.warn(`${YF} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (yF = this.host) || void 0 === yF ? void 0 : yF.NLF()) && (0, sF.k)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(FF) {
        return this.idleListeners.add(FF), this.noteIdle(), () => {
          this.idleListeners.delete(FF)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const FF = [...this.idleListeners];
        this.idleListeners.clear();
        for (const yF of FF) try {
          yF()
        } catch (LF) {
          console.warn(`${YF} a wait for the previews to close threw`, LF)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const FF = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, sF.k)(null);
        try {
          null === FF || void 0 === FF || FF.free()
        } catch (LF) {
          console.warn(`${YF} the previews' host didn't free as the core recycled`, LF)
        }
        return !0
      }
      endBinding() {
        var FF;
        null === (FF = this.binding) || void 0 === FF || FF.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(FF, LF, yF, EF) {
        const VF = await this.renderingHost(),
          UF = this.module;
        if (null === VF || null === UF) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(VF), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(UF)
        }));
        const ZF = this.nextId++,
          pF = this.deps.createCanvas(),
          [uF, HF] = (0, jF.g)(LF, yF, this.deps.dpr(), EF);
        pF.width = uF, pF.height = HF;
        const NF = !!(0, eF.o)("preview") && ((0, bF.g)().previewNotes = "1", !0);
        if (!this.guarded((() => (UF.r_(ZF, pF), VF.open(ZF, uF, HF, FF))))) throw this.hostCall(void 0, (() => {
          UF.e_(ZF)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const rF = new JL(this, VF, ZF, pF, [uF, HF], this.deps);
        return NF && (rF.debugWatch = function(FF, LF, yF, EF, VF) {
          return VF.catch((() => null)).then((VF => {
            (0, eF.i)("preview", function(FF, LF, yF, EF, VF) {
              const UF = null === VF ? "unknown" : function(FF) {
                  return !0 === FF ? "on" : !1 === FF ? "off" : "default"
                }(VF.lifeformFold),
                ZF = null === VF ? "unknown" : !0 === VF.iosWebKit15 ? "yes" : "no";
              return `open ${FF} framing ${LF} ${yF[0]}x${yF[1]} backend ${null!==EF&&void 0!==EF?EF:"none"} lifeformFold ${UF} iosWebKit15 ${ZF}`
            }(FF, LF, yF, EF, VF))
          })), new wF(FF, performance.now())
        }(ZF, FF, [uF, HF], (0, cF.N)(), this.deps.openExtras())), this.previews.set(ZF, rF), this.startFrames(), rF
      }
      prefetch(FF) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(FF) : Promise.resolve(this.module)).then((async LF => {
          null !== LF && (await (null === FF || void 0 === FF ? void 0 : FF("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(FF) {
        return this.prefetchedOr(FF, this.deps.fetchModel)
      }
      imageFile(FF) {
        return this.prefetchedOr(FF, EF.A)
      }
      prefetchedOr(FF, LF) {
        const yF = this.prefetchedFiles.get(FF);
        return void 0 === yF ? LF(FF) : yF.catch((() => LF(FF)))
      }
      async prefetchPlayerFiles() {
        const FF = this.deps.playerFile().then((FF => this.deps.files.url(FF))),
          LF = await Promise.all([FF, this.deps.images.lifeformAtlasUrl(WF.c)]).catch((() => null));
        if (null === LF) return;
        const [yF, EF] = LF, VF = (FF, LF) => {
          if (null === FF) return;
          const yF = LF(FF);
          this.prefetchedFiles.set(FF, yF), yF.catch((() => {
            this.prefetchedFiles.delete(FF)
          }))
        };
        VF(yF, (FF => this.modelFile(FF))), VF(EF, (FF => this.imageFile(FF)))
      }
      loadModule(FF) {
        return this.moduleLoad ??= this.deps.loadModule(FF).then((FF => (null === FF && (this.moduleLoad = null), FF)), (FF => {
          throw this.moduleLoad = null, FF
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((FF => {
          throw this.animationTable = null, FF
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((FF => (this.modelsFailed(FF), () => new Promise((() => {})))))
      }
      buildModel(FF, LF) {
        return this.startModels(), this.models.then((yF => yF(FF, LF))).then((FF => this.unavailable ? new Promise((() => {})) : FF))
      }
      restartModelsIfFailed() {
        const FF = [...this.previews.values()].some((FF => !FF.idleParked));
        !this.unavailable || this.modelsRestarted || FF || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(FF) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${YF} the model workers didn't start: models won't draw in the previews`, FF))
      }
      called(FF) {
        return 0 !== FF && this.logError(FF, 0), FF
      }
      closePreview(FF) {
        this.previews.delete(FF.id), null !== this.module && FF.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const FF = this.host;
        if (null === FF || this.stopped) return;
        let LF;
        try {
          LF = this.guarded((() => FF.ULF(this.deps.now())))
        } catch {
          return
        }
        LF >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(LF) + 1))
      }
      hostOf(FF) {
        if (null !== this.module && this.module !== FF) throw new Error("a second renderer module on one page");
        return this.module = FF, null === this.host && (this.host = this.guarded((() => new FF.U_)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: FF
        } = this;
        null !== FF && this.outsideCall("the game's start or end", (() => {
          FF.bLF(this.deps.game.inGame())
        }))
      }
      takeShaderPack(FF) {
        return this.shaderPackCall = FF, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: FF,
          shaderPackCall: LF
        } = this;
        null !== FF && null !== LF && (this.outsideCall("the shader pack's hand-over", (() => {
          LF(FF) || console.warn(`${YF} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(FF, LF) {
        try {
          this.hostCall(void 0, LF)
        } catch (yF) {
          this.stop(`${FF} threw: ${(0,lF.i)(yF)}`), console.warn(`${YF} the previews stopped: ${FF} threw`, yF)
        }
      }
      async loadAnimations(FF) {
        const LF = ZF(null),
          yF = this.module;
        try {
          LF.wasm = null === yF ? LF.wasm : this.hostCall(LF.wasm, (() => yF.nA()))
        } catch {}
        let EF, VF;
        try {
          EF = await this.fetchAnimationTable()
        } catch (UF) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: UF
          }, LF)
        }
        if (!this.settleIfTrapped()) {
          try {
            VF = FF.ALF(EF)
          } catch (UF) {
            if (this.stopIfTrapped(UF)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: UF
            }, LF)
          }
          VF || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, LF)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = xF, null;
        const FF = this.host;
        return null !== FF && this.guarded((() => FF.NLF())) ? FF : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var FF;
        const LF = null !== (FF = this.module) && void 0 !== FF ? FF : await this.loadModule();
        if (null === LF) return this.noHostWhy = AL, null;
        const yF = this.hostOf(LF),
          EF = () => this.guarded((() => yF.NLF()));
        if (EF()) return yF;
        const VF = (0, cF.P)();
        if (null !== VF || (0, cF.c)()) return this.noHostWhy = null !== VF ? `its renderer was lost at home: ${VF.why}` : "it is reloading", null;
        const UF = this.deps.createCanvas();
        UF.width = 1, UF.height = 1;
        const ZF = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = xF, null;
        const pF = (0, BF.e)().sampleCount;
        let uF;
        try {
          uF = await (0, fF.U)(LF, "previewRenderer", UF, pF, SF.c, ZF)
        } catch (HF) {
          throw HF instanceof DF.c ? this.stopForTrap(HF) : (0, fF.T)(HF) && await this.deps.onRenderFailed("start_failed", HF), HF
        }
        return this.guarded((() => yF.hFF(uF))) ? ((0, cF.A)(performance.now()), this.samples = pF, this.pageCanvas = UF, (0, sF.k)(this.registryOf(LF)), yF) : EF() ? yF : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const FF of this.previews.values())
          if (!FF.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(FF, LF) {
        for (const pF of this.previews.values()) pF.feed();
        if (this.stopped) return;
        this.module.v_(this.deps.heldLow()), oF.d.beforeFrame(this.module, LF, "home");
        const yF = this.deps.now(),
          EF = FF.frame(LF),
          VF = this.deps.now() - yF + FF.VLF();
        this.costs.push(VF), this.costs.length > 120 && this.costs.shift();
        const UF = 0 !== (256 & EF),
          ZF = 255 & EF;
        this.lastFrameDrew = 0 !== (512 & EF), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & EF);
        for (const pF of this.previews.values()) {
          if (this.stopped) return;
          pF.collect(UF)
        }
        if (!this.stopped) {
          if (0 !== (512 & EF) && this.deps.onDrew(VF), UF) {
            const LF = FF.RLF();
            for (let FF = 0; FF + 1 < LF.length; FF += 2) LF[FF] === gF.Y.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(LF[FF], LF[FF + 1])
          }
          if (ZF === yL) {
            const LF = FF.uLF(),
              yF = LF[2] === gF.zd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${yF})`), void this.deps.onRenderFailed(yF, void 0, LF[1], LF[2] === gF.zd.RESTORE_LOST)
          }
          if (ZF === EL) return this.stop(`renderer error ${FF.ZLF()} (detail ${FF.pLF()})`), void this.deps.onFatal(FF.ZLF(), FF.pLF());
          if (ZF === VL) return this.stop("the page's renderer went with its session"), void console.warn(`${YF} the previews stopped: the page's renderer went with its session`);
          (0, aF.e)(LF), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? xF : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, cF.c)() && null === (0, cF.P)()
      }
      get isTrapped() {
        return null !== this.module && ((0, DF.k)(this.module) || "failed" === (0, JF.x)())
      }
      hostCall(FF, LF) {
        if (this.settleIfTrapped()) return FF;
        try {
          return LF()
        } catch (yF) {
          if (this.stopIfTrapped(yF)) return FF;
          throw yF
        }
      }
      guarded(FF) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return FF()
        } catch (LF) {
          throw this.stopIfTrapped(LF), LF
        }
      }
      registryOf(FF) {
        return {
          N_: (LF, yF) => {
            this.hostCall(void 0, (() => {
              FF.N_(LF, yF)
            }))
          },
          J_: LF => {
            this.hostCall(void 0, (() => {
              FF.J_(LF)
            }))
          },
          ...void 0 === FF.A_ ? {} : {
            A_: (LF, yF) => {
              this.hostCall(void 0, (() => {
                var EF;
                null === (EF = FF.A_) || void 0 === EF || EF.call(FF, LF, yF)
              }))
            }
          },
          ...void 0 === FF.p_ ? {} : {
            p_: LF => {
              this.hostCall(void 0, (() => {
                var yF;
                null === (yF = FF.p_) || void 0 === yF || yF.call(FF, LF)
              }))
            }
          },
          ...void 0 === FF.XLF ? {} : {
            XLF: (LF, yF, EF, VF) => {
              this.hostCall(void 0, (() => {
                var UF;
                null === (UF = FF.XLF) || void 0 === UF || UF.call(FF, LF, yF, EF, VF)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(xF), (0, sF.k)(null)), !0)
      }
      stopIfTrapped(FF) {
        return !(null === this.module || !(0, DF.o)(this.module, FF)) && (this.stopForTrap(FF), !0)
      }
      stopForTrap(FF) {
        this.stop(`their module trapped: ${(0,lF.i)(FF)}`), (0, sF.k)(null), (0, OF.e)("previews", FF)
      }
      stop(FF) {
        this.stopped = !0, this.stopCause ??= FF;
        for (const LF of this.previews.values()) LF.abandon();
        this.noteIdle()
      }
      logError(FF, LF) {
        const yF = `${FF}:${LF}`;
        this.loggedErrors.has(yF) || (this.loggedErrors.add(yF), console.warn(`${YF} error ${FF} (detail ${LF})`))
      }
    }
    let bL = null;

    function vL() {
      return bL ??= new eL(function() {
        const FF = (0, nF.p)(GF.clientSideServerUrls.staticUrl, {
          packUrl: FF => {
            var LF, yF;
            return null !== (LF = null === (yF = WF.f.current) || void 0 === yF ? void 0 : yF.modelUrl(FF)) && void 0 !== LF ? LF : null
          }
        });
        return {
          loadModule: CL,
          startModels: async FF => {
            const {
              pageModelPool: LF
            } = await yF.e(59).then((() => yF(55444))), {
              pool: EF
            } = LF(FF);
            return (FF, LF) => EF.build(FF, LF)
          },
          fetchAnimations: async () => pF(await (0, EF.A)(HL())),
          playerFile: async () => (await (0, nF.m)()).PLAYER_FILE,
          onAnimationsFailed: (FF, LF) => {
            uF("previewAnimations", HL(), FF, LF)
          },
          provideBuiltInAnimationPack: FF => {
            AF().provide(FF)
          },
          openExtras: cF.J,
          files: FF,
          images: (0, WF.j)((0, XF.m)(FF.url), (() => WF.f.current)),
          pack: WF.f,
          game: KF.c,
          fetchModel: FF => (0, nF.h)(FF),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: FF => requestAnimationFrame(FF),
          cancelFrame: FF => {
            cancelAnimationFrame(FF)
          },
          onRenderFailed: NL,
          onFatal: (FF, LF) => {
            console.error(`${YF} the previews stopped: renderer error ${FF} (detail ${LF})`)
          },
          onDeviceLost: () => {
            (0, cF.N)() === zF.b.webgpu && ((0, tF.f)((0, JF.N)() ? (0, fF.sb)((0, JF.z)()) : null), RF.D.lost(), oF.d.lost((0, JF.N)() ? (0, JF.z)() : null))
          },
          onDrew: FF => {
            RF.D.drew(), (0, kF.n)(FF)
          },
          frameDue: kF.u,
          heldLow: kF.r
        }
      }()), bL
    }
    var QL = yF(691),
      ML = yF(42168);
    const wL = {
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
      aL = "[bloxd-previews]";

    function RL(FF, LF) {
      const {
        canvas: yF
      } = LF;
      yF.style.width = "100%", yF.style.height = "100%", yF.style.display = "block", FF.appendChild(yF)
    }

    function qL(FF) {
      const LF = FF.getBoundingClientRect();
      return [LF.width, LF.height]
    }
    const gL = new WeakSet;

    function fL(FF) {
      const LF = (0, ML.e)(FF),
        yF = null === LF ? -1 : XL(LF);
      return -1 !== yF ? yF : (gL.has(FF) || (gL.add(FF), console.warn(`${aL} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function tL(FF) {
      return null === FF ? -1 : XL(FF)
    }

    function XL(FF) {
      var LF;
      return null !== (LF = wL[FF]) && void 0 !== LF ? LF : -1
    }
    var kL = yF(54573),
      PL = yF(39353),
      nL = yF(45398);
    const IL = function(FF, LF) {
        const yF = nL.COSMETIC_MODEL_KEYS.get(FF);
        if (void 0 === yF) return console.warn(`[bloxd-previews] scene model ${FF} isn't a Player attachment model`), null;
        return {
          model: yF,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: LF
        }
      }("preview_scene", -.35),
      DL = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class WL {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(FF, LF) {
        const yF = void 0 === FF ? null : (0, PL.i)(FF),
          EF = void 0 === LF ? null : (0, PL.f)(LF);
        return yF === this.pet && EF === this.aura || (this.pet = yF, this.aura = EF, this.companions = {
          pet: yF && KL(yF),
          aura: EF && cL(EF)
        }), this.companions
      }
    }

    function KL(FF) {
      var LF;
      const yF = nL.COSMETIC_MODEL_KEYS.get(FF.model);
      if (void 0 === yF) return console.warn(`[bloxd-previews] pet model ${FF.model} isn't a Player attachment model`), null;
      const {
        scale: EF,
        followOffset: VF,
        yawOffset: UF,
        bobAmplitude: ZF,
        bobHz: pF,
        clips: uF
      } = FF;
      return {
        model: yF,
        scale: EF,
        offset: VF,
        yawOffset: UF,
        bobAmplitude: ZF,
        bobHz: pF,
        flyClip: null !== (LF = null === uF || void 0 === uF ? void 0 : uF.fly) && void 0 !== LF ? LF : null
      }
    }

    function cL(FF) {
      const {
        opts: LF,
        half: yF
      } = (0, kL.c)(FF);
      return {
        opts: JSON.stringify(LF),
        offset: FF.offset,
        half: yF
      }
    }
    var mL = yF(5673),
      hL = yF(41704);

    function zL(FF, LF, yF) {
      return new Promise((EF => {
        const VF = setTimeout((() => {
            UF(), EF(null)
          }), yF),
          UF = LF((() => {
            clearTimeout(VF);
            const LF = FF();
            EF(null === LF ? null : function(FF) {
              if (0 === FF.width || 0 === FF.height) return null;
              const LF = document.createElement("canvas");
              LF.width = FF.width, LF.height = FF.height;
              const yF = LF.getContext("2d");
              return yF ? (yF.drawImage(FF, 0, 0), LF) : null
            }(LF))
          }))
      }))
    }
    var BL = yF(6283);
    const oL = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class sL {
      constructor(FF, LF, yF, EF, VF) {
        this.onDrawn = VF, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, FF(yF.width, EF[1], EF).then((FF => {
          if (this.closed) return void FF.close();
          RL(LF, FF);
          const {
            style: yF
          } = FF.canvas;
          yF.position = "absolute", yF.top = "0", yF.visibility = "hidden", this.preview = FF, this.apply()
        })).catch((FF => {
          console.error(`${aL} couldn't open a lineup figure`, FF)
        }))
      }
      isDrawn(FF) {
        return this.loaded && this.given === FF
      }
      update(FF, LF, yF, EF, VF, UF) {
        this.figure = FF, this.emote = LF, this.shown = yF, this.order = EF, this.span = VF, this.lineup = UF, this.apply()
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.preview) || void 0 === FF || FF.close(), this.preview = null
      }
      apply() {
        var FF;
        const {
          preview: LF,
          figure: yF,
          lineup: EF
        } = this;
        if (null === LF || null === yF) return;
        this.given !== yF ? (this.given = yF, this.loaded = !1, this.setFigure(LF, yF), LF.untilSettled().then((() => {
          this.given !== yF || this.closed || LF.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(LF, yF);
        const {
          left: VF,
          width: UF
        } = this.span;
        LF.resize(UF, EF[1], EF);
        const {
          style: ZF
        } = LF.canvas;
        ZF.top = -(null !== (FF = yF.lift) && void 0 !== FF ? FF : 0) * EF[1] + "px", ZF.left = `${VF}px`, ZF.width = `${UF}px`, ZF.zIndex = this.order, ZF.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(FF, LF) {
        var yF;
        this.givenEmote = this.emote;
        const EF = null === LF.xI ? 0 : null !== (yF = (0, BL.e)(LF.xI)) && void 0 !== yF ? yF : 0,
          VF = null === this.emote ? fL(LF.animation) : tL(this.emote);
        FF.setFigure(function(FF) {
          return JSON.stringify(Object.fromEntries(FF.cosmetics))
        }(LF), EF, VF, LF.size)
      }
    }
    class SL {
      constructor(FF, LF) {
        this.open = LF, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = qL(FF), this.layer = document.createElement("div");
        const {
          style: yF
        } = this.layer;
        yF.position = "relative", yF.isolation = "isolate", yF.overflow = "hidden", yF.width = "100%", yF.height = "100%", yF.pointerEvents = "none", FF.appendChild(this.layer)
      }
      show(FF) {
        this.view = FF, this.place()
      }
      resize(FF, LF) {
        this.size = [FF, LF], this.place()
      }
      close() {
        for (const FF of this.figures) FF.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: FF,
          shown: LF,
          emotes: yF
        } = this.view;
        for (const VF of this.figures.splice(FF.length)) VF.close();
        const {
          size: EF
        } = this;
        FF.forEach(((VF, UF) => {
          var ZF, pF;
          const uF = function(FF, LF, yF, EF) {
            let [VF, UF] = EF;
            const ZF = (FF + .5) * VF / LF,
              pF = Math.min(Math.max(VF / LF, 2 * yF * UF), 2 * Math.max(ZF, VF - ZF));
            return {
              left: ZF - pF / 2,
              width: pF
            }
          }(UF, FF.length, function(FF) {
            let {
              animation: LF,
              size: yF
            } = FF;
            const {
              aimed: EF,
              ready: VF
            } = oL;
            return (fL(LF) === wL.gunAimed ? EF : VF) * yF
          }(VF), EF);
          this.figures[UF] ??= new sL(this.open, this.layer, uF, EF, (() => {
            this.checkDrawn()
          })), this.figures[UF].update(VF, null !== (ZF = null === yF || void 0 === yF ? void 0 : yF[UF]) && void 0 !== ZF ? ZF : null, null !== (pF = LF[UF]) && void 0 !== pF && pF, function(FF, LF) {
            return String(Math.round(1e3 * FF) + LF)
          }(VF.size, UF), uF, EF)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: FF
        } = this;
        var LF;
        FF.figures.every(((LF, yF) => !FF.shown[yF] || this.figures[yF].isDrawn(LF))) && this.drawnView !== FF && (this.drawnView = FF, null === (LF = FF.onDrawn) || void 0 === LF || LF.call(FF))
      }
    }
    const lL = new Uint32Array(5);

    function OL(FF) {
      return QL.e.indexOf(FF)
    }
    class jL {
      constructor(FF, LF) {
        this.preview = FF, this.showView = LF
      }
      show(FF) {
        this.showView(this.preview, FF)
      }
      resize(FF, LF) {
        this.preview.resize(FF, LF)
      }
      close() {
        this.preview.close()
      }
    }
    class YL {
      constructor(FF) {
        this.preview = FF, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = lL, this.tunings = new WL, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, mL.k)(FF, (() => {
          var FF;
          return null !== (FF = this.zoom) && void 0 !== FF ? FF : mL.h
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => FF.canvas,
          captureFrame: LF => zL((() => FF.isClosed ? null : FF.canvas), kF.b, LF),
          isolateHead: () => {
            console.warn(`${aL} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${aL} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${aL} fitOutfit: noa's character preview only`)
          },
          drawAt: LF => {
            FF.drawAt(LF)
          }
        }, this.apply(), this.ready = FF.untilSettled().then((() => {
          if (FF.isStopped) throw new Error(`${aL} the previews stopped before the character drew: ${FF.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(FF, LF) {
        this.cosmetics[FF] = LF, this.apply()
      }
      setArmour(FF) {
        FF.length === this.armour.length && FF.every(((FF, LF) => FF === this.armour[LF])) || (this.armour = FF, this.apply())
      }
      showScene(FF) {
        if (FF !== this.sceneShown && (this.sceneShown = FF, this.preview.setScene(FF ? IL : null), FF)) {
          const {
            alpha: FF,
            beta: LF,
            radius: yF
          } = DL;
          this.preview.setOrbit({
            alpha: FF,
            beta: LF,
            radius: yF
          })
        }
      }
      setParked(FF) {
        this.preview.setParked(FF)
      }
      setStill(FF) {
        this.preview.setStill(FF)
      }
      setNametag(FF) {
        var LF;
        if (this.nametag = FF, null === (LF = this.stopRasteringNametag) || void 0 === LF || LF.call(this), this.stopRasteringNametag = null, null === FF || void 0 === FF || !FF.name) return void this.preview.setNametag("", "null", "null");
        const yF = () => {
          this.preview.setNametag(FF.name, JSON.stringify(FF.nameColour), JSON.stringify(FF.ranks))
        };
        hL.m.untilLoadedFor(FF.name).then((() => {
          this.nametag !== FF || this.preview.isClosed || (yF(), this.stopRasteringNametag = (0, hL.i)(yF))
        }))
      }
      playEmote(FF) {
        null === FF || FF !== this.emote ? (this.emote = FF, this.apply()) : this.preview.replay()
      }
      untilDrawn(FF) {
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
      setOrbit(FF) {
        let {
          yaw: LF,
          pitch: yF,
          radius: EF
        } = FF;
        const VF = this.preview.orbit;
        null !== VF && this.preview.setOrbit({
          alpha: LF,
          beta: yF,
          radius: null !== EF && void 0 !== EF ? EF : VF.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(FF) {
        this.zoom = FF;
        const LF = this.preview.orbit;
        null !== FF && null !== LF && this.preview.setOrbit({
          ...LF,
          radius: FF.radius
        })
      }
      resize(FF, LF, yF) {
        this.preview.resize(FF, LF, void 0, yF)
      }
      close() {
        var FF;
        null === (FF = this.stopRasteringNametag) || void 0 === FF || FF.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, tL(this.emote));
        const FF = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        FF !== this.companions && (this.companions = FF, this.preview.setCompanions(FF))
      }
    }

    function xL(FF, LF) {
      let {
        mobType: yF,
        variation: EF,
        animation: VF
      } = LF;
      FF.setMob(OL(yF), null !== EF && void 0 !== EF ? EF : "", 1, fL(VF))
    }

    function TL(FF, LF) {
      let {
        mobType: yF,
        variation: EF,
        metaInfo: VF,
        tamed: UF
      } = LF;
      FF.setPet(OL(yF), EF, VF, UF)
    }
    const iL = {
      player: dF,
      store: FL,
      showcase: LL
    };
    class dL {
      constructor(FF) {
        this.page = FF, this.client = "wasm"
      }
      async openMob(FF) {
        return new jL(await this.open(FF, iF), xL)
      }
      async openPet(FF) {
        return new jL(await this.open(FF, iF), TL)
      }
      openMobLineup(FF) {
        return new SL(FF, ((FF, LF, yF) => this.page.openPreview(iF, FF, LF, yF)))
      }
      async openCharacter(FF, LF) {
        return new YL(await this.open(FF, iL[LF]))
      }
      async open(FF, LF) {
        const [yF, EF] = qL(FF), VF = await this.page.openPreview(LF, yF, EF);
        return RL(FF, VF), VF
      }
    }
  },
  54559: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54565: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
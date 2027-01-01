export const id = 85;
export const ids = [85, 365];
export const modules = {
  55314: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      f: () => gC
    });
    var IC = zC(4830);

    function wC(CC) {
      return void 0 === CC ? void 0 : [CC[0], CC[1], CC[2]]
    }

    function cC(CC) {
      const FC = CC.particles;
      return {
        opts: {
          texture: FC.texture,
          capacity: FC.capacity,
          minLifeTime: FC.minLifeTime,
          maxLifeTime: FC.maxLifeTime,
          minSize: FC.minSize,
          maxSize: FC.maxSize,
          minEmitPower: FC.minEmitPower,
          maxEmitPower: FC.maxEmitPower,
          emitRate: FC.emitRate,
          gravity: wC(FC.gravity),
          dir1: wC(FC.dir1),
          dir2: wC(FC.dir2),
          colorGradients: FC.colorGradients,
          blendMode: FC.blendMode
        },
        half: [FC.width / 2, FC.height / 2, FC.depth / 2]
      }
    }

    function gC(CC, FC) {
      const zC = zC => {
        switch (CC.blendMode) {
          case IC.e.OneOne:
            return [zC[0] * FC, zC[1] * FC, zC[2] * FC, zC[3]];
          case IC.e.Multiply:
            return [255 - (255 - zC[0]) * FC, 255 - (255 - zC[1]) * FC, 255 - (255 - zC[2]) * FC, zC[3]];
          default:
            return [zC[0], zC[1], zC[2], zC[3] * FC]
        }
      };
      return {
        ...CC,
        colorGradients: CC.colorGradients.map((CC => ({
          ...CC,
          minColor: zC(CC.minColor),
          ...CC.maxColor && {
            maxColor: zC(CC.maxColor)
          }
        })))
      }
    }
  },
  40106: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      i: () => kC,
      j: () => yC
    });
    var IC = zC(156);
    const wC = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let cC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gC = wC;
    new Map, new Map, new Map;

    function yC(CC) {
      var FC;
      return null !== (FC = (0, IC.b)(cC, CC)) && void 0 !== FC ? FC : null
    }

    function kC(CC) {
      var FC;
      return null !== (FC = (0, IC.b)(gC, CC)) && void 0 !== FC ? FC : null
    }

    function GC(CC, FC) {
      const zC = CC[FC];
      return void 0 === zC || null === ("pet" === FC ? yC(zC) : kC(zC)) ? null : zC
    }
  },
  42922: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      g: () => cC
    });
    const IC = new WeakMap;

    function wC(CC, FC) {
      return IC.set(CC, FC), CC
    }

    function cC(CC) {
      var FC;
      return null !== (FC = IC.get(CC)) && void 0 !== FC ? FC : null
    }
  },
  42316: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      d: () => wC,
      f: () => gC
    });
    const IC = 4e5,
      wC = 16e5,
      cC = 2;

    function gC(CC, FC, zC) {
      let [wC, gC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, FC], yC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : IC, kC = Math.min(Number.isFinite(zC) && zC > 0 ? zC : 1, cC);
      const GC = Math.max(0, wC, CC) * Math.max(0, gC, FC) * kC * kC;
      return GC > yC && (kC *= Math.sqrt(yC / GC)), [Math.max(1, Math.floor(Math.max(0, CC) * kC)), Math.max(1, Math.floor(Math.max(0, FC) * kC))]
    }
  },
  55298: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      fetchAndDecode: () => yC,
      gunzipped: () => gC,
      moduleBuild: () => cC,
      reportDataLoadFailureLater: () => kC
    });
    var IC = zC(474);
    const wC = "[bloxd-wasm-client]";

    function cC(CC) {
      const FC = {
        wasm: "unknown",
        client: String(IC.e)
      };
      try {
        var zC;
        FC.wasm = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.pM()) && void 0 !== zC ? zC : FC.wasm
      } catch {}
      return FC
    }
    async function gC(CC) {
      if (CC.length < 2 || 31 !== CC[0] || 139 !== CC[1]) return CC;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: FC
        } = await zC.e(336).then((() => zC(43410)));
        return FC(CC)
      }
      const FC = new Blob([CC]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(FC).arrayBuffer())
    }
    async function yC(CC, FC) {
      let zC;
      try {
        zC = await CC()
      } catch (IC) {
        return {
          stage: "fetch",
          error: IC
        }
      }
      try {
        return FC(zC) ? null : {
          stage: "decode",
          error: null
        }
      } catch (IC) {
        return {
          stage: "decode",
          error: IC
        }
      }
    }

    function kC(CC, FC, IC, cC) {
      Promise.all([zC.e(107), zC.e(311), zC.e(153), zC.e(173)]).then((() => zC(42568))).then((zC => {
        let {
          reportDataLoadFailure: wC
        } = zC;
        wC(CC, FC, IC, cC)
      }), (FC => {
        console.warn(`${wC} ${CC} didn't load, and the report couldn't be sent`, IC.error, FC)
      }))
    }
  },
  55296: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      WasmPreviewHost: () => nz,
      pageBuiltInAnimationPack: () => kC,
      pagePreviews: () => HF,
      previewModule: () => nF
    });
    var IC = zC(4229),
      wC = zC(55298);
    const cC = [3e4, 12e4, 3e5];
    class gC {
      constructor(CC) {
        this.deps = CC, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((CC => {
          this.resolveSet = CC
        }))
      }
      provide(CC) {
        return this.loading ??= this.load(CC), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(CC) {
        if (null !== this.setBytes) {
          if (CC.jK(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const FC = this.instance,
          zC = (0, wC.moduleBuild)(CC),
          IC = await (0, wC.fetchAndDecode)((() => this.deps.fetch()), (zC => {
            if (FC !== this.instance) return this.setBytes = zC, !0;
            const IC = CC.jK(zC);
            return IC && (this.setBytes = zC, this.resolveSet(zC)), IC
          }));
        if (null !== IC && FC === this.instance) {
          if ("fetch" === IC.stage) {
            this.loading = null;
            const zC = cC[this.retries++];
            void 0 !== zC && this.deps.later((() => {
              FC === this.instance && this.provide(CC)
            }), zC)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(IC, zC))
        }
      }
    }
    let yC = null;

    function kC() {
      return yC ??= new gC({
        fetch: async () => (0, wC.gunzipped)(await (0, IC.y)(GC(), {
          priority: "low"
        })),
        onFailed: (CC, FC) => {
          (0, wC.reportDataLoadFailureLater)("builtInAnimations", GC(), CC, FC)
        },
        later: (CC, FC) => {
          setTimeout(CC, FC)
        }
      }), yC
    }

    function GC() {
      return zC(55306)
    }
    var vC = zC(4226),
      pC = zC(1558),
      nC = zC(2370),
      MC = zC(7799);
    const NC = "taken";

    function iC(CC) {
      return `previewDraws${CC}`
    }

    function tC(CC) {
      return !0 === CC ? "on" : !1 === CC ? "off" : "default"
    }

    function JC(CC, FC, zC, IC, wC) {
      const cC = null === wC ? "unknown" : tC(wC.lifeformFold),
        gC = null === wC ? "unknown" : !0 === wC.iosWebKit15 ? "yes" : "no";
      return `open ${CC} framing ${FC} ${zC[0]}x${zC[1]} backend ${null!==IC&&void 0!==IC?IC:"none"} lifeformFold ${cC} iosWebKit15 ${gC}`
    }
    const fC = ", frame not whole";
    class UC {
      constructor(CC, FC) {
        this.id = CC, this.openedAt = FC, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(CC) {
        this.look(CC, "shown")
      }
      held(CC) {
        this.look(CC, "held")
      }
      note() {
        var CC;
        const FC = null === (CC = window.bloxdRenderDebug) || void 0 === CC ? void 0 : CC[iC(this.id)];
        return void 0 === FC || FC === NC ? null : FC
      }
      look(CC, FC) {
        if (this.done) return;
        "shown" === FC ? this.shownAt ??= CC : this.heldAt ??= CC;
        const zC = this.note();
        null === zC || zC.endsWith(fC) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", CC, zC)
      }
      timedOut() {
        var CC;
        const FC = this.note(),
          zC = !(null !== FC && !FC.endsWith(fC)) && null !== this.heldAt,
          IC = zC ? this.heldAt : null !== (CC = this.shownAt) && void 0 !== CC ? CC : this.heldAt;
        this.log(zC ? "held" : "shown", null !== IC && void 0 !== IC ? IC : this.openedAt, null !== FC && void 0 !== FC ? FC : "no renderer note in 5 s")
      }
      log(CC, FC, zC) {
        this.stop();
        const IC = window.bloxdRenderDebug;
        void 0 !== IC && (IC[iC(this.id)] = NC), (0, nC.l)("preview", `${CC} ${this.id} after ${Math.round(FC-this.openedAt)} ms: ${zC}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var CC;
        this.stop(), null === (CC = window.bloxdRenderDebug) || void 0 === CC || delete CC[iC(this.id)]
      }
    }

    function SC(CC, FC, zC, IC, wC) {
      return wC.catch((() => null)).then((wC => {
        (0, nC.l)("preview", JC(CC, FC, zC, IC, wC))
      })), new UC(CC, performance.now())
    }
    var PC = zC(1088),
      WC = zC(7529),
      VC = zC(5648),
      aC = zC(1080),
      HC = zC(2593),
      RC = zC(8707),
      OC = zC(42475),
      bC = zC(42513),
      xC = zC(44957),
      ZC = zC(45049),
      EC = (zC(42606), zC(42308));
    var QC = zC(42709),
      DC = zC(42720),
      uC = zC(42729),
      qC = zC(42489),
      dC = zC(45021),
      hC = zC(45028),
      TC = zC(42471),
      BC = zC(44808),
      XC = zC(44860),
      mC = zC(42776),
      LC = zC(44880),
      lC = zC(44889),
      eC = zC(44873),
      sC = zC(44970),
      jC = zC(42356),
      KC = zC(42282),
      YC = zC(4217),
      rC = zC(42316),
      AC = zC(7085);
    const oC = "[bloxd-previews]",
      CF = "their module trapped elsewhere",
      FF = "it has no renderer build",
      zF = 0,
      IF = 1,
      wF = 2,
      cF = 3,
      gF = 1,
      yF = 2,
      kF = 3,
      GF = 0,
      vF = 1,
      pF = 2;

    function nF(CC) {
      const FC = CC,
        zC = (0, OC.mb)(CC),
        IC = (0, OC.B)(CC);
      return null !== zC && null !== IC && "function" === typeof FC.NK && "function" === typeof FC.bK && "function" === typeof FC.sK && "function" === typeof FC.YK ? FC : null
    }

    function MF() {
      const CC = (0, DC.m)(pC.clientSideServerUrls.staticUrl, {
        packUrl: CC => {
          var FC, zC;
          return null !== (FC = null === (zC = dC.h.current) || void 0 === zC ? void 0 : zC.modelUrl(CC)) && void 0 !== FC ? FC : null
        }
      });
      return {
        loadModule: SF,
        startModels: async CC => {
          const {
            pageModelPool: FC
          } = await zC.e(61).then((() => zC(56192))), {
            pool: IC
          } = FC(CC);
          return (CC, FC) => IC.build(CC, FC)
        },
        fetchAnimations: async () => (0, wC.gunzipped)(await (0, IC.y)(NF())),
        playerFile: async () => (await (0, DC.l)()).PLAYER_FILE,
        onAnimationsFailed: (CC, FC) => {
          (0, wC.reportDataLoadFailureLater)("previewAnimations", NF(), CC, FC)
        },
        provideBuiltInAnimationPack: CC => {
          kC().provide(CC)
        },
        openExtras: TC.O,
        files: CC,
        images: (0, dC.n)((0, xC.o)(CC.url), (() => dC.h.current)),
        pack: dC.h,
        game: hC.d,
        fetchModel: CC => (0, DC.h)(CC),
        createCanvas: () => document.createElement("canvas"),
        dpr: () => window.devicePixelRatio,
        now: () => performance.now(),
        requestFrame: CC => requestAnimationFrame(CC),
        cancelFrame: CC => {
          cancelAnimationFrame(CC)
        },
        onRenderFailed: iF,
        onFatal: (CC, FC) => {
          console.error(`${oC} the previews stopped: renderer error ${CC} (detail ${FC})`)
        },
        onPageCanvas: CC => {
          LC.c.watch(CC, TC.Q)
        },
        onDeviceLost: () => {
          if ((0, TC.Q)() === mC.e.webgpu) {
            const CC = (0, bC.f)((0, vC.L)() ? (0, OC.mb)((0, vC.v)()) : null);
            LC.c.lost(mC.e.webgpu, null === CC || void 0 === CC ? void 0 : CC.message, null === CC || void 0 === CC ? void 0 : CC.reason), aC.G.lost(), eC.c.lost((0, vC.L)() ? (0, vC.v)() : null)
          }
        },
        onDrew: CC => {
          aC.G.drew(), LC.c.drew(), (0, EC.u)(CC)
        },
        frameDue: EC.A,
        heldLow: EC.x
      }
    }

    function NF() {
      return zC(55309)
    }
    async function iF(CC, FC, IC) {
      var wC;
      let cC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === CC && (0, TC.J)();
      const gC = hC.d.inGame(),
        yC = await (0, TC._)();
      if (null === yC || (0, OC.C)(yC) || (0, TC.i)()) return;
      const kC = "webgpu" === yC.backend;
      if (!kC && "lost" !== CC) return;
      const GC = kC && (0, aC.o)(yC.adapter, null !== IC && void 0 !== IC ? IC : null, "lost" === CC, cC),
        pC = null !== (wC = "lost" === CC ? (0, bC.n)((0, vC.L)() ? (0, OC.mb)((0, vC.v)()) : null) : void 0) && void 0 !== wC ? wC : FC,
        nC = kC ? (0, OC.Eb)(CC, void 0, (0, bC.d)(pC)) : (0, HC.i)() ? null : HC.c;
      if (null === nC) {
        (0, TC.B)(), gC && (0, WC.h)();
        try {
          await JF(yC, CC, pC, null !== IC && void 0 !== IC ? IC : "start_failed" === CC ? 0 : 1, {
            from: gC ? "game" : "home",
            restoreLost: cC,
            adapterRemembered: GC
          })
        } catch (NC) {
          console.warn(`${oC} ${yC.backend} failed at home (${CC}), and its report couldn't be sent`, NC)
        }
        await (0, VC.f)(), (0, XC.l)()
      } else {
        var MC;
        const FC = tF(yC, CC, pC),
          IC = `${kC?"WebGPU":"WebGL"} failed at home (${CC}${void 0===FC.error?"":`: ${FC.error instanceof Error?FC.error.message:(0,KC.j)(FC.error)}`}) and ${nC}`;
        console.warn(`${oC} ${IC}: the previews stop`, null !== (MC = FC.error) && void 0 !== MC ? MC : ""), (0, TC.F)({
          why: IC,
          webgpu: kC
        });
        try {
          const {
            countRenderLost: IC
          } = await Promise.resolve().then((() => zC(42568)));
          IC(CC, FC.error, FC.context)
        } catch (iC) {
          console.warn(`${oC} ${yC.backend} failed at home (${CC}), and its count couldn't be sent`, iC)
        }
      }
    }

    function tF(CC, FC, zC) {
      let {
        adapter: IC
      } = CC;
      return {
        error: zC,
        context: {
          adapter: IC,
          boundAtMs: "start_failed" === FC ? null : (0, TC.T)(),
          indirectHangs: (0, TC.K)(),
          restoresSkipped: (0, TC.X)()
        }
      }
    }
    async function JF(CC, FC, IC, cC, gC) {
      let {
        from: yC,
        restoreLost: kC,
        adapterRemembered: GC
      } = gC;
      const pC = (0, vC.L)(),
        {
          flushCrashReports: nC,
          reportRenderReload: MC
        } = await Promise.resolve().then((() => zC(42568)));
      MC(CC.backend, cC, (0, wC.moduleBuild)(pC ? (0, vC.v)() : null), {
        from: yC,
        cause: FC,
        restoreLost: kC,
        adapterRemembered: GC,
        hiddenRestores: eC.c.restored,
        ...tF(CC, FC, IC)
      }), await nC(XC.e)
    }

    function fF(CC) {
      return (0, OC.G)(CC) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${CC.missing.join(", ")}`
    }
    let UF = FF;
    async function SF(CC) {
      if (!(0, vC.L)()) {
        await (null === CC || void 0 === CC ? void 0 : CC("renderer pick", {
          longStep: !0
        }));
        const FC = await (0, TC._)();
        if (null === FC) return UF = FF, null;
        if ((0, OC.C)(FC)) return UF = fF(FC), null;
        const zC = await FC.load();
        if (await (null === CC || void 0 === CC ? void 0 : CC("renderer instantiation", {
            longStep: !0
          })), await (0, BC.c)(zC), !(0, vC.L)()) return UF = `its ${FC.backend} renderer build didn't load`, null
      }
      const FC = nF((0, vC.v)());
      return null === FC && (UF = "its module has no previews"), FC
    }
    class PF {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.page = CC, this.host = FC, this.id = zC, this.canvas = IC, this.size = wC, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const gC = {
            ...cC.images,
            glbUrl: CC => {
              var FC;
              return null !== (FC = this.models.drawnUrl(CC)) && void 0 !== FC ? FC : cC.images.glbUrl(CC)
            }
          },
          yC = FC => CC.modelFile(FC),
          kC = () => {
            this.loadUnseen = !0, this.changed()
          };
        this.images = new xC.g(gC, (CC => {
          console.warn(`${oC} image ${CC.key.kind}:${CC.key.index}:${CC.key.word} failed`, CC.error)
        }), {
          fetchFile: yC,
          fetchImage: FC => CC.imageFile(FC),
          onLateAnswer: kC
        }), CC.startModels(), this.models = new QC.i(cC.files, ((FC, zC) => CC.buildModel(FC, zC)), (CC => {
          console.warn(`${oC} model file ${CC.file} (${CC.url}) failed`, CC.error)
        }), {
          fetchFile: yC,
          onWritten: (CC, FC) => {
            this.images.glbWritten(CC, FC)
          },
          onTaken: (CC, FC) => {
            this.images.glbTaken(CC, FC)
          },
          onLateFile: kC,
          coreRests: !0
        }), this.write = (CC, FC, zC) => {
          if (this.closed) return !0;
          if (CC === QC.b) {
            const CC = new DataView(zC.buffer, zC.byteOffset, uC.e),
              IC = CC.getUint32(0, !0),
              wC = CC.getUint32(uC.i, !0),
              cC = this.page.hostCall(pF, (() => this.host.TCC(this.id, IC, FC, zC.subarray(uC.e))));
            return this.outcomes.push([wC, cC]), !0
          }
          return CC === xC.e && (this.page.hostCall(void 0, (() => {
            this.host.XCC(this.id, zC)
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
      resize(CC, FC, zC, IC) {
        if (this.closed) return;
        this.shownAt = [CC, FC, zC, IC];
        const wC = this.drawScale,
          [cC, gC] = null === wC ? (0, rC.f)(CC, FC, this.page.dpr(), zC, IC) : [Math.max(1, Math.floor(CC * wC)), Math.max(1, Math.floor(FC * wC))];
        cC === this.size[0] && gC === this.size[1] || (this.size = [cC, gC], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, cC, gC)
        })), this.changed())
      }
      drawAt(CC) {
        this.drawScale = CC, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(CC, FC, zC, IC) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.jCC(this.id, CC, FC, zC, IC))))
      }
      setPet(CC, FC, zC, IC) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.rCC(this.id, CC, FC, zC, IC))))
      }
      setPlayer(CC, FC, zC) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.lCC(this.id, CC, FC, zC))))
      }
      setCompanions(CC) {
        var FC;
        let {
          pet: zC,
          aura: IC
        } = CC;
        if (this.closed) return;
        const wC = null !== (FC = null === zC || void 0 === zC ? void 0 : zC.model) && void 0 !== FC ? FC : -1,
          cC = new Float64Array(zC ? [zC.scale, ...zC.offset, zC.yawOffset, zC.bobAmplitude, zC.bobHz] : []),
          gC = new Float64Array(IC ? [...IC.offset, ...IC.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var CC, FC;
          this.host.LCC(this.id, wC, cC, null !== (CC = null === zC || void 0 === zC ? void 0 : zC.flyClip) && void 0 !== CC ? CC : "", null !== (FC = null === IC || void 0 === IC ? void 0 : IC.opts) && void 0 !== FC ? FC : "", gC)
        }))
      }
      setScene(CC) {
        if (this.closed) return;
        const FC = new Float64Array(CC ? [CC.scale, ...CC.offset, CC.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var zC;
          this.host.ACC(this.id, null !== (zC = null === CC || void 0 === CC ? void 0 : CC.model) && void 0 !== zC ? zC : -1, FC)
        }))
      }
      turn(CC) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, CC)
        })))
      }
      setNametag(CC, FC, zC) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.KCC(this.id, CC, FC, zC)
        })))
      }
      setFigure(CC, FC, zC, IC) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.eCC(this.id, CC, FC, zC, IC))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const CC = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === CC || CC.length < 3 ? null : {
          alpha: CC[0],
          beta: CC[1],
          radius: CC[2]
        }
      }
      setOrbit(CC) {
        let {
          alpha: FC,
          beta: zC,
          radius: IC
        } = CC;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.YCC(this.id, FC, zC, IC)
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
      setParked(CC) {
        this.closed || CC === this.parked || (this.parked = CC, CC ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(CC) {
        this.closed || CC === this.still || (this.still = CC, CC || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((CC => {
          this.settled.push(CC)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((CC => {
          this.shownWaits.push(CC), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const CC = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || CC ? "capped" : "whole"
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, dC.k)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, EC.r)(), this.page.wake()
      }
      endRestage() {
        var CC;
        this.restaging = !1, null === (CC = this.restageHold) || void 0 === CC || CC.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [CC, FC] of this.outcomes) {
          const zC = FC === GF ? [] : [FC === vF ? CC : (CC | QC.e) >>> 0];
          this.models.taken(CC, zC)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(CC) {
        let FC = !1;
        if (CC) {
          const CC = this.host.FFC(this.id);
          for (const FC of CC) this.models.request(FC);
          const zC = this.host.CFC(this.id);
          zC.length > 0 && this.images.onEvent(zC), FC = CC.length > 0 || zC.length > 0
        }
        this.changedSinceFrame = !1;
        const zC = FC || this.loading;
        this.quiet = zC ? 0 : this.quiet + 1;
        const IC = performance.now(),
          wC = null === this.collectedAt ? 0 : Math.min(Math.max(IC - this.collectedAt, 0), 100);
        if (this.collectedAt = IC, zC) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var cC;
          this.shownWhole = !0, this.unshownMs = 0, null === (cC = this.debugWatch) || void 0 === cC || cC.shown(IC)
        } else {
          var gC;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += wC, this.unshownMs >= 1e4) null === (gC = this.debugWatch) || void 0 === gC || gC.held(IC)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.models.stop(), this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(CC) {
        var FC;
        this.page.hostCall(void 0, (() => {
          const FC = this.host.close(this.id);
          FC.length > 0 && this.images.onEvent(FC), this.page.isBroken || CC.sK(this.id)
        })), this.images.dispose(), this.models.stop(), this.canvas.remove(), null === (FC = this.debugWatch) || void 0 === FC || FC.close()
      }
      resolveSettled() {
        this.settled = WF(this.settled)
      }
      resolveShown() {
        this.shownWaits = WF(this.shownWaits)
      }
    }

    function WF(CC) {
      for (const FC of CC) FC();
      return []
    }
    class VF {
      constructor(CC) {
        this.deps = CC, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = FF, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: CC => {
            this.modelsFailed(CC)
          },
          onWorkerLost: CC => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${oC} a model worker was lost: ${CC}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.JN = {
          setShaderPack: (CC, FC, zC, IC, wC) => this.takeShaderPack((cC => cC.tCC(CC, FC, zC, IC, wC))),
          setShaderPackPreset: (CC, FC) => this.takeShaderPack((zC => zC.nZ(CC, FC)))
        }, this.frame = CC => {
          this.frameId = null;
          const FC = this.host;
          if (!(null === FC || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(CC)) try {
              this.drawFrame(FC, CC)
            } catch (zC) {
              this.stopIfBroken(zC) || this.stop(`their frame threw: ${(0,KC.j)(zC)}`), console.warn(`${oC} the previews stopped: their frame threw`, zC)
            } else this.startFrames()
        }, CC.pack.onChange((() => {
          this.packChanged()
        })), CC.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const CC of this.previews.values()) CC.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const CC of this.previews.values()) CC.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var CC, FC;
        return null !== (CC = null === (FC = this.host) || void 0 === FC ? void 0 : FC.attached()) && void 0 !== CC && CC
      }
      get pn() {
        return null !== this.frameId
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((CC, FC) => CC + FC), 0) / this.costs.length
      }
      async bindSession(CC, FC, zC) {
        const IC = this.binding,
          wC = this.sessionEnds;
        try {
          const cC = this.hostOf(CC);
          if (!cC.BCC()) {
            const FC = (0, lC.f)().sampleCount,
              gC = await zC(FC);
            if (this.sessionEnds !== wC) return this.keepRendererOfEndedSession(CC, cC, gC, FC, IC), FC;
            if (!cC.NCC(gC)) throw new Error("the page has a renderer already");
            (0, TC.G)(performance.now()), this.samples = FC, (0, AC.g)(FC), (0, sC.k)((0, OC.B)(CC))
          }
          if (!cC.attach(FC)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === IC && this.endBinding()
        }
      }
      keepRendererOfEndedSession(CC, FC, zC, IC, wC) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== wC) try {
          zC.free()
        } catch (cC) {
          console.warn(`${oC} an ended session's renderer didn't free`, cC)
        } else FC.NCC(zC) && ((0, TC.G)(performance.now()), this.samples = IC, (0, AC.g)(IC), (0, sC.k)(this.registryOf(CC)))
      }
      async beginSession() {
        var CC;
        let FC = () => {};
        const zC = new Promise((CC => {
          FC = CC
        }));
        this.binding = {
          done: zC,
          release: FC
        }, await (null === (CC = this.opening) || void 0 === CC ? void 0 : CC.catch((() => null)));
        const IC = this.pageCanvas;
        return this.pageCanvas = null, IC
      }
      endSession(CC) {
        var FC, zC;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = CC, this.endBinding(), CC) {
          try {
            var IC;
            null === (IC = this.host) || void 0 === IC || IC.detach()
          } catch (wC) {
            return void console.warn(`${oC} the session's core kept the page's renderer`, wC)
          }!0 === (null === (FC = this.host) || void 0 === FC ? void 0 : FC.attached()) && console.warn(`${oC} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (zC = this.host) || void 0 === zC ? void 0 : zC.BCC()) && (0, sC.k)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(CC) {
        return this.idleListeners.add(CC), this.noteIdle(), () => {
          this.idleListeners.delete(CC)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const CC = [...this.idleListeners];
        this.idleListeners.clear();
        for (const zC of CC) try {
          zC()
        } catch (FC) {
          console.warn(`${oC} a wait for the previews to close threw`, FC)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const CC = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, sC.k)(null);
        try {
          null === CC || void 0 === CC || CC.free()
        } catch (FC) {
          console.warn(`${oC} the previews' host didn't free as the core recycled`, FC)
        }
        return !0
      }
      endBinding() {
        var CC;
        null === (CC = this.binding) || void 0 === CC || CC.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(CC, FC, zC, IC) {
        const wC = await this.renderingHost(),
          cC = this.module;
        if (null === wC || null === cC) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(wC), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(cC)
        }));
        const gC = this.nextId++,
          yC = this.deps.createCanvas(),
          [kC, GC] = (0, rC.f)(FC, zC, this.deps.dpr(), IC);
        yC.width = kC, yC.height = GC;
        const vC = !!(0, nC.o)("preview") && ((0, MC.f)().previewNotes = "1", !0);
        if (!this.guarded((() => (cC.bK(gC, yC), wC.open(gC, kC, GC, CC))))) throw this.hostCall(void 0, (() => {
          cC.sK(gC)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const pC = new PF(this, wC, gC, yC, [kC, GC], this.deps);
        return vC && (pC.debugWatch = SC(gC, CC, [kC, GC], (0, TC.Q)(), this.deps.openExtras())), this.previews.set(gC, pC), this.startFrames(), pC
      }
      prefetch(CC) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(CC) : Promise.resolve(this.module)).then((async FC => {
          null !== FC && (await (null === CC || void 0 === CC ? void 0 : CC("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(CC) {
        return this.prefetchedOr(CC, this.deps.fetchModel)
      }
      imageFile(CC) {
        return this.prefetchedOr(CC, IC.y)
      }
      prefetchedOr(CC, FC) {
        const zC = this.prefetchedFiles.get(CC);
        return void 0 === zC ? FC(CC) : zC.catch((() => FC(CC)))
      }
      async prefetchPlayerFiles() {
        const CC = this.deps.playerFile().then((CC => this.deps.files.url(CC))),
          FC = await Promise.all([CC, this.deps.images.lifeformAtlasUrl(dC.e)]).catch((() => null));
        if (null === FC) return;
        const [zC, IC] = FC, wC = (CC, FC) => {
          if (null === CC) return;
          const zC = FC(CC);
          this.prefetchedFiles.set(CC, zC), zC.catch((() => {
            this.prefetchedFiles.delete(CC)
          }))
        };
        wC(zC, (CC => this.modelFile(CC))), wC(IC, (CC => this.imageFile(CC)))
      }
      loadModule(CC) {
        return this.moduleLoad ??= this.deps.loadModule(CC).then((CC => (null === CC && (this.moduleLoad = null), CC)), (CC => {
          throw this.moduleLoad = null, CC
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((CC => {
          throw this.animationTable = null, CC
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((CC => (this.modelsFailed(CC), () => new Promise((() => {})))))
      }
      buildModel(CC, FC) {
        return this.startModels(), this.models.then((zC => zC(CC, FC))).then((CC => this.unavailable ? new Promise((() => {})) : CC))
      }
      restartModelsIfFailed() {
        const CC = [...this.previews.values()].some((CC => !CC.idleParked));
        !this.unavailable || this.modelsRestarted || CC || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(CC) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${oC} the model workers didn't start: models won't draw in the previews`, CC))
      }
      called(CC) {
        return 0 !== CC && this.logError(CC, 0), CC
      }
      closePreview(CC) {
        this.previews.delete(CC.id), null !== this.module && CC.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const CC = this.host;
        if (null === CC || this.stopped) return;
        let FC;
        try {
          FC = this.guarded((() => CC.uCC(this.deps.now())))
        } catch {
          return
        }
        FC >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(FC) + 1))
      }
      hostOf(CC) {
        if (null !== this.module && this.module !== CC) throw new Error("a second renderer module on one page");
        return this.module = CC, null === this.host && (this.host = this.guarded((() => new CC.NK)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: CC
        } = this;
        null !== CC && this.outsideCall("the game's start or end", (() => {
          CC.sCC(this.deps.game.inGame())
        }))
      }
      takeShaderPack(CC) {
        return this.shaderPackCall = CC, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: CC,
          shaderPackCall: FC
        } = this;
        null !== CC && null !== FC && (this.outsideCall("the shader pack's hand-over", (() => {
          FC(CC) || console.warn(`${oC} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(CC, FC) {
        try {
          this.hostCall(void 0, FC)
        } catch (zC) {
          this.stop(`${CC} threw: ${(0,KC.j)(zC)}`), console.warn(`${oC} the previews stopped: ${CC} threw`, zC)
        }
      }
      async loadAnimations(CC) {
        const FC = (0, wC.moduleBuild)(null),
          zC = this.module;
        try {
          FC.wasm = null === zC ? FC.wasm : this.hostCall(FC.wasm, (() => zC.pM()))
        } catch {}
        let IC, cC;
        try {
          IC = await this.fetchAnimationTable()
        } catch (gC) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: gC
          }, FC)
        }
        if (!this.settleIfBroken()) {
          try {
            cC = CC.mCC(IC)
          } catch (gC) {
            if (this.stopIfBroken(gC)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: gC
            }, FC)
          }
          cC || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, FC)
        }
      }
      async renderingHost() {
        var CC;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (CC = this.whyStopped) && void 0 !== CC ? CC : CF, null;
        const FC = this.host;
        return null !== FC && this.guarded((() => FC.BCC())) ? FC : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var CC;
        const FC = null !== (CC = this.module) && void 0 !== CC ? CC : await this.loadModule();
        if (null === FC) return this.noHostWhy = UF, null;
        const zC = this.hostOf(FC),
          IC = () => this.guarded((() => zC.BCC()));
        if (IC()) return zC;
        const wC = (0, TC.R)();
        if (null !== wC || (0, TC.i)()) return this.noHostWhy = null !== wC ? `its renderer was lost at home: ${wC.why}` : "it is reloading", null;
        const cC = this.deps.createCanvas();
        cC.width = 1, cC.height = 1, this.deps.onPageCanvas(cC);
        const gC = await this.deps.openExtras();
        var yC;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (yC = this.whyStopped) && void 0 !== yC ? yC : CF, null;
        const kC = (0, lC.f)().sampleCount;
        let GC;
        try {
          GC = await (0, OC.O)(FC, "previewRenderer", cC, kC, jC.c, gC)
        } catch (vC) {
          throw (0, OC.K)(vC) ? await this.deps.onRenderFailed("start_failed", vC) : vC instanceof qC.e && this.stopForTrap(vC), vC
        }
        return this.guarded((() => zC.NCC(GC))) ? ((0, TC.G)(performance.now()), this.samples = kC, (0, AC.g)(kC), this.pageCanvas = cC, (0, sC.k)(this.registryOf(FC)), zC) : IC() ? zC : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const CC of this.previews.values())
          if (!CC.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(CC, FC) {
        for (const yC of this.previews.values()) yC.feed();
        if (this.stopped) return;
        this.module.YK(this.deps.heldLow()), eC.c.beforeFrame(this.module, FC, "home");
        const zC = this.deps.now(),
          IC = CC.frame(FC);
        (0, ZC.b)(this.module);
        const wC = this.deps.now() - zC + CC.DCC();
        this.costs.push(wC), this.costs.length > 120 && this.costs.shift();
        const cC = 0 !== (256 & IC),
          gC = 255 & IC;
        this.lastFrameDrew = 0 !== (512 & IC), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & IC);
        for (const yC of this.previews.values()) {
          if (this.stopped) return;
          yC.collect(cC)
        }
        if (!this.stopped) {
          if (0 !== (512 & IC) && this.deps.onDrew(wC), cC) {
            const FC = CC.oCC();
            for (let CC = 0; CC + 1 < FC.length; CC += 2) FC[CC] === RC._.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(FC[CC], FC[CC + 1])
          }
          if (gC === gF) {
            const FC = CC.hCC(),
              zC = FC[2] === RC.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${zC})`), void this.deps.onRenderFailed(zC, void 0, FC[1], FC[2] === RC.ed.RESTORE_LOST)
          }
          if (gC === yF) return this.stop(`renderer error ${CC.qCC()} (detail ${CC.dCC()})`), void this.deps.onFatal(CC.qCC(), CC.dCC());
          if (gC === kF) return this.stop("the page's renderer went with its session"), void console.warn(`${oC} the previews stopped: the page's renderer went with its session`);
          (0, PC.d)(FC), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? CF : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, TC.i)() && null === (0, TC.R)()
      }
      get isTrapped() {
        return null !== this.module && ((0, qC.h)(this.module) || "failed" === (0, vC.r)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(CC, FC) {
        if (this.settleIfBroken()) return CC;
        try {
          return FC()
        } catch (zC) {
          if (this.stopIfBroken(zC)) return CC;
          throw zC
        }
      }
      guarded(CC) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return CC()
        } catch (FC) {
          throw this.stopIfBroken(FC), FC
        }
      }
      registryOf(CC) {
        return {
          aK: (FC, zC) => {
            this.hostCall(void 0, (() => {
              CC.aK(FC, zC)
            }))
          },
          lK: FC => {
            this.hostCall(void 0, (() => {
              CC.lK(FC)
            }))
          },
          ...void 0 === CC.hK ? {} : {
            hK: (FC, zC) => {
              this.hostCall(void 0, (() => {
                var IC;
                null === (IC = CC.hK) || void 0 === IC || IC.call(CC, FC, zC)
              }))
            }
          },
          ...void 0 === CC.WK ? {} : {
            WK: FC => {
              this.hostCall(void 0, (() => {
                var zC;
                null === (zC = CC.WK) || void 0 === zC || zC.call(CC, FC)
              }))
            }
          },
          ...void 0 === CC.cFC ? {} : {
            cFC: (FC, zC, IC, wC) => {
              this.hostCall(void 0, (() => {
                var cC;
                null === (cC = CC.cFC) || void 0 === cC || cC.call(CC, FC, zC, IC, wC)
              }))
            }
          },
          ...void 0 === CC.wFC ? {} : {
            wFC: (FC, zC, IC, wC) => {
              this.hostCall(void 0, (() => {
                var cC;
                null === (cC = CC.wFC) || void 0 === cC || cC.call(CC, FC, zC, IC, wC)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(CF), (0, sC.k)(null)), !0)
      }
      stopIfBroken(CC) {
        return (0, OC.I)(CC) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,KC.j)(CC)}`), (0, sC.k)(null), this.deps.onRenderFailed("frames_refused", CC), !0) : !(null === this.module || !(0, qC.l)(this.module, CC)) && (this.stopForTrap(CC), !0)
      }
      stopForTrap(CC) {
        this.stop(`their module trapped: ${(0,KC.j)(CC)}`), (0, sC.k)(null), (0, YC.d)("previews", CC)
      }
      stop(CC) {
        this.stopped = !0, this.stopCause ??= CC;
        for (const FC of this.previews.values()) FC.abandon();
        this.noteIdle()
      }
      logError(CC, FC) {
        const zC = `${CC}:${FC}`;
        this.loggedErrors.has(zC) || (this.loggedErrors.add(zC), console.warn(`${oC} error ${CC} (detail ${FC})`))
      }
    }
    let aF = null;

    function HF() {
      return aF ??= new VF(MF()), aF
    }
    var RF = zC(460),
      OF = zC(3857),
      bF = zC(42922);
    const xF = {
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
      ZF = "[bloxd-previews]";

    function EF(CC, FC) {
      const {
        canvas: zC
      } = FC;
      zC.style.width = "100%", zC.style.height = "100%", zC.style.display = "block", CC.appendChild(zC)
    }

    function QF(CC) {
      const FC = CC.getBoundingClientRect();
      return [FC.width, FC.height]
    }
    const DF = new WeakSet;

    function uF(CC) {
      const FC = (0, bF.g)(CC),
        zC = null === FC ? -1 : dF(FC);
      return -1 !== zC ? zC : (DF.has(CC) || (DF.add(CC), console.warn(`${ZF} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function qF(CC) {
      return null === CC ? -1 : dF(CC)
    }

    function dF(CC) {
      var FC;
      return null !== (FC = xF[CC]) && void 0 !== FC ? FC : -1
    }
    var hF = zC(55314),
      TF = zC(40106),
      BF = zC(46027);
    const XF = function(CC, FC) {
        const zC = BF.COSMETIC_MODEL_KEYS.get(CC);
        if (void 0 === zC) return console.warn(`[bloxd-previews] scene model ${CC} isn't a Player attachment model`), null;
        return {
          model: zC,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: FC
        }
      }("preview_scene", OF.j),
      mF = {
        min: 32,
        max: {
          alpha: OF.f.yaw,
          beta: OF.f.pitch,
          radius: OF.f.radius
        }.radius
      };
    class LF {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.petMirrored = CC, this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(CC, FC) {
        const zC = void 0 === CC ? null : (0, TF.j)(CC),
          IC = void 0 === FC ? null : (0, TF.i)(FC);
        return zC === this.pet && IC === this.aura || (this.pet = zC, this.aura = IC, this.companions = {
          pet: zC && lF(zC, this.petMirrored),
          aura: IC && eF(IC)
        }), this.companions
      }
    }

    function lF(CC, FC) {
      var zC;
      const IC = BF.COSMETIC_MODEL_KEYS.get(CC.model);
      if (void 0 === IC) return console.warn(`[bloxd-previews] pet model ${CC.model} isn't a Player attachment model`), null;
      const {
        scale: wC,
        followOffset: cC,
        yawOffset: gC,
        bobAmplitude: yC,
        bobHz: kC,
        clips: GC
      } = CC, [vC, pC, nC] = cC;
      return {
        model: IC,
        scale: wC,
        offset: FC ? [-vC, pC, nC] : cC,
        yawOffset: FC ? -gC : gC,
        bobAmplitude: yC,
        bobHz: kC,
        flyClip: null !== (zC = null === GC || void 0 === GC ? void 0 : GC.fly) && void 0 !== zC ? zC : null
      }
    }

    function eF(CC) {
      const {
        opts: FC,
        half: zC
      } = (0, hF.e)(CC);
      return {
        opts: JSON.stringify(FC),
        offset: CC.offset,
        half: zC
      }
    }
    var sF = zC(6436),
      jF = zC(42428);

    function KF(CC) {
      if (0 === CC.width || 0 === CC.height) return null;
      const FC = document.createElement("canvas");
      FC.width = CC.width, FC.height = CC.height;
      const zC = FC.getContext("2d");
      return zC ? (zC.drawImage(CC, 0, 0), FC) : null
    }

    function YF(CC, FC, zC) {
      return new Promise((IC => {
        const wC = setTimeout((() => {
            cC(), IC(null)
          }), zC),
          cC = FC((() => {
            clearTimeout(wC);
            const FC = CC();
            IC(null === FC ? null : KF(FC))
          }))
      }))
    }
    var rF = zC(7106);
    const AF = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };

    function oF(CC) {
      let {
        animation: FC,
        size: zC
      } = CC;
      const {
        aimed: IC,
        ready: wC
      } = AF;
      return (uF(FC) === xF.gunAimed ? IC : wC) * zC
    }

    function Cz(CC, FC, zC, IC) {
      let [wC, cC] = IC;
      const gC = (CC + .5) * wC / FC,
        yC = Math.min(Math.max(wC / FC, 2 * zC * cC), 2 * Math.max(gC, wC - gC));
      return {
        left: gC - yC / 2,
        width: yC
      }
    }

    function Fz(CC) {
      return JSON.stringify(Object.fromEntries(CC.cosmetics))
    }

    function zz(CC, FC) {
      return String(Math.round(1e3 * CC) + FC)
    }
    class Iz {
      constructor(CC, FC, zC, IC, wC) {
        this.onDrawn = wC, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, CC(zC.width, IC[1], IC).then((CC => {
          if (this.closed) return void CC.close();
          EF(FC, CC);
          const {
            style: zC
          } = CC.canvas;
          zC.position = "absolute", zC.top = "0", zC.visibility = "hidden", this.preview = CC, this.apply()
        })).catch((CC => {
          console.error(`${ZF} couldn't open a lineup figure`, CC)
        }))
      }
      isDrawn(CC) {
        return this.loaded && this.given === CC
      }
      update(CC, FC, zC, IC, wC, cC) {
        this.figure = CC, this.emote = FC, this.shown = zC, this.order = IC, this.span = wC, this.lineup = cC, this.apply()
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.preview) || void 0 === CC || CC.close(), this.preview = null
      }
      apply() {
        var CC;
        const {
          preview: FC,
          figure: zC,
          lineup: IC
        } = this;
        if (null === FC || null === zC) return;
        this.given !== zC ? (this.given = zC, this.loaded = !1, this.setFigure(FC, zC), FC.untilSettled().then((() => {
          this.given !== zC || this.closed || FC.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(FC, zC);
        const {
          left: wC,
          width: cC
        } = this.span;
        FC.resize(cC, IC[1], IC);
        const {
          style: gC
        } = FC.canvas;
        gC.top = -(null !== (CC = zC.lift) && void 0 !== CC ? CC : 0) * IC[1] + "px", gC.left = `${wC}px`, gC.width = `${cC}px`, gC.zIndex = this.order, gC.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(CC, FC) {
        var zC;
        this.givenEmote = this.emote;
        const IC = null === FC.rR ? 0 : null !== (zC = (0, rF.e)(FC.rR)) && void 0 !== zC ? zC : 0,
          wC = null === this.emote ? uF(FC.animation) : qF(this.emote);
        CC.setFigure(Fz(FC), IC, wC, FC.size)
      }
    }
    class wz {
      constructor(CC, FC) {
        this.open = FC, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = QF(CC), this.layer = document.createElement("div");
        const {
          style: zC
        } = this.layer;
        zC.position = "relative", zC.isolation = "isolate", zC.overflow = "hidden", zC.width = "100%", zC.height = "100%", zC.pointerEvents = "none", CC.appendChild(this.layer)
      }
      show(CC) {
        this.view = CC, this.place()
      }
      resize(CC, FC) {
        this.size = [CC, FC], this.place()
      }
      close() {
        for (const CC of this.figures) CC.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: CC,
          shown: FC,
          emotes: zC
        } = this.view;
        for (const wC of this.figures.splice(CC.length)) wC.close();
        const {
          size: IC
        } = this;
        CC.forEach(((wC, cC) => {
          var gC, yC;
          const kC = Cz(cC, CC.length, oF(wC), IC);
          this.figures[cC] ??= new Iz(this.open, this.layer, kC, IC, (() => {
            this.checkDrawn()
          })), this.figures[cC].update(wC, null !== (gC = null === zC || void 0 === zC ? void 0 : zC[cC]) && void 0 !== gC ? gC : null, null !== (yC = FC[cC]) && void 0 !== yC && yC, zz(wC.size, cC), kC, IC)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: CC
        } = this;
        var FC;
        CC.figures.every(((FC, zC) => !CC.shown[zC] || this.figures[zC].isDrawn(FC))) && this.drawnView !== CC && (this.drawnView = CC, null === (FC = CC.onDrawn) || void 0 === FC || FC.call(CC))
      }
    }
    const cz = new Uint32Array(5);

    function gz(CC) {
      return RF.h.indexOf(CC)
    }
    class yz {
      constructor(CC, FC) {
        this.preview = CC, this.showView = FC
      }
      show(CC) {
        this.showView(this.preview, CC)
      }
      resize(CC, FC) {
        this.preview.resize(CC, FC)
      }
      close() {
        this.preview.close()
      }
    }
    class kz {
      constructor(CC, FC) {
        this.preview = CC, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = cz, this.tunings = void 0, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.nametagSet = Promise.resolve(), this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.roomHidden = !1, this.turned = 0, this.tunings = new LF("inventory" === FC), "inventory" === FC && this.setOrbit(OF.c.inventory), this.detachControls = (0, sF.g)(CC, (() => {
          var CC;
          return this.roomDrawn ? mF : null !== (CC = this.zoom) && void 0 !== CC ? CC : sF.d
        }), (() => this.roomDrawn), (FC => {
          this.turned += FC, CC.turn(FC)
        })), this.dev = {
          canvas: () => CC.canvas,
          captureFrame: FC => YF((() => CC.isClosed ? null : CC.canvas), EC.e, FC),
          isolateHead: () => {
            console.warn(`${ZF} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${ZF} isolatePet: noa's character preview only`)
          },
          fitOutfit: CC => {
            this.hideRoom(!CC), CC || console.warn(`${ZF} fitOutfit: a tall outfit still moves the camera out for this capture`)
          },
          drawAt: FC => {
            CC.drawAt(FC)
          }
        }, this.apply(), this.ready = CC.untilSettled().then((() => {
          if (CC.isStopped) throw new Error(`${ZF} the previews stopped before the character drew: ${CC.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(CC, FC) {
        this.cosmetics[CC] = FC, this.apply()
      }
      setArmour(CC) {
        CC.length === this.armour.length && CC.every(((CC, FC) => CC === this.armour[FC])) || (this.armour = CC, this.apply())
      }
      get roomDrawn() {
        return this.sceneShown && !this.roomHidden
      }
      showScene(CC) {
        CC !== this.sceneShown && (this.sceneShown = CC, this.roomHidden || this.placeRoom(CC))
      }
      hideRoom(CC) {
        CC !== this.roomHidden && (this.roomHidden = CC, this.sceneShown && (this.placeRoom(!CC), this.preview.turn(CC ? -this.turned : this.turned), CC && this.setOrbit(OF.c.player)))
      }
      placeRoom(CC) {
        this.preview.setScene(CC ? XF : null), CC && this.setOrbit(OF.f)
      }
      setParked(CC) {
        this.preview.setParked(CC)
      }
      setStill(CC) {
        this.preview.setStill(CC)
      }
      setNametag(CC) {
        var FC;
        if (this.nametag = CC, null === (FC = this.stopRasteringNametag) || void 0 === FC || FC.call(this), this.stopRasteringNametag = null, null === CC || void 0 === CC || !CC.name) return this.preview.setNametag("", "null", "null"), void(this.nametagSet = Promise.resolve());
        const zC = () => {
          this.preview.setNametag(CC.name, JSON.stringify(CC.nameColour), JSON.stringify(CC.ranks))
        };
        this.nametagSet = jF.h.untilLoadedFor(CC.name).then((() => {
          this.nametag !== CC || this.preview.isClosed || (zC(), this.stopRasteringNametag = (0, jF.g)(zC))
        }))
      }
      async untilNametagSet() {
        const CC = this.nametagSet;
        await CC, this.nametagSet !== CC && await this.untilNametagSet()
      }
      playEmote(CC) {
        null === CC || CC !== this.emote ? (this.emote = CC, this.apply()) : this.preview.replay()
      }
      untilDrawn(CC) {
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
      setOrbit(CC) {
        let {
          yaw: FC,
          pitch: zC,
          radius: IC
        } = CC;
        const wC = this.preview.orbit;
        null !== wC && this.preview.setOrbit({
          alpha: FC,
          beta: zC,
          radius: null !== IC && void 0 !== IC ? IC : wC.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(CC) {
        this.zoom = CC;
        const FC = this.preview.orbit;
        null !== CC && null !== FC && this.preview.setOrbit({
          ...FC,
          radius: CC.radius
        })
      }
      resize(CC, FC, zC) {
        this.preview.resize(CC, FC, void 0, zC)
      }
      close() {
        var CC;
        null === (CC = this.stopRasteringNametag) || void 0 === CC || CC.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, qF(this.emote));
        const CC = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        CC !== this.companions && (this.companions = CC, this.preview.setCompanions(CC))
      }
    }

    function Gz(CC, FC) {
      let {
        mobType: zC,
        variation: IC,
        animation: wC
      } = FC;
      CC.setMob(gz(zC), null !== IC && void 0 !== IC ? IC : "", 1, uF(wC))
    }

    function vz(CC, FC) {
      let {
        mobType: zC,
        variation: IC,
        metaInfo: wC,
        tamed: cC
      } = FC;
      CC.setPet(gz(zC), IC, wC, cC)
    }
    const pz = {
      player: IF,
      store: wF,
      showcase: cF,
      inventory: IF
    };
    class nz {
      constructor(CC) {
        this.page = CC, this.client = "wasm"
      }
      async openMob(CC) {
        return new yz(await this.open(CC, zF), Gz)
      }
      async openPet(CC) {
        return new yz(await this.open(CC, zF), vz)
      }
      openMobLineup(CC) {
        return new wz(CC, ((CC, FC, zC) => this.page.openPreview(zF, CC, FC, zC)))
      }
      async openCharacter(CC, FC) {
        return new kz(await this.open(CC, pz[FC]), FC)
      }
      async open(CC, FC) {
        const [zC, IC] = QF(CC), wC = await this.page.openPreview(FC, zC, IC);
        return EF(CC, wC), wC
      }
    }
  },
  55306: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55309: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);
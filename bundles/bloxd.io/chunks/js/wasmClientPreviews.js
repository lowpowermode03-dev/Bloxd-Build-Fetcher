export const id = 85;
export const ids = [85, 361];
export const modules = {
  55241: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => XK
    });
    var pK = iK(4738);

    function aK(KK) {
      return void 0 === KK ? void 0 : [KK[0], KK[1], KK[2]]
    }

    function AK(KK) {
      const wK = KK.particles;
      return {
        opts: {
          texture: wK.texture,
          capacity: wK.capacity,
          minLifeTime: wK.minLifeTime,
          maxLifeTime: wK.maxLifeTime,
          minSize: wK.minSize,
          maxSize: wK.maxSize,
          minEmitPower: wK.minEmitPower,
          maxEmitPower: wK.maxEmitPower,
          emitRate: wK.emitRate,
          gravity: aK(wK.gravity),
          dir1: aK(wK.dir1),
          dir2: aK(wK.dir2),
          colorGradients: wK.colorGradients,
          blendMode: wK.blendMode
        },
        half: [wK.width / 2, wK.height / 2, wK.depth / 2]
      }
    }

    function XK(KK, wK) {
      const iK = iK => {
        switch (KK.blendMode) {
          case pK.d.OneOne:
            return [iK[0] * wK, iK[1] * wK, iK[2] * wK, iK[3]];
          case pK.d.Multiply:
            return [255 - (255 - iK[0]) * wK, 255 - (255 - iK[1]) * wK, 255 - (255 - iK[2]) * wK, iK[3]];
          default:
            return [iK[0], iK[1], iK[2], iK[3] * wK]
        }
      };
      return {
        ...KK,
        colorGradients: KK.colorGradients.map((KK => ({
          ...KK,
          minColor: iK(KK.minColor),
          ...KK.maxColor && {
            maxColor: iK(KK.maxColor)
          }
        })))
      }
    }
  },
  39863: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      e: () => rK,
      g: () => VK
    });
    var pK = iK(137);
    const aK = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let AK = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      XK = aK;
    new Map, new Map, new Map;

    function VK(KK) {
      var wK;
      return null !== (wK = (0, pK.b)(AK, KK)) && void 0 !== wK ? wK : null
    }

    function rK(KK) {
      var wK;
      return null !== (wK = (0, pK.b)(XK, KK)) && void 0 !== wK ? wK : null
    }

    function QK(KK, wK) {
      const iK = KK[wK];
      return void 0 === iK || null === ("pet" === wK ? VK(iK) : rK(iK)) ? null : iK
    }
  },
  42625: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK,
      e: () => AK
    });
    const pK = new WeakMap;

    function aK(KK, wK) {
      return pK.set(KK, wK), KK
    }

    function AK(KK) {
      var wK;
      return null !== (wK = pK.get(KK)) && void 0 !== wK ? wK : null
    }
  },
  42055: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      g: () => aK,
      j: () => XK
    });
    const pK = 4e5,
      aK = 16e5,
      AK = 2;

    function XK(KK, wK, iK) {
      let [aK, XK] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [KK, wK], VK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pK, rK = Math.min(Number.isFinite(iK) && iK > 0 ? iK : 1, AK);
      const QK = Math.max(0, aK, KK) * Math.max(0, XK, wK) * rK * rK;
      return QK > VK && (rK *= Math.sqrt(VK / QK)), [Math.max(1, Math.floor(Math.max(0, KK) * rK)), Math.max(1, Math.floor(Math.max(0, wK) * rK))]
    }
  },
  55226: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      fetchAndDecode: () => VK,
      gunzipped: () => XK,
      moduleBuild: () => AK,
      reportDataLoadFailureLater: () => rK
    });
    var pK = iK(432);
    const aK = "[bloxd-wasm-client]";

    function AK(KK) {
      const wK = {
        wasm: "unknown",
        client: String(pK.b)
      };
      try {
        var iK;
        wK.wasm = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.Tv()) && void 0 !== iK ? iK : wK.wasm
      } catch {}
      return wK
    }
    async function XK(KK) {
      if (KK.length < 2 || 31 !== KK[0] || 139 !== KK[1]) return KK;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: wK
        } = await iK.e(332).then((() => iK(43104)));
        return wK(KK)
      }
      const wK = new Blob([KK]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(wK).arrayBuffer())
    }
    async function VK(KK, wK) {
      let iK;
      try {
        iK = await KK()
      } catch (pK) {
        return {
          stage: "fetch",
          error: pK
        }
      }
      try {
        return wK(iK) ? null : {
          stage: "decode",
          error: null
        }
      } catch (pK) {
        return {
          stage: "decode",
          error: pK
        }
      }
    }

    function rK(KK, wK, pK, AK) {
      Promise.all([iK.e(106), iK.e(308), iK.e(152), iK.e(172)]).then((() => iK(42292))).then((iK => {
        let {
          reportDataLoadFailure: aK
        } = iK;
        aK(KK, wK, pK, AK)
      }), (wK => {
        console.warn(`${aK} ${KK} didn't load, and the report couldn't be sent`, pK.error, wK)
      }))
    }
  },
  55223: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      WasmPreviewHost: () => ii,
      pageBuiltInAnimationPack: () => rK,
      pagePreviews: () => Yw,
      previewModule: () => Qw
    });
    var pK = iK(4155),
      aK = iK(55226);
    const AK = [3e4, 12e4, 3e5];
    class XK {
      constructor(KK) {
        this.deps = KK, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((KK => {
          this.resolveSet = KK
        }))
      }
      provide(KK) {
        return this.loading ??= this.load(KK), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(KK) {
        if (null !== this.setBytes) {
          if (KK.kE(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const wK = this.instance,
          iK = (0, aK.moduleBuild)(KK),
          pK = await (0, aK.fetchAndDecode)((() => this.deps.fetch()), (iK => {
            if (wK !== this.instance) return this.setBytes = iK, !0;
            const pK = KK.kE(iK);
            return pK && (this.setBytes = iK, this.resolveSet(iK)), pK
          }));
        if (null !== pK && wK === this.instance) {
          if ("fetch" === pK.stage) {
            this.loading = null;
            const iK = AK[this.retries++];
            void 0 !== iK && this.deps.later((() => {
              wK === this.instance && this.provide(KK)
            }), iK)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(pK, iK))
        }
      }
    }
    let VK = null;

    function rK() {
      return VK ??= new XK({
        fetch: async () => (0, aK.gunzipped)(await (0, pK.G)(QK(), {
          priority: "low"
        })),
        onFailed: (KK, wK) => {
          (0, aK.reportDataLoadFailureLater)("builtInAnimations", QK(), KK, wK)
        },
        later: (KK, wK) => {
          setTimeout(KK, wK)
        }
      }), VK
    }

    function QK() {
      return iK(55231)
    }
    var WK = iK(4146),
      UK = iK(1505),
      vK = iK(2373),
      sK = iK(7649);
    const jK = "taken";

    function tK(KK) {
      return `previewDraws${KK}`
    }
    const RK = ", frame not whole";
    class cK {
      constructor(KK, wK) {
        this.id = KK, this.openedAt = wK, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(KK) {
        this.look(KK, "shown")
      }
      held(KK) {
        this.look(KK, "held")
      }
      note() {
        var KK;
        const wK = null === (KK = window.bloxdRenderDebug) || void 0 === KK ? void 0 : KK[tK(this.id)];
        return void 0 === wK || wK === jK ? null : wK
      }
      look(KK, wK) {
        if (this.done) return;
        "shown" === wK ? this.shownAt ??= KK : this.heldAt ??= KK;
        const iK = this.note();
        null === iK || iK.endsWith(RK) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", KK, iK)
      }
      timedOut() {
        var KK;
        const wK = this.note(),
          iK = !(null !== wK && !wK.endsWith(RK)) && null !== this.heldAt,
          pK = iK ? this.heldAt : null !== (KK = this.shownAt) && void 0 !== KK ? KK : this.heldAt;
        this.log(iK ? "held" : "shown", null !== pK && void 0 !== pK ? pK : this.openedAt, null !== wK && void 0 !== wK ? wK : "no renderer note in 5 s")
      }
      log(KK, wK, iK) {
        this.stop();
        const pK = window.bloxdRenderDebug;
        void 0 !== pK && (pK[tK(this.id)] = jK), (0, vK.l)("preview", `${KK} ${this.id} after ${Math.round(wK-this.openedAt)} ms: ${iK}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var KK;
        this.stop(), null === (KK = window.bloxdRenderDebug) || void 0 === KK || delete KK[tK(this.id)]
      }
    }
    var PK = iK(977),
      uK = iK(7389),
      YK = iK(5564),
      qK = iK(970),
      gK = iK(2578),
      IK = iK(8638),
      LK = iK(42202),
      HK = iK(42253),
      hK = iK(44690),
      NK = iK(44792),
      bK = (iK(42343), iK(42053));
    var CK = iK(42437),
      DK = iK(42450),
      JK = iK(42455),
      MK = iK(42220),
      OK = iK(44778),
      dK = iK(44780),
      fK = iK(42197),
      eK = iK(44551),
      oK = iK(44604),
      FK = iK(42481),
      ZK = iK(44629),
      xK = iK(44638),
      yK = iK(44623),
      zK = iK(44704),
      SK = iK(42084),
      mK = iK(42030),
      TK = iK(4141),
      GK = iK(42055),
      EK = iK(6901);
    const kK = "[bloxd-previews]",
      lK = "their module trapped elsewhere",
      nK = "it has no renderer build",
      BK = 0,
      Kw = 1,
      ww = 2,
      iw = 3,
      pw = 1,
      aw = 2,
      Aw = 3,
      Xw = 0,
      Vw = 1,
      rw = 2;

    function Qw(KK) {
      const wK = KK,
        iK = (0, LK.ob)(KK),
        pK = (0, LK.A)(KK);
      return null !== iK && null !== pK && "function" === typeof wK.lG && "function" === typeof wK.qE && "function" === typeof wK.TE && "function" === typeof wK.lE ? wK : null
    }

    function Ww() {
      return iK(55233)
    }
    async function Uw(KK, wK, pK) {
      var AK;
      let XK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === KK && (0, fK.w)();
      const VK = dK.d.inGame(),
        rK = await (0, fK.S)();
      if (null === rK || (0, LK.E)(rK) || (0, fK.d)()) return;
      const QK = "webgpu" === rK.backend;
      if (!QK && "lost" !== KK) return;
      const UK = QK && (0, qK.p)(rK.adapter, null !== pK && void 0 !== pK ? pK : null, "lost" === KK, XK),
        vK = null !== (AK = "lost" === KK ? (0, HK.n)((0, WK.J)() ? (0, LK.ob)((0, WK.w)()) : null) : void 0) && void 0 !== AK ? AK : wK,
        sK = QK ? (0, LK.Jb)(KK, void 0, (0, HK.c)(vK)) : (0, gK.m)() ? null : gK.g;
      if (null === sK) {
        (0, fK.s)(), VK && (0, uK.i)();
        try {
          await async function(KK, wK, pK, AK, XK) {
            let {
              from: VK,
              restoreLost: rK,
              adapterRemembered: QK
            } = XK;
            const UK = (0, WK.J)(),
              {
                flushCrashReports: vK,
                reportRenderReload: sK
              } = await Promise.resolve().then((() => iK(42292)));
            sK(KK.backend, AK, (0, aK.moduleBuild)(UK ? (0, WK.w)() : null), {
              from: VK,
              cause: wK,
              restoreLost: rK,
              adapterRemembered: QK,
              hiddenRestores: yK.e.restored,
              ...vw(KK, wK, pK)
            }), await vK(oK.d)
          }(rK, KK, vK, null !== pK && void 0 !== pK ? pK : "start_failed" === KK ? 0 : 1, {
            from: VK ? "game" : "home",
            restoreLost: XK,
            adapterRemembered: UK
          })
        } catch (tK) {
          console.warn(`${kK} ${rK.backend} failed at home (${KK}), and its report couldn't be sent`, tK)
        }
        await (0, YK.f)(), (0, oK.j)()
      } else {
        var jK;
        const wK = vw(rK, KK, vK),
          pK = `${QK?"WebGPU":"WebGL"} failed at home (${KK}${void 0===wK.error?"":`: ${wK.error instanceof Error?wK.error.message:(0,mK.k)(wK.error)}`}) and ${sK}`;
        console.warn(`${kK} ${pK}: the previews stop`, null !== (jK = wK.error) && void 0 !== jK ? jK : ""), (0, fK.t)({
          why: pK,
          webgpu: QK
        });
        try {
          const {
            countRenderLost: pK
          } = await Promise.resolve().then((() => iK(42292)));
          pK(KK, wK.error, wK.context)
        } catch (RK) {
          console.warn(`${kK} ${rK.backend} failed at home (${KK}), and its count couldn't be sent`, RK)
        }
      }
    }

    function vw(KK, wK, iK) {
      let {
        adapter: pK
      } = KK;
      return {
        error: iK,
        context: {
          adapter: pK,
          boundAtMs: "start_failed" === wK ? null : (0, fK.K)(),
          indirectHangs: (0, fK.A)(),
          restoresSkipped: (0, fK.Q)()
        }
      }
    }
    let sw = nK;
    async function jw(KK) {
      if (!(0, WK.J)()) {
        await (null === KK || void 0 === KK ? void 0 : KK("renderer pick", {
          longStep: !0
        }));
        const wK = await (0, fK.S)();
        if (null === wK) return sw = nK, null;
        if ((0, LK.E)(wK)) return sw = function(KK) {
          return (0, LK.G)(KK) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${KK.missing.join(", ")}`
        }(wK), null;
        const iK = await wK.load();
        if (await (null === KK || void 0 === KK ? void 0 : KK("renderer instantiation", {
            longStep: !0
          })), await (0, eK.e)(iK), !(0, WK.J)()) return sw = `its ${wK.backend} renderer build didn't load`, null
      }
      const wK = Qw((0, WK.w)());
      return null === wK && (sw = "its module has no previews"), wK
    }
    class tw {
      constructor(KK, wK, iK, pK, aK, AK) {
        this.page = KK, this.host = wK, this.id = iK, this.canvas = pK, this.size = aK, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const XK = {
            ...AK.images,
            glbUrl: KK => {
              var wK;
              return null !== (wK = this.models.drawnUrl(KK)) && void 0 !== wK ? wK : AK.images.glbUrl(KK)
            }
          },
          VK = wK => KK.modelFile(wK);
        this.images = new hK.g(XK, (KK => {
          console.warn(`${kK} image ${KK.key.kind}:${KK.key.index}:${KK.key.word} failed`, KK.error)
        }), {
          fetchFile: VK,
          fetchImage: wK => KK.imageFile(wK),
          onLateAnswer: () => {
            this.loadUnseen = !0, this.changed()
          }
        }), KK.startModels(), this.models = new CK.f(AK.files, ((wK, iK) => KK.buildModel(wK, iK)), (KK => {
          console.warn(`${kK} model file ${KK.file} (${KK.url}) failed`, KK.error)
        }), {
          fetchFile: VK,
          onWritten: (KK, wK) => {
            this.images.glbWritten(KK, wK)
          },
          onTaken: (KK, wK) => {
            this.images.glbTaken(KK, wK)
          }
        }), this.write = (KK, wK, iK) => {
          if (this.closed) return !0;
          if (KK === CK.b) {
            const KK = new DataView(iK.buffer, iK.byteOffset, JK.e),
              pK = KK.getUint32(0, !0),
              aK = KK.getUint32(JK.i, !0),
              AK = this.page.hostCall(rw, (() => this.host.oKK(this.id, pK, wK, iK.subarray(JK.e))));
            return this.outcomes.push([aK, AK]), !0
          }
          return KK === hK.c && (this.page.hostCall(void 0, (() => {
            this.host.ZKK(this.id, iK)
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
      resize(KK, wK, iK, pK) {
        if (this.closed) return;
        this.shownAt = [KK, wK, iK, pK];
        const aK = this.drawScale,
          [AK, XK] = null === aK ? (0, GK.j)(KK, wK, this.page.dpr(), iK, pK) : [Math.max(1, Math.floor(KK * aK)), Math.max(1, Math.floor(wK * aK))];
        AK === this.size[0] && XK === this.size[1] || (this.size = [AK, XK], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, AK, XK)
        })), this.changed())
      }
      drawAt(KK) {
        this.drawScale = KK, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(KK, wK, iK, pK) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.TKK(this.id, KK, wK, iK, pK))))
      }
      setPet(KK, wK, iK, pK) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kKK(this.id, KK, wK, iK, pK))))
      }
      setPlayer(KK, wK, iK) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.zKK(this.id, KK, wK, iK))))
      }
      setCompanions(KK) {
        var wK;
        let {
          pet: iK,
          aura: pK
        } = KK;
        if (this.closed) return;
        const aK = null !== (wK = null === iK || void 0 === iK ? void 0 : iK.model) && void 0 !== wK ? wK : -1,
          AK = new Float64Array(iK ? [iK.scale, ...iK.offset, iK.yawOffset, iK.bobAmplitude, iK.bobHz] : []),
          XK = new Float64Array(pK ? [...pK.offset, ...pK.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var KK, wK;
          this.host.yKK(this.id, aK, AK, null !== (KK = null === iK || void 0 === iK ? void 0 : iK.flyClip) && void 0 !== KK ? KK : "", null !== (wK = null === pK || void 0 === pK ? void 0 : pK.opts) && void 0 !== wK ? wK : "", XK)
        }))
      }
      setScene(KK) {
        if (this.closed) return;
        const wK = new Float64Array(KK ? [KK.scale, ...KK.offset, KK.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var iK;
          this.host.lKK(this.id, null !== (iK = null === KK || void 0 === KK ? void 0 : KK.model) && void 0 !== iK ? iK : -1, wK)
        }))
      }
      turn(KK) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, KK)
        })))
      }
      setNametag(KK, wK, iK) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.GKK(this.id, KK, wK, iK)
        })))
      }
      setFigure(KK, wK, iK, pK) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SKK(this.id, KK, wK, iK, pK))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const KK = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === KK || KK.length < 3 ? null : {
          alpha: KK[0],
          beta: KK[1],
          radius: KK[2]
        }
      }
      setOrbit(KK) {
        let {
          alpha: wK,
          beta: iK,
          radius: pK
        } = KK;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.EKK(this.id, wK, iK, pK)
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
      setParked(KK) {
        this.closed || KK === this.parked || (this.parked = KK, KK ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(KK) {
        this.closed || KK === this.still || (this.still = KK, KK || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((KK => {
          this.settled.push(KK)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((KK => {
          this.shownWaits.push(KK), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const KK = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || KK ? "capped" : "whole"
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, OK.i)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, bK.t)(), this.page.wake()
      }
      endRestage() {
        var KK;
        this.restaging = !1, null === (KK = this.restageHold) || void 0 === KK || KK.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [KK, wK] of this.outcomes) {
          const iK = wK === Xw ? [] : [wK === Vw ? KK : (KK | CK.d) >>> 0];
          this.models.taken(KK, iK)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(KK) {
        let wK = !1;
        if (KK) {
          const KK = this.host.KwK(this.id);
          for (const wK of KK) this.models.request(wK);
          const iK = this.host.BKK(this.id);
          iK.length > 0 && this.images.onEvent(iK), wK = KK.length > 0 || iK.length > 0
        }
        this.changedSinceFrame = !1;
        const iK = wK || this.loading;
        this.quiet = iK ? 0 : this.quiet + 1;
        const pK = performance.now(),
          aK = null === this.collectedAt ? 0 : Math.min(Math.max(pK - this.collectedAt, 0), 100);
        if (this.collectedAt = pK, iK) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var AK;
          this.shownWhole = !0, this.unshownMs = 0, null === (AK = this.debugWatch) || void 0 === AK || AK.shown(pK)
        } else {
          var XK;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += aK, this.unshownMs >= 1e4) null === (XK = this.debugWatch) || void 0 === XK || XK.held(pK)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(KK) {
        var wK;
        this.page.hostCall(void 0, (() => {
          const wK = this.host.close(this.id);
          wK.length > 0 && this.images.onEvent(wK), this.page.isBroken || KK.TE(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (wK = this.debugWatch) || void 0 === wK || wK.close()
      }
      resolveSettled() {
        this.settled = Rw(this.settled)
      }
      resolveShown() {
        this.shownWaits = Rw(this.shownWaits)
      }
    }

    function Rw(KK) {
      for (const wK of KK) wK();
      return []
    }
    class Pw {
      constructor(KK) {
        this.deps = KK, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = nK, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: KK => {
            this.modelsFailed(KK)
          },
          onWorkerLost: KK => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${kK} a model worker was lost: ${KK}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.Ts = {
          setShaderPack: (KK, wK, iK, pK, aK) => this.takeShaderPack((AK => AK.RKK(KK, wK, iK, pK, aK))),
          setShaderPackPreset: (KK, wK) => this.takeShaderPack((iK => iK.bD(KK, wK)))
        }, this.frame = KK => {
          this.frameId = null;
          const wK = this.host;
          if (!(null === wK || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(KK)) try {
              this.drawFrame(wK, KK)
            } catch (iK) {
              this.stopIfBroken(iK) || this.stop(`their frame threw: ${(0,mK.k)(iK)}`), console.warn(`${kK} the previews stopped: their frame threw`, iK)
            } else this.startFrames()
        }, KK.pack.onChange((() => {
          this.packChanged()
        })), KK.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const KK of this.previews.values()) KK.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const KK of this.previews.values()) KK.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var KK, wK;
        return null !== (KK = null === (wK = this.host) || void 0 === wK ? void 0 : wK.attached()) && void 0 !== KK && KK
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((KK, wK) => KK + wK), 0) / this.costs.length
      }
      async bindSession(KK, wK, iK) {
        const pK = this.binding,
          aK = this.sessionEnds;
        try {
          const AK = this.hostOf(KK);
          if (!AK.FKK()) {
            const wK = (0, xK.f)().sampleCount,
              XK = await iK(wK);
            if (this.sessionEnds !== aK) return this.keepRendererOfEndedSession(KK, AK, XK, wK, pK), wK;
            if (!AK.jKK(XK)) throw new Error("the page has a renderer already");
            (0, fK.v)(performance.now()), this.samples = wK, (0, EK.e)(wK), (0, zK.g)((0, LK.A)(KK))
          }
          if (!AK.attach(wK)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === pK && this.endBinding()
        }
      }
      keepRendererOfEndedSession(KK, wK, iK, pK, aK) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== aK) try {
          iK.free()
        } catch (AK) {
          console.warn(`${kK} an ended session's renderer didn't free`, AK)
        } else wK.jKK(iK) && ((0, fK.v)(performance.now()), this.samples = pK, (0, EK.e)(pK), (0, zK.g)(this.registryOf(KK)))
      }
      async beginSession() {
        var KK;
        let wK = () => {};
        const iK = new Promise((KK => {
          wK = KK
        }));
        this.binding = {
          done: iK,
          release: wK
        }, await (null === (KK = this.opening) || void 0 === KK ? void 0 : KK.catch((() => null)));
        const pK = this.pageCanvas;
        return this.pageCanvas = null, pK
      }
      endSession(KK) {
        var wK, iK;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = KK, this.endBinding(), KK) {
          try {
            var pK;
            null === (pK = this.host) || void 0 === pK || pK.detach()
          } catch (aK) {
            return void console.warn(`${kK} the session's core kept the page's renderer`, aK)
          }!0 === (null === (wK = this.host) || void 0 === wK ? void 0 : wK.attached()) && console.warn(`${kK} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (iK = this.host) || void 0 === iK ? void 0 : iK.FKK()) && (0, zK.g)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(KK) {
        return this.idleListeners.add(KK), this.noteIdle(), () => {
          this.idleListeners.delete(KK)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const KK = [...this.idleListeners];
        this.idleListeners.clear();
        for (const iK of KK) try {
          iK()
        } catch (wK) {
          console.warn(`${kK} a wait for the previews to close threw`, wK)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const KK = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, zK.g)(null);
        try {
          null === KK || void 0 === KK || KK.free()
        } catch (wK) {
          console.warn(`${kK} the previews' host didn't free as the core recycled`, wK)
        }
        return !0
      }
      endBinding() {
        var KK;
        null === (KK = this.binding) || void 0 === KK || KK.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(KK, wK, iK, pK) {
        const aK = await this.renderingHost(),
          AK = this.module;
        if (null === aK || null === AK) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(aK), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(AK)
        }));
        const XK = this.nextId++,
          VK = this.deps.createCanvas(),
          [rK, QK] = (0, GK.j)(wK, iK, this.deps.dpr(), pK);
        VK.width = rK, VK.height = QK;
        const WK = !!(0, vK.p)("preview") && ((0, sK.f)().previewNotes = "1", !0);
        if (!this.guarded((() => (AK.qE(XK, VK), aK.open(XK, rK, QK, KK))))) throw this.hostCall(void 0, (() => {
          AK.TE(XK)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const UK = new tw(this, aK, XK, VK, [rK, QK], this.deps);
        return WK && (UK.debugWatch = function(KK, wK, iK, pK, aK) {
          return aK.catch((() => null)).then((aK => {
            (0, vK.l)("preview", function(KK, wK, iK, pK, aK) {
              const AK = null === aK ? "unknown" : function(KK) {
                  return !0 === KK ? "on" : !1 === KK ? "off" : "default"
                }(aK.lifeformFold),
                XK = null === aK ? "unknown" : !0 === aK.iosWebKit15 ? "yes" : "no";
              return `open ${KK} framing ${wK} ${iK[0]}x${iK[1]} backend ${null!==pK&&void 0!==pK?pK:"none"} lifeformFold ${AK} iosWebKit15 ${XK}`
            }(KK, wK, iK, pK, aK))
          })), new cK(KK, performance.now())
        }(XK, KK, [rK, QK], (0, fK.E)(), this.deps.openExtras())), this.previews.set(XK, UK), this.startFrames(), UK
      }
      prefetch(KK) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(KK) : Promise.resolve(this.module)).then((async wK => {
          null !== wK && (await (null === KK || void 0 === KK ? void 0 : KK("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(KK) {
        return this.prefetchedOr(KK, this.deps.fetchModel)
      }
      imageFile(KK) {
        return this.prefetchedOr(KK, pK.G)
      }
      prefetchedOr(KK, wK) {
        const iK = this.prefetchedFiles.get(KK);
        return void 0 === iK ? wK(KK) : iK.catch((() => wK(KK)))
      }
      async prefetchPlayerFiles() {
        const KK = this.deps.playerFile().then((KK => this.deps.files.url(KK))),
          wK = await Promise.all([KK, this.deps.images.lifeformAtlasUrl(OK.d)]).catch((() => null));
        if (null === wK) return;
        const [iK, pK] = wK, aK = (KK, wK) => {
          if (null === KK) return;
          const iK = wK(KK);
          this.prefetchedFiles.set(KK, iK), iK.catch((() => {
            this.prefetchedFiles.delete(KK)
          }))
        };
        aK(iK, (KK => this.modelFile(KK))), aK(pK, (KK => this.imageFile(KK)))
      }
      loadModule(KK) {
        return this.moduleLoad ??= this.deps.loadModule(KK).then((KK => (null === KK && (this.moduleLoad = null), KK)), (KK => {
          throw this.moduleLoad = null, KK
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((KK => {
          throw this.animationTable = null, KK
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((KK => (this.modelsFailed(KK), () => new Promise((() => {})))))
      }
      buildModel(KK, wK) {
        return this.startModels(), this.models.then((iK => iK(KK, wK))).then((KK => this.unavailable ? new Promise((() => {})) : KK))
      }
      restartModelsIfFailed() {
        const KK = [...this.previews.values()].some((KK => !KK.idleParked));
        !this.unavailable || this.modelsRestarted || KK || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(KK) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${kK} the model workers didn't start: models won't draw in the previews`, KK))
      }
      called(KK) {
        return 0 !== KK && this.logError(KK, 0), KK
      }
      closePreview(KK) {
        this.previews.delete(KK.id), null !== this.module && KK.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const KK = this.host;
        if (null === KK || this.stopped) return;
        let wK;
        try {
          wK = this.guarded((() => KK.OKK(this.deps.now())))
        } catch {
          return
        }
        wK >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(wK) + 1))
      }
      hostOf(KK) {
        if (null !== this.module && this.module !== KK) throw new Error("a second renderer module on one page");
        return this.module = KK, null === this.host && (this.host = this.guarded((() => new KK.lG)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: KK
        } = this;
        null !== KK && this.outsideCall("the game's start or end", (() => {
          KK.mKK(this.deps.game.inGame())
        }))
      }
      takeShaderPack(KK) {
        return this.shaderPackCall = KK, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: KK,
          shaderPackCall: wK
        } = this;
        null !== KK && null !== wK && (this.outsideCall("the shader pack's hand-over", (() => {
          wK(KK) || console.warn(`${kK} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(KK, wK) {
        try {
          this.hostCall(void 0, wK)
        } catch (iK) {
          this.stop(`${KK} threw: ${(0,mK.k)(iK)}`), console.warn(`${kK} the previews stopped: ${KK} threw`, iK)
        }
      }
      async loadAnimations(KK) {
        const wK = (0, aK.moduleBuild)(null),
          iK = this.module;
        try {
          wK.wasm = null === iK ? wK.wasm : this.hostCall(wK.wasm, (() => iK.Tv()))
        } catch {}
        let pK, AK;
        try {
          pK = await this.fetchAnimationTable()
        } catch (XK) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: XK
          }, wK)
        }
        if (!this.settleIfBroken()) {
          try {
            AK = KK.xKK(pK)
          } catch (XK) {
            if (this.stopIfBroken(XK)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: XK
            }, wK)
          }
          AK || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, wK)
        }
      }
      async renderingHost() {
        var KK;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (KK = this.whyStopped) && void 0 !== KK ? KK : lK, null;
        const wK = this.host;
        return null !== wK && this.guarded((() => wK.FKK())) ? wK : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var KK;
        const wK = null !== (KK = this.module) && void 0 !== KK ? KK : await this.loadModule();
        if (null === wK) return this.noHostWhy = sw, null;
        const iK = this.hostOf(wK),
          pK = () => this.guarded((() => iK.FKK()));
        if (pK()) return iK;
        const aK = (0, fK.H)();
        if (null !== aK || (0, fK.d)()) return this.noHostWhy = null !== aK ? `its renderer was lost at home: ${aK.why}` : "it is reloading", null;
        const AK = this.deps.createCanvas();
        AK.width = 1, AK.height = 1, this.deps.onPageCanvas(AK);
        const XK = await this.deps.openExtras();
        var VK;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (VK = this.whyStopped) && void 0 !== VK ? VK : lK, null;
        const rK = (0, xK.f)().sampleCount;
        let QK;
        try {
          QK = await (0, LK.Q)(wK, "previewRenderer", AK, rK, SK.d, XK)
        } catch (WK) {
          throw (0, LK.N)(WK) ? await this.deps.onRenderFailed("start_failed", WK) : WK instanceof MK.b && this.stopForTrap(WK), WK
        }
        return this.guarded((() => iK.jKK(QK))) ? ((0, fK.v)(performance.now()), this.samples = rK, (0, EK.e)(rK), this.pageCanvas = AK, (0, zK.g)(this.registryOf(wK)), iK) : pK() ? iK : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const KK of this.previews.values())
          if (!KK.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(KK, wK) {
        for (const VK of this.previews.values()) VK.feed();
        if (this.stopped) return;
        this.module.lE(this.deps.heldLow()), yK.e.beforeFrame(this.module, wK, "home");
        const iK = this.deps.now(),
          pK = KK.frame(wK);
        (0, NK.b)(this.module);
        const aK = this.deps.now() - iK + KK.MKK();
        this.costs.push(aK), this.costs.length > 120 && this.costs.shift();
        const AK = 0 !== (256 & pK),
          XK = 255 & pK;
        this.lastFrameDrew = 0 !== (512 & pK), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & pK);
        for (const VK of this.previews.values()) {
          if (this.stopped) return;
          VK.collect(AK)
        }
        if (!this.stopped) {
          if (0 !== (512 & pK) && this.deps.onDrew(aK), AK) {
            const wK = KK.nKK();
            for (let KK = 0; KK + 1 < wK.length; KK += 2) wK[KK] === IK.S.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(wK[KK], wK[KK + 1])
          }
          if (XK === pw) {
            const wK = KK.eKK(),
              iK = wK[2] === IK.pd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${iK})`), void this.deps.onRenderFailed(iK, void 0, wK[1], wK[2] === IK.pd.RESTORE_LOST)
          }
          if (XK === aw) return this.stop(`renderer error ${KK.dKK()} (detail ${KK.fKK()})`), void this.deps.onFatal(KK.dKK(), KK.fKK());
          if (XK === Aw) return this.stop("the page's renderer went with its session"), void console.warn(`${kK} the previews stopped: the page's renderer went with its session`);
          (0, PK.b)(wK), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? lK : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, fK.d)() && null === (0, fK.H)()
      }
      get isTrapped() {
        return null !== this.module && ((0, MK.d)(this.module) || "failed" === (0, WK.v)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(KK, wK) {
        if (this.settleIfBroken()) return KK;
        try {
          return wK()
        } catch (iK) {
          if (this.stopIfBroken(iK)) return KK;
          throw iK
        }
      }
      guarded(KK) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return KK()
        } catch (wK) {
          throw this.stopIfBroken(wK), wK
        }
      }
      registryOf(KK) {
        return {
          WE: (wK, iK) => {
            this.hostCall(void 0, (() => {
              KK.WE(wK, iK)
            }))
          },
          yE: wK => {
            this.hostCall(void 0, (() => {
              KK.yE(wK)
            }))
          },
          ...void 0 === KK.OE ? {} : {
            OE: (wK, iK) => {
              this.hostCall(void 0, (() => {
                var pK;
                null === (pK = KK.OE) || void 0 === pK || pK.call(KK, wK, iK)
              }))
            }
          },
          ...void 0 === KK.nG ? {} : {
            nG: wK => {
              this.hostCall(void 0, (() => {
                var iK;
                null === (iK = KK.nG) || void 0 === iK || iK.call(KK, wK)
              }))
            }
          },
          ...void 0 === KK.awK ? {} : {
            awK: (wK, iK, pK, aK) => {
              this.hostCall(void 0, (() => {
                var AK;
                null === (AK = KK.awK) || void 0 === AK || AK.call(KK, wK, iK, pK, aK)
              }))
            }
          },
          ...void 0 === KK.pwK ? {} : {
            pwK: (wK, iK, pK, aK) => {
              this.hostCall(void 0, (() => {
                var AK;
                null === (AK = KK.pwK) || void 0 === AK || AK.call(KK, wK, iK, pK, aK)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(lK), (0, zK.g)(null)), !0)
      }
      stopIfBroken(KK) {
        return (0, LK.K)(KK) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,mK.k)(KK)}`), (0, zK.g)(null), this.deps.onRenderFailed("frames_refused", KK), !0) : !(null === this.module || !(0, MK.h)(this.module, KK)) && (this.stopForTrap(KK), !0)
      }
      stopForTrap(KK) {
        this.stop(`their module trapped: ${(0,mK.k)(KK)}`), (0, zK.g)(null), (0, TK.c)("previews", KK)
      }
      stop(KK) {
        this.stopped = !0, this.stopCause ??= KK;
        for (const wK of this.previews.values()) wK.abandon();
        this.noteIdle()
      }
      logError(KK, wK) {
        const iK = `${KK}:${wK}`;
        this.loggedErrors.has(iK) || (this.loggedErrors.add(iK), console.warn(`${kK} error ${KK} (detail ${wK})`))
      }
    }
    let uw = null;

    function Yw() {
      return uw ??= new Pw(function() {
        const KK = (0, DK.s)(UK.clientSideServerUrls.staticUrl, {
          packUrl: KK => {
            var wK, iK;
            return null !== (wK = null === (iK = OK.g.current) || void 0 === iK ? void 0 : iK.modelUrl(KK)) && void 0 !== wK ? wK : null
          }
        });
        return {
          loadModule: jw,
          startModels: async KK => {
            const {
              pageModelPool: wK
            } = await iK.e(61).then((() => iK(56178))), {
              pool: pK
            } = wK(KK);
            return (KK, wK) => pK.build(KK, wK)
          },
          fetchAnimations: async () => (0, aK.gunzipped)(await (0, pK.G)(Ww())),
          playerFile: async () => (await (0, DK.p)()).PLAYER_FILE,
          onAnimationsFailed: (KK, wK) => {
            (0, aK.reportDataLoadFailureLater)("previewAnimations", Ww(), KK, wK)
          },
          provideBuiltInAnimationPack: KK => {
            rK().provide(KK)
          },
          openExtras: fK.D,
          files: KK,
          images: (0, OK.m)((0, hK.n)(KK.url), (() => OK.g.current)),
          pack: OK.g,
          game: dK.d,
          fetchModel: KK => (0, DK.i)(KK),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: KK => requestAnimationFrame(KK),
          cancelFrame: KK => {
            cancelAnimationFrame(KK)
          },
          onRenderFailed: Uw,
          onFatal: (KK, wK) => {
            console.error(`${kK} the previews stopped: renderer error ${KK} (detail ${wK})`)
          },
          onPageCanvas: KK => {
            ZK.b.watch(KK, fK.E)
          },
          onDeviceLost: () => {
            if ((0, fK.E)() === FK.b.webgpu) {
              const KK = (0, HK.f)((0, WK.J)() ? (0, LK.ob)((0, WK.w)()) : null);
              ZK.b.lost(FK.b.webgpu, null === KK || void 0 === KK ? void 0 : KK.message, null === KK || void 0 === KK ? void 0 : KK.reason), qK.M.lost(), yK.e.lost((0, WK.J)() ? (0, WK.w)() : null)
            }
          },
          onDrew: KK => {
            qK.M.drew(), ZK.b.drew(), (0, bK.x)(KK)
          },
          frameDue: bK.E,
          heldLow: bK.B
        }
      }()), uw
    }
    var qw = iK(420),
      gw = iK(42625);
    const Iw = {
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
      Lw = "[bloxd-previews]";

    function Hw(KK, wK) {
      const {
        canvas: iK
      } = wK;
      iK.style.width = "100%", iK.style.height = "100%", iK.style.display = "block", KK.appendChild(iK)
    }

    function hw(KK) {
      const wK = KK.getBoundingClientRect();
      return [wK.width, wK.height]
    }
    const Nw = new WeakSet;

    function bw(KK) {
      const wK = (0, gw.e)(KK),
        iK = null === wK ? -1 : Dw(wK);
      return -1 !== iK ? iK : (Nw.has(KK) || (Nw.add(KK), console.warn(`${Lw} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Cw(KK) {
      return null === KK ? -1 : Dw(KK)
    }

    function Dw(KK) {
      var wK;
      return null !== (wK = Iw[KK]) && void 0 !== wK ? wK : -1
    }
    var Jw = iK(55241),
      Mw = iK(39863),
      Ow = iK(45808);
    const dw = function(KK, wK) {
        const iK = Ow.COSMETIC_MODEL_KEYS.get(KK);
        if (void 0 === iK) return console.warn(`[bloxd-previews] scene model ${KK} isn't a Player attachment model`), null;
        return {
          model: iK,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: wK
        }
      }("preview_scene", -.35),
      fw = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      },
      ew = {
        min: 32,
        max: fw.radius
      };
    class ow {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(KK, wK) {
        const iK = void 0 === KK ? null : (0, Mw.g)(KK),
          pK = void 0 === wK ? null : (0, Mw.e)(wK);
        return iK === this.pet && pK === this.aura || (this.pet = iK, this.aura = pK, this.companions = {
          pet: iK && Fw(iK),
          aura: pK && Zw(pK)
        }), this.companions
      }
    }

    function Fw(KK) {
      var wK;
      const iK = Ow.COSMETIC_MODEL_KEYS.get(KK.model);
      if (void 0 === iK) return console.warn(`[bloxd-previews] pet model ${KK.model} isn't a Player attachment model`), null;
      const {
        scale: pK,
        followOffset: aK,
        yawOffset: AK,
        bobAmplitude: XK,
        bobHz: VK,
        clips: rK
      } = KK;
      return {
        model: iK,
        scale: pK,
        offset: aK,
        yawOffset: AK,
        bobAmplitude: XK,
        bobHz: VK,
        flyClip: null !== (wK = null === rK || void 0 === rK ? void 0 : rK.fly) && void 0 !== wK ? wK : null
      }
    }

    function Zw(KK) {
      const {
        opts: wK,
        half: iK
      } = (0, Jw.c)(KK);
      return {
        opts: JSON.stringify(wK),
        offset: KK.offset,
        half: iK
      }
    }
    var xw = iK(6312),
      yw = iK(42159);

    function zw(KK, wK, iK) {
      return new Promise((pK => {
        const aK = setTimeout((() => {
            AK(), pK(null)
          }), iK),
          AK = wK((() => {
            clearTimeout(aK);
            const wK = KK();
            pK(null === wK ? null : function(KK) {
              if (0 === KK.width || 0 === KK.height) return null;
              const wK = document.createElement("canvas");
              wK.width = KK.width, wK.height = KK.height;
              const iK = wK.getContext("2d");
              return iK ? (iK.drawImage(KK, 0, 0), wK) : null
            }(wK))
          }))
      }))
    }
    var Sw = iK(6918);
    const mw = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Tw {
      constructor(KK, wK, iK, pK, aK) {
        this.onDrawn = aK, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, KK(iK.width, pK[1], pK).then((KK => {
          if (this.closed) return void KK.close();
          Hw(wK, KK);
          const {
            style: iK
          } = KK.canvas;
          iK.position = "absolute", iK.top = "0", iK.visibility = "hidden", this.preview = KK, this.apply()
        })).catch((KK => {
          console.error(`${Lw} couldn't open a lineup figure`, KK)
        }))
      }
      isDrawn(KK) {
        return this.loaded && this.given === KK
      }
      update(KK, wK, iK, pK, aK, AK) {
        this.figure = KK, this.emote = wK, this.shown = iK, this.order = pK, this.span = aK, this.lineup = AK, this.apply()
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.preview) || void 0 === KK || KK.close(), this.preview = null
      }
      apply() {
        var KK;
        const {
          preview: wK,
          figure: iK,
          lineup: pK
        } = this;
        if (null === wK || null === iK) return;
        this.given !== iK ? (this.given = iK, this.loaded = !1, this.setFigure(wK, iK), wK.untilSettled().then((() => {
          this.given !== iK || this.closed || wK.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(wK, iK);
        const {
          left: aK,
          width: AK
        } = this.span;
        wK.resize(AK, pK[1], pK);
        const {
          style: XK
        } = wK.canvas;
        XK.top = -(null !== (KK = iK.lift) && void 0 !== KK ? KK : 0) * pK[1] + "px", XK.left = `${aK}px`, XK.width = `${AK}px`, XK.zIndex = this.order, XK.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(KK, wK) {
        var iK;
        this.givenEmote = this.emote;
        const pK = null === wK.zC ? 0 : null !== (iK = (0, Sw.b)(wK.zC)) && void 0 !== iK ? iK : 0,
          aK = null === this.emote ? bw(wK.animation) : Cw(this.emote);
        KK.setFigure(function(KK) {
          return JSON.stringify(Object.fromEntries(KK.cosmetics))
        }(wK), pK, aK, wK.size)
      }
    }
    class Gw {
      constructor(KK, wK) {
        this.open = wK, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = hw(KK), this.layer = document.createElement("div");
        const {
          style: iK
        } = this.layer;
        iK.position = "relative", iK.isolation = "isolate", iK.overflow = "hidden", iK.width = "100%", iK.height = "100%", iK.pointerEvents = "none", KK.appendChild(this.layer)
      }
      show(KK) {
        this.view = KK, this.place()
      }
      resize(KK, wK) {
        this.size = [KK, wK], this.place()
      }
      close() {
        for (const KK of this.figures) KK.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: KK,
          shown: wK,
          emotes: iK
        } = this.view;
        for (const aK of this.figures.splice(KK.length)) aK.close();
        const {
          size: pK
        } = this;
        KK.forEach(((aK, AK) => {
          var XK, VK;
          const rK = function(KK, wK, iK, pK) {
            let [aK, AK] = pK;
            const XK = (KK + .5) * aK / wK,
              VK = Math.min(Math.max(aK / wK, 2 * iK * AK), 2 * Math.max(XK, aK - XK));
            return {
              left: XK - VK / 2,
              width: VK
            }
          }(AK, KK.length, function(KK) {
            let {
              animation: wK,
              size: iK
            } = KK;
            const {
              aimed: pK,
              ready: aK
            } = mw;
            return (bw(wK) === Iw.gunAimed ? pK : aK) * iK
          }(aK), pK);
          this.figures[AK] ??= new Tw(this.open, this.layer, rK, pK, (() => {
            this.checkDrawn()
          })), this.figures[AK].update(aK, null !== (XK = null === iK || void 0 === iK ? void 0 : iK[AK]) && void 0 !== XK ? XK : null, null !== (VK = wK[AK]) && void 0 !== VK && VK, function(KK, wK) {
            return String(Math.round(1e3 * KK) + wK)
          }(aK.size, AK), rK, pK)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: KK
        } = this;
        var wK;
        KK.figures.every(((wK, iK) => !KK.shown[iK] || this.figures[iK].isDrawn(wK))) && this.drawnView !== KK && (this.drawnView = KK, null === (wK = KK.onDrawn) || void 0 === wK || wK.call(KK))
      }
    }
    const Ew = new Uint32Array(5);

    function kw(KK) {
      return qw.j.indexOf(KK)
    }
    class lw {
      constructor(KK, wK) {
        this.preview = KK, this.showView = wK
      }
      show(KK) {
        this.showView(this.preview, KK)
      }
      resize(KK, wK) {
        this.preview.resize(KK, wK)
      }
      close() {
        this.preview.close()
      }
    }
    class nw {
      constructor(KK) {
        this.preview = KK, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Ew, this.tunings = new ow, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, xw.i)(KK, (() => {
          var KK;
          return this.sceneShown ? ew : null !== (KK = this.zoom) && void 0 !== KK ? KK : xw.h
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => KK.canvas,
          captureFrame: wK => zw((() => KK.isClosed ? null : KK.canvas), bK.c, wK),
          isolateHead: () => {
            console.warn(`${Lw} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Lw} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Lw} fitOutfit: noa's character preview only`)
          },
          drawAt: wK => {
            KK.drawAt(wK)
          }
        }, this.apply(), this.ready = KK.untilSettled().then((() => {
          if (KK.isStopped) throw new Error(`${Lw} the previews stopped before the character drew: ${KK.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(KK, wK) {
        this.cosmetics[KK] = wK, this.apply()
      }
      setArmour(KK) {
        KK.length === this.armour.length && KK.every(((KK, wK) => KK === this.armour[wK])) || (this.armour = KK, this.apply())
      }
      showScene(KK) {
        if (KK !== this.sceneShown && (this.sceneShown = KK, this.preview.setScene(KK ? dw : null), KK)) {
          const {
            alpha: KK,
            beta: wK,
            radius: iK
          } = fw;
          this.preview.setOrbit({
            alpha: KK,
            beta: wK,
            radius: iK
          })
        }
      }
      setParked(KK) {
        this.preview.setParked(KK)
      }
      setStill(KK) {
        this.preview.setStill(KK)
      }
      setNametag(KK) {
        var wK;
        if (this.nametag = KK, null === (wK = this.stopRasteringNametag) || void 0 === wK || wK.call(this), this.stopRasteringNametag = null, null === KK || void 0 === KK || !KK.name) return void this.preview.setNametag("", "null", "null");
        const iK = () => {
          this.preview.setNametag(KK.name, JSON.stringify(KK.nameColour), JSON.stringify(KK.ranks))
        };
        yw.m.untilLoadedFor(KK.name).then((() => {
          this.nametag !== KK || this.preview.isClosed || (iK(), this.stopRasteringNametag = (0, yw.j)(iK))
        }))
      }
      playEmote(KK) {
        null === KK || KK !== this.emote ? (this.emote = KK, this.apply()) : this.preview.replay()
      }
      untilDrawn(KK) {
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
      setOrbit(KK) {
        let {
          yaw: wK,
          pitch: iK,
          radius: pK
        } = KK;
        const aK = this.preview.orbit;
        null !== aK && this.preview.setOrbit({
          alpha: wK,
          beta: iK,
          radius: null !== pK && void 0 !== pK ? pK : aK.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(KK) {
        this.zoom = KK;
        const wK = this.preview.orbit;
        null !== KK && null !== wK && this.preview.setOrbit({
          ...wK,
          radius: KK.radius
        })
      }
      resize(KK, wK, iK) {
        this.preview.resize(KK, wK, void 0, iK)
      }
      close() {
        var KK;
        null === (KK = this.stopRasteringNametag) || void 0 === KK || KK.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Cw(this.emote));
        const KK = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        KK !== this.companions && (this.companions = KK, this.preview.setCompanions(KK))
      }
    }

    function Bw(KK, wK) {
      let {
        mobType: iK,
        variation: pK,
        animation: aK
      } = wK;
      KK.setMob(kw(iK), null !== pK && void 0 !== pK ? pK : "", 1, bw(aK))
    }

    function Ki(KK, wK) {
      let {
        mobType: iK,
        variation: pK,
        metaInfo: aK,
        tamed: AK
      } = wK;
      KK.setPet(kw(iK), pK, aK, AK)
    }
    const wi = {
      player: Kw,
      store: ww,
      showcase: iw
    };
    class ii {
      constructor(KK) {
        this.page = KK, this.client = "wasm"
      }
      async openMob(KK) {
        return new lw(await this.open(KK, BK), Bw)
      }
      async openPet(KK) {
        return new lw(await this.open(KK, BK), Ki)
      }
      openMobLineup(KK) {
        return new Gw(KK, ((KK, wK, iK) => this.page.openPreview(BK, KK, wK, iK)))
      }
      async openCharacter(KK, wK) {
        return new nw(await this.open(KK, wi[wK]))
      }
      async open(KK, wK) {
        const [iK, pK] = hw(KK), aK = await this.page.openPreview(wK, iK, pK);
        return Hw(KK, aK), aK
      }
    }
  },
  55231: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55233: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
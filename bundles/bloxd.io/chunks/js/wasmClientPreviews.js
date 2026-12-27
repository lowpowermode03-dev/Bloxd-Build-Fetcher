export const id = 84;
export const ids = [84];
export const modules = {
  55077: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => pZ
    });
    var aZ = QZ(3988);

    function sZ(ZZ) {
      return void 0 === ZZ ? void 0 : [ZZ[0], ZZ[1], ZZ[2]]
    }

    function GZ(ZZ) {
      const fZ = ZZ.particles;
      return {
        opts: {
          texture: fZ.texture,
          capacity: fZ.capacity,
          minLifeTime: fZ.minLifeTime,
          maxLifeTime: fZ.maxLifeTime,
          minSize: fZ.minSize,
          maxSize: fZ.maxSize,
          minEmitPower: fZ.minEmitPower,
          maxEmitPower: fZ.maxEmitPower,
          emitRate: fZ.emitRate,
          gravity: sZ(fZ.gravity),
          dir1: sZ(fZ.dir1),
          dir2: sZ(fZ.dir2),
          colorGradients: fZ.colorGradients,
          blendMode: fZ.blendMode
        },
        half: [fZ.width / 2, fZ.height / 2, fZ.depth / 2]
      }
    }

    function pZ(ZZ, fZ) {
      const QZ = QZ => {
        switch (ZZ.blendMode) {
          case aZ.d.OneOne:
            return [QZ[0] * fZ, QZ[1] * fZ, QZ[2] * fZ, QZ[3]];
          case aZ.d.Multiply:
            return [255 - (255 - QZ[0]) * fZ, 255 - (255 - QZ[1]) * fZ, 255 - (255 - QZ[2]) * fZ, QZ[3]];
          default:
            return [QZ[0], QZ[1], QZ[2], QZ[3] * fZ]
        }
      };
      return {
        ...ZZ,
        colorGradients: ZZ.colorGradients.map((ZZ => ({
          ...ZZ,
          minColor: QZ(ZZ.minColor),
          ...ZZ.maxColor && {
            maxColor: QZ(ZZ.maxColor)
          }
        })))
      }
    }
  },
  39872: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ,
      f: () => rZ,
      i: () => yZ
    });
    var aZ = QZ(155);
    const sZ = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let GZ = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      pZ = sZ;
    new Map, new Map, new Map;

    function yZ(ZZ) {
      var fZ;
      return null !== (fZ = (0, aZ.e)(GZ, ZZ)) && void 0 !== fZ ? fZ : null
    }

    function rZ(ZZ) {
      var fZ;
      return null !== (fZ = (0, aZ.e)(pZ, ZZ)) && void 0 !== fZ ? fZ : null
    }

    function NZ(ZZ, fZ) {
      const QZ = ZZ[fZ];
      return void 0 === QZ || null === ("pet" === fZ ? yZ(QZ) : rZ(QZ)) ? null : QZ
    }
  },
  42688: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      g: () => GZ
    });
    const aZ = new WeakMap;

    function sZ(ZZ, fZ) {
      return aZ.set(ZZ, fZ), ZZ
    }

    function GZ(ZZ) {
      var fZ;
      return null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
    }
  },
  42092: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      h: () => sZ,
      k: () => pZ
    });
    const aZ = 4e5,
      sZ = 16e5,
      GZ = 2;

    function pZ(ZZ, fZ, QZ) {
      let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
      const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
      return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
    }
  },
  55056: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      WasmPreviewHost: () => GQ,
      pageBuiltInAnimationPack: () => CZ,
      pagePreviews: () => bf,
      previewModule: () => Cf
    });
    var aZ = QZ(3420),
      sZ = QZ(475);
    const GZ = "[bloxd-wasm-client]";

    function pZ(ZZ) {
      const fZ = {
        wasm: "unknown",
        client: String(sZ.d)
      };
      try {
        var QZ;
        fZ.wasm = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.fK()) && void 0 !== QZ ? QZ : fZ.wasm
      } catch {}
      return fZ
    }
    async function yZ(ZZ) {
      if (ZZ.length < 2 || 31 !== ZZ[0] || 139 !== ZZ[1]) return ZZ;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: fZ
        } = await QZ.e(329).then((() => QZ(43203)));
        return fZ(ZZ)
      }
      const fZ = new Blob([ZZ]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(fZ).arrayBuffer())
    }

    function rZ(ZZ, fZ, aZ, sZ) {
      Promise.resolve().then((() => QZ(42360))).then((QZ => {
        let {
          reportDataLoadFailure: GZ
        } = QZ;
        GZ(ZZ, fZ, aZ, sZ)
      }), (fZ => {
        console.warn(`${GZ} ${ZZ} didn't load, and the report couldn't be sent`, aZ.error, fZ)
      }))
    }
    const NZ = [3e4, 12e4, 3e5];
    class gZ {
      constructor(ZZ) {
        this.deps = ZZ, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((ZZ => {
          this.resolveSet = ZZ
        }))
      }
      provide(ZZ) {
        return this.loading ??= this.load(ZZ), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(ZZ) {
        if (null !== this.setBytes) {
          if (ZZ.yR(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const fZ = this.instance,
          QZ = pZ(ZZ),
          aZ = await async function(ZZ, fZ) {
            let QZ;
            try {
              QZ = await ZZ()
            } catch (aZ) {
              return {
                stage: "fetch",
                error: aZ
              }
            }
            try {
              return fZ(QZ) ? null : {
                stage: "decode",
                error: null
              }
            } catch (aZ) {
              return {
                stage: "decode",
                error: aZ
              }
            }
          }((() => this.deps.fetch()), (QZ => {
            if (fZ !== this.instance) return this.setBytes = QZ, !0;
            const aZ = ZZ.yR(QZ);
            return aZ && (this.setBytes = QZ, this.resolveSet(QZ)), aZ
          }));
        if (null !== aZ && fZ === this.instance) {
          if ("fetch" === aZ.stage) {
            this.loading = null;
            const QZ = NZ[this.retries++];
            void 0 !== QZ && this.deps.later((() => {
              fZ === this.instance && this.provide(ZZ)
            }), QZ)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(aZ, QZ))
        }
      }
    }
    let IZ = null;

    function CZ() {
      return IZ ??= new gZ({
        fetch: async () => yZ(await (0, aZ.v)(KZ(), {
          priority: "low"
        })),
        onFailed: (ZZ, fZ) => {
          rZ("builtInAnimations", KZ(), ZZ, fZ)
        },
        later: (ZZ, fZ) => {
          setTimeout(ZZ, fZ)
        }
      }), IZ
    }

    function KZ() {
      return QZ(55063)
    }
    var vZ = QZ(3416),
      uZ = QZ(1514),
      qZ = QZ(2275),
      zZ = QZ(7422);
    const hZ = "taken";

    function oZ(ZZ) {
      return `previewDraws${ZZ}`
    }
    const nZ = ", frame not whole";
    class JZ {
      constructor(ZZ, fZ) {
        this.id = ZZ, this.openedAt = fZ, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(ZZ) {
        this.look(ZZ, "shown")
      }
      held(ZZ) {
        this.look(ZZ, "held")
      }
      note() {
        var ZZ;
        const fZ = null === (ZZ = window.bloxdRenderDebug) || void 0 === ZZ ? void 0 : ZZ[oZ(this.id)];
        return void 0 === fZ || fZ === hZ ? null : fZ
      }
      look(ZZ, fZ) {
        if (this.done) return;
        "shown" === fZ ? this.shownAt ??= ZZ : this.heldAt ??= ZZ;
        const QZ = this.note();
        null === QZ || QZ.endsWith(nZ) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", ZZ, QZ)
      }
      timedOut() {
        var ZZ;
        const fZ = this.note(),
          QZ = !(null !== fZ && !fZ.endsWith(nZ)) && null !== this.heldAt,
          aZ = QZ ? this.heldAt : null !== (ZZ = this.shownAt) && void 0 !== ZZ ? ZZ : this.heldAt;
        this.log(QZ ? "held" : "shown", null !== aZ && void 0 !== aZ ? aZ : this.openedAt, null !== fZ && void 0 !== fZ ? fZ : "no renderer note in 5 s")
      }
      log(ZZ, fZ, QZ) {
        this.stop();
        const aZ = window.bloxdRenderDebug;
        void 0 !== aZ && (aZ[oZ(this.id)] = hZ), (0, qZ.i)("preview", `${ZZ} ${this.id} after ${Math.round(fZ-this.openedAt)} ms: ${QZ}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var ZZ;
        this.stop(), null === (ZZ = window.bloxdRenderDebug) || void 0 === ZZ || delete ZZ[oZ(this.id)]
      }
    }
    var cZ = QZ(1024),
      bZ = QZ(7156),
      AZ = QZ(5143),
      WZ = QZ(1018),
      SZ = QZ(2464),
      LZ = QZ(8383),
      eZ = QZ(42254),
      MZ = QZ(42302),
      XZ = QZ(44733),
      dZ = QZ(44816),
      EZ = (QZ(42411), QZ(42087));
    var tZ = QZ(42496),
      iZ = QZ(42505),
      HZ = QZ(42508),
      PZ = QZ(42270),
      UZ = QZ(44795),
      kZ = QZ(44799),
      VZ = QZ(42249),
      DZ = QZ(44594),
      YZ = QZ(44631),
      OZ = QZ(42544),
      FZ = QZ(44660),
      TZ = QZ(44667),
      RZ = QZ(44653),
      mZ = QZ(44739),
      lZ = QZ(42129),
      xZ = QZ(42053),
      wZ = QZ(3407),
      jZ = QZ(42092);
    const BZ = "[bloxd-previews]",
      Zf = "their module trapped elsewhere",
      ff = "it has no renderer build",
      Qf = 0,
      af = 1,
      sf = 2,
      Gf = 3,
      pf = 1,
      yf = 2,
      rf = 3,
      Nf = 0,
      gf = 1,
      If = 2;

    function Cf(ZZ) {
      const fZ = ZZ,
        QZ = (0, eZ.qb)(ZZ),
        aZ = (0, eZ.A)(ZZ);
      return null !== QZ && null !== aZ && "function" === typeof fZ.aT && "function" === typeof fZ.eT && "function" === typeof fZ.pR && "function" === typeof fZ.rR ? fZ : null
    }

    function Kf() {
      return QZ(55068)
    }
    async function vf(ZZ, fZ, aZ) {
      var sZ;
      let GZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ZZ && (0, VZ.x)();
      const yZ = kZ.e.inGame(),
        rZ = await (0, VZ.P)();
      if (null === rZ || (0, eZ.D)(rZ) || (0, VZ.f)()) return;
      const NZ = "webgpu" === rZ.backend;
      if (!NZ && "lost" !== ZZ) return;
      const gZ = NZ && (0, WZ.p)(rZ.adapter, null !== aZ && void 0 !== aZ ? aZ : null, "lost" === ZZ, GZ),
        IZ = null !== (sZ = "lost" === ZZ ? (0, MZ.h)((0, vZ.O)() ? (0, eZ.qb)((0, vZ.z)()) : null) : void 0) && void 0 !== sZ ? sZ : fZ,
        CZ = NZ ? (0, eZ.Mb)(ZZ, void 0, (0, MZ.c)(IZ)) : (0, SZ.l)() ? null : SZ.e;
      if (null === CZ) {
        (0, VZ.o)(), yZ && (0, bZ.f)();
        try {
          await async function(ZZ, fZ, aZ, sZ, GZ) {
            let {
              from: yZ,
              restoreLost: rZ,
              adapterRemembered: NZ
            } = GZ;
            const gZ = (0, vZ.O)(),
              {
                flushCrashReports: IZ,
                reportRenderReload: CZ
              } = await Promise.resolve().then((() => QZ(42360)));
            CZ(ZZ.backend, sZ, pZ(gZ ? (0, vZ.z)() : null), {
              from: yZ,
              cause: fZ,
              restoreLost: rZ,
              adapterRemembered: NZ,
              hiddenRestores: RZ.c.restored,
              ...uf(ZZ, fZ, aZ)
            }), await IZ(YZ.b)
          }(rZ, ZZ, IZ, null !== aZ && void 0 !== aZ ? aZ : "start_failed" === ZZ ? 0 : 1, {
            from: yZ ? "game" : "home",
            restoreLost: GZ,
            adapterRemembered: gZ
          })
        } catch (uZ) {
          console.warn(`${BZ} ${rZ.backend} failed at home (${ZZ}), and its report couldn't be sent`, uZ)
        }
        await (0, AZ.f)(), (0, YZ.d)()
      } else {
        var KZ;
        const fZ = uf(rZ, ZZ, IZ),
          aZ = `${NZ?"WebGPU":"WebGL"} failed at home (${ZZ}${void 0===fZ.error?"":`: ${fZ.error instanceof Error?fZ.error.message:(0,xZ.g)(fZ.error)}`}) and ${CZ}`;
        console.warn(`${BZ} ${aZ}: the previews stop`, null !== (KZ = fZ.error) && void 0 !== KZ ? KZ : ""), (0, VZ.q)({
          why: aZ,
          webgpu: NZ
        });
        try {
          const {
            countRenderLost: aZ
          } = await Promise.resolve().then((() => QZ(42360)));
          aZ(ZZ, fZ.error, fZ.context)
        } catch (qZ) {
          console.warn(`${BZ} ${rZ.backend} failed at home (${ZZ}), and its count couldn't be sent`, qZ)
        }
      }
    }

    function uf(ZZ, fZ, QZ) {
      let {
        adapter: aZ
      } = ZZ;
      return {
        error: QZ,
        context: {
          adapter: aZ,
          boundAtMs: "start_failed" === fZ ? null : (0, VZ.H)(),
          indirectHangs: (0, VZ.z)(),
          restoresSkipped: (0, VZ.L)()
        }
      }
    }
    let qf = ff;
    async function zf(ZZ) {
      if (!(0, vZ.O)()) {
        await (null === ZZ || void 0 === ZZ ? void 0 : ZZ("renderer pick", {
          longStep: !0
        }));
        const fZ = await (0, VZ.P)();
        if (null === fZ) return qf = ff, null;
        if ((0, eZ.D)(fZ)) return qf = function(ZZ) {
          return (0, eZ.F)(ZZ) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ZZ.missing.join(", ")}`
        }(fZ), null;
        const QZ = await fZ.load();
        if (await (null === ZZ || void 0 === ZZ ? void 0 : ZZ("renderer instantiation", {
            longStep: !0
          })), await (0, DZ.c)(QZ), !(0, vZ.O)()) return qf = `its ${fZ.backend} renderer build didn't load`, null
      }
      const fZ = Cf((0, vZ.z)());
      return null === fZ && (qf = "its module has no previews"), fZ
    }
    class hf {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.page = ZZ, this.host = fZ, this.id = QZ, this.canvas = aZ, this.size = sZ, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const pZ = {
            ...GZ.images,
            glbUrl: ZZ => {
              var fZ;
              return null !== (fZ = this.models.drawnUrl(ZZ)) && void 0 !== fZ ? fZ : GZ.images.glbUrl(ZZ)
            }
          },
          yZ = fZ => ZZ.modelFile(fZ);
        this.images = new XZ.d(pZ, (ZZ => {
          console.warn(`${BZ} image ${ZZ.key.kind}:${ZZ.key.index}:${ZZ.key.word} failed`, ZZ.error)
        }), {
          fetchFile: yZ,
          fetchImage: fZ => ZZ.imageFile(fZ),
          onLateAnswer: () => {
            this.changed()
          }
        }), ZZ.startModels(), this.models = new tZ.g(GZ.files, ((fZ, QZ) => ZZ.buildModel(fZ, QZ)), (ZZ => {
          console.warn(`${BZ} model file ${ZZ.file} (${ZZ.url}) failed`, ZZ.error)
        }), {
          fetchFile: yZ,
          onWritten: (ZZ, fZ) => {
            this.images.glbWritten(ZZ, fZ)
          },
          onTaken: (ZZ, fZ) => {
            this.images.glbTaken(ZZ, fZ)
          }
        }), this.write = (ZZ, fZ, QZ) => {
          if (this.closed) return !0;
          if (ZZ === tZ.d) {
            const ZZ = new DataView(QZ.buffer, QZ.byteOffset, HZ.c),
              aZ = ZZ.getUint32(0, !0),
              sZ = ZZ.getUint32(HZ.g, !0),
              GZ = this.page.hostCall(If, (() => this.host.rZZ(this.id, aZ, fZ, QZ.subarray(HZ.c))));
            return this.outcomes.push([sZ, GZ]), !0
          }
          return ZZ === XZ.c && (this.page.hostCall(void 0, (() => {
            this.host.gZZ(this.id, QZ)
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
      resize(ZZ, fZ, QZ, aZ) {
        if (this.closed) return;
        this.shownAt = [ZZ, fZ, QZ, aZ];
        const sZ = this.drawScale,
          [GZ, pZ] = null === sZ ? (0, jZ.k)(ZZ, fZ, this.page.dpr(), QZ, aZ) : [Math.max(1, Math.floor(ZZ * sZ)), Math.max(1, Math.floor(fZ * sZ))];
        GZ === this.size[0] && pZ === this.size[1] || (this.size = [GZ, pZ], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, GZ, pZ)
        })), this.changed())
      }
      drawAt(ZZ) {
        this.drawScale = ZZ, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(ZZ, fZ, QZ, aZ) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.qZZ(this.id, ZZ, fZ, QZ, aZ))))
      }
      setPet(ZZ, fZ, QZ, aZ) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.oZZ(this.id, ZZ, fZ, QZ, aZ))))
      }
      setPlayer(ZZ, fZ, QZ) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.KZZ(this.id, ZZ, fZ, QZ))))
      }
      setCompanions(ZZ) {
        var fZ;
        let {
          pet: QZ,
          aura: aZ
        } = ZZ;
        if (this.closed) return;
        const sZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.model) && void 0 !== fZ ? fZ : -1,
          GZ = new Float64Array(QZ ? [QZ.scale, ...QZ.offset, QZ.yawOffset, QZ.bobAmplitude, QZ.bobHz] : []),
          pZ = new Float64Array(aZ ? [...aZ.offset, ...aZ.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ZZ, fZ;
          this.host.CZZ(this.id, sZ, GZ, null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.flyClip) && void 0 !== ZZ ? ZZ : "", null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.opts) && void 0 !== fZ ? fZ : "", pZ)
        }))
      }
      setScene(ZZ) {
        if (this.closed) return;
        const fZ = new Float64Array(ZZ ? [ZZ.scale, ...ZZ.offset, ZZ.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var QZ;
          this.host.nZZ(this.id, null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.model) && void 0 !== QZ ? QZ : -1, fZ)
        }))
      }
      turn(ZZ) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, ZZ)
        })))
      }
      setNametag(ZZ, fZ, QZ) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.zZZ(this.id, ZZ, fZ, QZ)
        })))
      }
      setFigure(ZZ, fZ, QZ, aZ) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.vZZ(this.id, ZZ, fZ, QZ, aZ))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const ZZ = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === ZZ || ZZ.length < 3 ? null : {
          alpha: ZZ[0],
          beta: ZZ[1],
          radius: ZZ[2]
        }
      }
      setOrbit(ZZ) {
        let {
          alpha: fZ,
          beta: QZ,
          radius: aZ
        } = ZZ;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.hZZ(this.id, fZ, QZ, aZ)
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
      setParked(ZZ) {
        this.closed || ZZ === this.parked || (this.parked = ZZ, ZZ ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ZZ) {
        this.closed || ZZ === this.still || (this.still = ZZ, ZZ || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ZZ => {
          this.settled.push(ZZ)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((ZZ => {
          this.shownWaits.push(ZZ), this.page.wake()
        }))
      }
      get lastShown() {
        return this.holdsPicture ? this.shownWhole ? "whole" : "capped" : null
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, UZ.g)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, EZ.r)(), this.page.wake()
      }
      endRestage() {
        var ZZ;
        this.restaging = !1, null === (ZZ = this.restageHold) || void 0 === ZZ || ZZ.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ZZ, fZ] of this.outcomes) {
          const QZ = fZ === Nf ? [] : [fZ === gf ? ZZ : (ZZ | tZ.f) >>> 0];
          this.models.taken(ZZ, QZ)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ZZ) {
        let fZ = !1;
        if (ZZ) {
          const ZZ = this.host.bZZ(this.id);
          for (const fZ of ZZ) this.models.request(fZ);
          const QZ = this.host.cZZ(this.id);
          QZ.length > 0 && this.images.onEvent(QZ), fZ = ZZ.length > 0 || QZ.length > 0
        }
        this.changedSinceFrame = !1;
        const QZ = fZ || this.loading;
        this.quiet = QZ ? 0 : this.quiet + 1;
        const aZ = performance.now(),
          sZ = null === this.collectedAt ? 0 : Math.min(Math.max(aZ - this.collectedAt, 0), 100);
        if (this.collectedAt = aZ, QZ) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var GZ;
          this.shownWhole = !0, this.unshownMs = 0, null === (GZ = this.debugWatch) || void 0 === GZ || GZ.shown(aZ)
        } else {
          var pZ;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += sZ, this.unshownMs >= 1e4) null === (pZ = this.debugWatch) || void 0 === pZ || pZ.held(aZ)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(ZZ) {
        var fZ;
        this.page.hostCall(void 0, (() => {
          const fZ = this.host.close(this.id);
          fZ.length > 0 && this.images.onEvent(fZ), this.page.isBroken || ZZ.pR(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (fZ = this.debugWatch) || void 0 === fZ || fZ.close()
      }
      resolveSettled() {
        this.settled = of(this.settled)
      }
      resolveShown() {
        this.shownWaits = of(this.shownWaits)
      }
    }

    function of(ZZ) {
      for (const fZ of ZZ) fZ();
      return []
    }
    class nf {
      constructor(ZZ) {
        this.deps = ZZ, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = ff, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ZZ => {
            this.modelsFailed(ZZ)
          },
          onWorkerLost: ZZ => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${BZ} a model worker was lost: ${ZZ}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.VK = {
          setShaderPack: (ZZ, fZ, QZ, aZ, sZ) => this.takeShaderPack((GZ => GZ.P_(ZZ, fZ, QZ, aZ, sZ))),
          setShaderPackPreset: (ZZ, fZ) => this.takeShaderPack((QZ => QZ.aU(ZZ, fZ)))
        }, this.frame = ZZ => {
          this.frameId = null;
          const fZ = this.host;
          if (!(null === fZ || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ZZ)) try {
              this.drawFrame(fZ, ZZ)
            } catch (QZ) {
              this.stopIfBroken(QZ) || this.stop(`their frame threw: ${(0,xZ.g)(QZ)}`), console.warn(`${BZ} the previews stopped: their frame threw`, QZ)
            } else this.startFrames()
        }, ZZ.pack.onChange((() => {
          this.packChanged()
        })), ZZ.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ZZ of this.previews.values()) ZZ.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ZZ of this.previews.values()) ZZ.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.host) || void 0 === fZ ? void 0 : fZ.attached()) && void 0 !== ZZ && ZZ
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ZZ, fZ) => ZZ + fZ), 0) / this.costs.length
      }
      async bindSession(ZZ, fZ, QZ) {
        const aZ = this.binding,
          sZ = this.sessionEnds;
        try {
          const GZ = this.hostOf(ZZ);
          if (!GZ.NZZ()) {
            const fZ = (0, TZ.f)().sampleCount,
              pZ = await QZ(fZ);
            if (this.sessionEnds !== sZ) return this.keepRendererOfEndedSession(ZZ, GZ, pZ, fZ, aZ), fZ;
            if (!GZ.E_(pZ)) throw new Error("the page has a renderer already");
            (0, VZ.u)(performance.now()), this.samples = fZ, (0, mZ.g)((0, eZ.A)(ZZ))
          }
          if (!GZ.attach(fZ)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === aZ && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ZZ, fZ, QZ, aZ, sZ) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== sZ) try {
          QZ.free()
        } catch (GZ) {
          console.warn(`${BZ} an ended session's renderer didn't free`, GZ)
        } else fZ.E_(QZ) && ((0, VZ.u)(performance.now()), this.samples = aZ, (0, mZ.g)(this.registryOf(ZZ)))
      }
      async beginSession() {
        var ZZ;
        let fZ = () => {};
        const QZ = new Promise((ZZ => {
          fZ = ZZ
        }));
        this.binding = {
          done: QZ,
          release: fZ
        }, await (null === (ZZ = this.opening) || void 0 === ZZ ? void 0 : ZZ.catch((() => null)));
        const aZ = this.pageCanvas;
        return this.pageCanvas = null, aZ
      }
      endSession(ZZ) {
        var fZ, QZ;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ZZ, this.endBinding(), ZZ) {
          try {
            var aZ;
            null === (aZ = this.host) || void 0 === aZ || aZ.detach()
          } catch (sZ) {
            return void console.warn(`${BZ} the session's core kept the page's renderer`, sZ)
          }!0 === (null === (fZ = this.host) || void 0 === fZ ? void 0 : fZ.attached()) && console.warn(`${BZ} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (QZ = this.host) || void 0 === QZ ? void 0 : QZ.NZZ()) && (0, mZ.g)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(ZZ) {
        return this.idleListeners.add(ZZ), this.noteIdle(), () => {
          this.idleListeners.delete(ZZ)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const ZZ = [...this.idleListeners];
        this.idleListeners.clear();
        for (const QZ of ZZ) try {
          QZ()
        } catch (fZ) {
          console.warn(`${BZ} a wait for the previews to close threw`, fZ)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const ZZ = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, mZ.g)(null);
        try {
          null === ZZ || void 0 === ZZ || ZZ.free()
        } catch (fZ) {
          console.warn(`${BZ} the previews' host didn't free as the core recycled`, fZ)
        }
        return !0
      }
      endBinding() {
        var ZZ;
        null === (ZZ = this.binding) || void 0 === ZZ || ZZ.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(ZZ, fZ, QZ, aZ) {
        const sZ = await this.renderingHost(),
          GZ = this.module;
        if (null === sZ || null === GZ) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(sZ), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(GZ)
        }));
        const pZ = this.nextId++,
          yZ = this.deps.createCanvas(),
          [rZ, NZ] = (0, jZ.k)(fZ, QZ, this.deps.dpr(), aZ);
        yZ.width = rZ, yZ.height = NZ;
        const gZ = !!(0, qZ.l)("preview") && ((0, zZ.d)().previewNotes = "1", !0);
        if (!this.guarded((() => (GZ.eT(pZ, yZ), sZ.open(pZ, rZ, NZ, ZZ))))) throw this.hostCall(void 0, (() => {
          GZ.pR(pZ)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const IZ = new hf(this, sZ, pZ, yZ, [rZ, NZ], this.deps);
        return gZ && (IZ.debugWatch = function(ZZ, fZ, QZ, aZ, sZ) {
          return sZ.catch((() => null)).then((sZ => {
            (0, qZ.i)("preview", function(ZZ, fZ, QZ, aZ, sZ) {
              const GZ = null === sZ ? "unknown" : function(ZZ) {
                  return !0 === ZZ ? "on" : !1 === ZZ ? "off" : "default"
                }(sZ.lifeformFold),
                pZ = null === sZ ? "unknown" : !0 === sZ.iosWebKit15 ? "yes" : "no";
              return `open ${ZZ} framing ${fZ} ${QZ[0]}x${QZ[1]} backend ${null!==aZ&&void 0!==aZ?aZ:"none"} lifeformFold ${GZ} iosWebKit15 ${pZ}`
            }(ZZ, fZ, QZ, aZ, sZ))
          })), new JZ(ZZ, performance.now())
        }(pZ, ZZ, [rZ, NZ], (0, VZ.C)(), this.deps.openExtras())), this.previews.set(pZ, IZ), this.startFrames(), IZ
      }
      prefetch(ZZ) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ZZ) : Promise.resolve(this.module)).then((async fZ => {
          null !== fZ && (await (null === ZZ || void 0 === ZZ ? void 0 : ZZ("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ZZ) {
        return this.prefetchedOr(ZZ, this.deps.fetchModel)
      }
      imageFile(ZZ) {
        return this.prefetchedOr(ZZ, aZ.v)
      }
      prefetchedOr(ZZ, fZ) {
        const QZ = this.prefetchedFiles.get(ZZ);
        return void 0 === QZ ? fZ(ZZ) : QZ.catch((() => fZ(ZZ)))
      }
      async prefetchPlayerFiles() {
        const ZZ = this.deps.playerFile().then((ZZ => this.deps.files.url(ZZ))),
          fZ = await Promise.all([ZZ, this.deps.images.lifeformAtlasUrl(UZ.c)]).catch((() => null));
        if (null === fZ) return;
        const [QZ, aZ] = fZ, sZ = (ZZ, fZ) => {
          if (null === ZZ) return;
          const QZ = fZ(ZZ);
          this.prefetchedFiles.set(ZZ, QZ), QZ.catch((() => {
            this.prefetchedFiles.delete(ZZ)
          }))
        };
        sZ(QZ, (ZZ => this.modelFile(ZZ))), sZ(aZ, (ZZ => this.imageFile(ZZ)))
      }
      loadModule(ZZ) {
        return this.moduleLoad ??= this.deps.loadModule(ZZ).then((ZZ => (null === ZZ && (this.moduleLoad = null), ZZ)), (ZZ => {
          throw this.moduleLoad = null, ZZ
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((ZZ => {
          throw this.animationTable = null, ZZ
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((ZZ => (this.modelsFailed(ZZ), () => new Promise((() => {})))))
      }
      buildModel(ZZ, fZ) {
        return this.startModels(), this.models.then((QZ => QZ(ZZ, fZ))).then((ZZ => this.unavailable ? new Promise((() => {})) : ZZ))
      }
      restartModelsIfFailed() {
        const ZZ = [...this.previews.values()].some((ZZ => !ZZ.idleParked));
        !this.unavailable || this.modelsRestarted || ZZ || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ZZ) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${BZ} the model workers didn't start: models won't draw in the previews`, ZZ))
      }
      called(ZZ) {
        return 0 !== ZZ && this.logError(ZZ, 0), ZZ
      }
      closePreview(ZZ) {
        this.previews.delete(ZZ.id), null !== this.module && ZZ.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const ZZ = this.host;
        if (null === ZZ || this.stopped) return;
        let fZ;
        try {
          fZ = this.guarded((() => ZZ.sZZ(this.deps.now())))
        } catch {
          return
        }
        fZ >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(fZ) + 1))
      }
      hostOf(ZZ) {
        if (null !== this.module && this.module !== ZZ) throw new Error("a second renderer module on one page");
        return this.module = ZZ, null === this.host && (this.host = this.guarded((() => new ZZ.aT)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ZZ
        } = this;
        null !== ZZ && this.outsideCall("the game's start or end", (() => {
          ZZ.uZZ(this.deps.game.inGame())
        }))
      }
      takeShaderPack(ZZ) {
        return this.shaderPackCall = ZZ, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: ZZ,
          shaderPackCall: fZ
        } = this;
        null !== ZZ && null !== fZ && (this.outsideCall("the shader pack's hand-over", (() => {
          fZ(ZZ) || console.warn(`${BZ} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ZZ, fZ) {
        try {
          this.hostCall(void 0, fZ)
        } catch (QZ) {
          this.stop(`${ZZ} threw: ${(0,xZ.g)(QZ)}`), console.warn(`${BZ} the previews stopped: ${ZZ} threw`, QZ)
        }
      }
      async loadAnimations(ZZ) {
        const fZ = pZ(null),
          QZ = this.module;
        try {
          fZ.wasm = null === QZ ? fZ.wasm : this.hostCall(fZ.wasm, (() => QZ.fK()))
        } catch {}
        let aZ, sZ;
        try {
          aZ = await this.fetchAnimationTable()
        } catch (GZ) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: GZ
          }, fZ)
        }
        if (!this.settleIfBroken()) {
          try {
            sZ = ZZ.IZZ(aZ)
          } catch (GZ) {
            if (this.stopIfBroken(GZ)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: GZ
            }, fZ)
          }
          sZ || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, fZ)
        }
      }
      async renderingHost() {
        var ZZ;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (ZZ = this.whyStopped) && void 0 !== ZZ ? ZZ : Zf, null;
        const fZ = this.host;
        return null !== fZ && this.guarded((() => fZ.NZZ())) ? fZ : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var ZZ;
        const fZ = null !== (ZZ = this.module) && void 0 !== ZZ ? ZZ : await this.loadModule();
        if (null === fZ) return this.noHostWhy = qf, null;
        const QZ = this.hostOf(fZ),
          aZ = () => this.guarded((() => QZ.NZZ()));
        if (aZ()) return QZ;
        const sZ = (0, VZ.F)();
        if (null !== sZ || (0, VZ.f)()) return this.noHostWhy = null !== sZ ? `its renderer was lost at home: ${sZ.why}` : "it is reloading", null;
        const GZ = this.deps.createCanvas();
        GZ.width = 1, GZ.height = 1, this.deps.onPageCanvas(GZ);
        const pZ = await this.deps.openExtras();
        var yZ;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (yZ = this.whyStopped) && void 0 !== yZ ? yZ : Zf, null;
        const rZ = (0, TZ.f)().sampleCount;
        let NZ;
        try {
          NZ = await (0, eZ.O)(fZ, "previewRenderer", GZ, rZ, lZ.b, pZ)
        } catch (gZ) {
          throw (0, eZ.M)(gZ) ? await this.deps.onRenderFailed("start_failed", gZ) : gZ instanceof PZ.b && this.stopForTrap(gZ), gZ
        }
        return this.guarded((() => QZ.E_(NZ))) ? ((0, VZ.u)(performance.now()), this.samples = rZ, this.pageCanvas = GZ, (0, mZ.g)(this.registryOf(fZ)), QZ) : aZ() ? QZ : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ZZ of this.previews.values())
          if (!ZZ.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ZZ, fZ) {
        for (const yZ of this.previews.values()) yZ.feed();
        if (this.stopped) return;
        this.module.rR(this.deps.heldLow()), RZ.c.beforeFrame(this.module, fZ, "home");
        const QZ = this.deps.now(),
          aZ = ZZ.frame(fZ);
        (0, dZ.c)(this.module);
        const sZ = this.deps.now() - QZ + ZZ.aZZ();
        this.costs.push(sZ), this.costs.length > 120 && this.costs.shift();
        const GZ = 0 !== (256 & aZ),
          pZ = 255 & aZ;
        this.lastFrameDrew = 0 !== (512 & aZ), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & aZ);
        for (const yZ of this.previews.values()) {
          if (this.stopped) return;
          yZ.collect(GZ)
        }
        if (!this.stopped) {
          if (0 !== (512 & aZ) && this.deps.onDrew(sZ), GZ) {
            const fZ = ZZ.JZZ();
            for (let ZZ = 0; ZZ + 1 < fZ.length; ZZ += 2) fZ[ZZ] === LZ.bb.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(fZ[ZZ], fZ[ZZ + 1])
          }
          if (pZ === pf) {
            const fZ = ZZ.yZZ(),
              QZ = fZ[2] === LZ.qd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${QZ})`), void this.deps.onRenderFailed(QZ, void 0, fZ[1], fZ[2] === LZ.qd.RESTORE_LOST)
          }
          if (pZ === yf) return this.stop(`renderer error ${ZZ.GZZ()} (detail ${ZZ.pZZ()})`), void this.deps.onFatal(ZZ.GZZ(), ZZ.pZZ());
          if (pZ === rf) return this.stop("the page's renderer went with its session"), void console.warn(`${BZ} the previews stopped: the page's renderer went with its session`);
          (0, cZ.e)(fZ), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Zf : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, VZ.f)() && null === (0, VZ.F)()
      }
      get isTrapped() {
        return null !== this.module && ((0, PZ.e)(this.module) || "failed" === (0, vZ.v)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(ZZ, fZ) {
        if (this.settleIfBroken()) return ZZ;
        try {
          return fZ()
        } catch (QZ) {
          if (this.stopIfBroken(QZ)) return ZZ;
          throw QZ
        }
      }
      guarded(ZZ) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return ZZ()
        } catch (fZ) {
          throw this.stopIfBroken(fZ), fZ
        }
      }
      registryOf(ZZ) {
        return {
          rT: (fZ, QZ) => {
            this.hostCall(void 0, (() => {
              ZZ.rT(fZ, QZ)
            }))
          },
          jT: fZ => {
            this.hostCall(void 0, (() => {
              ZZ.jT(fZ)
            }))
          },
          ...void 0 === ZZ.lT ? {} : {
            lT: (fZ, QZ) => {
              this.hostCall(void 0, (() => {
                var aZ;
                null === (aZ = ZZ.lT) || void 0 === aZ || aZ.call(ZZ, fZ, QZ)
              }))
            }
          },
          ...void 0 === ZZ.pT ? {} : {
            pT: fZ => {
              this.hostCall(void 0, (() => {
                var QZ;
                null === (QZ = ZZ.pT) || void 0 === QZ || QZ.call(ZZ, fZ)
              }))
            }
          },
          ...void 0 === ZZ.LZZ ? {} : {
            LZZ: (fZ, QZ, aZ, sZ) => {
              this.hostCall(void 0, (() => {
                var GZ;
                null === (GZ = ZZ.LZZ) || void 0 === GZ || GZ.call(ZZ, fZ, QZ, aZ, sZ)
              }))
            }
          },
          ...void 0 === ZZ.SZZ ? {} : {
            SZZ: (fZ, QZ, aZ, sZ) => {
              this.hostCall(void 0, (() => {
                var GZ;
                null === (GZ = ZZ.SZZ) || void 0 === GZ || GZ.call(ZZ, fZ, QZ, aZ, sZ)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Zf), (0, mZ.g)(null)), !0)
      }
      stopIfBroken(ZZ) {
        return (0, eZ.I)(ZZ) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,xZ.g)(ZZ)}`), (0, mZ.g)(null), this.deps.onRenderFailed("frames_refused", ZZ), !0) : !(null === this.module || !(0, PZ.g)(this.module, ZZ)) && (this.stopForTrap(ZZ), !0)
      }
      stopForTrap(ZZ) {
        this.stop(`their module trapped: ${(0,xZ.g)(ZZ)}`), (0, mZ.g)(null), (0, wZ.d)("previews", ZZ)
      }
      stop(ZZ) {
        this.stopped = !0, this.stopCause ??= ZZ;
        for (const fZ of this.previews.values()) fZ.abandon();
        this.noteIdle()
      }
      logError(ZZ, fZ) {
        const QZ = `${ZZ}:${fZ}`;
        this.loggedErrors.has(QZ) || (this.loggedErrors.add(QZ), console.warn(`${BZ} error ${ZZ} (detail ${fZ})`))
      }
    }
    let Jf = null;

    function bf() {
      return Jf ??= new nf(function() {
        const ZZ = (0, iZ.k)(uZ.clientSideServerUrls.staticUrl, {
          packUrl: ZZ => {
            var fZ, QZ;
            return null !== (fZ = null === (QZ = UZ.e.current) || void 0 === QZ ? void 0 : QZ.modelUrl(ZZ)) && void 0 !== fZ ? fZ : null
          }
        });
        return {
          loadModule: zf,
          startModels: async ZZ => {
            const {
              pageModelPool: fZ
            } = await QZ.e(60).then((() => QZ(55989))), {
              pool: aZ
            } = fZ(ZZ);
            return (ZZ, fZ) => aZ.build(ZZ, fZ)
          },
          fetchAnimations: async () => yZ(await (0, aZ.v)(Kf())),
          playerFile: async () => (await (0, iZ.h)()).PLAYER_FILE,
          onAnimationsFailed: (ZZ, fZ) => {
            rZ("previewAnimations", Kf(), ZZ, fZ)
          },
          provideBuiltInAnimationPack: ZZ => {
            CZ().provide(ZZ)
          },
          openExtras: VZ.A,
          files: ZZ,
          images: (0, UZ.i)((0, XZ.j)(ZZ.url), (() => UZ.e.current)),
          pack: UZ.e,
          game: kZ.e,
          fetchModel: ZZ => (0, iZ.f)(ZZ),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ZZ => requestAnimationFrame(ZZ),
          cancelFrame: ZZ => {
            cancelAnimationFrame(ZZ)
          },
          onRenderFailed: vf,
          onFatal: (ZZ, fZ) => {
            console.error(`${BZ} the previews stopped: renderer error ${ZZ} (detail ${fZ})`)
          },
          onPageCanvas: ZZ => {
            FZ.d.watch(ZZ, VZ.C)
          },
          onDeviceLost: () => {
            if ((0, VZ.C)() === OZ.d.webgpu) {
              const ZZ = (0, MZ.e)((0, vZ.O)() ? (0, eZ.qb)((0, vZ.z)()) : null);
              FZ.d.lost(OZ.d.webgpu, null === ZZ || void 0 === ZZ ? void 0 : ZZ.message, null === ZZ || void 0 === ZZ ? void 0 : ZZ.reason), WZ.J.lost(), RZ.c.lost((0, vZ.O)() ? (0, vZ.z)() : null)
            }
          },
          onDrew: ZZ => {
            WZ.J.drew(), FZ.d.drew(), (0, EZ.u)(ZZ)
          },
          frameDue: EZ.A,
          heldLow: EZ.y
        }
      }()), Jf
    }
    var Af = QZ(461),
      Wf = QZ(42688);
    const Sf = {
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
      Lf = "[bloxd-previews]";

    function ef(ZZ, fZ) {
      const {
        canvas: QZ
      } = fZ;
      QZ.style.width = "100%", QZ.style.height = "100%", QZ.style.display = "block", ZZ.appendChild(QZ)
    }

    function Mf(ZZ) {
      const fZ = ZZ.getBoundingClientRect();
      return [fZ.width, fZ.height]
    }
    const Xf = new WeakSet;

    function df(ZZ) {
      const fZ = (0, Wf.g)(ZZ),
        QZ = null === fZ ? -1 : tf(fZ);
      return -1 !== QZ ? QZ : (Xf.has(ZZ) || (Xf.add(ZZ), console.warn(`${Lf} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Ef(ZZ) {
      return null === ZZ ? -1 : tf(ZZ)
    }

    function tf(ZZ) {
      var fZ;
      return null !== (fZ = Sf[ZZ]) && void 0 !== fZ ? fZ : -1
    }
    var Hf = QZ(55077),
      Pf = QZ(39872),
      Uf = QZ(45871);
    const kf = function(ZZ, fZ) {
        const QZ = Uf.COSMETIC_MODEL_KEYS.get(ZZ);
        if (void 0 === QZ) return console.warn(`[bloxd-previews] scene model ${ZZ} isn't a Player attachment model`), null;
        return {
          model: QZ,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: fZ
        }
      }("preview_scene", -.35),
      Vf = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class Df {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ZZ, fZ) {
        const QZ = void 0 === ZZ ? null : (0, Pf.i)(ZZ),
          aZ = void 0 === fZ ? null : (0, Pf.f)(fZ);
        return QZ === this.pet && aZ === this.aura || (this.pet = QZ, this.aura = aZ, this.companions = {
          pet: QZ && Yf(QZ),
          aura: aZ && Of(aZ)
        }), this.companions
      }
    }

    function Yf(ZZ) {
      var fZ;
      const QZ = Uf.COSMETIC_MODEL_KEYS.get(ZZ.model);
      if (void 0 === QZ) return console.warn(`[bloxd-previews] pet model ${ZZ.model} isn't a Player attachment model`), null;
      const {
        scale: aZ,
        followOffset: sZ,
        yawOffset: GZ,
        bobAmplitude: pZ,
        bobHz: yZ,
        clips: rZ
      } = ZZ;
      return {
        model: QZ,
        scale: aZ,
        offset: sZ,
        yawOffset: GZ,
        bobAmplitude: pZ,
        bobHz: yZ,
        flyClip: null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.fly) && void 0 !== fZ ? fZ : null
      }
    }

    function Of(ZZ) {
      const {
        opts: fZ,
        half: QZ
      } = (0, Hf.e)(ZZ);
      return {
        opts: JSON.stringify(fZ),
        offset: ZZ.offset,
        half: QZ
      }
    }
    var Ff = QZ(6099),
      Tf = QZ(42205);

    function Rf(ZZ, fZ, QZ) {
      return new Promise((aZ => {
        const sZ = setTimeout((() => {
            GZ(), aZ(null)
          }), QZ),
          GZ = fZ((() => {
            clearTimeout(sZ);
            const fZ = ZZ();
            aZ(null === fZ ? null : function(ZZ) {
              if (0 === ZZ.width || 0 === ZZ.height) return null;
              const fZ = document.createElement("canvas");
              fZ.width = ZZ.width, fZ.height = ZZ.height;
              const QZ = fZ.getContext("2d");
              return QZ ? (QZ.drawImage(ZZ, 0, 0), fZ) : null
            }(fZ))
          }))
      }))
    }
    var mf = QZ(6709);
    const lf = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class xf {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.onDrawn = sZ, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, ZZ(QZ.width, aZ[1], aZ).then((ZZ => {
          if (this.closed) return void ZZ.close();
          ef(fZ, ZZ);
          const {
            style: QZ
          } = ZZ.canvas;
          QZ.position = "absolute", QZ.top = "0", QZ.visibility = "hidden", this.preview = ZZ, this.apply()
        })).catch((ZZ => {
          console.error(`${Lf} couldn't open a lineup figure`, ZZ)
        }))
      }
      isDrawn(ZZ) {
        return this.loaded && this.given === ZZ
      }
      update(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.figure = ZZ, this.emote = fZ, this.shown = QZ, this.order = aZ, this.span = sZ, this.lineup = GZ, this.apply()
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.preview) || void 0 === ZZ || ZZ.close(), this.preview = null
      }
      apply() {
        var ZZ;
        const {
          preview: fZ,
          figure: QZ,
          lineup: aZ
        } = this;
        if (null === fZ || null === QZ) return;
        this.given !== QZ ? (this.given = QZ, this.loaded = !1, this.setFigure(fZ, QZ), fZ.untilSettled().then((() => {
          this.given !== QZ || this.closed || fZ.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(fZ, QZ);
        const {
          left: sZ,
          width: GZ
        } = this.span;
        fZ.resize(GZ, aZ[1], aZ);
        const {
          style: pZ
        } = fZ.canvas;
        pZ.top = -(null !== (ZZ = QZ.lift) && void 0 !== ZZ ? ZZ : 0) * aZ[1] + "px", pZ.left = `${sZ}px`, pZ.width = `${GZ}px`, pZ.zIndex = this.order, pZ.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(ZZ, fZ) {
        var QZ;
        this.givenEmote = this.emote;
        const aZ = null === fZ.WH ? 0 : null !== (QZ = (0, mf.d)(fZ.WH)) && void 0 !== QZ ? QZ : 0,
          sZ = null === this.emote ? df(fZ.animation) : Ef(this.emote);
        ZZ.setFigure(function(ZZ) {
          return JSON.stringify(Object.fromEntries(ZZ.cosmetics))
        }(fZ), aZ, sZ, fZ.size)
      }
    }
    class wf {
      constructor(ZZ, fZ) {
        this.open = fZ, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Mf(ZZ), this.layer = document.createElement("div");
        const {
          style: QZ
        } = this.layer;
        QZ.position = "relative", QZ.isolation = "isolate", QZ.overflow = "hidden", QZ.width = "100%", QZ.height = "100%", QZ.pointerEvents = "none", ZZ.appendChild(this.layer)
      }
      show(ZZ) {
        this.view = ZZ, this.place()
      }
      resize(ZZ, fZ) {
        this.size = [ZZ, fZ], this.place()
      }
      close() {
        for (const ZZ of this.figures) ZZ.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ZZ,
          shown: fZ,
          emotes: QZ
        } = this.view;
        for (const sZ of this.figures.splice(ZZ.length)) sZ.close();
        const {
          size: aZ
        } = this;
        ZZ.forEach(((sZ, GZ) => {
          var pZ, yZ;
          const rZ = function(ZZ, fZ, QZ, aZ) {
            let [sZ, GZ] = aZ;
            const pZ = (ZZ + .5) * sZ / fZ,
              yZ = Math.min(Math.max(sZ / fZ, 2 * QZ * GZ), 2 * Math.max(pZ, sZ - pZ));
            return {
              left: pZ - yZ / 2,
              width: yZ
            }
          }(GZ, ZZ.length, function(ZZ) {
            let {
              animation: fZ,
              size: QZ
            } = ZZ;
            const {
              aimed: aZ,
              ready: sZ
            } = lf;
            return (df(fZ) === Sf.gunAimed ? aZ : sZ) * QZ
          }(sZ), aZ);
          this.figures[GZ] ??= new xf(this.open, this.layer, rZ, aZ, (() => {
            this.checkDrawn()
          })), this.figures[GZ].update(sZ, null !== (pZ = null === QZ || void 0 === QZ ? void 0 : QZ[GZ]) && void 0 !== pZ ? pZ : null, null !== (yZ = fZ[GZ]) && void 0 !== yZ && yZ, function(ZZ, fZ) {
            return String(Math.round(1e3 * ZZ) + fZ)
          }(sZ.size, GZ), rZ, aZ)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ZZ
        } = this;
        var fZ;
        ZZ.figures.every(((fZ, QZ) => !ZZ.shown[QZ] || this.figures[QZ].isDrawn(fZ))) && this.drawnView !== ZZ && (this.drawnView = ZZ, null === (fZ = ZZ.onDrawn) || void 0 === fZ || fZ.call(ZZ))
      }
    }
    const jf = new Uint32Array(5);

    function Bf(ZZ) {
      return Af.h.indexOf(ZZ)
    }
    class ZQ {
      constructor(ZZ, fZ) {
        this.preview = ZZ, this.showView = fZ
      }
      show(ZZ) {
        this.showView(this.preview, ZZ)
      }
      resize(ZZ, fZ) {
        this.preview.resize(ZZ, fZ)
      }
      close() {
        this.preview.close()
      }
    }
    class fQ {
      constructor(ZZ) {
        this.preview = ZZ, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = jf, this.tunings = new Df, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, Ff.g)(ZZ, (() => {
          var ZZ;
          return null !== (ZZ = this.zoom) && void 0 !== ZZ ? ZZ : Ff.f
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => ZZ.canvas,
          captureFrame: fZ => Rf((() => ZZ.isClosed ? null : ZZ.canvas), EZ.d, fZ),
          isolateHead: () => {
            console.warn(`${Lf} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Lf} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Lf} fitOutfit: noa's character preview only`)
          },
          drawAt: fZ => {
            ZZ.drawAt(fZ)
          }
        }, this.apply(), this.ready = ZZ.untilSettled().then((() => {
          if (ZZ.isStopped) throw new Error(`${Lf} the previews stopped before the character drew: ${ZZ.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ZZ, fZ) {
        this.cosmetics[ZZ] = fZ, this.apply()
      }
      setArmour(ZZ) {
        ZZ.length === this.armour.length && ZZ.every(((ZZ, fZ) => ZZ === this.armour[fZ])) || (this.armour = ZZ, this.apply())
      }
      showScene(ZZ) {
        if (ZZ !== this.sceneShown && (this.sceneShown = ZZ, this.preview.setScene(ZZ ? kf : null), ZZ)) {
          const {
            alpha: ZZ,
            beta: fZ,
            radius: QZ
          } = Vf;
          this.preview.setOrbit({
            alpha: ZZ,
            beta: fZ,
            radius: QZ
          })
        }
      }
      setParked(ZZ) {
        this.preview.setParked(ZZ)
      }
      setStill(ZZ) {
        this.preview.setStill(ZZ)
      }
      setNametag(ZZ) {
        var fZ;
        if (this.nametag = ZZ, null === (fZ = this.stopRasteringNametag) || void 0 === fZ || fZ.call(this), this.stopRasteringNametag = null, null === ZZ || void 0 === ZZ || !ZZ.name) return void this.preview.setNametag("", "null", "null");
        const QZ = () => {
          this.preview.setNametag(ZZ.name, JSON.stringify(ZZ.nameColour), JSON.stringify(ZZ.ranks))
        };
        Tf.l.untilLoadedFor(ZZ.name).then((() => {
          this.nametag !== ZZ || this.preview.isClosed || (QZ(), this.stopRasteringNametag = (0, Tf.i)(QZ))
        }))
      }
      playEmote(ZZ) {
        null === ZZ || ZZ !== this.emote ? (this.emote = ZZ, this.apply()) : this.preview.replay()
      }
      untilDrawn(ZZ) {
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
      setOrbit(ZZ) {
        let {
          yaw: fZ,
          pitch: QZ,
          radius: aZ
        } = ZZ;
        const sZ = this.preview.orbit;
        null !== sZ && this.preview.setOrbit({
          alpha: fZ,
          beta: QZ,
          radius: null !== aZ && void 0 !== aZ ? aZ : sZ.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(ZZ) {
        this.zoom = ZZ;
        const fZ = this.preview.orbit;
        null !== ZZ && null !== fZ && this.preview.setOrbit({
          ...fZ,
          radius: ZZ.radius
        })
      }
      resize(ZZ, fZ, QZ) {
        this.preview.resize(ZZ, fZ, void 0, QZ)
      }
      close() {
        var ZZ;
        null === (ZZ = this.stopRasteringNametag) || void 0 === ZZ || ZZ.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Ef(this.emote));
        const ZZ = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ZZ !== this.companions && (this.companions = ZZ, this.preview.setCompanions(ZZ))
      }
    }

    function QQ(ZZ, fZ) {
      let {
        mobType: QZ,
        variation: aZ,
        animation: sZ
      } = fZ;
      ZZ.setMob(Bf(QZ), null !== aZ && void 0 !== aZ ? aZ : "", 1, df(sZ))
    }

    function aQ(ZZ, fZ) {
      let {
        mobType: QZ,
        variation: aZ,
        metaInfo: sZ,
        tamed: GZ
      } = fZ;
      ZZ.setPet(Bf(QZ), aZ, sZ, GZ)
    }
    const sQ = {
      player: af,
      store: sf,
      showcase: Gf
    };
    class GQ {
      constructor(ZZ) {
        this.page = ZZ, this.client = "wasm"
      }
      async openMob(ZZ) {
        return new ZQ(await this.open(ZZ, Qf), QQ)
      }
      async openPet(ZZ) {
        return new ZQ(await this.open(ZZ, Qf), aQ)
      }
      openMobLineup(ZZ) {
        return new wf(ZZ, ((ZZ, fZ, QZ) => this.page.openPreview(Qf, ZZ, fZ, QZ)))
      }
      async openCharacter(ZZ, fZ) {
        return new fQ(await this.open(ZZ, sQ[fZ]))
      }
      async open(ZZ, fZ) {
        const [QZ, aZ] = Mf(ZZ), sZ = await this.page.openPreview(fZ, QZ, aZ);
        return ef(ZZ, sZ), sZ
      }
    }
  },
  55063: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55068: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);
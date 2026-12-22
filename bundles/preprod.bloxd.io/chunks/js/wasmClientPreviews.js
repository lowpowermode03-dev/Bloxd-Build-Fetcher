export const id = 83;
export const ids = [83];
export const modules = {
  54557: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      d: () => xk
    });
    var Qk = Gk(3922);

    function hk(kk) {
      return void 0 === kk ? void 0 : [kk[0], kk[1], kk[2]]
    }

    function ck(kk) {
      const mk = kk.particles;
      return {
        opts: {
          texture: mk.texture,
          capacity: mk.capacity,
          minLifeTime: mk.minLifeTime,
          maxLifeTime: mk.maxLifeTime,
          minSize: mk.minSize,
          maxSize: mk.maxSize,
          minEmitPower: mk.minEmitPower,
          maxEmitPower: mk.maxEmitPower,
          emitRate: mk.emitRate,
          gravity: hk(mk.gravity),
          dir1: hk(mk.dir1),
          dir2: hk(mk.dir2),
          colorGradients: mk.colorGradients,
          blendMode: mk.blendMode
        },
        half: [mk.width / 2, mk.height / 2, mk.depth / 2]
      }
    }

    function xk(kk, mk) {
      const Gk = Gk => {
        switch (kk.blendMode) {
          case Qk.e.OneOne:
            return [Gk[0] * mk, Gk[1] * mk, Gk[2] * mk, Gk[3]];
          case Qk.e.Multiply:
            return [255 - (255 - Gk[0]) * mk, 255 - (255 - Gk[1]) * mk, 255 - (255 - Gk[2]) * mk, Gk[3]];
          default:
            return [Gk[0], Gk[1], Gk[2], Gk[3] * mk]
        }
      };
      return {
        ...kk,
        colorGradients: kk.colorGradients.map((kk => ({
          ...kk,
          minColor: Gk(kk.minColor),
          ...kk.maxColor && {
            maxColor: Gk(kk.maxColor)
          }
        })))
      }
    }
  },
  39186: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      d: () => Jk,
      h: () => Hk
    });
    var Qk = Gk(151);
    const hk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ck = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xk = hk;
    new Map, new Map, new Map;

    function Hk(kk) {
      var mk;
      return null !== (mk = (0, Qk.e)(ck, kk)) && void 0 !== mk ? mk : null
    }

    function Jk(kk) {
      var mk;
      return null !== (mk = (0, Qk.e)(xk, kk)) && void 0 !== mk ? mk : null
    }

    function dk(kk, mk) {
      const Gk = kk[mk];
      return void 0 === Gk || null === ("pet" === mk ? Hk(Gk) : Jk(Gk)) ? null : Gk
    }
  },
  42037: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck
    });
    const Qk = new WeakMap;

    function hk(kk, mk) {
      return Qk.set(kk, mk), kk
    }

    function ck(kk) {
      var mk;
      return null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : null
    }
  },
  41458: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      g: () => ck
    });
    const Qk = 4e5,
      hk = 2;

    function ck(kk, mk, Gk) {
      let [ck, xk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, mk], Hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qk, Jk = Math.min(Number.isFinite(Gk) && Gk > 0 ? Gk : 1, hk);
      const dk = Math.max(0, ck, kk) * Math.max(0, xk, mk) * Jk * Jk;
      return dk > Hk && (Jk *= Math.sqrt(Hk / dk)), [Math.max(1, Math.floor(Math.max(0, kk) * Jk)), Math.max(1, Math.floor(Math.max(0, mk) * Jk))]
    }
  },
  54546: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      WasmPreviewHost: () => mG,
      pageBuiltInAnimationPack: () => Mk,
      pagePreviews: () => pm,
      previewModule: () => dm
    });
    var Qk = Gk(3363),
      hk = Gk(749);
    const ck = "[bloxd-wasm-client]";

    function xk(kk) {
      const mk = {
        wasm: "unknown",
        client: String(hk.c)
      };
      try {
        var Gk;
        mk.wasm = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.VM()) && void 0 !== Gk ? Gk : mk.wasm
      } catch {}
      return mk
    }
    async function Hk(kk) {
      if (kk.length < 2 || 31 !== kk[0] || 139 !== kk[1]) return kk;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: mk
        } = await Gk.e(328).then((() => Gk(42682)));
        return mk(kk)
      }
      const mk = new Blob([kk]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(mk).arrayBuffer())
    }

    function Jk(kk, mk, Qk, hk) {
      Promise.resolve().then((() => Gk(41708))).then((Gk => {
        let {
          reportDataLoadFailure: ck
        } = Gk;
        ck(kk, mk, Qk, hk)
      }), (mk => {
        console.warn(`${ck} ${kk} didn't load, and the report couldn't be sent`, Qk.error, mk)
      }))
    }
    const dk = [3e4, 12e4, 3e5];
    class Zk {
      constructor(kk) {
        this.deps = kk, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((kk => {
          this.resolveSet = kk
        }))
      }
      provide(kk) {
        return this.loading ??= this.load(kk), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(kk) {
        if (null !== this.setBytes) {
          if (kk.rV(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const mk = this.instance,
          Gk = xk(kk),
          Qk = await async function(kk, mk) {
            let Gk;
            try {
              Gk = await kk()
            } catch (Qk) {
              return {
                stage: "fetch",
                error: Qk
              }
            }
            try {
              return mk(Gk) ? null : {
                stage: "decode",
                error: null
              }
            } catch (Qk) {
              return {
                stage: "decode",
                error: Qk
              }
            }
          }((() => this.deps.fetch()), (Gk => {
            if (mk !== this.instance) return this.setBytes = Gk, !0;
            const Qk = kk.rV(Gk);
            return Qk && (this.setBytes = Gk, this.resolveSet(Gk)), Qk
          }));
        if (null !== Qk && mk === this.instance) {
          if ("fetch" === Qk.stage) {
            this.loading = null;
            const Gk = dk[this.retries++];
            void 0 !== Gk && this.deps.later((() => {
              mk === this.instance && this.provide(kk)
            }), Gk)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(Qk, Gk))
        }
      }
    }
    let jk = null;

    function Mk() {
      return jk ??= new Zk({
        fetch: async () => Hk(await (0, Qk.H)(nk(), {
          priority: "low"
        })),
        onFailed: (kk, mk) => {
          Jk("builtInAnimations", nk(), kk, mk)
        },
        later: (kk, mk) => {
          setTimeout(kk, mk)
        }
      }), jk
    }

    function nk() {
      return Gk(54548)
    }
    var ek = Gk(3358),
      Xk = Gk(1439),
      Uk = Gk(1612),
      gk = Gk(6911);
    const lk = "taken";

    function pk(kk) {
      return `previewDraws${kk}`
    }
    const qk = ", frame not whole";
    class Ck {
      constructor(kk, mk) {
        this.id = kk, this.openedAt = mk, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(kk) {
        this.look(kk, "shown")
      }
      held(kk) {
        this.look(kk, "held")
      }
      note() {
        var kk;
        const mk = null === (kk = window.bloxdRenderDebug) || void 0 === kk ? void 0 : kk[pk(this.id)];
        return void 0 === mk || mk === lk ? null : mk
      }
      look(kk, mk) {
        if (this.done) return;
        "shown" === mk ? this.shownAt ??= kk : this.heldAt ??= kk;
        const Gk = this.note();
        null === Gk || Gk.endsWith(qk) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", kk, Gk)
      }
      timedOut() {
        var kk;
        const mk = this.note(),
          Gk = !(null !== mk && !mk.endsWith(qk)) && null !== this.heldAt,
          Qk = Gk ? this.heldAt : null !== (kk = this.shownAt) && void 0 !== kk ? kk : this.heldAt;
        this.log(Gk ? "held" : "shown", null !== Qk && void 0 !== Qk ? Qk : this.openedAt, null !== mk && void 0 !== mk ? mk : "no renderer note in 5 s")
      }
      log(kk, mk, Gk) {
        this.stop();
        const Qk = window.bloxdRenderDebug;
        void 0 !== Qk && (Qk[pk(this.id)] = lk), (0, Uk.m)("preview", `${kk} ${this.id} after ${Math.round(mk-this.openedAt)} ms: ${Gk}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var kk;
        this.stop(), null === (kk = window.bloxdRenderDebug) || void 0 === kk || delete kk[pk(this.id)]
      }
    }
    var Rk = Gk(994),
      Pk = Gk(990),
      Lk = Gk(2418),
      ik = Gk(7786),
      Ik = Gk(41625),
      Tk = Gk(41670),
      vk = Gk(44214),
      Sk = (Gk(41752), Gk(41450));
    var uk = Gk(41834),
      Dk = Gk(41851),
      ak = Gk(41855),
      wk = Gk(41639),
      Ek = Gk(44269),
      Yk = Gk(44278),
      Ok = Gk(41623),
      Kk = Gk(44096),
      bk = Gk(44141),
      tk = Gk(41889),
      Bk = Gk(44155),
      Nk = Gk(44153),
      Wk = Gk(44224),
      Vk = Gk(41495),
      zk = Gk(41421),
      Ak = Gk(3356),
      yk = Gk(41458);
    const Fk = "[bloxd-previews]",
      fk = "their module trapped elsewhere",
      rk = "it has no renderer build",
      sk = 0,
      km = 1,
      mm = 2,
      Gm = 3,
      Qm = 1,
      hm = 2,
      cm = 3,
      xm = 0,
      Hm = 1,
      Jm = 2;

    function dm(kk) {
      const mk = kk,
        Gk = (0, Ik.rb)(kk),
        Qk = (0, Ik.E)(kk);
      return null !== Gk && null !== Qk && "function" === typeof mk.QV && "function" === typeof mk.oV && "function" === typeof mk.yV && "function" === typeof mk.Cz ? mk : null
    }

    function Zm() {
      return Gk(54551)
    }
    async function jm(kk, mk, Qk) {
      var hk;
      let ck = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === kk && (0, Ok.A)();
      const Hk = await (0, Ok.S)();
      if (null === Hk || (0, Ik.I)(Hk) || (0, Ok.d)()) return;
      const Jk = "webgpu" === Hk.backend;
      if (!Jk && "lost" !== kk) return;
      const dk = Jk && (0, Pk.r)(Hk.adapter, null !== Qk && void 0 !== Qk ? Qk : null, "lost" === kk, ck),
        Zk = null !== (hk = "lost" === kk ? (0, Tk.g)((0, ek.M)() ? (0, Ik.rb)((0, ek.u)()) : null) : void 0) && void 0 !== hk ? hk : mk,
        jk = Jk ? (0, Ik.Ub)(kk, void 0, (0, Tk.c)(Zk)) : (0, Lk.k)() ? null : Lk.f;
      if (null === jk) {
        (0, Ok.u)();
        try {
          await async function(kk, mk, Qk, hk, ck) {
            let {
              restoreLost: Hk,
              adapterRemembered: Jk
            } = ck;
            const dk = (0, ek.M)(),
              {
                flushCrashReports: Zk,
                reportRenderReload: jk
              } = await Promise.resolve().then((() => Gk(41708)));
            jk(kk.backend, hk, xk(dk ? (0, ek.u)() : null), {
              from: "home",
              cause: mk,
              restoreLost: Hk,
              adapterRemembered: Jk,
              hiddenRestores: Nk.c.restored,
              ...Mm(kk, mk, Qk)
            }), await Zk(bk.c)
          }(Hk, kk, Zk, null !== Qk && void 0 !== Qk ? Qk : "start_failed" === kk ? 0 : 1, {
            restoreLost: ck,
            adapterRemembered: dk
          })
        } catch (nk) {
          console.warn(`${Fk} ${Hk.backend} failed at home (${kk}), and its report couldn't be sent`, nk)
        }(0, bk.f)()
      } else {
        var Mk;
        const mk = Mm(Hk, kk, Zk),
          Qk = `${Jk?"WebGPU":"WebGL"} failed at home (${kk}${void 0===mk.error?"":`: ${mk.error instanceof Error?mk.error.message:(0,zk.g)(mk.error)}`}) and ${jk}`;
        console.warn(`${Fk} ${Qk}: the previews stop`, null !== (Mk = mk.error) && void 0 !== Mk ? Mk : ""), (0, Ok.w)({
          why: Qk,
          webgpu: Jk
        });
        try {
          const {
            countRenderLost: Qk
          } = await Promise.resolve().then((() => Gk(41708)));
          Qk(kk, mk.error, mk.context)
        } catch (Xk) {
          console.warn(`${Fk} ${Hk.backend} failed at home (${kk}), and its count couldn't be sent`, Xk)
        }
      }
    }

    function Mm(kk, mk, Gk) {
      let {
        adapter: Qk
      } = kk;
      return {
        error: Gk,
        context: {
          adapter: Qk,
          boundAtMs: "start_failed" === mk ? null : (0, Ok.L)(),
          indirectHangs: (0, Ok.C)(),
          restoresSkipped: (0, Ok.O)()
        }
      }
    }
    let nm = rk;
    async function em(kk) {
      if (!(0, ek.M)()) {
        await (null === kk || void 0 === kk ? void 0 : kk("renderer pick", {
          longStep: !0
        }));
        const mk = await (0, Ok.S)();
        if (null === mk) return nm = rk, null;
        if ((0, Ik.I)(mk)) return nm = function(kk) {
          return (0, Ik.L)(kk) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${kk.missing.join(", ")}`
        }(mk), null;
        const Gk = await mk.load();
        if (await (null === kk || void 0 === kk ? void 0 : kk("renderer instantiation", {
            longStep: !0
          })), await (0, Kk.d)(Gk), !(0, ek.M)()) return nm = `its ${mk.backend} renderer build didn't load`, null
      }
      const mk = dm((0, ek.u)());
      return null === mk && (nm = "its module has no previews"), mk
    }
    class Xm {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.page = kk, this.host = mk, this.id = Gk, this.canvas = Qk, this.size = hk, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const xk = {
            ...ck.images,
            glbUrl: kk => {
              var mk;
              return null !== (mk = this.models.drawnUrl(kk)) && void 0 !== mk ? mk : ck.images.glbUrl(kk)
            }
          },
          Hk = mk => kk.modelFile(mk);
        this.images = new vk.c(xk, (kk => {
          console.warn(`${Fk} image ${kk.key.kind}:${kk.key.index}:${kk.key.word} failed`, kk.error)
        }), {
          fetchFile: Hk,
          fetchImage: mk => kk.imageFile(mk)
        }), kk.startModels(), this.models = new uk.g(ck.files, ((mk, Gk) => kk.buildModel(mk, Gk)), (kk => {
          console.warn(`${Fk} model file ${kk.file} (${kk.url}) failed`, kk.error)
        }), {
          fetchFile: Hk,
          onWritten: (kk, mk) => {
            this.images.glbWritten(kk, mk)
          },
          onTaken: (kk, mk) => {
            this.images.glbTaken(kk, mk)
          }
        }), this.write = (kk, mk, Gk) => {
          if (this.closed) return !0;
          if (kk === uk.c) {
            const kk = new DataView(Gk.buffer, Gk.byteOffset, ak.c),
              Qk = kk.getUint32(0, !0),
              hk = kk.getUint32(ak.d, !0),
              ck = this.page.hostCall(Jm, (() => this.host.akk(this.id, Qk, mk, Gk.subarray(ak.c))));
            return this.outcomes.push([hk, ck]), !0
          }
          return kk === vk.b && (this.page.hostCall(void 0, (() => {
            this.host.Ekk(this.id, Gk)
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
      resize(kk, mk, Gk, Qk) {
        if (this.closed) return;
        this.shownAt = [kk, mk, Gk, Qk];
        const hk = this.drawScale,
          [ck, xk] = null === hk ? (0, yk.g)(kk, mk, this.page.dpr(), Gk, Qk) : [Math.max(1, Math.floor(kk * hk)), Math.max(1, Math.floor(mk * hk))];
        ck === this.size[0] && xk === this.size[1] || (this.size = [ck, xk], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, ck, xk)
        })), this.changed())
      }
      drawAt(kk) {
        this.drawScale = kk, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(kk, mk, Gk, Qk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Nkk(this.id, kk, mk, Gk, Qk))))
      }
      setPet(kk, mk, Gk, Qk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.zkk(this.id, kk, mk, Gk, Qk))))
      }
      setPlayer(kk, mk, Gk) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.bkk(this.id, kk, mk, Gk))))
      }
      setCompanions(kk) {
        var mk;
        let {
          pet: Gk,
          aura: Qk
        } = kk;
        if (this.closed) return;
        const hk = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.model) && void 0 !== mk ? mk : -1,
          ck = new Float64Array(Gk ? [Gk.scale, ...Gk.offset, Gk.yawOffset, Gk.bobAmplitude, Gk.bobHz] : []),
          xk = new Float64Array(Qk ? [...Qk.offset, ...Qk.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var kk, mk;
          this.host.Kkk(this.id, hk, ck, null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.flyClip) && void 0 !== kk ? kk : "", null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.opts) && void 0 !== mk ? mk : "", xk)
        }))
      }
      setScene(kk) {
        if (this.closed) return;
        const mk = new Float64Array(kk ? [kk.scale, ...kk.offset, kk.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Gk;
          this.host.Akk(this.id, null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.model) && void 0 !== Gk ? Gk : -1, mk)
        }))
      }
      turn(kk) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, kk)
        })))
      }
      setNametag(kk, mk, Gk) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Wkk(this.id, kk, mk, Gk)
        })))
      }
      setFigure(kk, mk, Gk, Qk) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.tkk(this.id, kk, mk, Gk, Qk))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const kk = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === kk || kk.length < 3 ? null : {
          alpha: kk[0],
          beta: kk[1],
          radius: kk[2]
        }
      }
      setOrbit(kk) {
        let {
          alpha: mk,
          beta: Gk,
          radius: Qk
        } = kk;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.Vkk(this.id, mk, Gk, Qk)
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
      setParked(kk) {
        this.closed || kk === this.parked || (this.parked = kk, kk ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(kk) {
        this.closed || kk === this.still || (this.still = kk, kk || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((kk => {
          this.settled.push(kk)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((kk => {
          this.shownWaits.push(kk), this.page.wake()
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Ek.h)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Sk.v)(), this.page.wake()
      }
      endRestage() {
        var kk;
        this.restaging = !1, null === (kk = this.restageHold) || void 0 === kk || kk.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [kk, mk] of this.outcomes) {
          const Gk = mk === xm ? [] : [mk === Hm ? kk : (kk | uk.e) >>> 0];
          this.models.taken(kk, Gk)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(kk) {
        let mk = !1;
        if (kk) {
          const kk = this.host.fkk(this.id);
          for (const mk of kk) this.models.request(mk);
          const Gk = this.host.Fkk(this.id);
          Gk.length > 0 && this.images.onEvent(Gk), mk = kk.length > 0 || Gk.length > 0
        }
        this.changedSinceFrame = !1;
        const Gk = mk || this.loading;
        this.quiet = Gk ? 0 : this.quiet + 1;
        const Qk = performance.now(),
          hk = null === this.collectedAt ? 0 : Math.min(Math.max(Qk - this.collectedAt, 0), 100);
        if (this.collectedAt = Qk, Gk) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var ck;
          this.shownWhole = !0, this.unshownMs = 0, null === (ck = this.debugWatch) || void 0 === ck || ck.shown(Qk)
        } else {
          var xk;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += hk, this.unshownMs >= 1e4) null === (xk = this.debugWatch) || void 0 === xk || xk.held(Qk)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(kk) {
        var mk;
        this.page.hostCall(void 0, (() => {
          const mk = this.host.close(this.id);
          mk.length > 0 && this.images.onEvent(mk), this.page.isTrapped || kk.yV(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (mk = this.debugWatch) || void 0 === mk || mk.close()
      }
      resolveSettled() {
        this.settled = Um(this.settled)
      }
      resolveShown() {
        this.shownWaits = Um(this.shownWaits)
      }
    }

    function Um(kk) {
      for (const mk of kk) mk();
      return []
    }
    class gm {
      constructor(kk) {
        this.deps = kk, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.stopCause = null, this.noHostWhy = rk, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: kk => {
            this.modelsFailed(kk)
          },
          onWorkerLost: kk => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Fk} a model worker was lost: ${kk}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.un = {
          setShaderPack: (kk, mk, Gk, Qk, hk) => this.takeShaderPack((ck => ck.nkk(kk, mk, Gk, Qk, hk))),
          setShaderPackPreset: (kk, mk) => this.takeShaderPack((Gk => Gk.Jw(kk, mk)))
        }, this.frame = kk => {
          this.frameId = null;
          const mk = this.host;
          if (!(null === mk || 0 === this.previews.size || this.settleIfTrapped() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(kk)) try {
              this.drawFrame(mk, kk)
            } catch (Gk) {
              if (!this.stopIfTrapped(Gk) && (this.stop(`their frame threw: ${(0,zk.g)(Gk)}`), (0, Ik.N)(Gk))) return void this.deps.onRenderFailed("frames_refused", Gk);
              console.warn(`${Fk} the previews stopped: their frame threw`, Gk)
            } else this.startFrames()
        }, kk.pack.onChange((() => {
          this.packChanged()
        })), kk.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const kk of this.previews.values()) kk.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const kk of this.previews.values()) kk.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var kk, mk;
        return null !== (kk = null === (mk = this.host) || void 0 === mk ? void 0 : mk.attached()) && void 0 !== kk && kk
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((kk, mk) => kk + mk), 0) / this.costs.length
      }
      async bindSession(kk, mk, Gk) {
        const Qk = this.binding,
          hk = this.sessionEnds;
        try {
          const ck = this.hostOf(kk);
          if (!ck.wkk()) {
            const mk = (0, Bk.g)().sampleCount,
              xk = await Gk(mk);
            if (this.sessionEnds !== hk) return this.keepRendererOfEndedSession(kk, ck, xk, mk, Qk), mk;
            if (!ck.jkk(xk)) throw new Error("the page has a renderer already");
            (0, Ok.x)(performance.now()), this.samples = mk, (0, Wk.i)((0, Ik.E)(kk))
          }
          if (!ck.attach(mk)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === Qk && this.endBinding()
        }
      }
      keepRendererOfEndedSession(kk, mk, Gk, Qk, hk) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== hk) try {
          Gk.free()
        } catch (ck) {
          console.warn(`${Fk} an ended session's renderer didn't free`, ck)
        } else mk.jkk(Gk) && ((0, Ok.x)(performance.now()), this.samples = Qk, (0, Wk.i)(this.registryOf(kk)))
      }
      async beginSession() {
        var kk;
        let mk = () => {};
        const Gk = new Promise((kk => {
          mk = kk
        }));
        this.binding = {
          done: Gk,
          release: mk
        }, await (null === (kk = this.opening) || void 0 === kk ? void 0 : kk.catch((() => null)));
        const Qk = this.pageCanvas;
        return this.pageCanvas = null, Qk
      }
      endSession(kk) {
        var mk, Gk;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = kk, this.endBinding(), kk) {
          try {
            var Qk;
            null === (Qk = this.host) || void 0 === Qk || Qk.detach()
          } catch (hk) {
            return void console.warn(`${Fk} the session's core kept the page's renderer`, hk)
          }!0 === (null === (mk = this.host) || void 0 === mk ? void 0 : mk.attached()) && console.warn(`${Fk} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Gk = this.host) || void 0 === Gk ? void 0 : Gk.wkk()) && (0, Wk.i)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(kk) {
        return this.idleListeners.add(kk), this.noteIdle(), () => {
          this.idleListeners.delete(kk)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const kk = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Gk of kk) try {
          Gk()
        } catch (mk) {
          console.warn(`${Fk} a wait for the previews to close threw`, mk)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const kk = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Wk.i)(null);
        try {
          null === kk || void 0 === kk || kk.free()
        } catch (mk) {
          console.warn(`${Fk} the previews' host didn't free as the core recycled`, mk)
        }
        return !0
      }
      endBinding() {
        var kk;
        null === (kk = this.binding) || void 0 === kk || kk.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(kk, mk, Gk, Qk) {
        const hk = await this.renderingHost(),
          ck = this.module;
        if (null === hk || null === ck) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(hk), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(ck)
        }));
        const xk = this.nextId++,
          Hk = this.deps.createCanvas(),
          [Jk, dk] = (0, yk.g)(mk, Gk, this.deps.dpr(), Qk);
        Hk.width = Jk, Hk.height = dk;
        const Zk = !!(0, Uk.u)("preview") && ((0, gk.h)().previewNotes = "1", !0);
        if (!this.guarded((() => (ck.oV(xk, Hk), hk.open(xk, Jk, dk, kk))))) throw this.hostCall(void 0, (() => {
          ck.yV(xk)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const jk = new Xm(this, hk, xk, Hk, [Jk, dk], this.deps);
        return Zk && (jk.debugWatch = function(kk, mk, Gk, Qk, hk) {
          return hk.catch((() => null)).then((hk => {
            (0, Uk.m)("preview", function(kk, mk, Gk, Qk, hk) {
              const ck = null === hk ? "unknown" : function(kk) {
                  return !0 === kk ? "on" : !1 === kk ? "off" : "default"
                }(hk.lifeformFold),
                xk = null === hk ? "unknown" : !0 === hk.iosWebKit15 ? "yes" : "no";
              return `open ${kk} framing ${mk} ${Gk[0]}x${Gk[1]} backend ${null!==Qk&&void 0!==Qk?Qk:"none"} lifeformFold ${ck} iosWebKit15 ${xk}`
            }(kk, mk, Gk, Qk, hk))
          })), new Ck(kk, performance.now())
        }(xk, kk, [Jk, dk], (0, Ok.G)(), this.deps.openExtras())), this.previews.set(xk, jk), this.startFrames(), jk
      }
      prefetch(kk) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(kk) : Promise.resolve(this.module)).then((async mk => {
          null !== mk && (await (null === kk || void 0 === kk ? void 0 : kk("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(kk) {
        return this.prefetchedOr(kk, this.deps.fetchModel)
      }
      imageFile(kk) {
        return this.prefetchedOr(kk, Qk.H)
      }
      prefetchedOr(kk, mk) {
        const Gk = this.prefetchedFiles.get(kk);
        return void 0 === Gk ? mk(kk) : Gk.catch((() => mk(kk)))
      }
      async prefetchPlayerFiles() {
        const kk = this.deps.playerFile().then((kk => this.deps.files.url(kk))),
          mk = await Promise.all([kk, this.deps.images.lifeformAtlasUrl(Ek.d)]).catch((() => null));
        if (null === mk) return;
        const [Gk, Qk] = mk, hk = (kk, mk) => {
          if (null === kk) return;
          const Gk = mk(kk);
          this.prefetchedFiles.set(kk, Gk), Gk.catch((() => {
            this.prefetchedFiles.delete(kk)
          }))
        };
        hk(Gk, (kk => this.modelFile(kk))), hk(Qk, (kk => this.imageFile(kk)))
      }
      loadModule(kk) {
        return this.moduleLoad ??= this.deps.loadModule(kk).then((kk => (null === kk && (this.moduleLoad = null), kk)), (kk => {
          throw this.moduleLoad = null, kk
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((kk => {
          throw this.animationTable = null, kk
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((kk => (this.modelsFailed(kk), () => new Promise((() => {})))))
      }
      buildModel(kk, mk) {
        return this.startModels(), this.models.then((Gk => Gk(kk, mk))).then((kk => this.unavailable ? new Promise((() => {})) : kk))
      }
      restartModelsIfFailed() {
        const kk = [...this.previews.values()].some((kk => !kk.idleParked));
        !this.unavailable || this.modelsRestarted || kk || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(kk) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Fk} the model workers didn't start: models won't draw in the previews`, kk))
      }
      called(kk) {
        return 0 !== kk && this.logError(kk, 0), kk
      }
      closePreview(kk) {
        this.previews.delete(kk.id), null !== this.module && kk.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const kk = this.host;
        if (null === kk || this.stopped) return;
        let mk;
        try {
          mk = this.guarded((() => kk.vkk(this.deps.now())))
        } catch {
          return
        }
        mk >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(mk) + 1))
      }
      hostOf(kk) {
        if (null !== this.module && this.module !== kk) throw new Error("a second renderer module on one page");
        return this.module = kk, null === this.host && (this.host = this.guarded((() => new kk.QV)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: kk
        } = this;
        null !== kk && this.outsideCall("the game's start or end", (() => {
          kk.Bkk(this.deps.game.inGame())
        }))
      }
      takeShaderPack(kk) {
        return this.shaderPackCall = kk, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: kk,
          shaderPackCall: mk
        } = this;
        null !== kk && null !== mk && (this.outsideCall("the shader pack's hand-over", (() => {
          mk(kk) || console.warn(`${Fk} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(kk, mk) {
        try {
          this.hostCall(void 0, mk)
        } catch (Gk) {
          this.stop(`${kk} threw: ${(0,zk.g)(Gk)}`), console.warn(`${Fk} the previews stopped: ${kk} threw`, Gk)
        }
      }
      async loadAnimations(kk) {
        const mk = xk(null),
          Gk = this.module;
        try {
          mk.wasm = null === Gk ? mk.wasm : this.hostCall(mk.wasm, (() => Gk.VM()))
        } catch {}
        let Qk, hk;
        try {
          Qk = await this.fetchAnimationTable()
        } catch (ck) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: ck
          }, mk)
        }
        if (!this.settleIfTrapped()) {
          try {
            hk = kk.Ykk(Qk)
          } catch (ck) {
            if (this.stopIfTrapped(ck)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: ck
            }, mk)
          }
          hk || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, mk)
        }
      }
      async renderingHost() {
        if (null !== this.binding && await this.binding.done, this.settleIfTrapped()) return this.noHostWhy = fk, null;
        const kk = this.host;
        return null !== kk && this.guarded((() => kk.wkk())) ? kk : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var kk;
        const mk = null !== (kk = this.module) && void 0 !== kk ? kk : await this.loadModule();
        if (null === mk) return this.noHostWhy = nm, null;
        const Gk = this.hostOf(mk),
          Qk = () => this.guarded((() => Gk.wkk()));
        if (Qk()) return Gk;
        const hk = (0, Ok.K)();
        if (null !== hk || (0, Ok.d)()) return this.noHostWhy = null !== hk ? `its renderer was lost at home: ${hk.why}` : "it is reloading", null;
        const ck = this.deps.createCanvas();
        ck.width = 1, ck.height = 1;
        const xk = await this.deps.openExtras();
        if (this.settleIfTrapped()) return this.noHostWhy = fk, null;
        const Hk = (0, Bk.g)().sampleCount;
        let Jk;
        try {
          Jk = await (0, Ik.S)(mk, "previewRenderer", ck, Hk, Vk.b, xk)
        } catch (dk) {
          throw dk instanceof wk.d ? this.stopForTrap(dk) : (0, Ik.O)(dk) && await this.deps.onRenderFailed("start_failed", dk), dk
        }
        return this.guarded((() => Gk.jkk(Jk))) ? ((0, Ok.x)(performance.now()), this.samples = Hk, this.pageCanvas = ck, (0, Wk.i)(this.registryOf(mk)), Gk) : Qk() ? Gk : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const kk of this.previews.values())
          if (!kk.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(kk, mk) {
        for (const Hk of this.previews.values()) Hk.feed();
        if (this.stopped) return;
        this.module.Cz(this.deps.heldLow()), Nk.c.beforeFrame(this.module, mk, "home");
        const Gk = this.deps.now(),
          Qk = kk.frame(mk),
          hk = this.deps.now() - Gk + kk.Tkk();
        this.costs.push(hk), this.costs.length > 120 && this.costs.shift();
        const ck = 0 !== (256 & Qk),
          xk = 255 & Qk;
        this.lastFrameDrew = 0 !== (512 & Qk), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & Qk);
        for (const Hk of this.previews.values()) {
          if (this.stopped) return;
          Hk.collect(ck)
        }
        if (!this.stopped) {
          if (0 !== (512 & Qk) && this.deps.onDrew(hk), ck) {
            const mk = kk.ykk();
            for (let kk = 0; kk + 1 < mk.length; kk += 2) mk[kk] === ik.ab.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(mk[kk], mk[kk + 1])
          }
          if (xk === Qm) {
            const mk = kk.Dkk(),
              Gk = mk[2] === ik.pd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Gk})`), void this.deps.onRenderFailed(Gk, void 0, mk[1], mk[2] === ik.pd.RESTORE_LOST)
          }
          if (xk === hm) return this.stop(`renderer error ${kk.Skk()} (detail ${kk.ukk()})`), void this.deps.onFatal(kk.Skk(), kk.ukk());
          if (xk === cm) return this.stop("the page's renderer went with its session"), void console.warn(`${Fk} the previews stopped: the page's renderer went with its session`);
          (0, Rk.c)(mk), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? fk : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Ok.d)() && null === (0, Ok.K)()
      }
      get isTrapped() {
        return null !== this.module && ((0, wk.j)(this.module) || "failed" === (0, ek.t)())
      }
      hostCall(kk, mk) {
        if (this.settleIfTrapped()) return kk;
        try {
          return mk()
        } catch (Gk) {
          if (this.stopIfTrapped(Gk)) return kk;
          throw Gk
        }
      }
      guarded(kk) {
        if (this.settleIfTrapped()) throw new Error("the previews stopped: their module trapped");
        try {
          return kk()
        } catch (mk) {
          throw this.stopIfTrapped(mk), mk
        }
      }
      registryOf(kk) {
        return {
          jV: (mk, Gk) => {
            this.hostCall(void 0, (() => {
              kk.jV(mk, Gk)
            }))
          },
          tV: mk => {
            this.hostCall(void 0, (() => {
              kk.tV(mk)
            }))
          },
          ...void 0 === kk.YV ? {} : {
            YV: (mk, Gk) => {
              this.hostCall(void 0, (() => {
                var Qk;
                null === (Qk = kk.YV) || void 0 === Qk || Qk.call(kk, mk, Gk)
              }))
            }
          },
          ...void 0 === kk.cV ? {} : {
            cV: mk => {
              this.hostCall(void 0, (() => {
                var Gk;
                null === (Gk = kk.cV) || void 0 === Gk || Gk.call(kk, mk)
              }))
            }
          },
          ...void 0 === kk.kmk ? {} : {
            kmk: (mk, Gk, Qk, hk) => {
              this.hostCall(void 0, (() => {
                var ck;
                null === (ck = kk.kmk) || void 0 === ck || ck.call(kk, mk, Gk, Qk, hk)
              }))
            }
          }
        }
      }
      settleIfTrapped() {
        return !!this.isTrapped && (this.stopped || (this.stop(fk), (0, Wk.i)(null)), !0)
      }
      stopIfTrapped(kk) {
        return !(null === this.module || !(0, wk.k)(this.module, kk)) && (this.stopForTrap(kk), !0)
      }
      stopForTrap(kk) {
        this.stop(`their module trapped: ${(0,zk.g)(kk)}`), (0, Wk.i)(null), (0, Ak.e)("previews", kk)
      }
      stop(kk) {
        this.stopped = !0, this.stopCause ??= kk;
        for (const mk of this.previews.values()) mk.abandon();
        this.noteIdle()
      }
      logError(kk, mk) {
        const Gk = `${kk}:${mk}`;
        this.loggedErrors.has(Gk) || (this.loggedErrors.add(Gk), console.warn(`${Fk} error ${kk} (detail ${mk})`))
      }
    }
    let lm = null;

    function pm() {
      return lm ??= new gm(function() {
        const kk = (0, Dk.s)(Xk.clientSideServerUrls.staticUrl, {
          packUrl: kk => {
            var mk, Gk;
            return null !== (mk = null === (Gk = Ek.f.current) || void 0 === Gk ? void 0 : Gk.modelUrl(kk)) && void 0 !== mk ? mk : null
          }
        });
        return {
          loadModule: em,
          startModels: async kk => {
            const {
              pageModelPool: mk
            } = await Gk.e(59).then((() => Gk(55411))), {
              pool: Qk
            } = mk(kk);
            return (kk, mk) => Qk.build(kk, mk)
          },
          fetchAnimations: async () => Hk(await (0, Qk.H)(Zm())),
          playerFile: async () => (await (0, Dk.p)()).PLAYER_FILE,
          onAnimationsFailed: (kk, mk) => {
            Jk("previewAnimations", Zm(), kk, mk)
          },
          provideBuiltInAnimationPack: kk => {
            Mk().provide(kk)
          },
          openExtras: Ok.F,
          files: kk,
          images: (0, Ek.l)((0, vk.i)(kk.url), (() => Ek.f.current)),
          pack: Ek.f,
          game: Yk.c,
          fetchModel: kk => (0, Dk.h)(kk),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: kk => requestAnimationFrame(kk),
          cancelFrame: kk => {
            cancelAnimationFrame(kk)
          },
          onRenderFailed: jm,
          onFatal: (kk, mk) => {
            console.error(`${Fk} the previews stopped: renderer error ${kk} (detail ${mk})`)
          },
          onDeviceLost: () => {
            (0, Ok.G)() === tk.e.webgpu && ((0, Tk.e)((0, ek.M)() ? (0, Ik.rb)((0, ek.u)()) : null), Pk.M.lost(), Nk.c.lost((0, ek.M)() ? (0, ek.u)() : null))
          },
          onDrew: kk => {
            Pk.M.drew(), (0, Sk.x)(kk)
          },
          frameDue: Sk.F,
          heldLow: Sk.B
        }
      }()), lm
    }
    var qm = Gk(732),
      Cm = Gk(42037);
    const om = {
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
      Rm = "[bloxd-previews]";

    function Pm(kk, mk) {
      const {
        canvas: Gk
      } = mk;
      Gk.style.width = "100%", Gk.style.height = "100%", Gk.style.display = "block", kk.appendChild(Gk)
    }

    function Lm(kk) {
      const mk = kk.getBoundingClientRect();
      return [mk.width, mk.height]
    }
    const im = new WeakSet;

    function Im(kk) {
      const mk = (0, Cm.d)(kk),
        Gk = null === mk ? -1 : Sm(mk);
      return -1 !== Gk ? Gk : (im.has(kk) || (im.add(kk), console.warn(`${Rm} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Tm(kk) {
      return null === kk ? -1 : Sm(kk)
    }

    function Sm(kk) {
      var mk;
      return null !== (mk = om[kk]) && void 0 !== mk ? mk : -1
    }
    var um = Gk(54557),
      Dm = Gk(39186),
      am = Gk(45258);
    const wm = function(kk, mk) {
        const Gk = am.COSMETIC_MODEL_KEYS.get(kk);
        if (void 0 === Gk) return console.warn(`[bloxd-previews] scene model ${kk} isn't a Player attachment model`), null;
        return {
          model: Gk,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: mk
        }
      }("preview_scene", -.35),
      Em = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class Ym {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(kk, mk) {
        const Gk = void 0 === kk ? null : (0, Dm.h)(kk),
          Qk = void 0 === mk ? null : (0, Dm.d)(mk);
        return Gk === this.pet && Qk === this.aura || (this.pet = Gk, this.aura = Qk, this.companions = {
          pet: Gk && Om(Gk),
          aura: Qk && Km(Qk)
        }), this.companions
      }
    }

    function Om(kk) {
      var mk;
      const Gk = am.COSMETIC_MODEL_KEYS.get(kk.model);
      if (void 0 === Gk) return console.warn(`[bloxd-previews] pet model ${kk.model} isn't a Player attachment model`), null;
      const {
        scale: Qk,
        followOffset: hk,
        yawOffset: ck,
        bobAmplitude: xk,
        bobHz: Hk,
        clips: Jk
      } = kk;
      return {
        model: Gk,
        scale: Qk,
        offset: hk,
        yawOffset: ck,
        bobAmplitude: xk,
        bobHz: Hk,
        flyClip: null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.fly) && void 0 !== mk ? mk : null
      }
    }

    function Km(kk) {
      const {
        opts: mk,
        half: Gk
      } = (0, um.b)(kk);
      return {
        opts: JSON.stringify(mk),
        offset: kk.offset,
        half: Gk
      }
    }
    var bm = Gk(5708),
      tm = Gk(41578);

    function Bm(kk, mk, Gk) {
      return new Promise((Qk => {
        const hk = setTimeout((() => {
            ck(), Qk(null)
          }), Gk),
          ck = mk((() => {
            clearTimeout(hk);
            const mk = kk();
            Qk(null === mk ? null : function(kk) {
              if (0 === kk.width || 0 === kk.height) return null;
              const mk = document.createElement("canvas");
              mk.width = kk.width, mk.height = kk.height;
              const Gk = mk.getContext("2d");
              return Gk ? (Gk.drawImage(kk, 0, 0), mk) : null
            }(mk))
          }))
      }))
    }
    var Nm = Gk(6291);
    const Wm = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Vm {
      constructor(kk, mk, Gk, Qk, hk) {
        this.onDrawn = hk, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, kk(Gk.width, Qk[1], Qk).then((kk => {
          if (this.closed) return void kk.close();
          Pm(mk, kk);
          const {
            style: Gk
          } = kk.canvas;
          Gk.position = "absolute", Gk.top = "0", Gk.visibility = "hidden", this.preview = kk, this.apply()
        })).catch((kk => {
          console.error(`${Rm} couldn't open a lineup figure`, kk)
        }))
      }
      isDrawn(kk) {
        return this.loaded && this.given === kk
      }
      update(kk, mk, Gk, Qk, hk, ck) {
        this.figure = kk, this.emote = mk, this.shown = Gk, this.order = Qk, this.span = hk, this.lineup = ck, this.apply()
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.preview) || void 0 === kk || kk.close(), this.preview = null
      }
      apply() {
        var kk;
        const {
          preview: mk,
          figure: Gk,
          lineup: Qk
        } = this;
        if (null === mk || null === Gk) return;
        this.given !== Gk ? (this.given = Gk, this.loaded = !1, this.setFigure(mk, Gk), mk.untilSettled().then((() => {
          this.given !== Gk || this.closed || mk.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(mk, Gk);
        const {
          left: hk,
          width: ck
        } = this.span;
        mk.resize(ck, Qk[1], Qk);
        const {
          style: xk
        } = mk.canvas;
        xk.top = -(null !== (kk = Gk.lift) && void 0 !== kk ? kk : 0) * Qk[1] + "px", xk.left = `${hk}px`, xk.width = `${ck}px`, xk.zIndex = this.order, xk.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(kk, mk) {
        var Gk;
        this.givenEmote = this.emote;
        const Qk = null === mk.eD ? 0 : null !== (Gk = (0, Nm.e)(mk.eD)) && void 0 !== Gk ? Gk : 0,
          hk = null === this.emote ? Im(mk.animation) : Tm(this.emote);
        kk.setFigure(function(kk) {
          return JSON.stringify(Object.fromEntries(kk.cosmetics))
        }(mk), Qk, hk, mk.size)
      }
    }
    class zm {
      constructor(kk, mk) {
        this.open = mk, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Lm(kk), this.layer = document.createElement("div");
        const {
          style: Gk
        } = this.layer;
        Gk.position = "relative", Gk.isolation = "isolate", Gk.overflow = "hidden", Gk.width = "100%", Gk.height = "100%", Gk.pointerEvents = "none", kk.appendChild(this.layer)
      }
      show(kk) {
        this.view = kk, this.place()
      }
      resize(kk, mk) {
        this.size = [kk, mk], this.place()
      }
      close() {
        for (const kk of this.figures) kk.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: kk,
          shown: mk,
          emotes: Gk
        } = this.view;
        for (const hk of this.figures.splice(kk.length)) hk.close();
        const {
          size: Qk
        } = this;
        kk.forEach(((hk, ck) => {
          var xk, Hk;
          const Jk = function(kk, mk, Gk, Qk) {
            let [hk, ck] = Qk;
            const xk = (kk + .5) * hk / mk,
              Hk = Math.min(Math.max(hk / mk, 2 * Gk * ck), 2 * Math.max(xk, hk - xk));
            return {
              left: xk - Hk / 2,
              width: Hk
            }
          }(ck, kk.length, function(kk) {
            let {
              animation: mk,
              size: Gk
            } = kk;
            const {
              aimed: Qk,
              ready: hk
            } = Wm;
            return (Im(mk) === om.gunAimed ? Qk : hk) * Gk
          }(hk), Qk);
          this.figures[ck] ??= new Vm(this.open, this.layer, Jk, Qk, (() => {
            this.checkDrawn()
          })), this.figures[ck].update(hk, null !== (xk = null === Gk || void 0 === Gk ? void 0 : Gk[ck]) && void 0 !== xk ? xk : null, null !== (Hk = mk[ck]) && void 0 !== Hk && Hk, function(kk, mk) {
            return String(Math.round(1e3 * kk) + mk)
          }(hk.size, ck), Jk, Qk)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: kk
        } = this;
        var mk;
        kk.figures.every(((mk, Gk) => !kk.shown[Gk] || this.figures[Gk].isDrawn(mk))) && this.drawnView !== kk && (this.drawnView = kk, null === (mk = kk.onDrawn) || void 0 === mk || mk.call(kk))
      }
    }
    const Am = new Uint32Array(5);

    function ym(kk) {
      return qm.g.indexOf(kk)
    }
    class Fm {
      constructor(kk, mk) {
        this.preview = kk, this.showView = mk
      }
      show(kk) {
        this.showView(this.preview, kk)
      }
      resize(kk, mk) {
        this.preview.resize(kk, mk)
      }
      close() {
        this.preview.close()
      }
    }
    class fm {
      constructor(kk) {
        this.preview = kk, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Am, this.tunings = new Ym, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, bm.g)(kk, (() => {
          var kk;
          return null !== (kk = this.zoom) && void 0 !== kk ? kk : bm.f
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => kk.canvas,
          captureFrame: mk => Bm((() => kk.isClosed ? null : kk.canvas), Sk.d, mk),
          isolateHead: () => {
            console.warn(`${Rm} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Rm} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Rm} fitOutfit: noa's character preview only`)
          },
          drawAt: mk => {
            kk.drawAt(mk)
          }
        }, this.apply(), this.ready = kk.untilSettled().then((() => {
          if (kk.isStopped) throw new Error(`${Rm} the previews stopped before the character drew: ${kk.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(kk, mk) {
        this.cosmetics[kk] = mk, this.apply()
      }
      setArmour(kk) {
        kk.length === this.armour.length && kk.every(((kk, mk) => kk === this.armour[mk])) || (this.armour = kk, this.apply())
      }
      showScene(kk) {
        if (kk !== this.sceneShown && (this.sceneShown = kk, this.preview.setScene(kk ? wm : null), kk)) {
          const {
            alpha: kk,
            beta: mk,
            radius: Gk
          } = Em;
          this.preview.setOrbit({
            alpha: kk,
            beta: mk,
            radius: Gk
          })
        }
      }
      setParked(kk) {
        this.preview.setParked(kk)
      }
      setStill(kk) {
        this.preview.setStill(kk)
      }
      setNametag(kk) {
        var mk;
        if (this.nametag = kk, null === (mk = this.stopRasteringNametag) || void 0 === mk || mk.call(this), this.stopRasteringNametag = null, null === kk || void 0 === kk || !kk.name) return void this.preview.setNametag("", "null", "null");
        const Gk = () => {
          this.preview.setNametag(kk.name, JSON.stringify(kk.nameColour), JSON.stringify(kk.ranks))
        };
        tm.l.untilLoadedFor(kk.name).then((() => {
          this.nametag !== kk || this.preview.isClosed || (Gk(), this.stopRasteringNametag = (0, tm.i)(Gk))
        }))
      }
      playEmote(kk) {
        null === kk || kk !== this.emote ? (this.emote = kk, this.apply()) : this.preview.replay()
      }
      untilDrawn(kk) {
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
      setOrbit(kk) {
        let {
          yaw: mk,
          pitch: Gk,
          radius: Qk
        } = kk;
        const hk = this.preview.orbit;
        null !== hk && this.preview.setOrbit({
          alpha: mk,
          beta: Gk,
          radius: null !== Qk && void 0 !== Qk ? Qk : hk.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(kk) {
        this.zoom = kk;
        const mk = this.preview.orbit;
        null !== kk && null !== mk && this.preview.setOrbit({
          ...mk,
          radius: kk.radius
        })
      }
      resize(kk, mk, Gk) {
        this.preview.resize(kk, mk, void 0, Gk)
      }
      close() {
        var kk;
        null === (kk = this.stopRasteringNametag) || void 0 === kk || kk.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Tm(this.emote));
        const kk = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        kk !== this.companions && (this.companions = kk, this.preview.setCompanions(kk))
      }
    }

    function rm(kk, mk) {
      let {
        mobType: Gk,
        variation: Qk,
        animation: hk
      } = mk;
      kk.setMob(ym(Gk), null !== Qk && void 0 !== Qk ? Qk : "", 1, Im(hk))
    }

    function sm(kk, mk) {
      let {
        mobType: Gk,
        variation: Qk,
        metaInfo: hk,
        tamed: ck
      } = mk;
      kk.setPet(ym(Gk), Qk, hk, ck)
    }
    const kG = {
      player: km,
      store: mm,
      showcase: Gm
    };
    class mG {
      constructor(kk) {
        this.page = kk, this.client = "wasm"
      }
      async openMob(kk) {
        return new Fm(await this.open(kk, sk), rm)
      }
      async openPet(kk) {
        return new Fm(await this.open(kk, sk), sm)
      }
      openMobLineup(kk) {
        return new zm(kk, ((kk, mk, Gk) => this.page.openPreview(sk, kk, mk, Gk)))
      }
      async openCharacter(kk, mk) {
        return new fm(await this.open(kk, kG[mk]))
      }
      async open(kk, mk) {
        const [Gk, Qk] = Lm(kk), hk = await this.page.openPreview(mk, Gk, Qk);
        return Pm(kk, hk), hk
      }
    }
  },
  54548: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54551: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);
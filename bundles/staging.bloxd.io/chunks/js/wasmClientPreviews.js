export const id = 84;
export const ids = [84];
export const modules = {
  54562: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      f: () => gt
    });
    var kt = Bt(3846);

    function St(tt) {
      return void 0 === tt ? void 0 : [tt[0], tt[1], tt[2]]
    }

    function Nt(tt) {
      const rt = tt.particles;
      return {
        opts: {
          texture: rt.texture,
          capacity: rt.capacity,
          minLifeTime: rt.minLifeTime,
          maxLifeTime: rt.maxLifeTime,
          minSize: rt.minSize,
          maxSize: rt.maxSize,
          minEmitPower: rt.minEmitPower,
          maxEmitPower: rt.maxEmitPower,
          emitRate: rt.emitRate,
          gravity: St(rt.gravity),
          dir1: St(rt.dir1),
          dir2: St(rt.dir2),
          colorGradients: rt.colorGradients,
          blendMode: rt.blendMode
        },
        half: [rt.width / 2, rt.height / 2, rt.depth / 2]
      }
    }

    function gt(tt, rt) {
      const Bt = Bt => {
        switch (tt.blendMode) {
          case kt.b.OneOne:
            return [Bt[0] * rt, Bt[1] * rt, Bt[2] * rt, Bt[3]];
          case kt.b.Multiply:
            return [255 - (255 - Bt[0]) * rt, 255 - (255 - Bt[1]) * rt, 255 - (255 - Bt[2]) * rt, Bt[3]];
          default:
            return [Bt[0], Bt[1], Bt[2], Bt[3] * rt]
        }
      };
      return {
        ...tt,
        colorGradients: tt.colorGradients.map((tt => ({
          ...tt,
          minColor: Bt(tt.minColor),
          ...tt.maxColor && {
            maxColor: Bt(tt.maxColor)
          }
        })))
      }
    }
  },
  39409: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      g: () => Yt,
      j: () => Lt
    });
    var kt = Bt(147);
    const St = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Nt = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gt = St;
    new Map, new Map, new Map;

    function Lt(tt) {
      var rt;
      return null !== (rt = (0, kt.c)(Nt, tt)) && void 0 !== rt ? rt : null
    }

    function Yt(tt) {
      var rt;
      return null !== (rt = (0, kt.c)(gt, tt)) && void 0 !== rt ? rt : null
    }

    function Dt(tt, rt) {
      const Bt = tt[rt];
      return void 0 === Bt || null === ("pet" === rt ? Lt(Bt) : Yt(Bt)) ? null : Bt
    }
  },
  42239: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      e: () => Nt
    });
    const kt = new WeakMap;

    function St(tt, rt) {
      return kt.set(tt, rt), tt
    }

    function Nt(tt) {
      var rt;
      return null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : null
    }
  },
  41654: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt,
      g: () => Nt
    });
    const kt = 4e5,
      St = 2;

    function Nt(tt, rt, Bt) {
      let [Nt, gt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, rt], Lt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kt, Yt = Math.min(Number.isFinite(Bt) && Bt > 0 ? Bt : 1, St);
      const Dt = Math.max(0, Nt, tt) * Math.max(0, gt, rt) * Yt * Yt;
      return Dt > Lt && (Yt *= Math.sqrt(Lt / Dt)), [Math.max(1, Math.floor(Math.max(0, tt) * Yt)), Math.max(1, Math.floor(Math.max(0, rt) * Yt))]
    }
  },
  54549: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      WasmPreviewHost: () => rB,
      pageBuiltInAnimationPack: () => nt,
      pagePreviews: () => Xr,
      previewModule: () => dr
    });
    var kt = Bt(3304),
      St = Bt(469);
    const Nt = "[bloxd-wasm-client]";

    function gt(tt) {
      const rt = {
        wasm: "unknown",
        client: String(St.d)
      };
      try {
        var Bt;
        rt.wasm = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.Vn()) && void 0 !== Bt ? Bt : rt.wasm
      } catch {}
      return rt
    }
    async function Lt(tt) {
      if (tt.length < 2 || 31 !== tt[0] || 139 !== tt[1]) return tt;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: rt
        } = await Bt.e(329).then((() => Bt(42734)));
        return rt(tt)
      }
      const rt = new Blob([tt]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(rt).arrayBuffer())
    }

    function Yt(tt, rt, kt, St) {
      Promise.resolve().then((() => Bt(41893))).then((Bt => {
        let {
          reportDataLoadFailure: Nt
        } = Bt;
        Nt(tt, rt, kt, St)
      }), (rt => {
        console.warn(`${Nt} ${tt} didn't load, and the report couldn't be sent`, kt.error, rt)
      }))
    }
    const Dt = [3e4, 12e4, 3e5];
    class dt {
      constructor(tt) {
        this.deps = tt, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((tt => {
          this.resolveSet = tt
        }))
      }
      provide(tt) {
        return this.loading ??= this.load(tt), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(tt) {
        if (null !== this.setBytes) {
          if (tt.WG(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const rt = this.instance,
          Bt = gt(tt),
          kt = await async function(tt, rt) {
            let Bt;
            try {
              Bt = await tt()
            } catch (kt) {
              return {
                stage: "fetch",
                error: kt
              }
            }
            try {
              return rt(Bt) ? null : {
                stage: "decode",
                error: null
              }
            } catch (kt) {
              return {
                stage: "decode",
                error: kt
              }
            }
          }((() => this.deps.fetch()), (Bt => {
            if (rt !== this.instance) return this.setBytes = Bt, !0;
            const kt = tt.WG(Bt);
            return kt && (this.setBytes = Bt, this.resolveSet(Bt)), kt
          }));
        if (null !== kt && rt === this.instance) {
          if ("fetch" === kt.stage) {
            this.loading = null;
            const Bt = Dt[this.retries++];
            void 0 !== Bt && this.deps.later((() => {
              rt === this.instance && this.provide(tt)
            }), Bt)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(kt, Bt))
        }
      }
    }
    let xt = null;

    function nt() {
      return xt ??= new dt({
        fetch: async () => Lt(await (0, kt.I)(Ut(), {
          priority: "low"
        })),
        onFailed: (tt, rt) => {
          Yt("builtInAnimations", Ut(), tt, rt)
        },
        later: (tt, rt) => {
          setTimeout(tt, rt)
        }
      }), xt
    }

    function Ut() {
      return Bt(54552)
    }
    var Mt = Bt(3299),
      it = Bt(1465),
      Wt = Bt(1652),
      ft = Bt(7088);
    const Kt = "taken";

    function Zt(tt) {
      return `previewDraws${tt}`
    }
    const Xt = ", frame not whole";
    class Qt {
      constructor(tt, rt) {
        this.id = tt, this.openedAt = rt, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(tt) {
        this.look(tt, "shown")
      }
      held(tt) {
        this.look(tt, "held")
      }
      note() {
        var tt;
        const rt = null === (tt = window.bloxdRenderDebug) || void 0 === tt ? void 0 : tt[Zt(this.id)];
        return void 0 === rt || rt === Kt ? null : rt
      }
      look(tt, rt) {
        if (this.done) return;
        "shown" === rt ? this.shownAt ??= tt : this.heldAt ??= tt;
        const Bt = this.note();
        null === Bt || Bt.endsWith(Xt) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", tt, Bt)
      }
      timedOut() {
        var tt;
        const rt = this.note(),
          Bt = !(null !== rt && !rt.endsWith(Xt)) && null !== this.heldAt,
          kt = Bt ? this.heldAt : null !== (tt = this.shownAt) && void 0 !== tt ? tt : this.heldAt;
        this.log(Bt ? "held" : "shown", null !== kt && void 0 !== kt ? kt : this.openedAt, null !== rt && void 0 !== rt ? rt : "no renderer note in 5 s")
      }
      log(tt, rt, Bt) {
        this.stop();
        const kt = window.bloxdRenderDebug;
        void 0 !== kt && (kt[Zt(this.id)] = Kt), (0, Wt.l)("preview", `${tt} ${this.id} after ${Math.round(rt-this.openedAt)} ms: ${Bt}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var tt;
        this.stop(), null === (tt = window.bloxdRenderDebug) || void 0 === tt || delete tt[Zt(this.id)]
      }
    }
    var wt = Bt(1005),
      ht = Bt(6825),
      Ot = Bt(1003),
      jt = Bt(2421),
      Pt = Bt(8087),
      ct = Bt(41808),
      bt = Bt(41848),
      mt = Bt(44247),
      yt = (Bt(41935), Bt(41648));
    var Ft = Bt(42021),
      pt = Bt(42033),
      st = Bt(42040),
      Ct = Bt(41822),
      Vt = Bt(44308),
      Tt = Bt(44312),
      ut = Bt(41806),
      Jt = Bt(44113),
      At = Bt(44156),
      qt = Bt(42084),
      zt = Bt(44181),
      lt = Bt(44175),
      ot = Bt(44257),
      et = Bt(41685),
      Ht = Bt(41614),
      vt = Bt(3294),
      It = Bt(41654);
    const Gt = "[bloxd-previews]",
      Rt = "their module trapped elsewhere",
      Et = "it has no renderer build",
      tr = 0,
      rr = 1,
      Br = 2,
      kr = 3,
      Sr = 1,
      Nr = 2,
      gr = 3,
      Lr = 0,
      Yr = 1,
      Dr = 2;

    function dr(tt) {
      const rt = tt,
        Bt = (0, ct.kb)(tt),
        kt = (0, ct.G)(tt);
      return null !== Bt && null !== kt && "function" === typeof rt.yI && "function" === typeof rt.rG && "function" === typeof rt.iG && "function" === typeof rt.QG ? rt : null
    }

    function xr() {
      return Bt(54555)
    }
    async function nr(tt, rt, kt) {
      var St;
      let Nt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === tt && (0, ut.E)();
      const Lt = Tt.e.inGame(),
        Yt = await (0, ut.ab)();
      if (null === Yt || (0, ct.H)(Yt) || (0, ut.e)()) return;
      const Dt = "webgpu" === Yt.backend;
      if (!Dt && "lost" !== tt) return;
      const dt = Dt && (0, Ot.r)(Yt.adapter, null !== kt && void 0 !== kt ? kt : null, "lost" === tt, Nt),
        xt = null !== (St = "lost" === tt ? (0, bt.i)((0, Mt.L)() ? (0, ct.kb)((0, Mt.x)()) : null) : void 0) && void 0 !== St ? St : rt,
        nt = Dt ? (0, ct.Eb)(tt, void 0, (0, bt.d)(xt)) : (0, jt.k)() ? null : jt.f;
      if (null === nt) {
        (0, ut.v)(), Lt && (0, ht.g)();
        try {
          await async function(tt, rt, kt, St, Nt) {
            let {
              from: Lt,
              restoreLost: Yt,
              adapterRemembered: Dt
            } = Nt;
            const dt = (0, Mt.L)(),
              {
                flushCrashReports: xt,
                reportRenderReload: nt
              } = await Promise.resolve().then((() => Bt(41893)));
            nt(tt.backend, St, gt(dt ? (0, Mt.x)() : null), {
              from: Lt,
              cause: rt,
              restoreLost: Yt,
              adapterRemembered: Dt,
              hiddenRestores: lt.c.restored,
              ...Ur(tt, rt, kt)
            }), await xt(At.d)
          }(Yt, tt, xt, null !== kt && void 0 !== kt ? kt : "start_failed" === tt ? 0 : 1, {
            from: Lt ? "game" : "home",
            restoreLost: Nt,
            adapterRemembered: dt
          })
        } catch (it) {
          console.warn(`${Gt} ${Yt.backend} failed at home (${tt}), and its report couldn't be sent`, it)
        }(0, At.h)()
      } else {
        var Ut;
        const rt = Ur(Yt, tt, xt),
          kt = `${Dt?"WebGPU":"WebGL"} failed at home (${tt}${void 0===rt.error?"":`: ${rt.error instanceof Error?rt.error.message:(0,Ht.h)(rt.error)}`}) and ${nt}`;
        console.warn(`${Gt} ${kt}: the previews stop`, null !== (Ut = rt.error) && void 0 !== Ut ? Ut : ""), (0, ut.z)({
          why: kt,
          webgpu: Dt
        });
        try {
          const {
            countRenderLost: kt
          } = await Promise.resolve().then((() => Bt(41893)));
          kt(tt, rt.error, rt.context)
        } catch (Wt) {
          console.warn(`${Gt} ${Yt.backend} failed at home (${tt}), and its count couldn't be sent`, Wt)
        }
      }
    }

    function Ur(tt, rt, Bt) {
      let {
        adapter: kt
      } = tt;
      return {
        error: Bt,
        context: {
          adapter: kt,
          boundAtMs: "start_failed" === rt ? null : (0, ut.T)(),
          indirectHangs: (0, ut.F)(),
          restoresSkipped: (0, ut.$)()
        }
      }
    }
    let Mr = Et;
    async function ir(tt) {
      if (!(0, Mt.L)()) {
        await (null === tt || void 0 === tt ? void 0 : tt("renderer pick", {
          longStep: !0
        }));
        const rt = await (0, ut.ab)();
        if (null === rt) return Mr = Et, null;
        if ((0, ct.H)(rt)) return Mr = function(tt) {
          return (0, ct.K)(tt) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${tt.missing.join(", ")}`
        }(rt), null;
        const Bt = await rt.load();
        if (await (null === tt || void 0 === tt ? void 0 : tt("renderer instantiation", {
            longStep: !0
          })), await (0, Jt.e)(Bt), !(0, Mt.L)()) return Mr = `its ${rt.backend} renderer build didn't load`, null
      }
      const rt = dr((0, Mt.x)());
      return null === rt && (Mr = "its module has no previews"), rt
    }
    class Wr {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.page = tt, this.host = rt, this.id = Bt, this.canvas = kt, this.size = St, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const gt = {
            ...Nt.images,
            glbUrl: tt => {
              var rt;
              return null !== (rt = this.models.drawnUrl(tt)) && void 0 !== rt ? rt : Nt.images.glbUrl(tt)
            }
          },
          Lt = rt => tt.modelFile(rt);
        this.images = new mt.g(gt, (tt => {
          console.warn(`${Gt} image ${tt.key.kind}:${tt.key.index}:${tt.key.word} failed`, tt.error)
        }), {
          fetchFile: Lt,
          fetchImage: rt => tt.imageFile(rt),
          onLateAnswer: () => {
            this.changed()
          }
        }), tt.startModels(), this.models = new Ft.g(Nt.files, ((rt, Bt) => tt.buildModel(rt, Bt)), (tt => {
          console.warn(`${Gt} model file ${tt.file} (${tt.url}) failed`, tt.error)
        }), {
          fetchFile: Lt,
          onWritten: (tt, rt) => {
            this.images.glbWritten(tt, rt)
          },
          onTaken: (tt, rt) => {
            this.images.glbTaken(tt, rt)
          }
        }), this.write = (tt, rt, Bt) => {
          if (this.closed) return !0;
          if (tt === Ft.c) {
            const tt = new DataView(Bt.buffer, Bt.byteOffset, st.e),
              kt = tt.getUint32(0, !0),
              St = tt.getUint32(st.i, !0),
              Nt = this.page.hostCall(Dr, (() => this.host.Xtt(this.id, kt, rt, Bt.subarray(st.e))));
            return this.outcomes.push([St, Nt]), !0
          }
          return tt === mt.e && (this.page.hostCall(void 0, (() => {
            this.host.wtt(this.id, Bt)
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
      resize(tt, rt, Bt, kt) {
        if (this.closed) return;
        this.shownAt = [tt, rt, Bt, kt];
        const St = this.drawScale,
          [Nt, gt] = null === St ? (0, It.g)(tt, rt, this.page.dpr(), Bt, kt) : [Math.max(1, Math.floor(tt * St)), Math.max(1, Math.floor(rt * St))];
        Nt === this.size[0] && gt === this.size[1] || (this.size = [Nt, gt], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Nt, gt)
        })), this.changed())
      }
      drawAt(tt) {
        this.drawScale = tt, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(tt, rt, Bt, kt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.btt(this.id, tt, rt, Bt, kt))))
      }
      setPet(tt, rt, Bt, kt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Ftt(this.id, tt, rt, Bt, kt))))
      }
      setPlayer(tt, rt, Bt) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.jtt(this.id, tt, rt, Bt))))
      }
      setCompanions(tt) {
        var rt;
        let {
          pet: Bt,
          aura: kt
        } = tt;
        if (this.closed) return;
        const St = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.model) && void 0 !== rt ? rt : -1,
          Nt = new Float64Array(Bt ? [Bt.scale, ...Bt.offset, Bt.yawOffset, Bt.bobAmplitude, Bt.bobHz] : []),
          gt = new Float64Array(kt ? [...kt.offset, ...kt.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var tt, rt;
          this.host.Ott(this.id, St, Nt, null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.flyClip) && void 0 !== tt ? tt : "", null !== (rt = null === kt || void 0 === kt ? void 0 : kt.opts) && void 0 !== rt ? rt : "", gt)
        }))
      }
      setScene(tt) {
        if (this.closed) return;
        const rt = new Float64Array(tt ? [tt.scale, ...tt.offset, tt.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Bt;
          this.host.ptt(this.id, null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.model) && void 0 !== Bt ? Bt : -1, rt)
        }))
      }
      turn(tt) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, tt)
        })))
      }
      setNametag(tt, rt, Bt) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.mtt(this.id, tt, rt, Bt)
        })))
      }
      setFigure(tt, rt, Bt, kt) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Ptt(this.id, tt, rt, Bt, kt))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const tt = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === tt || tt.length < 3 ? null : {
          alpha: tt[0],
          beta: tt[1],
          radius: tt[2]
        }
      }
      setOrbit(tt) {
        let {
          alpha: rt,
          beta: Bt,
          radius: kt
        } = tt;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.ytt(this.id, rt, Bt, kt)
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
      setParked(tt) {
        this.closed || tt === this.parked || (this.parked = tt, tt ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(tt) {
        this.closed || tt === this.still || (this.still = tt, tt || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((tt => {
          this.settled.push(tt)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((tt => {
          this.shownWaits.push(tt), this.page.wake()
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Vt.f)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, yt.s)(), this.page.wake()
      }
      endRestage() {
        var tt;
        this.restaging = !1, null === (tt = this.restageHold) || void 0 === tt || tt.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [tt, rt] of this.outcomes) {
          const Bt = rt === Lr ? [] : [rt === Yr ? tt : (tt | Ft.e) >>> 0];
          this.models.taken(tt, Bt)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(tt) {
        let rt = !1;
        if (tt) {
          const tt = this.host.Vtt(this.id);
          for (const rt of tt) this.models.request(rt);
          const Bt = this.host.Ctt(this.id);
          Bt.length > 0 && this.images.onEvent(Bt), rt = tt.length > 0 || Bt.length > 0
        }
        this.changedSinceFrame = !1;
        const Bt = rt || this.loading;
        this.quiet = Bt ? 0 : this.quiet + 1;
        const kt = performance.now(),
          St = null === this.collectedAt ? 0 : Math.min(Math.max(kt - this.collectedAt, 0), 100);
        if (this.collectedAt = kt, Bt) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var Nt;
          this.shownWhole = !0, this.unshownMs = 0, null === (Nt = this.debugWatch) || void 0 === Nt || Nt.shown(kt)
        } else {
          var gt;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += St, this.unshownMs >= 1e4) null === (gt = this.debugWatch) || void 0 === gt || gt.held(kt)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(tt) {
        var rt;
        this.page.hostCall(void 0, (() => {
          const rt = this.host.close(this.id);
          rt.length > 0 && this.images.onEvent(rt), this.page.isBroken || tt.iG(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (rt = this.debugWatch) || void 0 === rt || rt.close()
      }
      resolveSettled() {
        this.settled = fr(this.settled)
      }
      resolveShown() {
        this.shownWaits = fr(this.shownWaits)
      }
    }

    function fr(tt) {
      for (const rt of tt) rt();
      return []
    }
    class Kr {
      constructor(tt) {
        this.deps = tt, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = Et, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: tt => {
            this.modelsFailed(tt)
          },
          onWorkerLost: tt => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Gt} a model worker was lost: ${tt}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.jU = {
          setShaderPack: (tt, rt, Bt, kt, St) => this.takeShaderPack((Nt => Nt.B3(tt, rt, Bt, kt, St))),
          setShaderPackPreset: (tt, rt) => this.takeShaderPack((Bt => Bt.Cp(tt, rt)))
        }, this.frame = tt => {
          this.frameId = null;
          const rt = this.host;
          if (!(null === rt || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(tt)) try {
              this.drawFrame(rt, tt)
            } catch (Bt) {
              this.stopIfBroken(Bt) || this.stop(`their frame threw: ${(0,Ht.h)(Bt)}`), console.warn(`${Gt} the previews stopped: their frame threw`, Bt)
            } else this.startFrames()
        }, tt.pack.onChange((() => {
          this.packChanged()
        })), tt.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const tt of this.previews.values()) tt.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const tt of this.previews.values()) tt.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var tt, rt;
        return null !== (tt = null === (rt = this.host) || void 0 === rt ? void 0 : rt.attached()) && void 0 !== tt && tt
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((tt, rt) => tt + rt), 0) / this.costs.length
      }
      async bindSession(tt, rt, Bt) {
        const kt = this.binding,
          St = this.sessionEnds;
        try {
          const Nt = this.hostOf(tt);
          if (!Nt.Qtt()) {
            const rt = (0, zt.h)().sampleCount,
              gt = await Bt(rt);
            if (this.sessionEnds !== St) return this.keepRendererOfEndedSession(tt, Nt, gt, rt, kt), rt;
            if (!Nt.J9(gt)) throw new Error("the page has a renderer already");
            (0, ut.B)(performance.now()), this.samples = rt, (0, ot.j)((0, ct.G)(tt))
          }
          if (!Nt.attach(rt)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === kt && this.endBinding()
        }
      }
      keepRendererOfEndedSession(tt, rt, Bt, kt, St) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== St) try {
          Bt.free()
        } catch (Nt) {
          console.warn(`${Gt} an ended session's renderer didn't free`, Nt)
        } else rt.J9(Bt) && ((0, ut.B)(performance.now()), this.samples = kt, (0, ot.j)(this.registryOf(tt)))
      }
      async beginSession() {
        var tt;
        let rt = () => {};
        const Bt = new Promise((tt => {
          rt = tt
        }));
        this.binding = {
          done: Bt,
          release: rt
        }, await (null === (tt = this.opening) || void 0 === tt ? void 0 : tt.catch((() => null)));
        const kt = this.pageCanvas;
        return this.pageCanvas = null, kt
      }
      endSession(tt) {
        var rt, Bt;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = tt, this.endBinding(), tt) {
          try {
            var kt;
            null === (kt = this.host) || void 0 === kt || kt.detach()
          } catch (St) {
            return void console.warn(`${Gt} the session's core kept the page's renderer`, St)
          }!0 === (null === (rt = this.host) || void 0 === rt ? void 0 : rt.attached()) && console.warn(`${Gt} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Bt = this.host) || void 0 === Bt ? void 0 : Bt.Qtt()) && (0, ot.j)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(tt) {
        return this.idleListeners.add(tt), this.noteIdle(), () => {
          this.idleListeners.delete(tt)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const tt = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Bt of tt) try {
          Bt()
        } catch (rt) {
          console.warn(`${Gt} a wait for the previews to close threw`, rt)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const tt = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, ot.j)(null);
        try {
          null === tt || void 0 === tt || tt.free()
        } catch (rt) {
          console.warn(`${Gt} the previews' host didn't free as the core recycled`, rt)
        }
        return !0
      }
      endBinding() {
        var tt;
        null === (tt = this.binding) || void 0 === tt || tt.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(tt, rt, Bt, kt) {
        const St = await this.renderingHost(),
          Nt = this.module;
        if (null === St || null === Nt) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(St), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Nt)
        }));
        const gt = this.nextId++,
          Lt = this.deps.createCanvas(),
          [Yt, Dt] = (0, It.g)(rt, Bt, this.deps.dpr(), kt);
        Lt.width = Yt, Lt.height = Dt;
        const dt = !!(0, Wt.p)("preview") && ((0, ft.f)().previewNotes = "1", !0);
        if (!this.guarded((() => (Nt.rG(gt, Lt), St.open(gt, Yt, Dt, tt))))) throw this.hostCall(void 0, (() => {
          Nt.iG(gt)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const xt = new Wr(this, St, gt, Lt, [Yt, Dt], this.deps);
        return dt && (xt.debugWatch = function(tt, rt, Bt, kt, St) {
          return St.catch((() => null)).then((St => {
            (0, Wt.l)("preview", function(tt, rt, Bt, kt, St) {
              const Nt = null === St ? "unknown" : function(tt) {
                  return !0 === tt ? "on" : !1 === tt ? "off" : "default"
                }(St.lifeformFold),
                gt = null === St ? "unknown" : !0 === St.iosWebKit15 ? "yes" : "no";
              return `open ${tt} framing ${rt} ${Bt[0]}x${Bt[1]} backend ${null!==kt&&void 0!==kt?kt:"none"} lifeformFold ${Nt} iosWebKit15 ${gt}`
            }(tt, rt, Bt, kt, St))
          })), new Qt(tt, performance.now())
        }(gt, tt, [Yt, Dt], (0, ut.M)(), this.deps.openExtras())), this.previews.set(gt, xt), this.startFrames(), xt
      }
      prefetch(tt) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(tt) : Promise.resolve(this.module)).then((async rt => {
          null !== rt && (await (null === tt || void 0 === tt ? void 0 : tt("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(tt) {
        return this.prefetchedOr(tt, this.deps.fetchModel)
      }
      imageFile(tt) {
        return this.prefetchedOr(tt, kt.I)
      }
      prefetchedOr(tt, rt) {
        const Bt = this.prefetchedFiles.get(tt);
        return void 0 === Bt ? rt(tt) : Bt.catch((() => rt(tt)))
      }
      async prefetchPlayerFiles() {
        const tt = this.deps.playerFile().then((tt => this.deps.files.url(tt))),
          rt = await Promise.all([tt, this.deps.images.lifeformAtlasUrl(Vt.d)]).catch((() => null));
        if (null === rt) return;
        const [Bt, kt] = rt, St = (tt, rt) => {
          if (null === tt) return;
          const Bt = rt(tt);
          this.prefetchedFiles.set(tt, Bt), Bt.catch((() => {
            this.prefetchedFiles.delete(tt)
          }))
        };
        St(Bt, (tt => this.modelFile(tt))), St(kt, (tt => this.imageFile(tt)))
      }
      loadModule(tt) {
        return this.moduleLoad ??= this.deps.loadModule(tt).then((tt => (null === tt && (this.moduleLoad = null), tt)), (tt => {
          throw this.moduleLoad = null, tt
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((tt => {
          throw this.animationTable = null, tt
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((tt => (this.modelsFailed(tt), () => new Promise((() => {})))))
      }
      buildModel(tt, rt) {
        return this.startModels(), this.models.then((Bt => Bt(tt, rt))).then((tt => this.unavailable ? new Promise((() => {})) : tt))
      }
      restartModelsIfFailed() {
        const tt = [...this.previews.values()].some((tt => !tt.idleParked));
        !this.unavailable || this.modelsRestarted || tt || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(tt) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Gt} the model workers didn't start: models won't draw in the previews`, tt))
      }
      called(tt) {
        return 0 !== tt && this.logError(tt, 0), tt
      }
      closePreview(tt) {
        this.previews.delete(tt.id), null !== this.module && tt.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const tt = this.host;
        if (null === tt || this.stopped) return;
        let rt;
        try {
          rt = this.guarded((() => tt.Wtt(this.deps.now())))
        } catch {
          return
        }
        rt >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(rt) + 1))
      }
      hostOf(tt) {
        if (null !== this.module && this.module !== tt) throw new Error("a second renderer module on one page");
        return this.module = tt, null === this.host && (this.host = this.guarded((() => new tt.yI)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: tt
        } = this;
        null !== tt && this.outsideCall("the game's start or end", (() => {
          tt.ctt(this.deps.game.inGame())
        }))
      }
      takeShaderPack(tt) {
        return this.shaderPackCall = tt, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: tt,
          shaderPackCall: rt
        } = this;
        null !== tt && null !== rt && (this.outsideCall("the shader pack's hand-over", (() => {
          rt(tt) || console.warn(`${Gt} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(tt, rt) {
        try {
          this.hostCall(void 0, rt)
        } catch (Bt) {
          this.stop(`${tt} threw: ${(0,Ht.h)(Bt)}`), console.warn(`${Gt} the previews stopped: ${tt} threw`, Bt)
        }
      }
      async loadAnimations(tt) {
        const rt = gt(null),
          Bt = this.module;
        try {
          rt.wasm = null === Bt ? rt.wasm : this.hostCall(rt.wasm, (() => Bt.Vn()))
        } catch {}
        let kt, St;
        try {
          kt = await this.fetchAnimationTable()
        } catch (Nt) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Nt
          }, rt)
        }
        if (!this.settleIfBroken()) {
          try {
            St = tt.htt(kt)
          } catch (Nt) {
            if (this.stopIfBroken(Nt)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Nt
            }, rt)
          }
          St || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, rt)
        }
      }
      async renderingHost() {
        var tt;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (tt = this.whyStopped) && void 0 !== tt ? tt : Rt, null;
        const rt = this.host;
        return null !== rt && this.guarded((() => rt.Qtt())) ? rt : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var tt;
        const rt = null !== (tt = this.module) && void 0 !== tt ? tt : await this.loadModule();
        if (null === rt) return this.noHostWhy = Mr, null;
        const Bt = this.hostOf(rt),
          kt = () => this.guarded((() => Bt.Qtt()));
        if (kt()) return Bt;
        const St = (0, ut.Q)();
        if (null !== St || (0, ut.e)()) return this.noHostWhy = null !== St ? `its renderer was lost at home: ${St.why}` : "it is reloading", null;
        const Nt = this.deps.createCanvas();
        Nt.width = 1, Nt.height = 1;
        const gt = await this.deps.openExtras();
        var Lt;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (Lt = this.whyStopped) && void 0 !== Lt ? Lt : Rt, null;
        const Yt = (0, zt.h)().sampleCount;
        let Dt;
        try {
          Dt = await (0, ct.O)(rt, "previewRenderer", Nt, Yt, et.b, gt)
        } catch (dt) {
          throw (0, ct.M)(dt) ? await this.deps.onRenderFailed("start_failed", dt) : dt instanceof Ct.e && this.stopForTrap(dt), dt
        }
        return this.guarded((() => Bt.J9(Dt))) ? ((0, ut.B)(performance.now()), this.samples = Yt, this.pageCanvas = Nt, (0, ot.j)(this.registryOf(rt)), Bt) : kt() ? Bt : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const tt of this.previews.values())
          if (!tt.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(tt, rt) {
        for (const Lt of this.previews.values()) Lt.feed();
        if (this.stopped) return;
        this.module.QG(this.deps.heldLow()), lt.c.beforeFrame(this.module, rt, "home");
        const Bt = this.deps.now(),
          kt = tt.frame(rt),
          St = this.deps.now() - Bt + tt.itt();
        this.costs.push(St), this.costs.length > 120 && this.costs.shift();
        const Nt = 0 !== (256 & kt),
          gt = 255 & kt;
        this.lastFrameDrew = 0 !== (512 & kt), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & kt);
        for (const Lt of this.previews.values()) {
          if (this.stopped) return;
          Lt.collect(Nt)
        }
        if (!this.stopped) {
          if (0 !== (512 & kt) && this.deps.onDrew(St), Nt) {
            const rt = tt.stt();
            for (let tt = 0; tt + 1 < rt.length; tt += 2) rt[tt] === Pt.Q.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(rt[tt], rt[tt + 1])
          }
          if (gt === Sr) {
            const rt = tt.Ztt(),
              Bt = rt[2] === Pt.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Bt})`), void this.deps.onRenderFailed(Bt, void 0, rt[1], rt[2] === Pt.ad.RESTORE_LOST)
          }
          if (gt === Nr) return this.stop(`renderer error ${tt.ftt()} (detail ${tt.Ktt()})`), void this.deps.onFatal(tt.ftt(), tt.Ktt());
          if (gt === gr) return this.stop("the page's renderer went with its session"), void console.warn(`${Gt} the previews stopped: the page's renderer went with its session`);
          (0, wt.b)(rt), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Rt : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, ut.e)() && null === (0, ut.Q)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Ct.k)(this.module) || "failed" === (0, Mt.v)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(tt, rt) {
        if (this.settleIfBroken()) return tt;
        try {
          return rt()
        } catch (Bt) {
          if (this.stopIfBroken(Bt)) return tt;
          throw Bt
        }
      }
      guarded(tt) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return tt()
        } catch (rt) {
          throw this.stopIfBroken(rt), rt
        }
      }
      registryOf(tt) {
        return {
          zI: (rt, Bt) => {
            this.hostCall(void 0, (() => {
              tt.zI(rt, Bt)
            }))
          },
          nG: rt => {
            this.hostCall(void 0, (() => {
              tt.nG(rt)
            }))
          },
          ...void 0 === tt.xG ? {} : {
            xG: (rt, Bt) => {
              this.hostCall(void 0, (() => {
                var kt;
                null === (kt = tt.xG) || void 0 === kt || kt.call(tt, rt, Bt)
              }))
            }
          },
          ...void 0 === tt.pI ? {} : {
            pI: rt => {
              this.hostCall(void 0, (() => {
                var Bt;
                null === (Bt = tt.pI) || void 0 === Bt || Bt.call(tt, rt)
              }))
            }
          },
          ...void 0 === tt.Att ? {} : {
            Att: (rt, Bt, kt, St) => {
              this.hostCall(void 0, (() => {
                var Nt;
                null === (Nt = tt.Att) || void 0 === Nt || Nt.call(tt, rt, Bt, kt, St)
              }))
            }
          },
          ...void 0 === tt.Jtt ? {} : {
            Jtt: (rt, Bt, kt, St) => {
              this.hostCall(void 0, (() => {
                var Nt;
                null === (Nt = tt.Jtt) || void 0 === Nt || Nt.call(tt, rt, Bt, kt, St)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Rt), (0, ot.j)(null)), !0)
      }
      stopIfBroken(tt) {
        return (0, ct.L)(tt) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,Ht.h)(tt)}`), (0, ot.j)(null), this.deps.onRenderFailed("frames_refused", tt), !0) : !(null === this.module || !(0, Ct.o)(this.module, tt)) && (this.stopForTrap(tt), !0)
      }
      stopForTrap(tt) {
        this.stop(`their module trapped: ${(0,Ht.h)(tt)}`), (0, ot.j)(null), (0, vt.e)("previews", tt)
      }
      stop(tt) {
        this.stopped = !0, this.stopCause ??= tt;
        for (const rt of this.previews.values()) rt.abandon();
        this.noteIdle()
      }
      logError(tt, rt) {
        const Bt = `${tt}:${rt}`;
        this.loggedErrors.has(Bt) || (this.loggedErrors.add(Bt), console.warn(`${Gt} error ${tt} (detail ${rt})`))
      }
    }
    let Zr = null;

    function Xr() {
      return Zr ??= new Kr(function() {
        const tt = (0, pt.o)(it.clientSideServerUrls.staticUrl, {
          packUrl: tt => {
            var rt, Bt;
            return null !== (rt = null === (Bt = Vt.e.current) || void 0 === Bt ? void 0 : Bt.modelUrl(tt)) && void 0 !== rt ? rt : null
          }
        });
        return {
          loadModule: ir,
          startModels: async tt => {
            const {
              pageModelPool: rt
            } = await Bt.e(60).then((() => Bt(55464))), {
              pool: kt
            } = rt(tt);
            return (tt, rt) => kt.build(tt, rt)
          },
          fetchAnimations: async () => Lt(await (0, kt.I)(xr())),
          playerFile: async () => (await (0, pt.l)()).PLAYER_FILE,
          onAnimationsFailed: (tt, rt) => {
            Yt("previewAnimations", xr(), tt, rt)
          },
          provideBuiltInAnimationPack: tt => {
            nt().provide(tt)
          },
          openExtras: ut.J,
          files: tt,
          images: (0, Vt.h)((0, mt.m)(tt.url), (() => Vt.e.current)),
          pack: Vt.e,
          game: Tt.e,
          fetchModel: tt => (0, pt.f)(tt),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: tt => requestAnimationFrame(tt),
          cancelFrame: tt => {
            cancelAnimationFrame(tt)
          },
          onRenderFailed: nr,
          onFatal: (tt, rt) => {
            console.error(`${Gt} the previews stopped: renderer error ${tt} (detail ${rt})`)
          },
          onDeviceLost: () => {
            (0, ut.M)() === qt.c.webgpu && ((0, bt.f)((0, Mt.L)() ? (0, ct.kb)((0, Mt.x)()) : null), Ot.G.lost(), lt.c.lost((0, Mt.L)() ? (0, Mt.x)() : null))
          },
          onDrew: tt => {
            Ot.G.drew(), (0, yt.w)(tt)
          },
          frameDue: yt.D,
          heldLow: yt.A
        }
      }()), Zr
    }
    var Qr = Bt(461),
      wr = Bt(42239);
    const hr = {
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
      Or = "[bloxd-previews]";

    function jr(tt, rt) {
      const {
        canvas: Bt
      } = rt;
      Bt.style.width = "100%", Bt.style.height = "100%", Bt.style.display = "block", tt.appendChild(Bt)
    }

    function Pr(tt) {
      const rt = tt.getBoundingClientRect();
      return [rt.width, rt.height]
    }
    const cr = new WeakSet;

    function br(tt) {
      const rt = (0, wr.e)(tt),
        Bt = null === rt ? -1 : yr(rt);
      return -1 !== Bt ? Bt : (cr.has(tt) || (cr.add(tt), console.warn(`${Or} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function mr(tt) {
      return null === tt ? -1 : yr(tt)
    }

    function yr(tt) {
      var rt;
      return null !== (rt = hr[tt]) && void 0 !== rt ? rt : -1
    }
    var Fr = Bt(54562),
      pr = Bt(39409),
      ar = Bt(45350);
    const sr = function(tt, rt) {
        const Bt = ar.COSMETIC_MODEL_KEYS.get(tt);
        if (void 0 === Bt) return console.warn(`[bloxd-previews] scene model ${tt} isn't a Player attachment model`), null;
        return {
          model: Bt,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: rt
        }
      }("preview_scene", -.35),
      Cr = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class Vr {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(tt, rt) {
        const Bt = void 0 === tt ? null : (0, pr.j)(tt),
          kt = void 0 === rt ? null : (0, pr.g)(rt);
        return Bt === this.pet && kt === this.aura || (this.pet = Bt, this.aura = kt, this.companions = {
          pet: Bt && Tr(Bt),
          aura: kt && ur(kt)
        }), this.companions
      }
    }

    function Tr(tt) {
      var rt;
      const Bt = ar.COSMETIC_MODEL_KEYS.get(tt.model);
      if (void 0 === Bt) return console.warn(`[bloxd-previews] pet model ${tt.model} isn't a Player attachment model`), null;
      const {
        scale: kt,
        followOffset: St,
        yawOffset: Nt,
        bobAmplitude: gt,
        bobHz: Lt,
        clips: Yt
      } = tt;
      return {
        model: Bt,
        scale: kt,
        offset: St,
        yawOffset: Nt,
        bobAmplitude: gt,
        bobHz: Lt,
        flyClip: null !== (rt = null === Yt || void 0 === Yt ? void 0 : Yt.fly) && void 0 !== rt ? rt : null
      }
    }

    function ur(tt) {
      const {
        opts: rt,
        half: Bt
      } = (0, Fr.d)(tt);
      return {
        opts: JSON.stringify(rt),
        offset: tt.offset,
        half: Bt
      }
    }
    var Jr = Bt(5836),
      Ar = Bt(41770);

    function qr(tt, rt, Bt) {
      return new Promise((kt => {
        const St = setTimeout((() => {
            Nt(), kt(null)
          }), Bt),
          Nt = rt((() => {
            clearTimeout(St);
            const rt = tt();
            kt(null === rt ? null : function(tt) {
              if (0 === tt.width || 0 === tt.height) return null;
              const rt = document.createElement("canvas");
              rt.width = tt.width, rt.height = tt.height;
              const Bt = rt.getContext("2d");
              return Bt ? (Bt.drawImage(tt, 0, 0), rt) : null
            }(rt))
          }))
      }))
    }
    var zr = Bt(6439);
    const lr = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class or {
      constructor(tt, rt, Bt, kt, St) {
        this.onDrawn = St, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, tt(Bt.width, kt[1], kt).then((tt => {
          if (this.closed) return void tt.close();
          jr(rt, tt);
          const {
            style: Bt
          } = tt.canvas;
          Bt.position = "absolute", Bt.top = "0", Bt.visibility = "hidden", this.preview = tt, this.apply()
        })).catch((tt => {
          console.error(`${Or} couldn't open a lineup figure`, tt)
        }))
      }
      isDrawn(tt) {
        return this.loaded && this.given === tt
      }
      update(tt, rt, Bt, kt, St, Nt) {
        this.figure = tt, this.emote = rt, this.shown = Bt, this.order = kt, this.span = St, this.lineup = Nt, this.apply()
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.preview) || void 0 === tt || tt.close(), this.preview = null
      }
      apply() {
        var tt;
        const {
          preview: rt,
          figure: Bt,
          lineup: kt
        } = this;
        if (null === rt || null === Bt) return;
        this.given !== Bt ? (this.given = Bt, this.loaded = !1, this.setFigure(rt, Bt), rt.untilSettled().then((() => {
          this.given !== Bt || this.closed || rt.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(rt, Bt);
        const {
          left: St,
          width: Nt
        } = this.span;
        rt.resize(Nt, kt[1], kt);
        const {
          style: gt
        } = rt.canvas;
        gt.top = -(null !== (tt = Bt.lift) && void 0 !== tt ? tt : 0) * kt[1] + "px", gt.left = `${St}px`, gt.width = `${Nt}px`, gt.zIndex = this.order, gt.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(tt, rt) {
        var Bt;
        this.givenEmote = this.emote;
        const kt = null === rt.YF ? 0 : null !== (Bt = (0, zr.b)(rt.YF)) && void 0 !== Bt ? Bt : 0,
          St = null === this.emote ? br(rt.animation) : mr(this.emote);
        tt.setFigure(function(tt) {
          return JSON.stringify(Object.fromEntries(tt.cosmetics))
        }(rt), kt, St, rt.size)
      }
    }
    class er {
      constructor(tt, rt) {
        this.open = rt, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Pr(tt), this.layer = document.createElement("div");
        const {
          style: Bt
        } = this.layer;
        Bt.position = "relative", Bt.isolation = "isolate", Bt.overflow = "hidden", Bt.width = "100%", Bt.height = "100%", Bt.pointerEvents = "none", tt.appendChild(this.layer)
      }
      show(tt) {
        this.view = tt, this.place()
      }
      resize(tt, rt) {
        this.size = [tt, rt], this.place()
      }
      close() {
        for (const tt of this.figures) tt.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: tt,
          shown: rt,
          emotes: Bt
        } = this.view;
        for (const St of this.figures.splice(tt.length)) St.close();
        const {
          size: kt
        } = this;
        tt.forEach(((St, Nt) => {
          var gt, Lt;
          const Yt = function(tt, rt, Bt, kt) {
            let [St, Nt] = kt;
            const gt = (tt + .5) * St / rt,
              Lt = Math.min(Math.max(St / rt, 2 * Bt * Nt), 2 * Math.max(gt, St - gt));
            return {
              left: gt - Lt / 2,
              width: Lt
            }
          }(Nt, tt.length, function(tt) {
            let {
              animation: rt,
              size: Bt
            } = tt;
            const {
              aimed: kt,
              ready: St
            } = lr;
            return (br(rt) === hr.gunAimed ? kt : St) * Bt
          }(St), kt);
          this.figures[Nt] ??= new or(this.open, this.layer, Yt, kt, (() => {
            this.checkDrawn()
          })), this.figures[Nt].update(St, null !== (gt = null === Bt || void 0 === Bt ? void 0 : Bt[Nt]) && void 0 !== gt ? gt : null, null !== (Lt = rt[Nt]) && void 0 !== Lt && Lt, function(tt, rt) {
            return String(Math.round(1e3 * tt) + rt)
          }(St.size, Nt), Yt, kt)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: tt
        } = this;
        var rt;
        tt.figures.every(((rt, Bt) => !tt.shown[Bt] || this.figures[Bt].isDrawn(rt))) && this.drawnView !== tt && (this.drawnView = tt, null === (rt = tt.onDrawn) || void 0 === rt || rt.call(tt))
      }
    }
    const Hr = new Uint32Array(5);

    function vr(tt) {
      return Qr.g.indexOf(tt)
    }
    class Ir {
      constructor(tt, rt) {
        this.preview = tt, this.showView = rt
      }
      show(tt) {
        this.showView(this.preview, tt)
      }
      resize(tt, rt) {
        this.preview.resize(tt, rt)
      }
      close() {
        this.preview.close()
      }
    }
    class Gr {
      constructor(tt) {
        this.preview = tt, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Hr, this.tunings = new Vr, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, Jr.h)(tt, (() => {
          var tt;
          return null !== (tt = this.zoom) && void 0 !== tt ? tt : Jr.f
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => tt.canvas,
          captureFrame: rt => qr((() => tt.isClosed ? null : tt.canvas), yt.c, rt),
          isolateHead: () => {
            console.warn(`${Or} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${Or} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${Or} fitOutfit: noa's character preview only`)
          },
          drawAt: rt => {
            tt.drawAt(rt)
          }
        }, this.apply(), this.ready = tt.untilSettled().then((() => {
          if (tt.isStopped) throw new Error(`${Or} the previews stopped before the character drew: ${tt.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(tt, rt) {
        this.cosmetics[tt] = rt, this.apply()
      }
      setArmour(tt) {
        tt.length === this.armour.length && tt.every(((tt, rt) => tt === this.armour[rt])) || (this.armour = tt, this.apply())
      }
      showScene(tt) {
        if (tt !== this.sceneShown && (this.sceneShown = tt, this.preview.setScene(tt ? sr : null), tt)) {
          const {
            alpha: tt,
            beta: rt,
            radius: Bt
          } = Cr;
          this.preview.setOrbit({
            alpha: tt,
            beta: rt,
            radius: Bt
          })
        }
      }
      setParked(tt) {
        this.preview.setParked(tt)
      }
      setStill(tt) {
        this.preview.setStill(tt)
      }
      setNametag(tt) {
        var rt;
        if (this.nametag = tt, null === (rt = this.stopRasteringNametag) || void 0 === rt || rt.call(this), this.stopRasteringNametag = null, null === tt || void 0 === tt || !tt.name) return void this.preview.setNametag("", "null", "null");
        const Bt = () => {
          this.preview.setNametag(tt.name, JSON.stringify(tt.nameColour), JSON.stringify(tt.ranks))
        };
        Ar.l.untilLoadedFor(tt.name).then((() => {
          this.nametag !== tt || this.preview.isClosed || (Bt(), this.stopRasteringNametag = (0, Ar.k)(Bt))
        }))
      }
      playEmote(tt) {
        null === tt || tt !== this.emote ? (this.emote = tt, this.apply()) : this.preview.replay()
      }
      untilDrawn(tt) {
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
      setOrbit(tt) {
        let {
          yaw: rt,
          pitch: Bt,
          radius: kt
        } = tt;
        const St = this.preview.orbit;
        null !== St && this.preview.setOrbit({
          alpha: rt,
          beta: Bt,
          radius: null !== kt && void 0 !== kt ? kt : St.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(tt) {
        this.zoom = tt;
        const rt = this.preview.orbit;
        null !== tt && null !== rt && this.preview.setOrbit({
          ...rt,
          radius: tt.radius
        })
      }
      resize(tt, rt, Bt) {
        this.preview.resize(tt, rt, void 0, Bt)
      }
      close() {
        var tt;
        null === (tt = this.stopRasteringNametag) || void 0 === tt || tt.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, mr(this.emote));
        const tt = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        tt !== this.companions && (this.companions = tt, this.preview.setCompanions(tt))
      }
    }

    function Rr(tt, rt) {
      let {
        mobType: Bt,
        variation: kt,
        animation: St
      } = rt;
      tt.setMob(vr(Bt), null !== kt && void 0 !== kt ? kt : "", 1, br(St))
    }

    function Er(tt, rt) {
      let {
        mobType: Bt,
        variation: kt,
        metaInfo: St,
        tamed: Nt
      } = rt;
      tt.setPet(vr(Bt), kt, St, Nt)
    }
    const tB = {
      player: rr,
      store: Br,
      showcase: kr
    };
    class rB {
      constructor(tt) {
        this.page = tt, this.client = "wasm"
      }
      async openMob(tt) {
        return new Ir(await this.open(tt, tr), Rr)
      }
      async openPet(tt) {
        return new Ir(await this.open(tt, tr), Er)
      }
      openMobLineup(tt) {
        return new er(tt, ((tt, rt, Bt) => this.page.openPreview(tr, tt, rt, Bt)))
      }
      async openCharacter(tt, rt) {
        return new Gr(await this.open(tt, tB[rt]))
      }
      async open(tt, rt) {
        const [Bt, kt] = Pr(tt), St = await this.page.openPreview(rt, Bt, kt);
        return jr(tt, St), St
      }
    }
  },
  54552: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54555: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);
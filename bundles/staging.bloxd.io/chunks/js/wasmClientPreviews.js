export const id = 85;
export const ids = [85, 361];
export const modules = {
  55106: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      c: () => vw
    });
    var sw = xw(4770);

    function Kw(ww) {
      return void 0 === ww ? void 0 : [ww[0], ww[1], ww[2]]
    }

    function ow(ww) {
      const dw = ww.particles;
      return {
        opts: {
          texture: dw.texture,
          capacity: dw.capacity,
          minLifeTime: dw.minLifeTime,
          maxLifeTime: dw.maxLifeTime,
          minSize: dw.minSize,
          maxSize: dw.maxSize,
          minEmitPower: dw.minEmitPower,
          maxEmitPower: dw.maxEmitPower,
          emitRate: dw.emitRate,
          gravity: Kw(dw.gravity),
          dir1: Kw(dw.dir1),
          dir2: Kw(dw.dir2),
          colorGradients: dw.colorGradients,
          blendMode: dw.blendMode
        },
        half: [dw.width / 2, dw.height / 2, dw.depth / 2]
      }
    }

    function vw(ww, dw) {
      const xw = xw => {
        switch (ww.blendMode) {
          case sw.b.OneOne:
            return [xw[0] * dw, xw[1] * dw, xw[2] * dw, xw[3]];
          case sw.b.Multiply:
            return [255 - (255 - xw[0]) * dw, 255 - (255 - xw[1]) * dw, 255 - (255 - xw[2]) * dw, xw[3]];
          default:
            return [xw[0], xw[1], xw[2], xw[3] * dw]
        }
      };
      return {
        ...ww,
        colorGradients: ww.colorGradients.map((ww => ({
          ...ww,
          minColor: xw(ww.minColor),
          ...ww.maxColor && {
            maxColor: xw(ww.maxColor)
          }
        })))
      }
    }
  },
  39954: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      h: () => Ww,
      i: () => Ow
    });
    var sw = xw(149);
    const Kw = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ow = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      vw = Kw;
    new Map, new Map, new Map;

    function Ow(ww) {
      var dw;
      return null !== (dw = (0, sw.e)(ow, ww)) && void 0 !== dw ? dw : null
    }

    function Ww(ww) {
      var dw;
      return null !== (dw = (0, sw.e)(vw, ww)) && void 0 !== dw ? dw : null
    }

    function Sw(ww, dw) {
      const xw = ww[dw];
      return void 0 === xw || null === ("pet" === dw ? Ow(xw) : Ww(xw)) ? null : xw
    }
  },
  42702: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      f: () => ow
    });
    const sw = new WeakMap;

    function Kw(ww, dw) {
      return sw.set(ww, dw), ww
    }

    function ow(ww) {
      var dw;
      return null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : null
    }
  },
  42123: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      h: () => Kw,
      j: () => vw
    });
    const sw = 4e5,
      Kw = 16e5,
      ow = 2;

    function vw(ww, dw, xw) {
      let [Kw, vw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, dw], Ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sw, Ww = Math.min(Number.isFinite(xw) && xw > 0 ? xw : 1, ow);
      const Sw = Math.max(0, Kw, ww) * Math.max(0, vw, dw) * Ww * Ww;
      return Sw > Ow && (Ww *= Math.sqrt(Ow / Sw)), [Math.max(1, Math.floor(Math.max(0, ww) * Ww)), Math.max(1, Math.floor(Math.max(0, dw) * Ww))]
    }
  },
  55093: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      fetchAndDecode: () => Ow,
      gunzipped: () => vw,
      moduleBuild: () => ow,
      reportDataLoadFailureLater: () => Ww
    });
    var sw = xw(483);
    const Kw = "[bloxd-wasm-client]";

    function ow(ww) {
      const dw = {
        wasm: "unknown",
        client: String(sw.e)
      };
      try {
        var xw;
        dw.wasm = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.bm()) && void 0 !== xw ? xw : dw.wasm
      } catch {}
      return dw
    }
    async function vw(ww) {
      if (ww.length < 2 || 31 !== ww[0] || 139 !== ww[1]) return ww;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: dw
        } = await xw.e(332).then((() => xw(43151)));
        return dw(ww)
      }
      const dw = new Blob([ww]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(dw).arrayBuffer())
    }
    async function Ow(ww, dw) {
      let xw;
      try {
        xw = await ww()
      } catch (sw) {
        return {
          stage: "fetch",
          error: sw
        }
      }
      try {
        return dw(xw) ? null : {
          stage: "decode",
          error: null
        }
      } catch (sw) {
        return {
          stage: "decode",
          error: sw
        }
      }
    }

    function Ww(ww, dw, sw, ow) {
      Promise.all([xw.e(106), xw.e(308), xw.e(152), xw.e(172)]).then((() => xw(42380))).then((xw => {
        let {
          reportDataLoadFailure: Kw
        } = xw;
        Kw(ww, dw, sw, ow)
      }), (dw => {
        console.warn(`${Kw} ${ww} didn't load, and the report couldn't be sent`, sw.error, dw)
      }))
    }
  },
  55089: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      WasmPreviewHost: () => Kx,
      pageBuiltInAnimationPack: () => Ww,
      pagePreviews: () => Vd,
      previewModule: () => Cd
    });
    var sw = xw(4181),
      Kw = xw(55093);
    const ow = [3e4, 12e4, 3e5];
    class vw {
      constructor(ww) {
        this.deps = ww, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((ww => {
          this.resolveSet = ww
        }))
      }
      provide(ww) {
        return this.loading ??= this.load(ww), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(ww) {
        if (null !== this.setBytes) {
          if (ww.CB(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const dw = this.instance,
          xw = (0, Kw.moduleBuild)(ww),
          sw = await (0, Kw.fetchAndDecode)((() => this.deps.fetch()), (xw => {
            if (dw !== this.instance) return this.setBytes = xw, !0;
            const sw = ww.CB(xw);
            return sw && (this.setBytes = xw, this.resolveSet(xw)), sw
          }));
        if (null !== sw && dw === this.instance) {
          if ("fetch" === sw.stage) {
            this.loading = null;
            const xw = ow[this.retries++];
            void 0 !== xw && this.deps.later((() => {
              dw === this.instance && this.provide(ww)
            }), xw)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(sw, xw))
        }
      }
    }
    let Ow = null;

    function Ww() {
      return Ow ??= new vw({
        fetch: async () => (0, Kw.gunzipped)(await (0, sw.C)(Sw(), {
          priority: "low"
        })),
        onFailed: (ww, dw) => {
          (0, Kw.reportDataLoadFailureLater)("builtInAnimations", Sw(), ww, dw)
        },
        later: (ww, dw) => {
          setTimeout(ww, dw)
        }
      }), Ow
    }

    function Sw() {
      return xw(55095)
    }
    var Cw = xw(4179),
      Hw = xw(1584),
      bw = xw(2482),
      mw = xw(7586);
    const Dw = "taken";

    function Yw(ww) {
      return `previewDraws${ww}`
    }
    const tw = ", frame not whole";
    class Mw {
      constructor(ww, dw) {
        this.id = ww, this.openedAt = dw, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(ww) {
        this.look(ww, "shown")
      }
      held(ww) {
        this.look(ww, "held")
      }
      note() {
        var ww;
        const dw = null === (ww = window.bloxdRenderDebug) || void 0 === ww ? void 0 : ww[Yw(this.id)];
        return void 0 === dw || dw === Dw ? null : dw
      }
      look(ww, dw) {
        if (this.done) return;
        "shown" === dw ? this.shownAt ??= ww : this.heldAt ??= ww;
        const xw = this.note();
        null === xw || xw.endsWith(tw) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", ww, xw)
      }
      timedOut() {
        var ww;
        const dw = this.note(),
          xw = !(null !== dw && !dw.endsWith(tw)) && null !== this.heldAt,
          sw = xw ? this.heldAt : null !== (ww = this.shownAt) && void 0 !== ww ? ww : this.heldAt;
        this.log(xw ? "held" : "shown", null !== sw && void 0 !== sw ? sw : this.openedAt, null !== dw && void 0 !== dw ? dw : "no renderer note in 5 s")
      }
      log(ww, dw, xw) {
        this.stop();
        const sw = window.bloxdRenderDebug;
        void 0 !== sw && (sw[Yw(this.id)] = Dw), (0, bw.h)("preview", `${ww} ${this.id} after ${Math.round(dw-this.openedAt)} ms: ${xw}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var ww;
        this.stop(), null === (ww = window.bloxdRenderDebug) || void 0 === ww || delete ww[Yw(this.id)]
      }
    }
    var nw = xw(1065),
      Vw = xw(7331),
      Iw = xw(5502),
      Nw = xw(1061),
      Pw = xw(2675),
      yw = xw(8524),
      Ew = xw(42294),
      fw = xw(42334),
      Jw = xw(44711),
      pw = xw(44812),
      Tw = (xw(42423), xw(42121));
    var Uw = xw(42515),
      iw = xw(42528),
      aw = xw(42537),
      Aw = xw(42305),
      jw = xw(44794),
      hw = xw(44796),
      qw = xw(42291),
      uw = xw(44581),
      rw = xw(44632),
      lw = xw(42569),
      kw = xw(44648),
      Qw = xw(44651),
      Rw = xw(44646),
      zw = xw(44721),
      ew = xw(42158),
      Gw = xw(42097),
      Fw = xw(4177),
      Zw = xw(42123),
      Xw = xw(6838);
    const Bw = "[bloxd-previews]",
      Lw = "their module trapped elsewhere",
      gw = "it has no renderer build",
      wd = 0,
      dd = 1,
      xd = 2,
      sd = 3,
      Kd = 1,
      od = 2,
      vd = 3,
      Od = 0,
      Wd = 1,
      Sd = 2;

    function Cd(ww) {
      const dw = ww,
        xw = (0, Ew.bb)(ww),
        sw = (0, Ew.q)(ww);
      return null !== xw && null !== sw && "function" === typeof dw.HZ && "function" === typeof dw.VZ && "function" === typeof dw.BX && "function" === typeof dw.nB ? dw : null
    }

    function Hd() {
      return xw(55099)
    }
    async function bd(ww, dw, sw) {
      var ow;
      let vw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ww && (0, qw.C)();
      const Ow = hw.c.inGame(),
        Ww = await (0, qw.db)();
      if (null === Ww || (0, Ew.s)(Ww) || (0, qw.f)()) return;
      const Sw = "webgpu" === Ww.backend;
      if (!Sw && "lost" !== ww) return;
      const Hw = Sw && (0, Nw.m)(Ww.adapter, null !== sw && void 0 !== sw ? sw : null, "lost" === ww, vw),
        bw = null !== (ow = "lost" === ww ? (0, fw.h)((0, Cw.I)() ? (0, Ew.bb)((0, Cw.w)()) : null) : void 0) && void 0 !== ow ? ow : dw,
        mw = Sw ? (0, Ew.wb)(ww, void 0, (0, fw.b)(bw)) : (0, Pw.h)() ? null : Pw.f;
      if (null === mw) {
        (0, qw.s)(), Ow && (0, Vw.h)();
        try {
          await async function(ww, dw, sw, ow, vw) {
            let {
              from: Ow,
              restoreLost: Ww,
              adapterRemembered: Sw
            } = vw;
            const Hw = (0, Cw.I)(),
              {
                flushCrashReports: bw,
                reportRenderReload: mw
              } = await Promise.resolve().then((() => xw(42380)));
            mw(ww.backend, ow, (0, Kw.moduleBuild)(Hw ? (0, Cw.w)() : null), {
              from: Ow,
              cause: dw,
              restoreLost: Ww,
              adapterRemembered: Sw,
              hiddenRestores: Rw.d.restored,
              ...md(ww, dw, sw)
            }), await bw(rw.b)
          }(Ww, ww, bw, null !== sw && void 0 !== sw ? sw : "start_failed" === ww ? 0 : 1, {
            from: Ow ? "game" : "home",
            restoreLost: vw,
            adapterRemembered: Hw
          })
        } catch (Yw) {
          console.warn(`${Bw} ${Ww.backend} failed at home (${ww}), and its report couldn't be sent`, Yw)
        }
        await (0, Iw.f)(), (0, rw.j)()
      } else {
        var Dw;
        const dw = md(Ww, ww, bw),
          sw = `${Sw?"WebGPU":"WebGL"} failed at home (${ww}${void 0===dw.error?"":`: ${dw.error instanceof Error?dw.error.message:(0,Gw.l)(dw.error)}`}) and ${mw}`;
        console.warn(`${Bw} ${sw}: the previews stop`, null !== (Dw = dw.error) && void 0 !== Dw ? Dw : ""), (0, qw.u)({
          why: sw,
          webgpu: Sw
        });
        try {
          const {
            countRenderLost: sw
          } = await Promise.resolve().then((() => xw(42380)));
          sw(ww, dw.error, dw.context)
        } catch (tw) {
          console.warn(`${Bw} ${Ww.backend} failed at home (${ww}), and its count couldn't be sent`, tw)
        }
      }
    }

    function md(ww, dw, xw) {
      let {
        adapter: sw
      } = ww;
      return {
        error: xw,
        context: {
          adapter: sw,
          boundAtMs: "start_failed" === dw ? null : (0, qw.X)(),
          indirectHangs: (0, qw.G)(),
          restoresSkipped: (0, qw.bb)()
        }
      }
    }
    let Dd = gw;
    async function Yd(ww) {
      if (!(0, Cw.I)()) {
        await (null === ww || void 0 === ww ? void 0 : ww("renderer pick", {
          longStep: !0
        }));
        const dw = await (0, qw.db)();
        if (null === dw) return Dd = gw, null;
        if ((0, Ew.s)(dw)) return Dd = function(ww) {
          return (0, Ew.v)(ww) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ww.missing.join(", ")}`
        }(dw), null;
        const xw = await dw.load();
        if (await (null === ww || void 0 === ww ? void 0 : ww("renderer instantiation", {
            longStep: !0
          })), await (0, uw.c)(xw), !(0, Cw.I)()) return Dd = `its ${dw.backend} renderer build didn't load`, null
      }
      const dw = Cd((0, Cw.w)());
      return null === dw && (Dd = "its module has no previews"), dw
    }
    class td {
      constructor(ww, dw, xw, sw, Kw, ow) {
        this.page = ww, this.host = dw, this.id = xw, this.canvas = sw, this.size = Kw, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const vw = {
            ...ow.images,
            glbUrl: ww => {
              var dw;
              return null !== (dw = this.models.drawnUrl(ww)) && void 0 !== dw ? dw : ow.images.glbUrl(ww)
            }
          },
          Ow = dw => ww.modelFile(dw);
        this.images = new Jw.c(vw, (ww => {
          console.warn(`${Bw} image ${ww.key.kind}:${ww.key.index}:${ww.key.word} failed`, ww.error)
        }), {
          fetchFile: Ow,
          fetchImage: dw => ww.imageFile(dw),
          onLateAnswer: () => {
            this.loadUnseen = !0, this.changed()
          }
        }), ww.startModels(), this.models = new Uw.i(ow.files, ((dw, xw) => ww.buildModel(dw, xw)), (ww => {
          console.warn(`${Bw} model file ${ww.file} (${ww.url}) failed`, ww.error)
        }), {
          fetchFile: Ow,
          onWritten: (ww, dw) => {
            this.images.glbWritten(ww, dw)
          },
          onTaken: (ww, dw) => {
            this.images.glbTaken(ww, dw)
          }
        }), this.write = (ww, dw, xw) => {
          if (this.closed) return !0;
          if (ww === Uw.d) {
            const ww = new DataView(xw.buffer, xw.byteOffset, aw.d),
              sw = ww.getUint32(0, !0),
              Kw = ww.getUint32(aw.f, !0),
              ow = this.page.hostCall(Sd, (() => this.host.eww(this.id, sw, dw, xw.subarray(aw.d))));
            return this.outcomes.push([Kw, ow]), !0
          }
          return ww === Jw.b && (this.page.hostCall(void 0, (() => {
            this.host.Fww(this.id, xw)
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
      resize(ww, dw, xw, sw) {
        if (this.closed) return;
        this.shownAt = [ww, dw, xw, sw];
        const Kw = this.drawScale,
          [ow, vw] = null === Kw ? (0, Zw.j)(ww, dw, this.page.dpr(), xw, sw) : [Math.max(1, Math.floor(ww * Kw)), Math.max(1, Math.floor(dw * Kw))];
        ow === this.size[0] && vw === this.size[1] || (this.size = [ow, vw], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, ow, vw)
        })), this.changed())
      }
      drawAt(ww) {
        this.drawScale = ww, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(ww, dw, xw, sw) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.wdw(this.id, ww, dw, xw, sw))))
      }
      setPet(ww, dw, xw, sw) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Kdw(this.id, ww, dw, xw, sw))))
      }
      setPlayer(ww, dw, xw) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Bww(this.id, ww, dw, xw))))
      }
      setCompanions(ww) {
        var dw;
        let {
          pet: xw,
          aura: sw
        } = ww;
        if (this.closed) return;
        const Kw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.model) && void 0 !== dw ? dw : -1,
          ow = new Float64Array(xw ? [xw.scale, ...xw.offset, xw.yawOffset, xw.bobAmplitude, xw.bobHz] : []),
          vw = new Float64Array(sw ? [...sw.offset, ...sw.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ww, dw;
          this.host.Xww(this.id, Kw, ow, null !== (ww = null === xw || void 0 === xw ? void 0 : xw.flyClip) && void 0 !== ww ? ww : "", null !== (dw = null === sw || void 0 === sw ? void 0 : sw.opts) && void 0 !== dw ? dw : "", vw)
        }))
      }
      setScene(ww) {
        if (this.closed) return;
        const dw = new Float64Array(ww ? [ww.scale, ...ww.offset, ww.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var xw;
          this.host.odw(this.id, null !== (xw = null === ww || void 0 === ww ? void 0 : ww.model) && void 0 !== xw ? xw : -1, dw)
        }))
      }
      turn(ww) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, ww)
        })))
      }
      setNametag(ww, dw, xw) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.xdw(this.id, ww, dw, xw)
        })))
      }
      setFigure(ww, dw, xw, sw) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Lww(this.id, ww, dw, xw, sw))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const ww = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === ww || ww.length < 3 ? null : {
          alpha: ww[0],
          beta: ww[1],
          radius: ww[2]
        }
      }
      setOrbit(ww) {
        let {
          alpha: dw,
          beta: xw,
          radius: sw
        } = ww;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.sdw(this.id, dw, xw, sw)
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
      setParked(ww) {
        this.closed || ww === this.parked || (this.parked = ww, ww ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ww) {
        this.closed || ww === this.still || (this.still = ww, ww || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ww => {
          this.settled.push(ww)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((ww => {
          this.shownWaits.push(ww), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const ww = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || ww ? "capped" : "whole"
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, jw.g)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Tw.n)(), this.page.wake()
      }
      endRestage() {
        var ww;
        this.restaging = !1, null === (ww = this.restageHold) || void 0 === ww || ww.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ww, dw] of this.outcomes) {
          const xw = dw === Od ? [] : [dw === Wd ? ww : (ww | Uw.e) >>> 0];
          this.models.taken(ww, xw)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ww) {
        let dw = !1;
        if (ww) {
          const ww = this.host.Sdw(this.id);
          for (const dw of ww) this.models.request(dw);
          const xw = this.host.Odw(this.id);
          xw.length > 0 && this.images.onEvent(xw), dw = ww.length > 0 || xw.length > 0
        }
        this.changedSinceFrame = !1;
        const xw = dw || this.loading;
        this.quiet = xw ? 0 : this.quiet + 1;
        const sw = performance.now(),
          Kw = null === this.collectedAt ? 0 : Math.min(Math.max(sw - this.collectedAt, 0), 100);
        if (this.collectedAt = sw, xw) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var ow;
          this.shownWhole = !0, this.unshownMs = 0, null === (ow = this.debugWatch) || void 0 === ow || ow.shown(sw)
        } else {
          var vw;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += Kw, this.unshownMs >= 1e4) null === (vw = this.debugWatch) || void 0 === vw || vw.held(sw)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(ww) {
        var dw;
        this.page.hostCall(void 0, (() => {
          const dw = this.host.close(this.id);
          dw.length > 0 && this.images.onEvent(dw), this.page.isBroken || ww.BX(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (dw = this.debugWatch) || void 0 === dw || dw.close()
      }
      resolveSettled() {
        this.settled = cd(this.settled)
      }
      resolveShown() {
        this.shownWaits = cd(this.shownWaits)
      }
    }

    function cd(ww) {
      for (const dw of ww) dw();
      return []
    }
    class Md {
      constructor(ww) {
        this.deps = ww, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = gw, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ww => {
            this.modelsFailed(ww)
          },
          onWorkerLost: ww => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Bw} a model worker was lost: ${ww}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.KD = {
          setShaderPack: (ww, dw, xw, sw, Kw) => this.takeShaderPack((ow => ow.Pww(ww, dw, xw, sw, Kw))),
          setShaderPackPreset: (ww, dw) => this.takeShaderPack((xw => xw.Dp(ww, dw)))
        }, this.frame = ww => {
          this.frameId = null;
          const dw = this.host;
          if (!(null === dw || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ww)) try {
              this.drawFrame(dw, ww)
            } catch (xw) {
              this.stopIfBroken(xw) || this.stop(`their frame threw: ${(0,Gw.l)(xw)}`), console.warn(`${Bw} the previews stopped: their frame threw`, xw)
            } else this.startFrames()
        }, ww.pack.onChange((() => {
          this.packChanged()
        })), ww.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ww of this.previews.values()) ww.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ww of this.previews.values()) ww.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ww, dw;
        return null !== (ww = null === (dw = this.host) || void 0 === dw ? void 0 : dw.attached()) && void 0 !== ww && ww
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ww, dw) => ww + dw), 0) / this.costs.length
      }
      async bindSession(ww, dw, xw) {
        const sw = this.binding,
          Kw = this.sessionEnds;
        try {
          const ow = this.hostOf(ww);
          if (!ow.Gww()) {
            const dw = (0, Qw.f)().sampleCount,
              vw = await xw(dw);
            if (this.sessionEnds !== Kw) return this.keepRendererOfEndedSession(ww, ow, vw, dw, sw), dw;
            if (!ow.Iww(vw)) throw new Error("the page has a renderer already");
            (0, qw.y)(performance.now()), this.samples = dw, (0, Xw.e)(dw), (0, zw.j)((0, Ew.q)(ww))
          }
          if (!ow.attach(dw)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === sw && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ww, dw, xw, sw, Kw) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Kw) try {
          xw.free()
        } catch (ow) {
          console.warn(`${Bw} an ended session's renderer didn't free`, ow)
        } else dw.Iww(xw) && ((0, qw.y)(performance.now()), this.samples = sw, (0, Xw.e)(sw), (0, zw.j)(this.registryOf(ww)))
      }
      async beginSession() {
        var ww;
        let dw = () => {};
        const xw = new Promise((ww => {
          dw = ww
        }));
        this.binding = {
          done: xw,
          release: dw
        }, await (null === (ww = this.opening) || void 0 === ww ? void 0 : ww.catch((() => null)));
        const sw = this.pageCanvas;
        return this.pageCanvas = null, sw
      }
      endSession(ww) {
        var dw, xw;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ww, this.endBinding(), ww) {
          try {
            var sw;
            null === (sw = this.host) || void 0 === sw || sw.detach()
          } catch (Kw) {
            return void console.warn(`${Bw} the session's core kept the page's renderer`, Kw)
          }!0 === (null === (dw = this.host) || void 0 === dw ? void 0 : dw.attached()) && console.warn(`${Bw} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (xw = this.host) || void 0 === xw ? void 0 : xw.Gww()) && (0, zw.j)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(ww) {
        return this.idleListeners.add(ww), this.noteIdle(), () => {
          this.idleListeners.delete(ww)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const ww = [...this.idleListeners];
        this.idleListeners.clear();
        for (const xw of ww) try {
          xw()
        } catch (dw) {
          console.warn(`${Bw} a wait for the previews to close threw`, dw)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const ww = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, zw.j)(null);
        try {
          null === ww || void 0 === ww || ww.free()
        } catch (dw) {
          console.warn(`${Bw} the previews' host didn't free as the core recycled`, dw)
        }
        return !0
      }
      endBinding() {
        var ww;
        null === (ww = this.binding) || void 0 === ww || ww.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(ww, dw, xw, sw) {
        const Kw = await this.renderingHost(),
          ow = this.module;
        if (null === Kw || null === ow) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Kw), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(ow)
        }));
        const vw = this.nextId++,
          Ow = this.deps.createCanvas(),
          [Ww, Sw] = (0, Zw.j)(dw, xw, this.deps.dpr(), sw);
        Ow.width = Ww, Ow.height = Sw;
        const Cw = !!(0, bw.m)("preview") && ((0, mw.f)().previewNotes = "1", !0);
        if (!this.guarded((() => (ow.VZ(vw, Ow), Kw.open(vw, Ww, Sw, ww))))) throw this.hostCall(void 0, (() => {
          ow.BX(vw)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Hw = new td(this, Kw, vw, Ow, [Ww, Sw], this.deps);
        return Cw && (Hw.debugWatch = function(ww, dw, xw, sw, Kw) {
          return Kw.catch((() => null)).then((Kw => {
            (0, bw.h)("preview", function(ww, dw, xw, sw, Kw) {
              const ow = null === Kw ? "unknown" : function(ww) {
                  return !0 === ww ? "on" : !1 === ww ? "off" : "default"
                }(Kw.lifeformFold),
                vw = null === Kw ? "unknown" : !0 === Kw.iosWebKit15 ? "yes" : "no";
              return `open ${ww} framing ${dw} ${xw[0]}x${xw[1]} backend ${null!==sw&&void 0!==sw?sw:"none"} lifeformFold ${ow} iosWebKit15 ${vw}`
            }(ww, dw, xw, sw, Kw))
          })), new Mw(ww, performance.now())
        }(vw, ww, [Ww, Sw], (0, qw.P)(), this.deps.openExtras())), this.previews.set(vw, Hw), this.startFrames(), Hw
      }
      prefetch(ww) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ww) : Promise.resolve(this.module)).then((async dw => {
          null !== dw && (await (null === ww || void 0 === ww ? void 0 : ww("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ww) {
        return this.prefetchedOr(ww, this.deps.fetchModel)
      }
      imageFile(ww) {
        return this.prefetchedOr(ww, sw.C)
      }
      prefetchedOr(ww, dw) {
        const xw = this.prefetchedFiles.get(ww);
        return void 0 === xw ? dw(ww) : xw.catch((() => dw(ww)))
      }
      async prefetchPlayerFiles() {
        const ww = this.deps.playerFile().then((ww => this.deps.files.url(ww))),
          dw = await Promise.all([ww, this.deps.images.lifeformAtlasUrl(jw.b)]).catch((() => null));
        if (null === dw) return;
        const [xw, sw] = dw, Kw = (ww, dw) => {
          if (null === ww) return;
          const xw = dw(ww);
          this.prefetchedFiles.set(ww, xw), xw.catch((() => {
            this.prefetchedFiles.delete(ww)
          }))
        };
        Kw(xw, (ww => this.modelFile(ww))), Kw(sw, (ww => this.imageFile(ww)))
      }
      loadModule(ww) {
        return this.moduleLoad ??= this.deps.loadModule(ww).then((ww => (null === ww && (this.moduleLoad = null), ww)), (ww => {
          throw this.moduleLoad = null, ww
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((ww => {
          throw this.animationTable = null, ww
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((ww => (this.modelsFailed(ww), () => new Promise((() => {})))))
      }
      buildModel(ww, dw) {
        return this.startModels(), this.models.then((xw => xw(ww, dw))).then((ww => this.unavailable ? new Promise((() => {})) : ww))
      }
      restartModelsIfFailed() {
        const ww = [...this.previews.values()].some((ww => !ww.idleParked));
        !this.unavailable || this.modelsRestarted || ww || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ww) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Bw} the model workers didn't start: models won't draw in the previews`, ww))
      }
      called(ww) {
        return 0 !== ww && this.logError(ww, 0), ww
      }
      closePreview(ww) {
        this.previews.delete(ww.id), null !== this.module && ww.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const ww = this.host;
        if (null === ww || this.stopped) return;
        let dw;
        try {
          dw = this.guarded((() => ww.lww(this.deps.now())))
        } catch {
          return
        }
        dw >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(dw) + 1))
      }
      hostOf(ww) {
        if (null !== this.module && this.module !== ww) throw new Error("a second renderer module on one page");
        return this.module = ww, null === this.host && (this.host = this.guarded((() => new ww.HZ)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ww
        } = this;
        null !== ww && this.outsideCall("the game's start or end", (() => {
          ww.gww(this.deps.game.inGame())
        }))
      }
      takeShaderPack(ww) {
        return this.shaderPackCall = ww, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: ww,
          shaderPackCall: dw
        } = this;
        null !== ww && null !== dw && (this.outsideCall("the shader pack's hand-over", (() => {
          dw(ww) || console.warn(`${Bw} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ww, dw) {
        try {
          this.hostCall(void 0, dw)
        } catch (xw) {
          this.stop(`${ww} threw: ${(0,Gw.l)(xw)}`), console.warn(`${Bw} the previews stopped: ${ww} threw`, xw)
        }
      }
      async loadAnimations(ww) {
        const dw = (0, Kw.moduleBuild)(null),
          xw = this.module;
        try {
          dw.wasm = null === xw ? dw.wasm : this.hostCall(dw.wasm, (() => xw.bm()))
        } catch {}
        let sw, ow;
        try {
          sw = await this.fetchAnimationTable()
        } catch (vw) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: vw
          }, dw)
        }
        if (!this.settleIfBroken()) {
          try {
            ow = ww.Zww(sw)
          } catch (vw) {
            if (this.stopIfBroken(vw)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: vw
            }, dw)
          }
          ow || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, dw)
        }
      }
      async renderingHost() {
        var ww;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (ww = this.whyStopped) && void 0 !== ww ? ww : Lw, null;
        const dw = this.host;
        return null !== dw && this.guarded((() => dw.Gww())) ? dw : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var ww;
        const dw = null !== (ww = this.module) && void 0 !== ww ? ww : await this.loadModule();
        if (null === dw) return this.noHostWhy = Dd, null;
        const xw = this.hostOf(dw),
          sw = () => this.guarded((() => xw.Gww()));
        if (sw()) return xw;
        const Kw = (0, qw.T)();
        if (null !== Kw || (0, qw.f)()) return this.noHostWhy = null !== Kw ? `its renderer was lost at home: ${Kw.why}` : "it is reloading", null;
        const ow = this.deps.createCanvas();
        ow.width = 1, ow.height = 1, this.deps.onPageCanvas(ow);
        const vw = await this.deps.openExtras();
        var Ow;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (Ow = this.whyStopped) && void 0 !== Ow ? Ow : Lw, null;
        const Ww = (0, Qw.f)().sampleCount;
        let Sw;
        try {
          Sw = await (0, Ew.A)(dw, "previewRenderer", ow, Ww, ew.b, vw)
        } catch (Cw) {
          throw (0, Ew.y)(Cw) ? await this.deps.onRenderFailed("start_failed", Cw) : Cw instanceof Aw.e && this.stopForTrap(Cw), Cw
        }
        return this.guarded((() => xw.Iww(Sw))) ? ((0, qw.y)(performance.now()), this.samples = Ww, (0, Xw.e)(Ww), this.pageCanvas = ow, (0, zw.j)(this.registryOf(dw)), xw) : sw() ? xw : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ww of this.previews.values())
          if (!ww.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ww, dw) {
        for (const Ow of this.previews.values()) Ow.feed();
        if (this.stopped) return;
        this.module.nB(this.deps.heldLow()), Rw.d.beforeFrame(this.module, dw, "home");
        const xw = this.deps.now(),
          sw = ww.frame(dw);
        (0, pw.c)(this.module);
        const Kw = this.deps.now() - xw + ww.rww();
        this.costs.push(Kw), this.costs.length > 120 && this.costs.shift();
        const ow = 0 !== (256 & sw),
          vw = 255 & sw;
        this.lastFrameDrew = 0 !== (512 & sw), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & sw);
        for (const Ow of this.previews.values()) {
          if (this.stopped) return;
          Ow.collect(ow)
        }
        if (!this.stopped) {
          if (0 !== (512 & sw) && this.deps.onDrew(Kw), ow) {
            const dw = ww.vdw();
            for (let ww = 0; ww + 1 < dw.length; ww += 2) dw[ww] === yw.Y.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(dw[ww], dw[ww + 1])
          }
          if (vw === Kd) {
            const dw = ww.Rww(),
              xw = dw[2] === yw.rd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${xw})`), void this.deps.onRenderFailed(xw, void 0, dw[1], dw[2] === yw.rd.RESTORE_LOST)
          }
          if (vw === od) return this.stop(`renderer error ${ww.kww()} (detail ${ww.Qww()})`), void this.deps.onFatal(ww.kww(), ww.Qww());
          if (vw === vd) return this.stop("the page's renderer went with its session"), void console.warn(`${Bw} the previews stopped: the page's renderer went with its session`);
          (0, nw.e)(dw), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Lw : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, qw.f)() && null === (0, qw.T)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Aw.k)(this.module) || "failed" === (0, Cw.v)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(ww, dw) {
        if (this.settleIfBroken()) return ww;
        try {
          return dw()
        } catch (xw) {
          if (this.stopIfBroken(xw)) return ww;
          throw xw
        }
      }
      guarded(ww) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return ww()
        } catch (dw) {
          throw this.stopIfBroken(dw), dw
        }
      }
      registryOf(ww) {
        return {
          nZ: (dw, xw) => {
            this.hostCall(void 0, (() => {
              ww.nZ(dw, xw)
            }))
          },
          FX: dw => {
            this.hostCall(void 0, (() => {
              ww.FX(dw)
            }))
          },
          ...void 0 === ww.uZ ? {} : {
            uZ: (dw, xw) => {
              this.hostCall(void 0, (() => {
                var sw;
                null === (sw = ww.uZ) || void 0 === sw || sw.call(ww, dw, xw)
              }))
            }
          },
          ...void 0 === ww.bZ ? {} : {
            bZ: dw => {
              this.hostCall(void 0, (() => {
                var xw;
                null === (xw = ww.bZ) || void 0 === xw || xw.call(ww, dw)
              }))
            }
          },
          ...void 0 === ww.Ddw ? {} : {
            Ddw: (dw, xw, sw, Kw) => {
              this.hostCall(void 0, (() => {
                var ow;
                null === (ow = ww.Ddw) || void 0 === ow || ow.call(ww, dw, xw, sw, Kw)
              }))
            }
          },
          ...void 0 === ww.mdw ? {} : {
            mdw: (dw, xw, sw, Kw) => {
              this.hostCall(void 0, (() => {
                var ow;
                null === (ow = ww.mdw) || void 0 === ow || ow.call(ww, dw, xw, sw, Kw)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Lw), (0, zw.j)(null)), !0)
      }
      stopIfBroken(ww) {
        return (0, Ew.x)(ww) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,Gw.l)(ww)}`), (0, zw.j)(null), this.deps.onRenderFailed("frames_refused", ww), !0) : !(null === this.module || !(0, Aw.n)(this.module, ww)) && (this.stopForTrap(ww), !0)
      }
      stopForTrap(ww) {
        this.stop(`their module trapped: ${(0,Gw.l)(ww)}`), (0, zw.j)(null), (0, Fw.b)("previews", ww)
      }
      stop(ww) {
        this.stopped = !0, this.stopCause ??= ww;
        for (const dw of this.previews.values()) dw.abandon();
        this.noteIdle()
      }
      logError(ww, dw) {
        const xw = `${ww}:${dw}`;
        this.loggedErrors.has(xw) || (this.loggedErrors.add(xw), console.warn(`${Bw} error ${ww} (detail ${dw})`))
      }
    }
    let nd = null;

    function Vd() {
      return nd ??= new Md(function() {
        const ww = (0, iw.q)(Hw.clientSideServerUrls.staticUrl, {
          packUrl: ww => {
            var dw, xw;
            return null !== (dw = null === (xw = jw.c.current) || void 0 === xw ? void 0 : xw.modelUrl(ww)) && void 0 !== dw ? dw : null
          }
        });
        return {
          loadModule: Yd,
          startModels: async ww => {
            const {
              pageModelPool: dw
            } = await xw.e(61).then((() => xw(55987))), {
              pool: sw
            } = dw(ww);
            return (ww, dw) => sw.build(ww, dw)
          },
          fetchAnimations: async () => (0, Kw.gunzipped)(await (0, sw.C)(Hd())),
          playerFile: async () => (await (0, iw.o)()).PLAYER_FILE,
          onAnimationsFailed: (ww, dw) => {
            (0, Kw.reportDataLoadFailureLater)("previewAnimations", Hd(), ww, dw)
          },
          provideBuiltInAnimationPack: ww => {
            Ww().provide(ww)
          },
          openExtras: qw.M,
          files: ww,
          images: (0, jw.k)((0, Jw.j)(ww.url), (() => jw.c.current)),
          pack: jw.c,
          game: hw.c,
          fetchModel: ww => (0, iw.j)(ww),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ww => requestAnimationFrame(ww),
          cancelFrame: ww => {
            cancelAnimationFrame(ww)
          },
          onRenderFailed: bd,
          onFatal: (ww, dw) => {
            console.error(`${Bw} the previews stopped: renderer error ${ww} (detail ${dw})`)
          },
          onPageCanvas: ww => {
            kw.b.watch(ww, qw.P)
          },
          onDeviceLost: () => {
            if ((0, qw.P)() === lw.c.webgpu) {
              const ww = (0, fw.e)((0, Cw.I)() ? (0, Ew.bb)((0, Cw.w)()) : null);
              kw.b.lost(lw.c.webgpu, null === ww || void 0 === ww ? void 0 : ww.message, null === ww || void 0 === ww ? void 0 : ww.reason), Nw.E.lost(), Rw.d.lost((0, Cw.I)() ? (0, Cw.w)() : null)
            }
          },
          onDrew: ww => {
            Nw.E.drew(), kw.b.drew(), (0, Tw.q)(ww)
          },
          frameDue: Tw.x,
          heldLow: Tw.t
        }
      }()), nd
    }
    var Id = xw(460),
      Nd = xw(42702);
    const Pd = {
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
      yd = "[bloxd-previews]";

    function Ed(ww, dw) {
      const {
        canvas: xw
      } = dw;
      xw.style.width = "100%", xw.style.height = "100%", xw.style.display = "block", ww.appendChild(xw)
    }

    function fd(ww) {
      const dw = ww.getBoundingClientRect();
      return [dw.width, dw.height]
    }
    const Jd = new WeakSet;

    function pd(ww) {
      const dw = (0, Nd.f)(ww),
        xw = null === dw ? -1 : Ud(dw);
      return -1 !== xw ? xw : (Jd.has(ww) || (Jd.add(ww), console.warn(`${yd} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function Td(ww) {
      return null === ww ? -1 : Ud(ww)
    }

    function Ud(ww) {
      var dw;
      return null !== (dw = Pd[ww]) && void 0 !== dw ? dw : -1
    }
    var Ad = xw(55106),
      jd = xw(39954),
      hd = xw(45845);
    const qd = function(ww, dw) {
        const xw = hd.COSMETIC_MODEL_KEYS.get(ww);
        if (void 0 === xw) return console.warn(`[bloxd-previews] scene model ${ww} isn't a Player attachment model`), null;
        return {
          model: xw,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: dw
        }
      }("preview_scene", -.35),
      ud = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      },
      rd = {
        min: 32,
        max: ud.radius
      };
    class ld {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ww, dw) {
        const xw = void 0 === ww ? null : (0, jd.i)(ww),
          sw = void 0 === dw ? null : (0, jd.h)(dw);
        return xw === this.pet && sw === this.aura || (this.pet = xw, this.aura = sw, this.companions = {
          pet: xw && kd(xw),
          aura: sw && Qd(sw)
        }), this.companions
      }
    }

    function kd(ww) {
      var dw;
      const xw = hd.COSMETIC_MODEL_KEYS.get(ww.model);
      if (void 0 === xw) return console.warn(`[bloxd-previews] pet model ${ww.model} isn't a Player attachment model`), null;
      const {
        scale: sw,
        followOffset: Kw,
        yawOffset: ow,
        bobAmplitude: vw,
        bobHz: Ow,
        clips: Ww
      } = ww;
      return {
        model: xw,
        scale: sw,
        offset: Kw,
        yawOffset: ow,
        bobAmplitude: vw,
        bobHz: Ow,
        flyClip: null !== (dw = null === Ww || void 0 === Ww ? void 0 : Ww.fly) && void 0 !== dw ? dw : null
      }
    }

    function Qd(ww) {
      const {
        opts: dw,
        half: xw
      } = (0, Ad.b)(ww);
      return {
        opts: JSON.stringify(dw),
        offset: ww.offset,
        half: xw
      }
    }
    var Rd = xw(6257),
      zd = xw(42249);

    function ed(ww, dw, xw) {
      return new Promise((sw => {
        const Kw = setTimeout((() => {
            ow(), sw(null)
          }), xw),
          ow = dw((() => {
            clearTimeout(Kw);
            const dw = ww();
            sw(null === dw ? null : function(ww) {
              if (0 === ww.width || 0 === ww.height) return null;
              const dw = document.createElement("canvas");
              dw.width = ww.width, dw.height = ww.height;
              const xw = dw.getContext("2d");
              return xw ? (xw.drawImage(ww, 0, 0), dw) : null
            }(dw))
          }))
      }))
    }
    var Gd = xw(6864);
    const Fd = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class Zd {
      constructor(ww, dw, xw, sw, Kw) {
        this.onDrawn = Kw, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, ww(xw.width, sw[1], sw).then((ww => {
          if (this.closed) return void ww.close();
          Ed(dw, ww);
          const {
            style: xw
          } = ww.canvas;
          xw.position = "absolute", xw.top = "0", xw.visibility = "hidden", this.preview = ww, this.apply()
        })).catch((ww => {
          console.error(`${yd} couldn't open a lineup figure`, ww)
        }))
      }
      isDrawn(ww) {
        return this.loaded && this.given === ww
      }
      update(ww, dw, xw, sw, Kw, ow) {
        this.figure = ww, this.emote = dw, this.shown = xw, this.order = sw, this.span = Kw, this.lineup = ow, this.apply()
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.preview) || void 0 === ww || ww.close(), this.preview = null
      }
      apply() {
        var ww;
        const {
          preview: dw,
          figure: xw,
          lineup: sw
        } = this;
        if (null === dw || null === xw) return;
        this.given !== xw ? (this.given = xw, this.loaded = !1, this.setFigure(dw, xw), dw.untilSettled().then((() => {
          this.given !== xw || this.closed || dw.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(dw, xw);
        const {
          left: Kw,
          width: ow
        } = this.span;
        dw.resize(ow, sw[1], sw);
        const {
          style: vw
        } = dw.canvas;
        vw.top = -(null !== (ww = xw.lift) && void 0 !== ww ? ww : 0) * sw[1] + "px", vw.left = `${Kw}px`, vw.width = `${ow}px`, vw.zIndex = this.order, vw.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(ww, dw) {
        var xw;
        this.givenEmote = this.emote;
        const sw = null === dw.HJ ? 0 : null !== (xw = (0, Gd.d)(dw.HJ)) && void 0 !== xw ? xw : 0,
          Kw = null === this.emote ? pd(dw.animation) : Td(this.emote);
        ww.setFigure(function(ww) {
          return JSON.stringify(Object.fromEntries(ww.cosmetics))
        }(dw), sw, Kw, dw.size)
      }
    }
    class Xd {
      constructor(ww, dw) {
        this.open = dw, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = fd(ww), this.layer = document.createElement("div");
        const {
          style: xw
        } = this.layer;
        xw.position = "relative", xw.isolation = "isolate", xw.overflow = "hidden", xw.width = "100%", xw.height = "100%", xw.pointerEvents = "none", ww.appendChild(this.layer)
      }
      show(ww) {
        this.view = ww, this.place()
      }
      resize(ww, dw) {
        this.size = [ww, dw], this.place()
      }
      close() {
        for (const ww of this.figures) ww.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ww,
          shown: dw,
          emotes: xw
        } = this.view;
        for (const Kw of this.figures.splice(ww.length)) Kw.close();
        const {
          size: sw
        } = this;
        ww.forEach(((Kw, ow) => {
          var vw, Ow;
          const Ww = function(ww, dw, xw, sw) {
            let [Kw, ow] = sw;
            const vw = (ww + .5) * Kw / dw,
              Ow = Math.min(Math.max(Kw / dw, 2 * xw * ow), 2 * Math.max(vw, Kw - vw));
            return {
              left: vw - Ow / 2,
              width: Ow
            }
          }(ow, ww.length, function(ww) {
            let {
              animation: dw,
              size: xw
            } = ww;
            const {
              aimed: sw,
              ready: Kw
            } = Fd;
            return (pd(dw) === Pd.gunAimed ? sw : Kw) * xw
          }(Kw), sw);
          this.figures[ow] ??= new Zd(this.open, this.layer, Ww, sw, (() => {
            this.checkDrawn()
          })), this.figures[ow].update(Kw, null !== (vw = null === xw || void 0 === xw ? void 0 : xw[ow]) && void 0 !== vw ? vw : null, null !== (Ow = dw[ow]) && void 0 !== Ow && Ow, function(ww, dw) {
            return String(Math.round(1e3 * ww) + dw)
          }(Kw.size, ow), Ww, sw)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ww
        } = this;
        var dw;
        ww.figures.every(((dw, xw) => !ww.shown[xw] || this.figures[xw].isDrawn(dw))) && this.drawnView !== ww && (this.drawnView = ww, null === (dw = ww.onDrawn) || void 0 === dw || dw.call(ww))
      }
    }
    const Bd = new Uint32Array(5);

    function Ld(ww) {
      return Id.i.indexOf(ww)
    }
    class gd {
      constructor(ww, dw) {
        this.preview = ww, this.showView = dw
      }
      show(ww) {
        this.showView(this.preview, ww)
      }
      resize(ww, dw) {
        this.preview.resize(ww, dw)
      }
      close() {
        this.preview.close()
      }
    }
    class wx {
      constructor(ww) {
        this.preview = ww, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Bd, this.tunings = new ld, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, Rd.f)(ww, (() => {
          var ww;
          return this.sceneShown ? rd : null !== (ww = this.zoom) && void 0 !== ww ? ww : Rd.c
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => ww.canvas,
          captureFrame: dw => ed((() => ww.isClosed ? null : ww.canvas), Tw.d, dw),
          isolateHead: () => {
            console.warn(`${yd} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${yd} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${yd} fitOutfit: noa's character preview only`)
          },
          drawAt: dw => {
            ww.drawAt(dw)
          }
        }, this.apply(), this.ready = ww.untilSettled().then((() => {
          if (ww.isStopped) throw new Error(`${yd} the previews stopped before the character drew: ${ww.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ww, dw) {
        this.cosmetics[ww] = dw, this.apply()
      }
      setArmour(ww) {
        ww.length === this.armour.length && ww.every(((ww, dw) => ww === this.armour[dw])) || (this.armour = ww, this.apply())
      }
      showScene(ww) {
        if (ww !== this.sceneShown && (this.sceneShown = ww, this.preview.setScene(ww ? qd : null), ww)) {
          const {
            alpha: ww,
            beta: dw,
            radius: xw
          } = ud;
          this.preview.setOrbit({
            alpha: ww,
            beta: dw,
            radius: xw
          })
        }
      }
      setParked(ww) {
        this.preview.setParked(ww)
      }
      setStill(ww) {
        this.preview.setStill(ww)
      }
      setNametag(ww) {
        var dw;
        if (this.nametag = ww, null === (dw = this.stopRasteringNametag) || void 0 === dw || dw.call(this), this.stopRasteringNametag = null, null === ww || void 0 === ww || !ww.name) return void this.preview.setNametag("", "null", "null");
        const xw = () => {
          this.preview.setNametag(ww.name, JSON.stringify(ww.nameColour), JSON.stringify(ww.ranks))
        };
        zd.j.untilLoadedFor(ww.name).then((() => {
          this.nametag !== ww || this.preview.isClosed || (xw(), this.stopRasteringNametag = (0, zd.g)(xw))
        }))
      }
      playEmote(ww) {
        null === ww || ww !== this.emote ? (this.emote = ww, this.apply()) : this.preview.replay()
      }
      untilDrawn(ww) {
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
      setOrbit(ww) {
        let {
          yaw: dw,
          pitch: xw,
          radius: sw
        } = ww;
        const Kw = this.preview.orbit;
        null !== Kw && this.preview.setOrbit({
          alpha: dw,
          beta: xw,
          radius: null !== sw && void 0 !== sw ? sw : Kw.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(ww) {
        this.zoom = ww;
        const dw = this.preview.orbit;
        null !== ww && null !== dw && this.preview.setOrbit({
          ...dw,
          radius: ww.radius
        })
      }
      resize(ww, dw, xw) {
        this.preview.resize(ww, dw, void 0, xw)
      }
      close() {
        var ww;
        null === (ww = this.stopRasteringNametag) || void 0 === ww || ww.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, Td(this.emote));
        const ww = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ww !== this.companions && (this.companions = ww, this.preview.setCompanions(ww))
      }
    }

    function dx(ww, dw) {
      let {
        mobType: xw,
        variation: sw,
        animation: Kw
      } = dw;
      ww.setMob(Ld(xw), null !== sw && void 0 !== sw ? sw : "", 1, pd(Kw))
    }

    function xx(ww, dw) {
      let {
        mobType: xw,
        variation: sw,
        metaInfo: Kw,
        tamed: ow
      } = dw;
      ww.setPet(Ld(xw), sw, Kw, ow)
    }
    const sx = {
      player: dd,
      store: xd,
      showcase: sd
    };
    class Kx {
      constructor(ww) {
        this.page = ww, this.client = "wasm"
      }
      async openMob(ww) {
        return new gd(await this.open(ww, wd), dx)
      }
      async openPet(ww) {
        return new gd(await this.open(ww, wd), xx)
      }
      openMobLineup(ww) {
        return new Xd(ww, ((ww, dw, xw) => this.page.openPreview(wd, ww, dw, xw)))
      }
      async openCharacter(ww, dw) {
        return new wx(await this.open(ww, sx[dw]))
      }
      async open(ww, dw) {
        const [xw, sw] = fd(ww), Kw = await this.page.openPreview(dw, xw, sw);
        return Ed(ww, Kw), Kw
      }
    }
  },
  55095: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55099: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);
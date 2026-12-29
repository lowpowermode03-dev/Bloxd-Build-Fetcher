export const id = 85;
export const ids = [85, 361];
export const modules = {
  55222: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Oh
    });
    var xh = Bh(4609);

    function Vh(hh) {
      return void 0 === hh ? void 0 : [hh[0], hh[1], hh[2]]
    }

    function kh(hh) {
      const bh = hh.particles;
      return {
        opts: {
          texture: bh.texture,
          capacity: bh.capacity,
          minLifeTime: bh.minLifeTime,
          maxLifeTime: bh.maxLifeTime,
          minSize: bh.minSize,
          maxSize: bh.maxSize,
          minEmitPower: bh.minEmitPower,
          maxEmitPower: bh.maxEmitPower,
          emitRate: bh.emitRate,
          gravity: Vh(bh.gravity),
          dir1: Vh(bh.dir1),
          dir2: Vh(bh.dir2),
          colorGradients: bh.colorGradients,
          blendMode: bh.blendMode
        },
        half: [bh.width / 2, bh.height / 2, bh.depth / 2]
      }
    }

    function Oh(hh, bh) {
      const Bh = Bh => {
        switch (hh.blendMode) {
          case xh.b.OneOne:
            return [Bh[0] * bh, Bh[1] * bh, Bh[2] * bh, Bh[3]];
          case xh.b.Multiply:
            return [255 - (255 - Bh[0]) * bh, 255 - (255 - Bh[1]) * bh, 255 - (255 - Bh[2]) * bh, Bh[3]];
          default:
            return [Bh[0], Bh[1], Bh[2], Bh[3] * bh]
        }
      };
      return {
        ...hh,
        colorGradients: hh.colorGradients.map((hh => ({
          ...hh,
          minColor: Bh(hh.minColor),
          ...hh.maxColor && {
            maxColor: Bh(hh.maxColor)
          }
        })))
      }
    }
  },
  39837: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh,
      g: () => Zh,
      h: () => vh
    });
    var xh = Bh(119);
    const Vh = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let kh = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Oh = Vh;
    new Map, new Map, new Map;

    function vh(hh) {
      var bh;
      return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
    }

    function Zh(hh) {
      var bh;
      return null !== (bh = (0, xh.c)(Oh, hh)) && void 0 !== bh ? bh : null
    }

    function Rh(hh, bh) {
      const Bh = hh[bh];
      return void 0 === Bh || null === ("pet" === bh ? vh(Bh) : Zh(Bh)) ? null : Bh
    }
  },
  42648: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => kh
    });
    const xh = new WeakMap;

    function Vh(hh, bh) {
      return xh.set(hh, bh), hh
    }

    function kh(hh) {
      var bh;
      return null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
    }
  },
  42033: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      e: () => Vh,
      g: () => Oh
    });
    const xh = 4e5,
      Vh = 16e5,
      kh = 2;

    function Oh(hh, bh, Bh) {
      let [Vh, Oh] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [hh, bh], vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh, Zh = Math.min(Number.isFinite(Bh) && Bh > 0 ? Bh : 1, kh);
      const Rh = Math.max(0, Vh, hh) * Math.max(0, Oh, bh) * Zh * Zh;
      return Rh > vh && (Zh *= Math.sqrt(vh / Rh)), [Math.max(1, Math.floor(Math.max(0, hh) * Zh)), Math.max(1, Math.floor(Math.max(0, bh) * Zh))]
    }
  },
  55206: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      fetchAndDecode: () => vh,
      gunzipped: () => Oh,
      moduleBuild: () => kh,
      reportDataLoadFailureLater: () => Zh
    });
    var xh = Bh(423);
    const Vh = "[bloxd-wasm-client]";

    function kh(hh) {
      const bh = {
        wasm: "unknown",
        client: String(xh.c)
      };
      try {
        var Bh;
        bh.wasm = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.nT()) && void 0 !== Bh ? Bh : bh.wasm
      } catch {}
      return bh
    }
    async function Oh(hh) {
      if (hh.length < 2 || 31 !== hh[0] || 139 !== hh[1]) return hh;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: bh
        } = await Bh.e(332).then((() => Bh(43112)));
        return bh(hh)
      }
      const bh = new Blob([hh]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(bh).arrayBuffer())
    }
    async function vh(hh, bh) {
      let Bh;
      try {
        Bh = await hh()
      } catch (xh) {
        return {
          stage: "fetch",
          error: xh
        }
      }
      try {
        return bh(Bh) ? null : {
          stage: "decode",
          error: null
        }
      } catch (xh) {
        return {
          stage: "decode",
          error: xh
        }
      }
    }

    function Zh(hh, bh, xh, kh) {
      Promise.all([Bh.e(106), Bh.e(308), Bh.e(152), Bh.e(172)]).then((() => Bh(42302))).then((Bh => {
        let {
          reportDataLoadFailure: Vh
        } = Bh;
        Vh(hh, bh, xh, kh)
      }), (bh => {
        console.warn(`${Vh} ${hh} didn't load, and the report couldn't be sent`, xh.error, bh)
      }))
    }
  },
  55200: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      WasmPreviewHost: () => bB,
      pageBuiltInAnimationPack: () => Zh,
      pagePreviews: () => mb,
      previewModule: () => Rb
    });
    var xh = Bh(4039),
      Vh = Bh(55206);
    const kh = [3e4, 12e4, 3e5];
    class Oh {
      constructor(hh) {
        this.deps = hh, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((hh => {
          this.resolveSet = hh
        }))
      }
      provide(hh) {
        return this.loading ??= this.load(hh), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(hh) {
        if (null !== this.setBytes) {
          if (hh.I6(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const bh = this.instance,
          Bh = (0, Vh.moduleBuild)(hh),
          xh = await (0, Vh.fetchAndDecode)((() => this.deps.fetch()), (Bh => {
            if (bh !== this.instance) return this.setBytes = Bh, !0;
            const xh = hh.I6(Bh);
            return xh && (this.setBytes = Bh, this.resolveSet(Bh)), xh
          }));
        if (null !== xh && bh === this.instance) {
          if ("fetch" === xh.stage) {
            this.loading = null;
            const Bh = kh[this.retries++];
            void 0 !== Bh && this.deps.later((() => {
              bh === this.instance && this.provide(hh)
            }), Bh)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(xh, Bh))
        }
      }
    }
    let vh = null;

    function Zh() {
      return vh ??= new Oh({
        fetch: async () => (0, Vh.gunzipped)(await (0, xh.I)(Rh(), {
          priority: "low"
        })),
        onFailed: (hh, bh) => {
          (0, Vh.reportDataLoadFailureLater)("builtInAnimations", Rh(), hh, bh)
        },
        later: (hh, bh) => {
          setTimeout(hh, bh)
        }
      }), vh
    }

    function Rh() {
      return Bh(55209)
    }
    var nh = Bh(4033),
      oh = Bh(1473),
      Wh = Bh(2275),
      Th = Bh(7456);
    const Hh = "taken";

    function th(hh) {
      return `previewDraws${hh}`
    }
    const fh = ", frame not whole";
    class Xh {
      constructor(hh, bh) {
        this.id = hh, this.openedAt = bh, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(hh) {
        this.look(hh, "shown")
      }
      held(hh) {
        this.look(hh, "held")
      }
      note() {
        var hh;
        const bh = null === (hh = window.bloxdRenderDebug) || void 0 === hh ? void 0 : hh[th(this.id)];
        return void 0 === bh || bh === Hh ? null : bh
      }
      look(hh, bh) {
        if (this.done) return;
        "shown" === bh ? this.shownAt ??= hh : this.heldAt ??= hh;
        const Bh = this.note();
        null === Bh || Bh.endsWith(fh) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", hh, Bh)
      }
      timedOut() {
        var hh;
        const bh = this.note(),
          Bh = !(null !== bh && !bh.endsWith(fh)) && null !== this.heldAt,
          xh = Bh ? this.heldAt : null !== (hh = this.shownAt) && void 0 !== hh ? hh : this.heldAt;
        this.log(Bh ? "held" : "shown", null !== xh && void 0 !== xh ? xh : this.openedAt, null !== bh && void 0 !== bh ? bh : "no renderer note in 5 s")
      }
      log(hh, bh, Bh) {
        this.stop();
        const xh = window.bloxdRenderDebug;
        void 0 !== xh && (xh[th(this.id)] = Hh), (0, Wh.h)("preview", `${hh} ${this.id} after ${Math.round(bh-this.openedAt)} ms: ${Bh}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var hh;
        this.stop(), null === (hh = window.bloxdRenderDebug) || void 0 === hh || delete hh[th(this.id)]
      }
    }
    var Kh = Bh(981),
      mh = Bh(7220),
      wh = Bh(5395),
      lh = Bh(979),
      Ch = Bh(2510),
      ih = Bh(8389),
      Yh = Bh(42209),
      Qh = Bh(42248),
      Lh = Bh(44672),
      ph = Bh(44761),
      dh = (Bh(42348), Bh(42027));
    var Ih = Bh(42435),
      Jh = Bh(42446),
      Sh = Bh(42448),
      ah = Bh(42221),
      Nh = Bh(44737),
      gh = Bh(44743),
      Fh = Bh(42200),
      sh = Bh(44519),
      qh = Bh(44574),
      zh = Bh(42500),
      ch = Bh(44597),
      Dh = Bh(44604),
      jh = Bh(44593),
      eh = Bh(44682),
      Gh = Bh(42067),
      yh = Bh(42001),
      Ph = Bh(4029),
      rh = Bh(42033),
      Uh = Bh(6785);
    const Ah = "[bloxd-previews]",
      Mh = "their module trapped elsewhere",
      Eh = "it has no renderer build",
      uh = 0,
      hb = 1,
      bb = 2,
      Bb = 3,
      xb = 1,
      Vb = 2,
      kb = 3,
      Ob = 0,
      vb = 1,
      Zb = 2;

    function Rb(hh) {
      const bh = hh,
        Bh = (0, Yh.bb)(hh),
        xh = (0, Yh.x)(hh);
      return null !== Bh && null !== xh && "function" === typeof bh.WE && "function" === typeof bh.lE && "function" === typeof bh.w6 && "function" === typeof bh.u6 ? bh : null
    }

    function nb() {
      return Bh(55214)
    }
    async function ob(hh, bh, xh) {
      var kh;
      let Oh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === hh && (0, Fh.A)();
      const vh = gh.b.inGame(),
        Zh = await (0, Fh.Z)();
      if (null === Zh || (0, Yh.y)(Zh) || (0, Fh.d)()) return;
      const Rh = "webgpu" === Zh.backend;
      if (!Rh && "lost" !== hh) return;
      const oh = Rh && (0, lh.o)(Zh.adapter, null !== xh && void 0 !== xh ? xh : null, "lost" === hh, Oh),
        Wh = null !== (kh = "lost" === hh ? (0, Qh.k)((0, nh.G)() ? (0, Yh.bb)((0, nh.v)()) : null) : void 0) && void 0 !== kh ? kh : bh,
        Th = Rh ? (0, Yh.yb)(hh, void 0, (0, Qh.b)(Wh)) : (0, Ch.i)() ? null : Ch.c;
      if (null === Th) {
        (0, Fh.r)(), vh && (0, mh.g)();
        try {
          await async function(hh, bh, xh, kh, Oh) {
            let {
              from: vh,
              restoreLost: Zh,
              adapterRemembered: Rh
            } = Oh;
            const oh = (0, nh.G)(),
              {
                flushCrashReports: Wh,
                reportRenderReload: Th
              } = await Promise.resolve().then((() => Bh(42302)));
            Th(hh.backend, kh, (0, Vh.moduleBuild)(oh ? (0, nh.v)() : null), {
              from: vh,
              cause: bh,
              restoreLost: Zh,
              adapterRemembered: Rh,
              hiddenRestores: jh.b.restored,
              ...Wb(hh, bh, xh)
            }), await Wh(qh.b)
          }(Zh, hh, Wh, null !== xh && void 0 !== xh ? xh : "start_failed" === hh ? 0 : 1, {
            from: vh ? "game" : "home",
            restoreLost: Oh,
            adapterRemembered: oh
          })
        } catch (th) {
          console.warn(`${Ah} ${Zh.backend} failed at home (${hh}), and its report couldn't be sent`, th)
        }
        await (0, wh.i)(), (0, qh.f)()
      } else {
        var Hh;
        const bh = Wb(Zh, hh, Wh),
          xh = `${Rh?"WebGPU":"WebGL"} failed at home (${hh}${void 0===bh.error?"":`: ${bh.error instanceof Error?bh.error.message:(0,yh.e)(bh.error)}`}) and ${Th}`;
        console.warn(`${Ah} ${xh}: the previews stop`, null !== (Hh = bh.error) && void 0 !== Hh ? Hh : ""), (0, Fh.u)({
          why: xh,
          webgpu: Rh
        });
        try {
          const {
            countRenderLost: xh
          } = await Promise.resolve().then((() => Bh(42302)));
          xh(hh, bh.error, bh.context)
        } catch (fh) {
          console.warn(`${Ah} ${Zh.backend} failed at home (${hh}), and its count couldn't be sent`, fh)
        }
      }
    }

    function Wb(hh, bh, Bh) {
      let {
        adapter: xh
      } = hh;
      return {
        error: Bh,
        context: {
          adapter: xh,
          boundAtMs: "start_failed" === bh ? null : (0, Fh.R)(),
          indirectHangs: (0, Fh.B)(),
          restoresSkipped: (0, Fh.Y)()
        }
      }
    }
    let Tb = Eh;
    async function Hb(hh) {
      if (!(0, nh.G)()) {
        await (null === hh || void 0 === hh ? void 0 : hh("renderer pick", {
          longStep: !0
        }));
        const bh = await (0, Fh.Z)();
        if (null === bh) return Tb = Eh, null;
        if ((0, Yh.y)(bh)) return Tb = function(hh) {
          return (0, Yh.A)(hh) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${hh.missing.join(", ")}`
        }(bh), null;
        const Bh = await bh.load();
        if (await (null === hh || void 0 === hh ? void 0 : hh("renderer instantiation", {
            longStep: !0
          })), await (0, sh.d)(Bh), !(0, nh.G)()) return Tb = `its ${bh.backend} renderer build didn't load`, null
      }
      const bh = Rb((0, nh.v)());
      return null === bh && (Tb = "its module has no previews"), bh
    }
    class tb {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.page = hh, this.host = bh, this.id = Bh, this.canvas = xh, this.size = Vh, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const Oh = {
            ...kh.images,
            glbUrl: hh => {
              var bh;
              return null !== (bh = this.models.drawnUrl(hh)) && void 0 !== bh ? bh : kh.images.glbUrl(hh)
            }
          },
          vh = bh => hh.modelFile(bh);
        this.images = new Lh.f(Oh, (hh => {
          console.warn(`${Ah} image ${hh.key.kind}:${hh.key.index}:${hh.key.word} failed`, hh.error)
        }), {
          fetchFile: vh,
          fetchImage: bh => hh.imageFile(bh),
          onLateAnswer: () => {
            this.loadUnseen = !0, this.changed()
          }
        }), hh.startModels(), this.models = new Ih.i(kh.files, ((bh, Bh) => hh.buildModel(bh, Bh)), (hh => {
          console.warn(`${Ah} model file ${hh.file} (${hh.url}) failed`, hh.error)
        }), {
          fetchFile: vh,
          onWritten: (hh, bh) => {
            this.images.glbWritten(hh, bh)
          },
          onTaken: (hh, bh) => {
            this.images.glbTaken(hh, bh)
          }
        }), this.write = (hh, bh, Bh) => {
          if (this.closed) return !0;
          if (hh === Ih.b) {
            const hh = new DataView(Bh.buffer, Bh.byteOffset, Sh.d),
              xh = hh.getUint32(0, !0),
              Vh = hh.getUint32(Sh.e, !0),
              kh = this.page.hostCall(Zb, (() => this.host.bbh(this.id, xh, bh, Bh.subarray(Sh.d))));
            return this.outcomes.push([Vh, kh]), !0
          }
          return hh === Lh.b && (this.page.hostCall(void 0, (() => {
            this.host.xbh(this.id, Bh)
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
      resize(hh, bh, Bh, xh) {
        if (this.closed) return;
        this.shownAt = [hh, bh, Bh, xh];
        const Vh = this.drawScale,
          [kh, Oh] = null === Vh ? (0, rh.g)(hh, bh, this.page.dpr(), Bh, xh) : [Math.max(1, Math.floor(hh * Vh)), Math.max(1, Math.floor(bh * Vh))];
        kh === this.size[0] && Oh === this.size[1] || (this.size = [kh, Oh], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, kh, Oh)
        })), this.changed())
      }
      drawAt(hh) {
        this.drawScale = hh, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(hh, bh, Bh, xh) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Rbh(this.id, hh, bh, Bh, xh))))
      }
      setPet(hh, bh, Bh, xh) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Wbh(this.id, hh, bh, Bh, xh))))
      }
      setPlayer(hh, bh, Bh) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Obh(this.id, hh, bh, Bh))))
      }
      setCompanions(hh) {
        var bh;
        let {
          pet: Bh,
          aura: xh
        } = hh;
        if (this.closed) return;
        const Vh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.model) && void 0 !== bh ? bh : -1,
          kh = new Float64Array(Bh ? [Bh.scale, ...Bh.offset, Bh.yawOffset, Bh.bobAmplitude, Bh.bobHz] : []),
          Oh = new Float64Array(xh ? [...xh.offset, ...xh.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var hh, bh;
          this.host.kbh(this.id, Vh, kh, null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.flyClip) && void 0 !== hh ? hh : "", null !== (bh = null === xh || void 0 === xh ? void 0 : xh.opts) && void 0 !== bh ? bh : "", Oh)
        }))
      }
      setScene(hh) {
        if (this.closed) return;
        const bh = new Float64Array(hh ? [hh.scale, ...hh.offset, hh.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Bh;
          this.host.Tbh(this.id, null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.model) && void 0 !== Bh ? Bh : -1, bh)
        }))
      }
      turn(hh) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, hh)
        })))
      }
      setNametag(hh, bh, Bh) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.nbh(this.id, hh, bh, Bh)
        })))
      }
      setFigure(hh, bh, Bh, xh) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.vbh(this.id, hh, bh, Bh, xh))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const hh = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === hh || hh.length < 3 ? null : {
          alpha: hh[0],
          beta: hh[1],
          radius: hh[2]
        }
      }
      setOrbit(hh) {
        let {
          alpha: bh,
          beta: Bh,
          radius: xh
        } = hh;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.obh(this.id, bh, Bh, xh)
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
      setParked(hh) {
        this.closed || hh === this.parked || (this.parked = hh, hh ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(hh) {
        this.closed || hh === this.still || (this.still = hh, hh || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((hh => {
          this.settled.push(hh)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((hh => {
          this.shownWaits.push(hh), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const hh = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || hh ? "capped" : "whole"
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, Nh.m)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, dh.s)(), this.page.wake()
      }
      endRestage() {
        var hh;
        this.restaging = !1, null === (hh = this.restageHold) || void 0 === hh || hh.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [hh, bh] of this.outcomes) {
          const Bh = bh === Ob ? [] : [bh === vb ? hh : (hh | Ih.f) >>> 0];
          this.models.taken(hh, Bh)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(hh) {
        let bh = !1;
        if (hh) {
          const hh = this.host.fbh(this.id);
          for (const bh of hh) this.models.request(bh);
          const Bh = this.host.tbh(this.id);
          Bh.length > 0 && this.images.onEvent(Bh), bh = hh.length > 0 || Bh.length > 0
        }
        this.changedSinceFrame = !1;
        const Bh = bh || this.loading;
        this.quiet = Bh ? 0 : this.quiet + 1;
        const xh = performance.now(),
          Vh = null === this.collectedAt ? 0 : Math.min(Math.max(xh - this.collectedAt, 0), 100);
        if (this.collectedAt = xh, Bh) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var kh;
          this.shownWhole = !0, this.unshownMs = 0, null === (kh = this.debugWatch) || void 0 === kh || kh.shown(xh)
        } else {
          var Oh;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += Vh, this.unshownMs >= 1e4) null === (Oh = this.debugWatch) || void 0 === Oh || Oh.held(xh)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(hh) {
        var bh;
        this.page.hostCall(void 0, (() => {
          const bh = this.host.close(this.id);
          bh.length > 0 && this.images.onEvent(bh), this.page.isBroken || hh.w6(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (bh = this.debugWatch) || void 0 === bh || bh.close()
      }
      resolveSettled() {
        this.settled = fb(this.settled)
      }
      resolveShown() {
        this.shownWaits = fb(this.shownWaits)
      }
    }

    function fb(hh) {
      for (const bh of hh) bh();
      return []
    }
    class Xb {
      constructor(hh) {
        this.deps = hh, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = Eh, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: hh => {
            this.modelsFailed(hh)
          },
          onWorkerLost: hh => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Ah} a model worker was lost: ${hh}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.oH = {
          setShaderPack: (hh, bh, Bh, xh, Vh) => this.takeShaderPack((kh => kh.Nhh(hh, bh, Bh, xh, Vh))),
          setShaderPackPreset: (hh, bh) => this.takeShaderPack((Bh => Bh.kN(hh, bh)))
        }, this.frame = hh => {
          this.frameId = null;
          const bh = this.host;
          if (!(null === bh || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(hh)) try {
              this.drawFrame(bh, hh)
            } catch (Bh) {
              this.stopIfBroken(Bh) || this.stop(`their frame threw: ${(0,yh.e)(Bh)}`), console.warn(`${Ah} the previews stopped: their frame threw`, Bh)
            } else this.startFrames()
        }, hh.pack.onChange((() => {
          this.packChanged()
        })), hh.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const hh of this.previews.values()) hh.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const hh of this.previews.values()) hh.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var hh, bh;
        return null !== (hh = null === (bh = this.host) || void 0 === bh ? void 0 : bh.attached()) && void 0 !== hh && hh
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((hh, bh) => hh + bh), 0) / this.costs.length
      }
      async bindSession(hh, bh, Bh) {
        const xh = this.binding,
          Vh = this.sessionEnds;
        try {
          const kh = this.hostOf(hh);
          if (!kh.Bbh()) {
            const bh = (0, Dh.f)().sampleCount,
              Oh = await Bh(bh);
            if (this.sessionEnds !== Vh) return this.keepRendererOfEndedSession(hh, kh, Oh, bh, xh), bh;
            if (!kh.Jhh(Oh)) throw new Error("the page has a renderer already");
            (0, Fh.y)(performance.now()), this.samples = bh, (0, Uh.h)(bh), (0, eh.i)((0, Yh.x)(hh))
          }
          if (!kh.attach(bh)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === xh && this.endBinding()
        }
      }
      keepRendererOfEndedSession(hh, bh, Bh, xh, Vh) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Vh) try {
          Bh.free()
        } catch (kh) {
          console.warn(`${Ah} an ended session's renderer didn't free`, kh)
        } else bh.Jhh(Bh) && ((0, Fh.y)(performance.now()), this.samples = xh, (0, Uh.h)(xh), (0, eh.i)(this.registryOf(hh)))
      }
      async beginSession() {
        var hh;
        let bh = () => {};
        const Bh = new Promise((hh => {
          bh = hh
        }));
        this.binding = {
          done: Bh,
          release: bh
        }, await (null === (hh = this.opening) || void 0 === hh ? void 0 : hh.catch((() => null)));
        const xh = this.pageCanvas;
        return this.pageCanvas = null, xh
      }
      endSession(hh) {
        var bh, Bh;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = hh, this.endBinding(), hh) {
          try {
            var xh;
            null === (xh = this.host) || void 0 === xh || xh.detach()
          } catch (Vh) {
            return void console.warn(`${Ah} the session's core kept the page's renderer`, Vh)
          }!0 === (null === (bh = this.host) || void 0 === bh ? void 0 : bh.attached()) && console.warn(`${Ah} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Bh = this.host) || void 0 === Bh ? void 0 : Bh.Bbh()) && (0, eh.i)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(hh) {
        return this.idleListeners.add(hh), this.noteIdle(), () => {
          this.idleListeners.delete(hh)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const hh = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Bh of hh) try {
          Bh()
        } catch (bh) {
          console.warn(`${Ah} a wait for the previews to close threw`, bh)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const hh = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, eh.i)(null);
        try {
          null === hh || void 0 === hh || hh.free()
        } catch (bh) {
          console.warn(`${Ah} the previews' host didn't free as the core recycled`, bh)
        }
        return !0
      }
      endBinding() {
        var hh;
        null === (hh = this.binding) || void 0 === hh || hh.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(hh, bh, Bh, xh) {
        const Vh = await this.renderingHost(),
          kh = this.module;
        if (null === Vh || null === kh) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Vh), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(kh)
        }));
        const Oh = this.nextId++,
          vh = this.deps.createCanvas(),
          [Zh, Rh] = (0, rh.g)(bh, Bh, this.deps.dpr(), xh);
        vh.width = Zh, vh.height = Rh;
        const nh = !!(0, Wh.m)("preview") && ((0, Th.f)().previewNotes = "1", !0);
        if (!this.guarded((() => (kh.lE(Oh, vh), Vh.open(Oh, Zh, Rh, hh))))) throw this.hostCall(void 0, (() => {
          kh.w6(Oh)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const oh = new tb(this, Vh, Oh, vh, [Zh, Rh], this.deps);
        return nh && (oh.debugWatch = function(hh, bh, Bh, xh, Vh) {
          return Vh.catch((() => null)).then((Vh => {
            (0, Wh.h)("preview", function(hh, bh, Bh, xh, Vh) {
              const kh = null === Vh ? "unknown" : function(hh) {
                  return !0 === hh ? "on" : !1 === hh ? "off" : "default"
                }(Vh.lifeformFold),
                Oh = null === Vh ? "unknown" : !0 === Vh.iosWebKit15 ? "yes" : "no";
              return `open ${hh} framing ${bh} ${Bh[0]}x${Bh[1]} backend ${null!==xh&&void 0!==xh?xh:"none"} lifeformFold ${kh} iosWebKit15 ${Oh}`
            }(hh, bh, Bh, xh, Vh))
          })), new Xh(hh, performance.now())
        }(Oh, hh, [Zh, Rh], (0, Fh.K)(), this.deps.openExtras())), this.previews.set(Oh, oh), this.startFrames(), oh
      }
      prefetch(hh) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(hh) : Promise.resolve(this.module)).then((async bh => {
          null !== bh && (await (null === hh || void 0 === hh ? void 0 : hh("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(hh) {
        return this.prefetchedOr(hh, this.deps.fetchModel)
      }
      imageFile(hh) {
        return this.prefetchedOr(hh, xh.I)
      }
      prefetchedOr(hh, bh) {
        const Bh = this.prefetchedFiles.get(hh);
        return void 0 === Bh ? bh(hh) : Bh.catch((() => bh(hh)))
      }
      async prefetchPlayerFiles() {
        const hh = this.deps.playerFile().then((hh => this.deps.files.url(hh))),
          bh = await Promise.all([hh, this.deps.images.lifeformAtlasUrl(Nh.e)]).catch((() => null));
        if (null === bh) return;
        const [Bh, xh] = bh, Vh = (hh, bh) => {
          if (null === hh) return;
          const Bh = bh(hh);
          this.prefetchedFiles.set(hh, Bh), Bh.catch((() => {
            this.prefetchedFiles.delete(hh)
          }))
        };
        Vh(Bh, (hh => this.modelFile(hh))), Vh(xh, (hh => this.imageFile(hh)))
      }
      loadModule(hh) {
        return this.moduleLoad ??= this.deps.loadModule(hh).then((hh => (null === hh && (this.moduleLoad = null), hh)), (hh => {
          throw this.moduleLoad = null, hh
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((hh => {
          throw this.animationTable = null, hh
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((hh => (this.modelsFailed(hh), () => new Promise((() => {})))))
      }
      buildModel(hh, bh) {
        return this.startModels(), this.models.then((Bh => Bh(hh, bh))).then((hh => this.unavailable ? new Promise((() => {})) : hh))
      }
      restartModelsIfFailed() {
        const hh = [...this.previews.values()].some((hh => !hh.idleParked));
        !this.unavailable || this.modelsRestarted || hh || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(hh) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Ah} the model workers didn't start: models won't draw in the previews`, hh))
      }
      called(hh) {
        return 0 !== hh && this.logError(hh, 0), hh
      }
      closePreview(hh) {
        this.previews.delete(hh.id), null !== this.module && hh.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const hh = this.host;
        if (null === hh || this.stopped) return;
        let bh;
        try {
          bh = this.guarded((() => hh.Mhh(this.deps.now())))
        } catch {
          return
        }
        bh >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(bh) + 1))
      }
      hostOf(hh) {
        if (null !== this.module && this.module !== hh) throw new Error("a second renderer module on one page");
        return this.module = hh, null === this.host && (this.host = this.guarded((() => new hh.WE)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: hh
        } = this;
        null !== hh && this.outsideCall("the game's start or end", (() => {
          hh.Zbh(this.deps.game.inGame())
        }))
      }
      takeShaderPack(hh) {
        return this.shaderPackCall = hh, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: hh,
          shaderPackCall: bh
        } = this;
        null !== hh && null !== bh && (this.outsideCall("the shader pack's hand-over", (() => {
          bh(hh) || console.warn(`${Ah} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(hh, bh) {
        try {
          this.hostCall(void 0, bh)
        } catch (Bh) {
          this.stop(`${hh} threw: ${(0,yh.e)(Bh)}`), console.warn(`${Ah} the previews stopped: ${hh} threw`, Bh)
        }
      }
      async loadAnimations(hh) {
        const bh = (0, Vh.moduleBuild)(null),
          Bh = this.module;
        try {
          bh.wasm = null === Bh ? bh.wasm : this.hostCall(bh.wasm, (() => Bh.nT()))
        } catch {}
        let xh, kh;
        try {
          xh = await this.fetchAnimationTable()
        } catch (Oh) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Oh
          }, bh)
        }
        if (!this.settleIfBroken()) {
          try {
            kh = hh.Vbh(xh)
          } catch (Oh) {
            if (this.stopIfBroken(Oh)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Oh
            }, bh)
          }
          kh || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, bh)
        }
      }
      async renderingHost() {
        var hh;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (hh = this.whyStopped) && void 0 !== hh ? hh : Mh, null;
        const bh = this.host;
        return null !== bh && this.guarded((() => bh.Bbh())) ? bh : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var hh;
        const bh = null !== (hh = this.module) && void 0 !== hh ? hh : await this.loadModule();
        if (null === bh) return this.noHostWhy = Tb, null;
        const Bh = this.hostOf(bh),
          xh = () => this.guarded((() => Bh.Bbh()));
        if (xh()) return Bh;
        const Vh = (0, Fh.N)();
        if (null !== Vh || (0, Fh.d)()) return this.noHostWhy = null !== Vh ? `its renderer was lost at home: ${Vh.why}` : "it is reloading", null;
        const kh = this.deps.createCanvas();
        kh.width = 1, kh.height = 1, this.deps.onPageCanvas(kh);
        const Oh = await this.deps.openExtras();
        var vh;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (vh = this.whyStopped) && void 0 !== vh ? vh : Mh, null;
        const Zh = (0, Dh.f)().sampleCount;
        let Rh;
        try {
          Rh = await (0, Yh.G)(bh, "previewRenderer", kh, Zh, Gh.c, Oh)
        } catch (nh) {
          throw (0, Yh.D)(nh) ? await this.deps.onRenderFailed("start_failed", nh) : nh instanceof ah.d && this.stopForTrap(nh), nh
        }
        return this.guarded((() => Bh.Jhh(Rh))) ? ((0, Fh.y)(performance.now()), this.samples = Zh, (0, Uh.h)(Zh), this.pageCanvas = kh, (0, eh.i)(this.registryOf(bh)), Bh) : xh() ? Bh : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const hh of this.previews.values())
          if (!hh.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(hh, bh) {
        for (const vh of this.previews.values()) vh.feed();
        if (this.stopped) return;
        this.module.u6(this.deps.heldLow()), jh.b.beforeFrame(this.module, bh, "home");
        const Bh = this.deps.now(),
          xh = hh.frame(bh);
        (0, ph.e)(this.module);
        const Vh = this.deps.now() - Bh + hh.Ahh();
        this.costs.push(Vh), this.costs.length > 120 && this.costs.shift();
        const kh = 0 !== (256 & xh),
          Oh = 255 & xh;
        this.lastFrameDrew = 0 !== (512 & xh), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & xh);
        for (const vh of this.previews.values()) {
          if (this.stopped) return;
          vh.collect(kh)
        }
        if (!this.stopped) {
          if (0 !== (512 & xh) && this.deps.onDrew(Vh), kh) {
            const bh = hh.Hbh();
            for (let hh = 0; hh + 1 < bh.length; hh += 2) bh[hh] === ih.X.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(bh[hh], bh[hh + 1])
          }
          if (Oh === xb) {
            const bh = hh.hbh(),
              Bh = bh[2] === ih.id.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Bh})`), void this.deps.onRenderFailed(Bh, void 0, bh[1], bh[2] === ih.id.RESTORE_LOST)
          }
          if (Oh === Vb) return this.stop(`renderer error ${hh.Ehh()} (detail ${hh.uhh()})`), void this.deps.onFatal(hh.Ehh(), hh.uhh());
          if (Oh === kb) return this.stop("the page's renderer went with its session"), void console.warn(`${Ah} the previews stopped: the page's renderer went with its session`);
          (0, Kh.b)(bh), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Mh : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, Fh.d)() && null === (0, Fh.N)()
      }
      get isTrapped() {
        return null !== this.module && ((0, ah.h)(this.module) || "failed" === (0, nh.s)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(hh, bh) {
        if (this.settleIfBroken()) return hh;
        try {
          return bh()
        } catch (Bh) {
          if (this.stopIfBroken(Bh)) return hh;
          throw Bh
        }
      }
      guarded(hh) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return hh()
        } catch (bh) {
          throw this.stopIfBroken(bh), bh
        }
      }
      registryOf(hh) {
        return {
          XE: (bh, Bh) => {
            this.hostCall(void 0, (() => {
              hh.XE(bh, Bh)
            }))
          },
          f6: bh => {
            this.hostCall(void 0, (() => {
              hh.f6(bh)
            }))
          },
          ...void 0 === hh.yE ? {} : {
            yE: (bh, Bh) => {
              this.hostCall(void 0, (() => {
                var xh;
                null === (xh = hh.yE) || void 0 === xh || xh.call(hh, bh, Bh)
              }))
            }
          },
          ...void 0 === hh.TE ? {} : {
            TE: bh => {
              this.hostCall(void 0, (() => {
                var Bh;
                null === (Bh = hh.TE) || void 0 === Bh || Bh.call(hh, bh)
              }))
            }
          },
          ...void 0 === hh.wbh ? {} : {
            wbh: (bh, Bh, xh, Vh) => {
              this.hostCall(void 0, (() => {
                var kh;
                null === (kh = hh.wbh) || void 0 === kh || kh.call(hh, bh, Bh, xh, Vh)
              }))
            }
          },
          ...void 0 === hh.mbh ? {} : {
            mbh: (bh, Bh, xh, Vh) => {
              this.hostCall(void 0, (() => {
                var kh;
                null === (kh = hh.mbh) || void 0 === kh || kh.call(hh, bh, Bh, xh, Vh)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Mh), (0, eh.i)(null)), !0)
      }
      stopIfBroken(hh) {
        return (0, Yh.C)(hh) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,yh.e)(hh)}`), (0, eh.i)(null), this.deps.onRenderFailed("frames_refused", hh), !0) : !(null === this.module || !(0, ah.l)(this.module, hh)) && (this.stopForTrap(hh), !0)
      }
      stopForTrap(hh) {
        this.stop(`their module trapped: ${(0,yh.e)(hh)}`), (0, eh.i)(null), (0, Ph.d)("previews", hh)
      }
      stop(hh) {
        this.stopped = !0, this.stopCause ??= hh;
        for (const bh of this.previews.values()) bh.abandon();
        this.noteIdle()
      }
      logError(hh, bh) {
        const Bh = `${hh}:${bh}`;
        this.loggedErrors.has(Bh) || (this.loggedErrors.add(Bh), console.warn(`${Ah} error ${hh} (detail ${bh})`))
      }
    }
    let Kb = null;

    function mb() {
      return Kb ??= new Xb(function() {
        const hh = (0, Jh.s)(oh.clientSideServerUrls.staticUrl, {
          packUrl: hh => {
            var bh, Bh;
            return null !== (bh = null === (Bh = Nh.i.current) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null
          }
        });
        return {
          loadModule: Hb,
          startModels: async hh => {
            const {
              pageModelPool: bh
            } = await Bh.e(61).then((() => Bh(56115))), {
              pool: xh
            } = bh(hh);
            return (hh, bh) => xh.build(hh, bh)
          },
          fetchAnimations: async () => (0, Vh.gunzipped)(await (0, xh.I)(nb())),
          playerFile: async () => (await (0, Jh.o)()).PLAYER_FILE,
          onAnimationsFailed: (hh, bh) => {
            (0, Vh.reportDataLoadFailureLater)("previewAnimations", nb(), hh, bh)
          },
          provideBuiltInAnimationPack: hh => {
            Zh().provide(hh)
          },
          openExtras: Fh.G,
          files: hh,
          images: (0, Nh.n)((0, Lh.n)(hh.url), (() => Nh.i.current)),
          pack: Nh.i,
          game: gh.b,
          fetchModel: hh => (0, Jh.h)(hh),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: hh => requestAnimationFrame(hh),
          cancelFrame: hh => {
            cancelAnimationFrame(hh)
          },
          onRenderFailed: ob,
          onFatal: (hh, bh) => {
            console.error(`${Ah} the previews stopped: renderer error ${hh} (detail ${bh})`)
          },
          onPageCanvas: hh => {
            ch.b.watch(hh, Fh.K)
          },
          onDeviceLost: () => {
            if ((0, Fh.K)() === zh.e.webgpu) {
              const hh = (0, Qh.d)((0, nh.G)() ? (0, Yh.bb)((0, nh.v)()) : null);
              ch.b.lost(zh.e.webgpu, null === hh || void 0 === hh ? void 0 : hh.message, null === hh || void 0 === hh ? void 0 : hh.reason), lh.I.lost(), jh.b.lost((0, nh.G)() ? (0, nh.v)() : null)
            }
          },
          onDrew: hh => {
            lh.I.drew(), ch.b.drew(), (0, dh.t)(hh)
          },
          frameDue: dh.A,
          heldLow: dh.w
        }
      }()), Kb
    }
    var wb = Bh(402),
      lb = Bh(42648);
    const Cb = {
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
      ib = "[bloxd-previews]";

    function Yb(hh, bh) {
      const {
        canvas: Bh
      } = bh;
      Bh.style.width = "100%", Bh.style.height = "100%", Bh.style.display = "block", hh.appendChild(Bh)
    }

    function Qb(hh) {
      const bh = hh.getBoundingClientRect();
      return [bh.width, bh.height]
    }
    const Lb = new WeakSet;

    function pb(hh) {
      const bh = (0, lb.e)(hh),
        Bh = null === bh ? -1 : Ib(bh);
      return -1 !== Bh ? Bh : (Lb.has(hh) || (Lb.add(hh), console.warn(`${ib} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function db(hh) {
      return null === hh ? -1 : Ib(hh)
    }

    function Ib(hh) {
      var bh;
      return null !== (bh = Cb[hh]) && void 0 !== bh ? bh : -1
    }
    var Jb = Bh(55222),
      Sb = Bh(39837),
      ab = Bh(45798);
    const Nb = function(hh, bh) {
        const Bh = ab.COSMETIC_MODEL_KEYS.get(hh);
        if (void 0 === Bh) return console.warn(`[bloxd-previews] scene model ${hh} isn't a Player attachment model`), null;
        return {
          model: Bh,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: bh
        }
      }("preview_scene", -.35),
      gb = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      },
      Fb = {
        min: 32,
        max: gb.radius
      };
    class sb {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(hh, bh) {
        const Bh = void 0 === hh ? null : (0, Sb.h)(hh),
          xh = void 0 === bh ? null : (0, Sb.g)(bh);
        return Bh === this.pet && xh === this.aura || (this.pet = Bh, this.aura = xh, this.companions = {
          pet: Bh && qb(Bh),
          aura: xh && zb(xh)
        }), this.companions
      }
    }

    function qb(hh) {
      var bh;
      const Bh = ab.COSMETIC_MODEL_KEYS.get(hh.model);
      if (void 0 === Bh) return console.warn(`[bloxd-previews] pet model ${hh.model} isn't a Player attachment model`), null;
      const {
        scale: xh,
        followOffset: Vh,
        yawOffset: kh,
        bobAmplitude: Oh,
        bobHz: vh,
        clips: Zh
      } = hh;
      return {
        model: Bh,
        scale: xh,
        offset: Vh,
        yawOffset: kh,
        bobAmplitude: Oh,
        bobHz: vh,
        flyClip: null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.fly) && void 0 !== bh ? bh : null
      }
    }

    function zb(hh) {
      const {
        opts: bh,
        half: Bh
      } = (0, Jb.e)(hh);
      return {
        opts: JSON.stringify(bh),
        offset: hh.offset,
        half: Bh
      }
    }
    var cb = Bh(6147),
      Db = Bh(42162);

    function jb(hh, bh, Bh) {
      return new Promise((xh => {
        const Vh = setTimeout((() => {
            kh(), xh(null)
          }), Bh),
          kh = bh((() => {
            clearTimeout(Vh);
            const bh = hh();
            xh(null === bh ? null : function(hh) {
              if (0 === hh.width || 0 === hh.height) return null;
              const bh = document.createElement("canvas");
              bh.width = hh.width, bh.height = hh.height;
              const Bh = bh.getContext("2d");
              return Bh ? (Bh.drawImage(hh, 0, 0), bh) : null
            }(bh))
          }))
      }))
    }
    var eb = Bh(6797);
    const Gb = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class yb {
      constructor(hh, bh, Bh, xh, Vh) {
        this.onDrawn = Vh, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, hh(Bh.width, xh[1], xh).then((hh => {
          if (this.closed) return void hh.close();
          Yb(bh, hh);
          const {
            style: Bh
          } = hh.canvas;
          Bh.position = "absolute", Bh.top = "0", Bh.visibility = "hidden", this.preview = hh, this.apply()
        })).catch((hh => {
          console.error(`${ib} couldn't open a lineup figure`, hh)
        }))
      }
      isDrawn(hh) {
        return this.loaded && this.given === hh
      }
      update(hh, bh, Bh, xh, Vh, kh) {
        this.figure = hh, this.emote = bh, this.shown = Bh, this.order = xh, this.span = Vh, this.lineup = kh, this.apply()
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.preview) || void 0 === hh || hh.close(), this.preview = null
      }
      apply() {
        var hh;
        const {
          preview: bh,
          figure: Bh,
          lineup: xh
        } = this;
        if (null === bh || null === Bh) return;
        this.given !== Bh ? (this.given = Bh, this.loaded = !1, this.setFigure(bh, Bh), bh.untilSettled().then((() => {
          this.given !== Bh || this.closed || bh.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(bh, Bh);
        const {
          left: Vh,
          width: kh
        } = this.span;
        bh.resize(kh, xh[1], xh);
        const {
          style: Oh
        } = bh.canvas;
        Oh.top = -(null !== (hh = Bh.lift) && void 0 !== hh ? hh : 0) * xh[1] + "px", Oh.left = `${Vh}px`, Oh.width = `${kh}px`, Oh.zIndex = this.order, Oh.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(hh, bh) {
        var Bh;
        this.givenEmote = this.emote;
        const xh = null === bh.QJ ? 0 : null !== (Bh = (0, eb.b)(bh.QJ)) && void 0 !== Bh ? Bh : 0,
          Vh = null === this.emote ? pb(bh.animation) : db(this.emote);
        hh.setFigure(function(hh) {
          return JSON.stringify(Object.fromEntries(hh.cosmetics))
        }(bh), xh, Vh, bh.size)
      }
    }
    class Pb {
      constructor(hh, bh) {
        this.open = bh, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = Qb(hh), this.layer = document.createElement("div");
        const {
          style: Bh
        } = this.layer;
        Bh.position = "relative", Bh.isolation = "isolate", Bh.overflow = "hidden", Bh.width = "100%", Bh.height = "100%", Bh.pointerEvents = "none", hh.appendChild(this.layer)
      }
      show(hh) {
        this.view = hh, this.place()
      }
      resize(hh, bh) {
        this.size = [hh, bh], this.place()
      }
      close() {
        for (const hh of this.figures) hh.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: hh,
          shown: bh,
          emotes: Bh
        } = this.view;
        for (const Vh of this.figures.splice(hh.length)) Vh.close();
        const {
          size: xh
        } = this;
        hh.forEach(((Vh, kh) => {
          var Oh, vh;
          const Zh = function(hh, bh, Bh, xh) {
            let [Vh, kh] = xh;
            const Oh = (hh + .5) * Vh / bh,
              vh = Math.min(Math.max(Vh / bh, 2 * Bh * kh), 2 * Math.max(Oh, Vh - Oh));
            return {
              left: Oh - vh / 2,
              width: vh
            }
          }(kh, hh.length, function(hh) {
            let {
              animation: bh,
              size: Bh
            } = hh;
            const {
              aimed: xh,
              ready: Vh
            } = Gb;
            return (pb(bh) === Cb.gunAimed ? xh : Vh) * Bh
          }(Vh), xh);
          this.figures[kh] ??= new yb(this.open, this.layer, Zh, xh, (() => {
            this.checkDrawn()
          })), this.figures[kh].update(Vh, null !== (Oh = null === Bh || void 0 === Bh ? void 0 : Bh[kh]) && void 0 !== Oh ? Oh : null, null !== (vh = bh[kh]) && void 0 !== vh && vh, function(hh, bh) {
            return String(Math.round(1e3 * hh) + bh)
          }(Vh.size, kh), Zh, xh)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: hh
        } = this;
        var bh;
        hh.figures.every(((bh, Bh) => !hh.shown[Bh] || this.figures[Bh].isDrawn(bh))) && this.drawnView !== hh && (this.drawnView = hh, null === (bh = hh.onDrawn) || void 0 === bh || bh.call(hh))
      }
    }
    const rb = new Uint32Array(5);

    function Ub(hh) {
      return wb.h.indexOf(hh)
    }
    class Ab {
      constructor(hh, bh) {
        this.preview = hh, this.showView = bh
      }
      show(hh) {
        this.showView(this.preview, hh)
      }
      resize(hh, bh) {
        this.preview.resize(hh, bh)
      }
      close() {
        this.preview.close()
      }
    }
    class Mb {
      constructor(hh) {
        this.preview = hh, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = rb, this.tunings = new sb, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, cb.h)(hh, (() => {
          var hh;
          return this.sceneShown ? Fb : null !== (hh = this.zoom) && void 0 !== hh ? hh : cb.f
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => hh.canvas,
          captureFrame: bh => jb((() => hh.isClosed ? null : hh.canvas), dh.c, bh),
          isolateHead: () => {
            console.warn(`${ib} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${ib} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${ib} fitOutfit: noa's character preview only`)
          },
          drawAt: bh => {
            hh.drawAt(bh)
          }
        }, this.apply(), this.ready = hh.untilSettled().then((() => {
          if (hh.isStopped) throw new Error(`${ib} the previews stopped before the character drew: ${hh.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(hh, bh) {
        this.cosmetics[hh] = bh, this.apply()
      }
      setArmour(hh) {
        hh.length === this.armour.length && hh.every(((hh, bh) => hh === this.armour[bh])) || (this.armour = hh, this.apply())
      }
      showScene(hh) {
        if (hh !== this.sceneShown && (this.sceneShown = hh, this.preview.setScene(hh ? Nb : null), hh)) {
          const {
            alpha: hh,
            beta: bh,
            radius: Bh
          } = gb;
          this.preview.setOrbit({
            alpha: hh,
            beta: bh,
            radius: Bh
          })
        }
      }
      setParked(hh) {
        this.preview.setParked(hh)
      }
      setStill(hh) {
        this.preview.setStill(hh)
      }
      setNametag(hh) {
        var bh;
        if (this.nametag = hh, null === (bh = this.stopRasteringNametag) || void 0 === bh || bh.call(this), this.stopRasteringNametag = null, null === hh || void 0 === hh || !hh.name) return void this.preview.setNametag("", "null", "null");
        const Bh = () => {
          this.preview.setNametag(hh.name, JSON.stringify(hh.nameColour), JSON.stringify(hh.ranks))
        };
        Db.k.untilLoadedFor(hh.name).then((() => {
          this.nametag !== hh || this.preview.isClosed || (Bh(), this.stopRasteringNametag = (0, Db.i)(Bh))
        }))
      }
      playEmote(hh) {
        null === hh || hh !== this.emote ? (this.emote = hh, this.apply()) : this.preview.replay()
      }
      untilDrawn(hh) {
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
      setOrbit(hh) {
        let {
          yaw: bh,
          pitch: Bh,
          radius: xh
        } = hh;
        const Vh = this.preview.orbit;
        null !== Vh && this.preview.setOrbit({
          alpha: bh,
          beta: Bh,
          radius: null !== xh && void 0 !== xh ? xh : Vh.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(hh) {
        this.zoom = hh;
        const bh = this.preview.orbit;
        null !== hh && null !== bh && this.preview.setOrbit({
          ...bh,
          radius: hh.radius
        })
      }
      resize(hh, bh, Bh) {
        this.preview.resize(hh, bh, void 0, Bh)
      }
      close() {
        var hh;
        null === (hh = this.stopRasteringNametag) || void 0 === hh || hh.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, db(this.emote));
        const hh = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        hh !== this.companions && (this.companions = hh, this.preview.setCompanions(hh))
      }
    }

    function Eb(hh, bh) {
      let {
        mobType: Bh,
        variation: xh,
        animation: Vh
      } = bh;
      hh.setMob(Ub(Bh), null !== xh && void 0 !== xh ? xh : "", 1, pb(Vh))
    }

    function ub(hh, bh) {
      let {
        mobType: Bh,
        variation: xh,
        metaInfo: Vh,
        tamed: kh
      } = bh;
      hh.setPet(Ub(Bh), xh, Vh, kh)
    }
    const hB = {
      player: hb,
      store: bb,
      showcase: Bb
    };
    class bB {
      constructor(hh) {
        this.page = hh, this.client = "wasm"
      }
      async openMob(hh) {
        return new Ab(await this.open(hh, uh), Eb)
      }
      async openPet(hh) {
        return new Ab(await this.open(hh, uh), ub)
      }
      openMobLineup(hh) {
        return new Pb(hh, ((hh, bh, Bh) => this.page.openPreview(uh, hh, bh, Bh)))
      }
      async openCharacter(hh, bh) {
        return new Mb(await this.open(hh, hB[bh]))
      }
      async open(hh, bh) {
        const [Bh, xh] = Qb(hh), Vh = await this.page.openPreview(bh, Bh, xh);
        return Yb(hh, Vh), Vh
      }
    }
  },
  55209: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55214: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);
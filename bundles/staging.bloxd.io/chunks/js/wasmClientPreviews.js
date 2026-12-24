export const id = 84;
export const ids = [84];
export const modules = {
  54722: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      c: () => mi
    });
    var ei = Ui(3983);

    function Ri(ii) {
      return void 0 === ii ? void 0 : [ii[0], ii[1], ii[2]]
    }

    function Wi(ii) {
      const ui = ii.particles;
      return {
        opts: {
          texture: ui.texture,
          capacity: ui.capacity,
          minLifeTime: ui.minLifeTime,
          maxLifeTime: ui.maxLifeTime,
          minSize: ui.minSize,
          maxSize: ui.maxSize,
          minEmitPower: ui.minEmitPower,
          maxEmitPower: ui.maxEmitPower,
          emitRate: ui.emitRate,
          gravity: Ri(ui.gravity),
          dir1: Ri(ui.dir1),
          dir2: Ri(ui.dir2),
          colorGradients: ui.colorGradients,
          blendMode: ui.blendMode
        },
        half: [ui.width / 2, ui.height / 2, ui.depth / 2]
      }
    }

    function mi(ii, ui) {
      const Ui = Ui => {
        switch (ii.blendMode) {
          case ei.d.OneOne:
            return [Ui[0] * ui, Ui[1] * ui, Ui[2] * ui, Ui[3]];
          case ei.d.Multiply:
            return [255 - (255 - Ui[0]) * ui, 255 - (255 - Ui[1]) * ui, 255 - (255 - Ui[2]) * ui, Ui[3]];
          default:
            return [Ui[0], Ui[1], Ui[2], Ui[3] * ui]
        }
      };
      return {
        ...ii,
        colorGradients: ii.colorGradients.map((ii => ({
          ...ii,
          minColor: Ui(ii.minColor),
          ...ii.maxColor && {
            maxColor: Ui(ii.maxColor)
          }
        })))
      }
    }
  },
  39371: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      h: () => Gi,
      i: () => li
    });
    var ei = Ui(159);
    const Ri = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Wi = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      mi = Ri;
    new Map, new Map, new Map;

    function li(ii) {
      var ui;
      return null !== (ui = (0, ei.e)(Wi, ii)) && void 0 !== ui ? ui : null
    }

    function Gi(ii) {
      var ui;
      return null !== (ui = (0, ei.e)(mi, ii)) && void 0 !== ui ? ui : null
    }

    function Ii(ii, ui) {
      const Ui = ii[ui];
      return void 0 === Ui || null === ("pet" === ui ? li(Ui) : Gi(Ui)) ? null : Ui
    }
  },
  42154: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      f: () => Wi
    });
    const ei = new WeakMap;

    function Ri(ii, ui) {
      return ei.set(ii, ui), ii
    }

    function Wi(ii) {
      var ui;
      return null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
    }
  },
  41593: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      f: () => Wi
    });
    const ei = 4e5,
      Ri = 2;

    function Wi(ii, ui, Ui) {
      let [Wi, mi] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ii, ui], li = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ei, Gi = Math.min(Number.isFinite(Ui) && Ui > 0 ? Ui : 1, Ri);
      const Ii = Math.max(0, Wi, ii) * Math.max(0, mi, ui) * Gi * Gi;
      return Ii > li && (Gi *= Math.sqrt(li / Ii)), [Math.max(1, Math.floor(Math.max(0, ii) * Gi)), Math.max(1, Math.floor(Math.max(0, ui) * Gi))]
    }
  },
  54698: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      WasmPreviewHost: () => UU,
      pageBuiltInAnimationPack: () => Pi,
      pagePreviews: () => Ou,
      previewModule: () => Su
    });
    var ei = Ui(3395),
      Ri = Ui(467);
    const Wi = "[bloxd-wasm-client]";

    function mi(ii) {
      const ui = {
        wasm: "unknown",
        client: String(Ri.b)
      };
      try {
        var Ui;
        ui.wasm = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.gP()) && void 0 !== Ui ? Ui : ui.wasm
      } catch {}
      return ui
    }
    async function li(ii) {
      if (ii.length < 2 || 31 !== ii[0] || 139 !== ii[1]) return ii;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ui
        } = await Ui.e(329).then((() => Ui(42634)));
        return ui(ii)
      }
      const ui = new Blob([ii]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ui).arrayBuffer())
    }

    function Gi(ii, ui, ei, Ri) {
      Promise.resolve().then((() => Ui(41858))).then((Ui => {
        let {
          reportDataLoadFailure: Wi
        } = Ui;
        Wi(ii, ui, ei, Ri)
      }), (ui => {
        console.warn(`${Wi} ${ii} didn't load, and the report couldn't be sent`, ei.error, ui)
      }))
    }
    const Ii = [3e4, 12e4, 3e5];
    class vi {
      constructor(ii) {
        this.deps = ii, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((ii => {
          this.resolveSet = ii
        }))
      }
      provide(ii) {
        return this.loading ??= this.load(ii), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(ii) {
        if (null !== this.setBytes) {
          if (ii.mw(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const ui = this.instance,
          Ui = mi(ii),
          ei = await async function(ii, ui) {
            let Ui;
            try {
              Ui = await ii()
            } catch (ei) {
              return {
                stage: "fetch",
                error: ei
              }
            }
            try {
              return ui(Ui) ? null : {
                stage: "decode",
                error: null
              }
            } catch (ei) {
              return {
                stage: "decode",
                error: ei
              }
            }
          }((() => this.deps.fetch()), (Ui => {
            if (ui !== this.instance) return this.setBytes = Ui, !0;
            const ei = ii.mw(Ui);
            return ei && (this.setBytes = Ui, this.resolveSet(Ui)), ei
          }));
        if (null !== ei && ui === this.instance) {
          if ("fetch" === ei.stage) {
            this.loading = null;
            const Ui = Ii[this.retries++];
            void 0 !== Ui && this.deps.later((() => {
              ui === this.instance && this.provide(ii)
            }), Ui)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(ei, Ui))
        }
      }
    }
    let Si = null;

    function Pi() {
      return Si ??= new vi({
        fetch: async () => li(await (0, ei.I)(Di(), {
          priority: "low"
        })),
        onFailed: (ii, ui) => {
          Gi("builtInAnimations", Di(), ii, ui)
        },
        later: (ii, ui) => {
          setTimeout(ii, ui)
        }
      }), Si
    }

    function Di() {
      return Ui(54706)
    }
    var Zi = Ui(3390),
      Xi = Ui(1478),
      Qi = Ui(1653),
      zi = Ui(7254);
    const Yi = "taken";

    function di(ii) {
      return `previewDraws${ii}`
    }
    const si = ", frame not whole";
    class Oi {
      constructor(ii, ui) {
        this.id = ii, this.openedAt = ui, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(ii) {
        this.look(ii, "shown")
      }
      held(ii) {
        this.look(ii, "held")
      }
      note() {
        var ii;
        const ui = null === (ii = window.bloxdRenderDebug) || void 0 === ii ? void 0 : ii[di(this.id)];
        return void 0 === ui || ui === Yi ? null : ui
      }
      look(ii, ui) {
        if (this.done) return;
        "shown" === ui ? this.shownAt ??= ii : this.heldAt ??= ii;
        const Ui = this.note();
        null === Ui || Ui.endsWith(si) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", ii, Ui)
      }
      timedOut() {
        var ii;
        const ui = this.note(),
          Ui = !(null !== ui && !ui.endsWith(si)) && null !== this.heldAt,
          ei = Ui ? this.heldAt : null !== (ii = this.shownAt) && void 0 !== ii ? ii : this.heldAt;
        this.log(Ui ? "held" : "shown", null !== ei && void 0 !== ei ? ei : this.openedAt, null !== ui && void 0 !== ui ? ui : "no renderer note in 5 s")
      }
      log(ii, ui, Ui) {
        this.stop();
        const ei = window.bloxdRenderDebug;
        void 0 !== ei && (ei[di(this.id)] = Yi), (0, Qi.m)("preview", `${ii} ${this.id} after ${Math.round(ui-this.openedAt)} ms: ${Ui}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var ii;
        this.stop(), null === (ii = window.bloxdRenderDebug) || void 0 === ii || delete ii[di(this.id)]
      }
    }
    var ti = Ui(1019),
      Ti = Ui(7005),
      qi = Ui(1017),
      gi = Ui(2456),
      ri = Ui(8120),
      ki = Ui(41759),
      ji = Ui(41805),
      ni = Ui(44176),
      Vi = (Ui(41891), Ui(41589));
    var Hi = Ui(41962),
      Ei = Ui(41975),
      fi = Ui(41982),
      Ni = Ui(41776),
      yi = Ui(44238),
      Ki = Ui(44240),
      ci = Ui(41756),
      oi = Ui(44055),
      Fi = Ui(44091),
      xi = Ui(42009),
      ai = Ui(44107),
      Ai = Ui(44104),
      Mi = Ui(44184),
      bi = Ui(41629),
      Ji = Ui(41559),
      wi = Ui(3386),
      Bi = Ui(41593);
    const Li = "[bloxd-previews]",
      Ci = "their module trapped elsewhere",
      iu = "it has no renderer build",
      uu = 0,
      Uu = 1,
      eu = 2,
      Ru = 3,
      Wu = 1,
      mu = 2,
      lu = 3,
      Gu = 0,
      Iu = 1,
      vu = 2;

    function Su(ii) {
      const ui = ii,
        Ui = (0, ki.mb)(ii),
        ei = (0, ki.C)(ii);
      return null !== Ui && null !== ei && "function" === typeof ui.qJ && "function" === typeof ui.KJ && "function" === typeof ui.LJ && "function" === typeof ui.Gw ? ui : null
    }

    function Pu() {
      return Ui(54715)
    }
    async function Du(ii, ui, ei) {
      var Ri;
      let Wi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === ii && (0, ci.A)();
      const li = Ki.c.inGame(),
        Gi = await (0, ci.Q)();
      if (null === Gi || (0, ki.G)(Gi) || (0, ci.g)()) return;
      const Ii = "webgpu" === Gi.backend;
      if (!Ii && "lost" !== ii) return;
      const vi = Ii && (0, qi.p)(Gi.adapter, null !== ei && void 0 !== ei ? ei : null, "lost" === ii, Wi),
        Si = null !== (Ri = "lost" === ii ? (0, ji.g)((0, Zi.P)() ? (0, ki.mb)((0, Zi.y)()) : null) : void 0) && void 0 !== Ri ? Ri : ui,
        Pi = Ii ? (0, ki.Hb)(ii, void 0, (0, ji.c)(Si)) : (0, gi.m)() ? null : gi.e;
      if (null === Pi) {
        (0, ci.u)(), li && (0, Ti.f)();
        try {
          await async function(ii, ui, ei, Ri, Wi) {
            let {
              from: li,
              restoreLost: Gi,
              adapterRemembered: Ii
            } = Wi;
            const vi = (0, Zi.P)(),
              {
                flushCrashReports: Si,
                reportRenderReload: Pi
              } = await Promise.resolve().then((() => Ui(41858)));
            Pi(ii.backend, Ri, mi(vi ? (0, Zi.y)() : null), {
              from: li,
              cause: ui,
              restoreLost: Gi,
              adapterRemembered: Ii,
              hiddenRestores: Ai.c.restored,
              ...Zu(ii, ui, ei)
            }), await Si(Fi.c)
          }(Gi, ii, Si, null !== ei && void 0 !== ei ? ei : "start_failed" === ii ? 0 : 1, {
            from: li ? "game" : "home",
            restoreLost: Wi,
            adapterRemembered: vi
          })
        } catch (Xi) {
          console.warn(`${Li} ${Gi.backend} failed at home (${ii}), and its report couldn't be sent`, Xi)
        }(0, Fi.f)()
      } else {
        var Di;
        const ui = Zu(Gi, ii, Si),
          ei = `${Ii?"WebGPU":"WebGL"} failed at home (${ii}${void 0===ui.error?"":`: ${ui.error instanceof Error?ui.error.message:(0,Ji.h)(ui.error)}`}) and ${Pi}`;
        console.warn(`${Li} ${ei}: the previews stop`, null !== (Di = ui.error) && void 0 !== Di ? Di : ""), (0, ci.v)({
          why: ei,
          webgpu: Ii
        });
        try {
          const {
            countRenderLost: ei
          } = await Promise.resolve().then((() => Ui(41858)));
          ei(ii, ui.error, ui.context)
        } catch (Qi) {
          console.warn(`${Li} ${Gi.backend} failed at home (${ii}), and its count couldn't be sent`, Qi)
        }
      }
    }

    function Zu(ii, ui, Ui) {
      let {
        adapter: ei
      } = ii;
      return {
        error: Ui,
        context: {
          adapter: ei,
          boundAtMs: "start_failed" === ui ? null : (0, ci.M)(),
          indirectHangs: (0, ci.B)(),
          restoresSkipped: (0, ci.P)()
        }
      }
    }
    let Xu = iu;
    async function Qu(ii) {
      if (!(0, Zi.P)()) {
        await (null === ii || void 0 === ii ? void 0 : ii("renderer pick", {
          longStep: !0
        }));
        const ui = await (0, ci.Q)();
        if (null === ui) return Xu = iu, null;
        if ((0, ki.G)(ui)) return Xu = function(ii) {
          return (0, ki.I)(ii) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ii.missing.join(", ")}`
        }(ui), null;
        const Ui = await ui.load();
        if (await (null === ii || void 0 === ii ? void 0 : ii("renderer instantiation", {
            longStep: !0
          })), await (0, oi.e)(Ui), !(0, Zi.P)()) return Xu = `its ${ui.backend} renderer build didn't load`, null
      }
      const ui = Su((0, Zi.y)());
      return null === ui && (Xu = "its module has no previews"), ui
    }
    class zu {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.page = ii, this.host = ui, this.id = Ui, this.canvas = ei, this.size = Ri, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const mi = {
            ...Wi.images,
            glbUrl: ii => {
              var ui;
              return null !== (ui = this.models.drawnUrl(ii)) && void 0 !== ui ? ui : Wi.images.glbUrl(ii)
            }
          },
          li = ui => ii.modelFile(ui);
        this.images = new ni.e(mi, (ii => {
          console.warn(`${Li} image ${ii.key.kind}:${ii.key.index}:${ii.key.word} failed`, ii.error)
        }), {
          fetchFile: li,
          fetchImage: ui => ii.imageFile(ui),
          onLateAnswer: () => {
            this.changed()
          }
        }), ii.startModels(), this.models = new Hi.i(Wi.files, ((ui, Ui) => ii.buildModel(ui, Ui)), (ii => {
          console.warn(`${Li} model file ${ii.file} (${ii.url}) failed`, ii.error)
        }), {
          fetchFile: li,
          onWritten: (ii, ui) => {
            this.images.glbWritten(ii, ui)
          },
          onTaken: (ii, ui) => {
            this.images.glbTaken(ii, ui)
          }
        }), this.write = (ii, ui, Ui) => {
          if (this.closed) return !0;
          if (ii === Hi.c) {
            const ii = new DataView(Ui.buffer, Ui.byteOffset, fi.d),
              ei = ii.getUint32(0, !0),
              Ri = ii.getUint32(fi.g, !0),
              Wi = this.page.hostCall(vu, (() => this.host.Yii(this.id, ei, ui, Ui.subarray(fi.d))));
            return this.outcomes.push([Ri, Wi]), !0
          }
          return ii === ni.d && (this.page.hostCall(void 0, (() => {
            this.host.sii(this.id, Ui)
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
      resize(ii, ui, Ui, ei) {
        if (this.closed) return;
        this.shownAt = [ii, ui, Ui, ei];
        const Ri = this.drawScale,
          [Wi, mi] = null === Ri ? (0, Bi.f)(ii, ui, this.page.dpr(), Ui, ei) : [Math.max(1, Math.floor(ii * Ri)), Math.max(1, Math.floor(ui * Ri))];
        Wi === this.size[0] && mi === this.size[1] || (this.size = [Wi, mi], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, Wi, mi)
        })), this.changed())
      }
      drawAt(ii) {
        this.drawScale = ii, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(ii, ui, Ui, ei) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.gii(this.id, ii, ui, Ui, ei))))
      }
      setPet(ii, ui, Ui, ei) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.jii(this.id, ii, ui, Ui, ei))))
      }
      setPlayer(ii, ui, Ui) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Tii(this.id, ii, ui, Ui))))
      }
      setCompanions(ii) {
        var ui;
        let {
          pet: Ui,
          aura: ei
        } = ii;
        if (this.closed) return;
        const Ri = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.model) && void 0 !== ui ? ui : -1,
          Wi = new Float64Array(Ui ? [Ui.scale, ...Ui.offset, Ui.yawOffset, Ui.bobAmplitude, Ui.bobHz] : []),
          mi = new Float64Array(ei ? [...ei.offset, ...ei.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var ii, ui;
          this.host.tii(this.id, Ri, Wi, null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.flyClip) && void 0 !== ii ? ii : "", null !== (ui = null === ei || void 0 === ei ? void 0 : ei.opts) && void 0 !== ui ? ui : "", mi)
        }))
      }
      setScene(ii) {
        if (this.closed) return;
        const ui = new Float64Array(ii ? [ii.scale, ...ii.offset, ii.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var Ui;
          this.host.nii(this.id, null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.model) && void 0 !== Ui ? Ui : -1, ui)
        }))
      }
      turn(ii) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, ii)
        })))
      }
      setNametag(ii, ui, Ui) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.rii(this.id, ii, ui, Ui)
        })))
      }
      setFigure(ii, ui, Ui, ei) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.qii(this.id, ii, ui, Ui, ei))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const ii = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === ii || ii.length < 3 ? null : {
          alpha: ii[0],
          beta: ii[1],
          radius: ii[2]
        }
      }
      setOrbit(ii) {
        let {
          alpha: ui,
          beta: Ui,
          radius: ei
        } = ii;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.kii(this.id, ui, Ui, ei)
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
      setParked(ii) {
        this.closed || ii === this.parked || (this.parked = ii, ii ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(ii) {
        this.closed || ii === this.still || (this.still = ii, ii || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((ii => {
          this.settled.push(ii)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((ii => {
          this.shownWaits.push(ii), this.page.wake()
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, yi.h)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Vi.r)(), this.page.wake()
      }
      endRestage() {
        var ii;
        this.restaging = !1, null === (ii = this.restageHold) || void 0 === ii || ii.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [ii, ui] of this.outcomes) {
          const Ui = ui === Gu ? [] : [ui === Iu ? ii : (ii | Hi.f) >>> 0];
          this.models.taken(ii, Ui)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(ii) {
        let ui = !1;
        if (ii) {
          const ii = this.host.Eii(this.id);
          for (const ui of ii) this.models.request(ui);
          const Ui = this.host.Hii(this.id);
          Ui.length > 0 && this.images.onEvent(Ui), ui = ii.length > 0 || Ui.length > 0
        }
        this.changedSinceFrame = !1;
        const Ui = ui || this.loading;
        this.quiet = Ui ? 0 : this.quiet + 1;
        const ei = performance.now(),
          Ri = null === this.collectedAt ? 0 : Math.min(Math.max(ei - this.collectedAt, 0), 100);
        if (this.collectedAt = ei, Ui) this.shownWhole = !1, this.unshownMs = 0;
        else if (this.page.lastFrameShown) {
          var Wi;
          this.shownWhole = !0, this.unshownMs = 0, null === (Wi = this.debugWatch) || void 0 === Wi || Wi.shown(ei)
        } else {
          var mi;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += Ri, this.unshownMs >= 1e4) null === (mi = this.debugWatch) || void 0 === mi || mi.held(ei)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(ii) {
        var ui;
        this.page.hostCall(void 0, (() => {
          const ui = this.host.close(this.id);
          ui.length > 0 && this.images.onEvent(ui), this.page.isBroken || ii.LJ(this.id)
        })), this.images.dispose(), this.canvas.remove(), null === (ui = this.debugWatch) || void 0 === ui || ui.close()
      }
      resolveSettled() {
        this.settled = Yu(this.settled)
      }
      resolveShown() {
        this.shownWaits = Yu(this.shownWaits)
      }
    }

    function Yu(ii) {
      for (const ui of ii) ui();
      return []
    }
    class du {
      constructor(ii) {
        this.deps = ii, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = iu, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: ii => {
            this.modelsFailed(ii)
          },
          onWorkerLost: ii => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${Li} a model worker was lost: ${ii}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.DD = {
          setShaderPack: (ii, ui, Ui, ei, Ri) => this.takeShaderPack((Wi => Wi.G9(ii, ui, Ui, ei, Ri))),
          setShaderPackPreset: (ii, ui) => this.takeShaderPack((Ui => Ui.kE(ii, ui)))
        }, this.frame = ii => {
          this.frameId = null;
          const ui = this.host;
          if (!(null === ui || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(ii)) try {
              this.drawFrame(ui, ii)
            } catch (Ui) {
              this.stopIfBroken(Ui) || this.stop(`their frame threw: ${(0,Ji.h)(Ui)}`), console.warn(`${Li} the previews stopped: their frame threw`, Ui)
            } else this.startFrames()
        }, ii.pack.onChange((() => {
          this.packChanged()
        })), ii.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const ii of this.previews.values()) ii.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const ii of this.previews.values()) ii.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var ii, ui;
        return null !== (ii = null === (ui = this.host) || void 0 === ui ? void 0 : ui.attached()) && void 0 !== ii && ii
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((ii, ui) => ii + ui), 0) / this.costs.length
      }
      async bindSession(ii, ui, Ui) {
        const ei = this.binding,
          Ri = this.sessionEnds;
        try {
          const Wi = this.hostOf(ii);
          if (!Wi.dii()) {
            const ui = (0, ai.f)().sampleCount,
              mi = await Ui(ui);
            if (this.sessionEnds !== Ri) return this.keepRendererOfEndedSession(ii, Wi, mi, ui, ei), ui;
            if (!Wi.N7(mi)) throw new Error("the page has a renderer already");
            (0, ci.z)(performance.now()), this.samples = ui, (0, Mi.k)((0, ki.C)(ii))
          }
          if (!Wi.attach(ui)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === ei && this.endBinding()
        }
      }
      keepRendererOfEndedSession(ii, ui, Ui, ei, Ri) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== Ri) try {
          Ui.free()
        } catch (Wi) {
          console.warn(`${Li} an ended session's renderer didn't free`, Wi)
        } else ui.N7(Ui) && ((0, ci.z)(performance.now()), this.samples = ei, (0, Mi.k)(this.registryOf(ii)))
      }
      async beginSession() {
        var ii;
        let ui = () => {};
        const Ui = new Promise((ii => {
          ui = ii
        }));
        this.binding = {
          done: Ui,
          release: ui
        }, await (null === (ii = this.opening) || void 0 === ii ? void 0 : ii.catch((() => null)));
        const ei = this.pageCanvas;
        return this.pageCanvas = null, ei
      }
      endSession(ii) {
        var ui, Ui;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = ii, this.endBinding(), ii) {
          try {
            var ei;
            null === (ei = this.host) || void 0 === ei || ei.detach()
          } catch (Ri) {
            return void console.warn(`${Li} the session's core kept the page's renderer`, Ri)
          }!0 === (null === (ui = this.host) || void 0 === ui ? void 0 : ui.attached()) && console.warn(`${Li} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Ui = this.host) || void 0 === Ui ? void 0 : Ui.dii()) && (0, Mi.k)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(ii) {
        return this.idleListeners.add(ii), this.noteIdle(), () => {
          this.idleListeners.delete(ii)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const ii = [...this.idleListeners];
        this.idleListeners.clear();
        for (const Ui of ii) try {
          Ui()
        } catch (ui) {
          console.warn(`${Li} a wait for the previews to close threw`, ui)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const ii = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, Mi.k)(null);
        try {
          null === ii || void 0 === ii || ii.free()
        } catch (ui) {
          console.warn(`${Li} the previews' host didn't free as the core recycled`, ui)
        }
        return !0
      }
      endBinding() {
        var ii;
        null === (ii = this.binding) || void 0 === ii || ii.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(ii, ui, Ui, ei) {
        const Ri = await this.renderingHost(),
          Wi = this.module;
        if (null === Ri || null === Wi) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(Ri), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(Wi)
        }));
        const mi = this.nextId++,
          li = this.deps.createCanvas(),
          [Gi, Ii] = (0, Bi.f)(ui, Ui, this.deps.dpr(), ei);
        li.width = Gi, li.height = Ii;
        const vi = !!(0, Qi.q)("preview") && ((0, zi.g)().previewNotes = "1", !0);
        if (!this.guarded((() => (Wi.KJ(mi, li), Ri.open(mi, Gi, Ii, ii))))) throw this.hostCall(void 0, (() => {
          Wi.LJ(mi)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const Si = new zu(this, Ri, mi, li, [Gi, Ii], this.deps);
        return vi && (Si.debugWatch = function(ii, ui, Ui, ei, Ri) {
          return Ri.catch((() => null)).then((Ri => {
            (0, Qi.m)("preview", function(ii, ui, Ui, ei, Ri) {
              const Wi = null === Ri ? "unknown" : function(ii) {
                  return !0 === ii ? "on" : !1 === ii ? "off" : "default"
                }(Ri.lifeformFold),
                mi = null === Ri ? "unknown" : !0 === Ri.iosWebKit15 ? "yes" : "no";
              return `open ${ii} framing ${ui} ${Ui[0]}x${Ui[1]} backend ${null!==ei&&void 0!==ei?ei:"none"} lifeformFold ${Wi} iosWebKit15 ${mi}`
            }(ii, ui, Ui, ei, Ri))
          })), new Oi(ii, performance.now())
        }(mi, ii, [Gi, Ii], (0, ci.E)(), this.deps.openExtras())), this.previews.set(mi, Si), this.startFrames(), Si
      }
      prefetch(ii) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(ii) : Promise.resolve(this.module)).then((async ui => {
          null !== ui && (await (null === ii || void 0 === ii ? void 0 : ii("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(ii) {
        return this.prefetchedOr(ii, this.deps.fetchModel)
      }
      imageFile(ii) {
        return this.prefetchedOr(ii, ei.I)
      }
      prefetchedOr(ii, ui) {
        const Ui = this.prefetchedFiles.get(ii);
        return void 0 === Ui ? ui(ii) : Ui.catch((() => ui(ii)))
      }
      async prefetchPlayerFiles() {
        const ii = this.deps.playerFile().then((ii => this.deps.files.url(ii))),
          ui = await Promise.all([ii, this.deps.images.lifeformAtlasUrl(yi.b)]).catch((() => null));
        if (null === ui) return;
        const [Ui, ei] = ui, Ri = (ii, ui) => {
          if (null === ii) return;
          const Ui = ui(ii);
          this.prefetchedFiles.set(ii, Ui), Ui.catch((() => {
            this.prefetchedFiles.delete(ii)
          }))
        };
        Ri(Ui, (ii => this.modelFile(ii))), Ri(ei, (ii => this.imageFile(ii)))
      }
      loadModule(ii) {
        return this.moduleLoad ??= this.deps.loadModule(ii).then((ii => (null === ii && (this.moduleLoad = null), ii)), (ii => {
          throw this.moduleLoad = null, ii
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((ii => {
          throw this.animationTable = null, ii
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((ii => (this.modelsFailed(ii), () => new Promise((() => {})))))
      }
      buildModel(ii, ui) {
        return this.startModels(), this.models.then((Ui => Ui(ii, ui))).then((ii => this.unavailable ? new Promise((() => {})) : ii))
      }
      restartModelsIfFailed() {
        const ii = [...this.previews.values()].some((ii => !ii.idleParked));
        !this.unavailable || this.modelsRestarted || ii || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(ii) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${Li} the model workers didn't start: models won't draw in the previews`, ii))
      }
      called(ii) {
        return 0 !== ii && this.logError(ii, 0), ii
      }
      closePreview(ii) {
        this.previews.delete(ii.id), null !== this.module && ii.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const ii = this.host;
        if (null === ii || this.stopped) return;
        let ui;
        try {
          ui = this.guarded((() => ii.Zii(this.deps.now())))
        } catch {
          return
        }
        ui >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(ui) + 1))
      }
      hostOf(ii) {
        if (null !== this.module && this.module !== ii) throw new Error("a second renderer module on one page");
        return this.module = ii, null === this.host && (this.host = this.guarded((() => new ii.qJ)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: ii
        } = this;
        null !== ii && this.outsideCall("the game's start or end", (() => {
          ii.hii(this.deps.game.inGame())
        }))
      }
      takeShaderPack(ii) {
        return this.shaderPackCall = ii, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: ii,
          shaderPackCall: ui
        } = this;
        null !== ii && null !== ui && (this.outsideCall("the shader pack's hand-over", (() => {
          ui(ii) || console.warn(`${Li} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(ii, ui) {
        try {
          this.hostCall(void 0, ui)
        } catch (Ui) {
          this.stop(`${ii} threw: ${(0,Ji.h)(Ui)}`), console.warn(`${Li} the previews stopped: ${ii} threw`, Ui)
        }
      }
      async loadAnimations(ii) {
        const ui = mi(null),
          Ui = this.module;
        try {
          ui.wasm = null === Ui ? ui.wasm : this.hostCall(ui.wasm, (() => Ui.gP()))
        } catch {}
        let ei, Ri;
        try {
          ei = await this.fetchAnimationTable()
        } catch (Wi) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: Wi
          }, ui)
        }
        if (!this.settleIfBroken()) {
          try {
            Ri = ii.Oii(ei)
          } catch (Wi) {
            if (this.stopIfBroken(Wi)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: Wi
            }, ui)
          }
          Ri || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, ui)
        }
      }
      async renderingHost() {
        var ii;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (ii = this.whyStopped) && void 0 !== ii ? ii : Ci, null;
        const ui = this.host;
        return null !== ui && this.guarded((() => ui.dii())) ? ui : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var ii;
        const ui = null !== (ii = this.module) && void 0 !== ii ? ii : await this.loadModule();
        if (null === ui) return this.noHostWhy = Xu, null;
        const Ui = this.hostOf(ui),
          ei = () => this.guarded((() => Ui.dii()));
        if (ei()) return Ui;
        const Ri = (0, ci.I)();
        if (null !== Ri || (0, ci.g)()) return this.noHostWhy = null !== Ri ? `its renderer was lost at home: ${Ri.why}` : "it is reloading", null;
        const Wi = this.deps.createCanvas();
        Wi.width = 1, Wi.height = 1;
        const mi = await this.deps.openExtras();
        var li;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (li = this.whyStopped) && void 0 !== li ? li : Ci, null;
        const Gi = (0, ai.f)().sampleCount;
        let Ii;
        try {
          Ii = await (0, ki.O)(ui, "previewRenderer", Wi, Gi, bi.e, mi)
        } catch (vi) {
          throw (0, ki.N)(vi) ? await this.deps.onRenderFailed("start_failed", vi) : vi instanceof Ni.c && this.stopForTrap(vi), vi
        }
        return this.guarded((() => Ui.N7(Ii))) ? ((0, ci.z)(performance.now()), this.samples = Gi, this.pageCanvas = Wi, (0, Mi.k)(this.registryOf(ui)), Ui) : ei() ? Ui : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const ii of this.previews.values())
          if (!ii.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(ii, ui) {
        for (const li of this.previews.values()) li.feed();
        if (this.stopped) return;
        this.module.Gw(this.deps.heldLow()), Ai.c.beforeFrame(this.module, ui, "home");
        const Ui = this.deps.now(),
          ei = ii.frame(ui),
          Ri = this.deps.now() - Ui + ii.Dii();
        this.costs.push(Ri), this.costs.length > 120 && this.costs.shift();
        const Wi = 0 !== (256 & ei),
          mi = 255 & ei;
        this.lastFrameDrew = 0 !== (512 & ei), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & ei);
        for (const li of this.previews.values()) {
          if (this.stopped) return;
          li.collect(Wi)
        }
        if (!this.stopped) {
          if (0 !== (512 & ei) && this.deps.onDrew(Ri), Wi) {
            const ui = ii.Vii();
            for (let ii = 0; ii + 1 < ui.length; ii += 2) ui[ii] === ri.Z.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(ui[ii], ui[ii + 1])
          }
          if (mi === Wu) {
            const ui = ii.zii(),
              Ui = ui[2] === ri.wd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${Ui})`), void this.deps.onRenderFailed(Ui, void 0, ui[1], ui[2] === ri.wd.RESTORE_LOST)
          }
          if (mi === mu) return this.stop(`renderer error ${ii.Xii()} (detail ${ii.Qii()})`), void this.deps.onFatal(ii.Xii(), ii.Qii());
          if (mi === lu) return this.stop("the page's renderer went with its session"), void console.warn(`${Li} the previews stopped: the page's renderer went with its session`);
          (0, ti.b)(ui), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? Ci : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, ci.g)() && null === (0, ci.I)()
      }
      get isTrapped() {
        return null !== this.module && ((0, Ni.g)(this.module) || "failed" === (0, Zi.u)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(ii, ui) {
        if (this.settleIfBroken()) return ii;
        try {
          return ui()
        } catch (Ui) {
          if (this.stopIfBroken(Ui)) return ii;
          throw Ui
        }
      }
      guarded(ii) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return ii()
        } catch (ui) {
          throw this.stopIfBroken(ui), ui
        }
      }
      registryOf(ii) {
        return {
          HJ: (ui, Ui) => {
            this.hostCall(void 0, (() => {
              ii.HJ(ui, Ui)
            }))
          },
          bJ: ui => {
            this.hostCall(void 0, (() => {
              ii.bJ(ui)
            }))
          },
          ...void 0 === ii.xJ ? {} : {
            xJ: (ui, Ui) => {
              this.hostCall(void 0, (() => {
                var ei;
                null === (ei = ii.xJ) || void 0 === ei || ei.call(ii, ui, Ui)
              }))
            }
          },
          ...void 0 === ii.gJ ? {} : {
            gJ: ui => {
              this.hostCall(void 0, (() => {
                var Ui;
                null === (Ui = ii.gJ) || void 0 === Ui || Ui.call(ii, ui)
              }))
            }
          },
          ...void 0 === ii.Kii ? {} : {
            Kii: (ui, Ui, ei, Ri) => {
              this.hostCall(void 0, (() => {
                var Wi;
                null === (Wi = ii.Kii) || void 0 === Wi || Wi.call(ii, ui, Ui, ei, Ri)
              }))
            }
          },
          ...void 0 === ii.yii ? {} : {
            yii: (ui, Ui, ei, Ri) => {
              this.hostCall(void 0, (() => {
                var Wi;
                null === (Wi = ii.yii) || void 0 === Wi || Wi.call(ii, ui, Ui, ei, Ri)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(Ci), (0, Mi.k)(null)), !0)
      }
      stopIfBroken(ii) {
        return (0, ki.K)(ii) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,Ji.h)(ii)}`), (0, Mi.k)(null), this.deps.onRenderFailed("frames_refused", ii), !0) : !(null === this.module || !(0, Ni.j)(this.module, ii)) && (this.stopForTrap(ii), !0)
      }
      stopForTrap(ii) {
        this.stop(`their module trapped: ${(0,Ji.h)(ii)}`), (0, Mi.k)(null), (0, wi.d)("previews", ii)
      }
      stop(ii) {
        this.stopped = !0, this.stopCause ??= ii;
        for (const ui of this.previews.values()) ui.abandon();
        this.noteIdle()
      }
      logError(ii, ui) {
        const Ui = `${ii}:${ui}`;
        this.loggedErrors.has(Ui) || (this.loggedErrors.add(Ui), console.warn(`${Li} error ${ii} (detail ${ui})`))
      }
    }
    let su = null;

    function Ou() {
      return su ??= new du(function() {
        const ii = (0, Ei.l)(Xi.clientSideServerUrls.staticUrl, {
          packUrl: ii => {
            var ui, Ui;
            return null !== (ui = null === (Ui = yi.e.current) || void 0 === Ui ? void 0 : Ui.modelUrl(ii)) && void 0 !== ui ? ui : null
          }
        });
        return {
          loadModule: Qu,
          startModels: async ii => {
            const {
              pageModelPool: ui
            } = await Ui.e(60).then((() => Ui(55588))), {
              pool: ei
            } = ui(ii);
            return (ii, ui) => ei.build(ii, ui)
          },
          fetchAnimations: async () => li(await (0, ei.I)(Pu())),
          playerFile: async () => (await (0, Ei.j)()).PLAYER_FILE,
          onAnimationsFailed: (ii, ui) => {
            Gi("previewAnimations", Pu(), ii, ui)
          },
          provideBuiltInAnimationPack: ii => {
            Pi().provide(ii)
          },
          openExtras: ci.C,
          files: ii,
          images: (0, yi.k)((0, ni.m)(ii.url), (() => yi.e.current)),
          pack: yi.e,
          game: Ki.c,
          fetchModel: ii => (0, Ei.h)(ii),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: ii => requestAnimationFrame(ii),
          cancelFrame: ii => {
            cancelAnimationFrame(ii)
          },
          onRenderFailed: Du,
          onFatal: (ii, ui) => {
            console.error(`${Li} the previews stopped: renderer error ${ii} (detail ${ui})`)
          },
          onDeviceLost: () => {
            (0, ci.E)() === xi.b.webgpu && ((0, ji.d)((0, Zi.P)() ? (0, ki.mb)((0, Zi.y)()) : null), qi.G.lost(), Ai.c.lost((0, Zi.P)() ? (0, Zi.y)() : null))
          },
          onDrew: ii => {
            qi.G.drew(), (0, Vi.s)(ii)
          },
          frameDue: Vi.x,
          heldLow: Vi.t
        }
      }()), su
    }
    var tu = Ui(442),
      Tu = Ui(42154);
    const qu = {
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
      hu = "[bloxd-previews]";

    function gu(ii, ui) {
      const {
        canvas: Ui
      } = ui;
      Ui.style.width = "100%", Ui.style.height = "100%", Ui.style.display = "block", ii.appendChild(Ui)
    }

    function ru(ii) {
      const ui = ii.getBoundingClientRect();
      return [ui.width, ui.height]
    }
    const ku = new WeakSet;

    function ju(ii) {
      const ui = (0, Tu.f)(ii),
        Ui = null === ui ? -1 : Vu(ui);
      return -1 !== Ui ? Ui : (ku.has(ii) || (ku.add(ii), console.warn(`${hu} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function nu(ii) {
      return null === ii ? -1 : Vu(ii)
    }

    function Vu(ii) {
      var ui;
      return null !== (ui = qu[ii]) && void 0 !== ui ? ui : -1
    }
    var Hu = Ui(54722),
      Eu = Ui(39371),
      fu = Ui(45334);
    const Nu = function(ii, ui) {
        const Ui = fu.COSMETIC_MODEL_KEYS.get(ii);
        if (void 0 === Ui) return console.warn(`[bloxd-previews] scene model ${ii} isn't a Player attachment model`), null;
        return {
          model: Ui,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: ui
        }
      }("preview_scene", -.35),
      yu = {
        alpha: .61 * Math.PI - .4 - -.35,
        beta: 1.27,
        radius: 44
      };
    class Ku {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(ii, ui) {
        const Ui = void 0 === ii ? null : (0, Eu.i)(ii),
          ei = void 0 === ui ? null : (0, Eu.h)(ui);
        return Ui === this.pet && ei === this.aura || (this.pet = Ui, this.aura = ei, this.companions = {
          pet: Ui && cu(Ui),
          aura: ei && ou(ei)
        }), this.companions
      }
    }

    function cu(ii) {
      var ui;
      const Ui = fu.COSMETIC_MODEL_KEYS.get(ii.model);
      if (void 0 === Ui) return console.warn(`[bloxd-previews] pet model ${ii.model} isn't a Player attachment model`), null;
      const {
        scale: ei,
        followOffset: Ri,
        yawOffset: Wi,
        bobAmplitude: mi,
        bobHz: li,
        clips: Gi
      } = ii;
      return {
        model: Ui,
        scale: ei,
        offset: Ri,
        yawOffset: Wi,
        bobAmplitude: mi,
        bobHz: li,
        flyClip: null !== (ui = null === Gi || void 0 === Gi ? void 0 : Gi.fly) && void 0 !== ui ? ui : null
      }
    }

    function ou(ii) {
      const {
        opts: ui,
        half: Ui
      } = (0, Hu.b)(ii);
      return {
        opts: JSON.stringify(ui),
        offset: ii.offset,
        half: Ui
      }
    }
    var Fu = Ui(5975),
      xu = Ui(41715);

    function au(ii, ui, Ui) {
      return new Promise((ei => {
        const Ri = setTimeout((() => {
            Wi(), ei(null)
          }), Ui),
          Wi = ui((() => {
            clearTimeout(Ri);
            const ui = ii();
            ei(null === ui ? null : function(ii) {
              if (0 === ii.width || 0 === ii.height) return null;
              const ui = document.createElement("canvas");
              ui.width = ii.width, ui.height = ii.height;
              const Ui = ui.getContext("2d");
              return Ui ? (Ui.drawImage(ii, 0, 0), ui) : null
            }(ui))
          }))
      }))
    }
    var Au = Ui(6599);
    const Mu = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class bu {
      constructor(ii, ui, Ui, ei, Ri) {
        this.onDrawn = Ri, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, ii(Ui.width, ei[1], ei).then((ii => {
          if (this.closed) return void ii.close();
          gu(ui, ii);
          const {
            style: Ui
          } = ii.canvas;
          Ui.position = "absolute", Ui.top = "0", Ui.visibility = "hidden", this.preview = ii, this.apply()
        })).catch((ii => {
          console.error(`${hu} couldn't open a lineup figure`, ii)
        }))
      }
      isDrawn(ii) {
        return this.loaded && this.given === ii
      }
      update(ii, ui, Ui, ei, Ri, Wi) {
        this.figure = ii, this.emote = ui, this.shown = Ui, this.order = ei, this.span = Ri, this.lineup = Wi, this.apply()
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.preview) || void 0 === ii || ii.close(), this.preview = null
      }
      apply() {
        var ii;
        const {
          preview: ui,
          figure: Ui,
          lineup: ei
        } = this;
        if (null === ui || null === Ui) return;
        this.given !== Ui ? (this.given = Ui, this.loaded = !1, this.setFigure(ui, Ui), ui.untilSettled().then((() => {
          this.given !== Ui || this.closed || ui.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(ui, Ui);
        const {
          left: Ri,
          width: Wi
        } = this.span;
        ui.resize(Wi, ei[1], ei);
        const {
          style: mi
        } = ui.canvas;
        mi.top = -(null !== (ii = Ui.lift) && void 0 !== ii ? ii : 0) * ei[1] + "px", mi.left = `${Ri}px`, mi.width = `${Wi}px`, mi.zIndex = this.order, mi.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(ii, ui) {
        var Ui;
        this.givenEmote = this.emote;
        const ei = null === ui.lH ? 0 : null !== (Ui = (0, Au.c)(ui.lH)) && void 0 !== Ui ? Ui : 0,
          Ri = null === this.emote ? ju(ui.animation) : nu(this.emote);
        ii.setFigure(function(ii) {
          return JSON.stringify(Object.fromEntries(ii.cosmetics))
        }(ui), ei, Ri, ui.size)
      }
    }
    class Ju {
      constructor(ii, ui) {
        this.open = ui, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = ru(ii), this.layer = document.createElement("div");
        const {
          style: Ui
        } = this.layer;
        Ui.position = "relative", Ui.isolation = "isolate", Ui.overflow = "hidden", Ui.width = "100%", Ui.height = "100%", Ui.pointerEvents = "none", ii.appendChild(this.layer)
      }
      show(ii) {
        this.view = ii, this.place()
      }
      resize(ii, ui) {
        this.size = [ii, ui], this.place()
      }
      close() {
        for (const ii of this.figures) ii.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: ii,
          shown: ui,
          emotes: Ui
        } = this.view;
        for (const Ri of this.figures.splice(ii.length)) Ri.close();
        const {
          size: ei
        } = this;
        ii.forEach(((Ri, Wi) => {
          var mi, li;
          const Gi = function(ii, ui, Ui, ei) {
            let [Ri, Wi] = ei;
            const mi = (ii + .5) * Ri / ui,
              li = Math.min(Math.max(Ri / ui, 2 * Ui * Wi), 2 * Math.max(mi, Ri - mi));
            return {
              left: mi - li / 2,
              width: li
            }
          }(Wi, ii.length, function(ii) {
            let {
              animation: ui,
              size: Ui
            } = ii;
            const {
              aimed: ei,
              ready: Ri
            } = Mu;
            return (ju(ui) === qu.gunAimed ? ei : Ri) * Ui
          }(Ri), ei);
          this.figures[Wi] ??= new bu(this.open, this.layer, Gi, ei, (() => {
            this.checkDrawn()
          })), this.figures[Wi].update(Ri, null !== (mi = null === Ui || void 0 === Ui ? void 0 : Ui[Wi]) && void 0 !== mi ? mi : null, null !== (li = ui[Wi]) && void 0 !== li && li, function(ii, ui) {
            return String(Math.round(1e3 * ii) + ui)
          }(Ri.size, Wi), Gi, ei)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ii
        } = this;
        var ui;
        ii.figures.every(((ui, Ui) => !ii.shown[Ui] || this.figures[Ui].isDrawn(ui))) && this.drawnView !== ii && (this.drawnView = ii, null === (ui = ii.onDrawn) || void 0 === ui || ui.call(ii))
      }
    }
    const wu = new Uint32Array(5);

    function Bu(ii) {
      return tu.f.indexOf(ii)
    }
    class pu {
      constructor(ii, ui) {
        this.preview = ii, this.showView = ui
      }
      show(ii) {
        this.showView(this.preview, ii)
      }
      resize(ii, ui) {
        this.preview.resize(ii, ui)
      }
      close() {
        this.preview.close()
      }
    }
    class Lu {
      constructor(ii) {
        this.preview = ii, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = wu, this.tunings = new Ku, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, Fu.m)(ii, (() => {
          var ii;
          return null !== (ii = this.zoom) && void 0 !== ii ? ii : Fu.i
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => ii.canvas,
          captureFrame: ui => au((() => ii.isClosed ? null : ii.canvas), Vi.e, ui),
          isolateHead: () => {
            console.warn(`${hu} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${hu} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${hu} fitOutfit: noa's character preview only`)
          },
          drawAt: ui => {
            ii.drawAt(ui)
          }
        }, this.apply(), this.ready = ii.untilSettled().then((() => {
          if (ii.isStopped) throw new Error(`${hu} the previews stopped before the character drew: ${ii.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(ii, ui) {
        this.cosmetics[ii] = ui, this.apply()
      }
      setArmour(ii) {
        ii.length === this.armour.length && ii.every(((ii, ui) => ii === this.armour[ui])) || (this.armour = ii, this.apply())
      }
      showScene(ii) {
        if (ii !== this.sceneShown && (this.sceneShown = ii, this.preview.setScene(ii ? Nu : null), ii)) {
          const {
            alpha: ii,
            beta: ui,
            radius: Ui
          } = yu;
          this.preview.setOrbit({
            alpha: ii,
            beta: ui,
            radius: Ui
          })
        }
      }
      setParked(ii) {
        this.preview.setParked(ii)
      }
      setStill(ii) {
        this.preview.setStill(ii)
      }
      setNametag(ii) {
        var ui;
        if (this.nametag = ii, null === (ui = this.stopRasteringNametag) || void 0 === ui || ui.call(this), this.stopRasteringNametag = null, null === ii || void 0 === ii || !ii.name) return void this.preview.setNametag("", "null", "null");
        const Ui = () => {
          this.preview.setNametag(ii.name, JSON.stringify(ii.nameColour), JSON.stringify(ii.ranks))
        };
        xu.g.untilLoadedFor(ii.name).then((() => {
          this.nametag !== ii || this.preview.isClosed || (Ui(), this.stopRasteringNametag = (0, xu.f)(Ui))
        }))
      }
      playEmote(ii) {
        null === ii || ii !== this.emote ? (this.emote = ii, this.apply()) : this.preview.replay()
      }
      untilDrawn(ii) {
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
      setOrbit(ii) {
        let {
          yaw: ui,
          pitch: Ui,
          radius: ei
        } = ii;
        const Ri = this.preview.orbit;
        null !== Ri && this.preview.setOrbit({
          alpha: ui,
          beta: Ui,
          radius: null !== ei && void 0 !== ei ? ei : Ri.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(ii) {
        this.zoom = ii;
        const ui = this.preview.orbit;
        null !== ii && null !== ui && this.preview.setOrbit({
          ...ui,
          radius: ii.radius
        })
      }
      resize(ii, ui, Ui) {
        this.preview.resize(ii, ui, void 0, Ui)
      }
      close() {
        var ii;
        null === (ii = this.stopRasteringNametag) || void 0 === ii || ii.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, nu(this.emote));
        const ii = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        ii !== this.companions && (this.companions = ii, this.preview.setCompanions(ii))
      }
    }

    function Cu(ii, ui) {
      let {
        mobType: Ui,
        variation: ei,
        animation: Ri
      } = ui;
      ii.setMob(Bu(Ui), null !== ei && void 0 !== ei ? ei : "", 1, ju(Ri))
    }

    function iU(ii, ui) {
      let {
        mobType: Ui,
        variation: ei,
        metaInfo: Ri,
        tamed: Wi
      } = ui;
      ii.setPet(Bu(Ui), ei, Ri, Wi)
    }
    const uU = {
      player: Uu,
      store: eu,
      showcase: Ru
    };
    class UU {
      constructor(ii) {
        this.page = ii, this.client = "wasm"
      }
      async openMob(ii) {
        return new pu(await this.open(ii, uu), Cu)
      }
      async openPet(ii) {
        return new pu(await this.open(ii, uu), iU)
      }
      openMobLineup(ii) {
        return new Ju(ii, ((ii, ui, Ui) => this.page.openPreview(uu, ii, ui, Ui)))
      }
      async openCharacter(ii, ui) {
        return new Lu(await this.open(ii, uU[ui]))
      }
      async open(ii, ui) {
        const [Ui, ei] = ru(ii), Ri = await this.page.openPreview(ui, Ui, ei);
        return gu(ii, Ri), Ri
      }
    }
  },
  54706: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  54715: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);
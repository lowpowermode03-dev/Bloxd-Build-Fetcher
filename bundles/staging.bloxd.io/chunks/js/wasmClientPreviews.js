export const id = 85;
export const ids = [85, 363];
export const modules = {
  55495: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      e: () => TD
    });
    var cD = aD(4700);

    function mD(DD) {
      return void 0 === DD ? void 0 : [DD[0], DD[1], DD[2]]
    }

    function kD(DD) {
      const ED = DD.particles;
      return {
        opts: {
          texture: ED.texture,
          capacity: ED.capacity,
          minLifeTime: ED.minLifeTime,
          maxLifeTime: ED.maxLifeTime,
          minSize: ED.minSize,
          maxSize: ED.maxSize,
          minEmitPower: ED.minEmitPower,
          maxEmitPower: ED.maxEmitPower,
          emitRate: ED.emitRate,
          gravity: mD(ED.gravity),
          dir1: mD(ED.dir1),
          dir2: mD(ED.dir2),
          colorGradients: ED.colorGradients,
          blendMode: ED.blendMode
        },
        half: [ED.width / 2, ED.height / 2, ED.depth / 2]
      }
    }

    function TD(DD, ED) {
      const aD = aD => {
        switch (DD.blendMode) {
          case cD.d.OneOne:
            return [aD[0] * ED, aD[1] * ED, aD[2] * ED, aD[3]];
          case cD.d.Multiply:
            return [255 - (255 - aD[0]) * ED, 255 - (255 - aD[1]) * ED, 255 - (255 - aD[2]) * ED, aD[3]];
          default:
            return [aD[0], aD[1], aD[2], aD[3] * ED]
        }
      };
      return {
        ...DD,
        colorGradients: DD.colorGradients.map((DD => ({
          ...DD,
          minColor: aD(DD.minColor),
          ...DD.maxColor && {
            maxColor: aD(DD.maxColor)
          }
        })))
      }
    }
  },
  40138: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => nD,
      g: () => vD
    });
    var cD = aD(140);
    const mD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let kD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      TD = mD;
    new Map, new Map, new Map;

    function vD(DD) {
      var ED;
      return null !== (ED = (0, cD.b)(kD, DD)) && void 0 !== ED ? ED : null
    }

    function nD(DD) {
      var ED;
      return null !== (ED = (0, cD.b)(TD, DD)) && void 0 !== ED ? ED : null
    }

    function sD(DD, ED) {
      const aD = DD[ED];
      return void 0 === aD || null === ("pet" === ED ? vD(aD) : nD(aD)) ? null : aD
    }
  },
  42930: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      h: () => kD
    });
    const cD = new WeakMap;

    function mD(DD, ED) {
      return cD.set(DD, ED), DD
    }

    function kD(DD) {
      var ED;
      return null !== (ED = cD.get(DD)) && void 0 !== ED ? ED : null
    }
  },
  42346: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      f: () => mD,
      h: () => TD
    });
    const cD = 4e5,
      mD = 16e5,
      kD = 2;

    function TD(DD, ED, aD) {
      let [mD, TD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, ED], vD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cD, nD = Math.min(Number.isFinite(aD) && aD > 0 ? aD : 1, kD);
      const sD = Math.max(0, mD, DD) * Math.max(0, TD, ED) * nD * nD;
      return sD > vD && (nD *= Math.sqrt(vD / sD)), [Math.max(1, Math.floor(Math.max(0, DD) * nD)), Math.max(1, Math.floor(Math.max(0, ED) * nD))]
    }
  },
  55482: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      fetchAndDecode: () => vD,
      gunzipped: () => TD,
      moduleBuild: () => kD,
      reportDataLoadFailureLater: () => nD
    });
    var cD = aD(436);
    const mD = "[bloxd-wasm-client]";

    function kD(DD) {
      const ED = {
        wasm: "unknown",
        client: String(cD.d)
      };
      try {
        var aD;
        ED.wasm = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.sS()) && void 0 !== aD ? aD : ED.wasm
      } catch {}
      return ED
    }
    async function TD(DD) {
      if (DD.length < 2 || 31 !== DD[0] || 139 !== DD[1]) return DD;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ED
        } = await aD.e(334).then((() => aD(43435)));
        return ED(DD)
      }
      const ED = new Blob([DD]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ED).arrayBuffer())
    }
    async function vD(DD, ED) {
      let aD;
      try {
        aD = await DD()
      } catch (cD) {
        return {
          stage: "fetch",
          error: cD
        }
      }
      try {
        return ED(aD) ? null : {
          stage: "decode",
          error: null
        }
      } catch (cD) {
        return {
          stage: "decode",
          error: cD
        }
      }
    }

    function nD(DD, ED, cD, kD) {
      Promise.all([aD.e(107), aD.e(310), aD.e(153), aD.e(173)]).then((() => aD(42596))).then((aD => {
        let {
          reportDataLoadFailure: mD
        } = aD;
        mD(DD, ED, cD, kD)
      }), (ED => {
        console.warn(`${mD} ${DD} didn't load, and the report couldn't be sent`, cD.error, ED)
      }))
    }
  },
  55475: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      WasmPreviewHost: () => Ea,
      pageBuiltInAnimationPack: () => nD,
      pagePreviews: () => bE,
      previewModule: () => sE
    });
    var cD = aD(4148),
      mD = aD(55482);
    const kD = [3e4, 12e4, 3e5];
    class TD {
      constructor(DD) {
        this.deps = DD, this.loading = null, this.reported = !1, this.retries = 0, this.setBytes = null, this.instance = 0, this.resolveSet = () => {}, this.set = new Promise((DD => {
          this.resolveSet = DD
        }))
      }
      provide(DD) {
        return this.loading ??= this.load(DD), this.loading
      }
      forgetInstance() {
        this.instance++, this.loading = null, this.retries = 0
      }
      whenSet() {
        return this.set
      }
      async load(DD) {
        if (null !== this.setBytes) {
          if (DD.fY(this.setBytes)) return void this.resolveSet(this.setBytes);
          console.warn("[bloxd-wasm-client] the recycled core refused the built-in animation pack it took before: fetching it again"), this.setBytes = null
        }
        const ED = this.instance,
          aD = (0, mD.moduleBuild)(DD),
          cD = await (0, mD.fetchAndDecode)((() => this.deps.fetch()), (aD => {
            if (ED !== this.instance) return this.setBytes = aD, !0;
            const cD = DD.fY(aD);
            return cD && (this.setBytes = aD, this.resolveSet(aD)), cD
          }));
        if (null !== cD && ED === this.instance) {
          if ("fetch" === cD.stage) {
            this.loading = null;
            const aD = kD[this.retries++];
            void 0 !== aD && this.deps.later((() => {
              ED === this.instance && this.provide(DD)
            }), aD)
          }
          this.reported || (this.reported = !0, this.deps.onFailed(cD, aD))
        }
      }
    }
    let vD = null;

    function nD() {
      return vD ??= new TD({
        fetch: async () => (0, mD.gunzipped)(await (0, cD.E)(sD(), {
          priority: "low"
        })),
        onFailed: (DD, ED) => {
          (0, mD.reportDataLoadFailureLater)("builtInAnimations", sD(), DD, ED)
        },
        later: (DD, ED) => {
          setTimeout(DD, ED)
        }
      }), vD
    }

    function sD() {
      return aD(55486)
    }
    var ID = aD(4146),
      uD = aD(1530),
      yD = aD(2381),
      SD = aD(7659);
    const CD = "taken";

    function FD(DD) {
      return `previewDraws${DD}`
    }
    const jD = ", frame not whole";
    class VD {
      constructor(DD, ED) {
        this.id = DD, this.openedAt = ED, this.shownAt = null, this.heldAt = null, this.timer = null, this.done = !1
      }
      shown(DD) {
        this.look(DD, "shown")
      }
      held(DD) {
        this.look(DD, "held")
      }
      note() {
        var DD;
        const ED = null === (DD = window.bloxdRenderDebug) || void 0 === DD ? void 0 : DD[FD(this.id)];
        return void 0 === ED || ED === CD ? null : ED
      }
      look(DD, ED) {
        if (this.done) return;
        "shown" === ED ? this.shownAt ??= DD : this.heldAt ??= DD;
        const aD = this.note();
        null === aD || aD.endsWith(jD) ? this.timer ??= setTimeout((() => {
          this.timedOut()
        }), 5e3) : this.log("shown", DD, aD)
      }
      timedOut() {
        var DD;
        const ED = this.note(),
          aD = !(null !== ED && !ED.endsWith(jD)) && null !== this.heldAt,
          cD = aD ? this.heldAt : null !== (DD = this.shownAt) && void 0 !== DD ? DD : this.heldAt;
        this.log(aD ? "held" : "shown", null !== cD && void 0 !== cD ? cD : this.openedAt, null !== ED && void 0 !== ED ? ED : "no renderer note in 5 s")
      }
      log(DD, ED, aD) {
        this.stop();
        const cD = window.bloxdRenderDebug;
        void 0 !== cD && (cD[FD(this.id)] = CD), (0, yD.k)("preview", `${DD} ${this.id} after ${Math.round(ED-this.openedAt)} ms: ${aD}`)
      }
      stop() {
        this.done = !0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      close() {
        var DD;
        this.stop(), null === (DD = window.bloxdRenderDebug) || void 0 === DD || delete DD[FD(this.id)]
      }
    }
    var eD = aD(985),
      bD = aD(7450),
      WD = aD(5552),
      wD = aD(979),
      MD = aD(2606),
      AD = aD(8576),
      PD = aD(42506),
      ND = aD(42551),
      GD = aD(45059),
      tD = aD(45146),
      KD = (aD(42637), aD(42339));
    var HD = aD(42735),
      QD = aD(42745),
      rD = aD(42752),
      qD = aD(42519),
      BD = aD(45127),
      JD = aD(45130),
      RD = aD(42498),
      XD = aD(44913),
      oD = aD(44952),
      LD = aD(42796),
      xD = aD(44973),
      iD = aD(44979),
      zD = aD(44966),
      fD = aD(45070),
      lD = aD(42386),
      hD = aD(42313),
      YD = aD(4143),
      UD = aD(42346),
      pD = aD(6959);
    const gD = "[bloxd-previews]",
      ZD = "their module trapped elsewhere",
      OD = "it has no renderer build",
      dD = 0,
      DE = 1,
      EE = 2,
      aE = 3,
      cE = 1,
      mE = 2,
      kE = 3,
      TE = 0,
      vE = 1,
      nE = 2;

    function sE(DD) {
      const ED = DD,
        aD = (0, PD.kb)(DD),
        cD = (0, PD.A)(DD);
      return null !== aD && null !== cD && "function" === typeof ED.TY && "function" === typeof ED.bY && "function" === typeof ED.RY && "function" === typeof ED.pY ? ED : null
    }

    function IE() {
      return aD(55493)
    }
    async function uE(DD, ED, cD) {
      var kD;
      let TD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      "lost" === DD && (0, RD.s)();
      const vD = JD.b.inGame(),
        nD = await (0, RD.O)();
      if (null === nD || (0, PD.C)(nD) || (0, RD.c)()) return;
      const sD = "webgpu" === nD.backend;
      if (!sD && "lost" !== DD) return;
      const uD = sD && (0, wD.s)(nD.adapter, null !== cD && void 0 !== cD ? cD : null, "lost" === DD, TD),
        yD = null !== (kD = "lost" === DD ? (0, ND.k)((0, ID.M)() ? (0, PD.kb)((0, ID.y)()) : null) : void 0) && void 0 !== kD ? kD : ED,
        SD = sD ? (0, PD.Db)(DD, void 0, (0, ND.d)(yD)) : (0, MD.k)() ? null : MD.f;
      if (null === SD) {
        (0, RD.m)(), vD && (0, bD.c)();
        try {
          await async function(DD, ED, cD, kD, TD) {
            let {
              from: vD,
              restoreLost: nD,
              adapterRemembered: sD
            } = TD;
            const uD = (0, ID.M)(),
              {
                flushCrashReports: yD,
                reportRenderReload: SD
              } = await Promise.resolve().then((() => aD(42596)));
            SD(DD.backend, kD, (0, mD.moduleBuild)(uD ? (0, ID.y)() : null), {
              from: vD,
              cause: ED,
              restoreLost: nD,
              adapterRemembered: sD,
              hiddenRestores: zD.c.restored,
              ...yE(DD, ED, cD)
            }), await yD(oD.e)
          }(nD, DD, yD, null !== cD && void 0 !== cD ? cD : "start_failed" === DD ? 0 : 1, {
            from: vD ? "game" : "home",
            restoreLost: TD,
            adapterRemembered: uD
          })
        } catch (FD) {
          console.warn(`${gD} ${nD.backend} failed at home (${DD}), and its report couldn't be sent`, FD)
        }
        await (0, WD.f)(), (0, oD.j)()
      } else {
        var CD;
        const ED = yE(nD, DD, yD),
          cD = `${sD?"WebGPU":"WebGL"} failed at home (${DD}${void 0===ED.error?"":`: ${ED.error instanceof Error?ED.error.message:(0,hD.g)(ED.error)}`}) and ${SD}`;
        console.warn(`${gD} ${cD}: the previews stop`, null !== (CD = ED.error) && void 0 !== CD ? CD : ""), (0, RD.q)({
          why: cD,
          webgpu: sD
        });
        try {
          const {
            countRenderLost: cD
          } = await Promise.resolve().then((() => aD(42596)));
          cD(DD, ED.error, ED.context)
        } catch (jD) {
          console.warn(`${gD} ${nD.backend} failed at home (${DD}), and its count couldn't be sent`, jD)
        }
      }
    }

    function yE(DD, ED, aD) {
      let {
        adapter: cD
      } = DD;
      return {
        error: aD,
        context: {
          adapter: cD,
          boundAtMs: "start_failed" === ED ? null : (0, RD.H)(),
          indirectHangs: (0, RD.w)(),
          restoresSkipped: (0, RD.M)()
        }
      }
    }
    let SE = OD;
    async function CE(DD) {
      if (!(0, ID.M)()) {
        await (null === DD || void 0 === DD ? void 0 : DD("renderer pick", {
          longStep: !0
        }));
        const ED = await (0, RD.O)();
        if (null === ED) return SE = OD, null;
        if ((0, PD.C)(ED)) return SE = function(DD) {
          return (0, PD.F)(DD) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${DD.missing.join(", ")}`
        }(ED), null;
        const aD = await ED.load();
        if (await (null === DD || void 0 === DD ? void 0 : DD("renderer instantiation", {
            longStep: !0
          })), await (0, XD.c)(aD), !(0, ID.M)()) return SE = `its ${ED.backend} renderer build didn't load`, null
      }
      const ED = sE((0, ID.y)());
      return null === ED && (SE = "its module has no previews"), ED
    }
    class FE {
      constructor(DD, ED, aD, cD, mD, kD) {
        this.page = DD, this.host = ED, this.id = aD, this.canvas = cD, this.size = mD, this.models = void 0, this.images = void 0, this.write = void 0, this.outcomes = [], this.closed = !1, this.quiet = 0, this.parked = !1, this.still = !1, this.shownWhole = !1, this.loadUnseen = !1, this.unshownMs = 0, this.collectedAt = null, this.restaging = !1, this.changedSinceFrame = !1, this.restageStart = 0, this.restageHold = null, this.settled = [], this.shownWaits = [], this.shownAt = null, this.drawScale = null, this.debugWatch = null;
        const TD = {
            ...kD.images,
            glbUrl: DD => {
              var ED;
              return null !== (ED = this.models.drawnUrl(DD)) && void 0 !== ED ? ED : kD.images.glbUrl(DD)
            }
          },
          vD = ED => DD.modelFile(ED),
          nD = () => {
            this.loadUnseen = !0, this.changed()
          };
        this.images = new GD.d(TD, (DD => {
          console.warn(`${gD} image ${DD.key.kind}:${DD.key.index}:${DD.key.word} failed`, DD.error)
        }), {
          fetchFile: vD,
          fetchImage: ED => DD.imageFile(ED),
          onLateAnswer: nD
        }), DD.startModels(), this.models = new HD.g(kD.files, ((ED, aD) => DD.buildModel(ED, aD)), (DD => {
          console.warn(`${gD} model file ${DD.file} (${DD.url}) failed`, DD.error)
        }), {
          fetchFile: vD,
          onWritten: (DD, ED) => {
            this.images.glbWritten(DD, ED)
          },
          onTaken: (DD, ED) => {
            this.images.glbTaken(DD, ED)
          },
          onLateFile: nD,
          coreRests: !0
        }), this.write = (DD, ED, aD) => {
          if (this.closed) return !0;
          if (DD === HD.c) {
            const DD = new DataView(aD.buffer, aD.byteOffset, rD.e),
              cD = DD.getUint32(0, !0),
              mD = DD.getUint32(rD.g, !0),
              kD = this.page.hostCall(nE, (() => this.host.tDD(this.id, cD, ED, aD.subarray(rD.e))));
            return this.outcomes.push([mD, kD]), !0
          }
          return DD === GD.b && (this.page.hostCall(void 0, (() => {
            this.host.QDD(this.id, aD)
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
      resize(DD, ED, aD, cD) {
        if (this.closed) return;
        this.shownAt = [DD, ED, aD, cD];
        const mD = this.drawScale,
          [kD, TD] = null === mD ? (0, UD.h)(DD, ED, this.page.dpr(), aD, cD) : [Math.max(1, Math.floor(DD * mD)), Math.max(1, Math.floor(ED * mD))];
        kD === this.size[0] && TD === this.size[1] || (this.size = [kD, TD], this.page.hostCall(void 0, (() => {
          this.host.resize(this.id, kD, TD)
        })), this.changed())
      }
      drawAt(DD) {
        this.drawScale = DD, null !== this.shownAt && this.resize(...this.shownAt)
      }
      setMob(DD, ED, aD, cD) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.XDD(this.id, DD, ED, aD, cD))))
      }
      setPet(DD, ED, aD, cD) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.iDD(this.id, DD, ED, aD, cD))))
      }
      setPlayer(DD, ED, aD) {
        return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.BDD(this.id, DD, ED, aD))))
      }
      setCompanions(DD) {
        var ED;
        let {
          pet: aD,
          aura: cD
        } = DD;
        if (this.closed) return;
        const mD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.model) && void 0 !== ED ? ED : -1,
          kD = new Float64Array(aD ? [aD.scale, ...aD.offset, aD.yawOffset, aD.bobAmplitude, aD.bobHz] : []),
          TD = new Float64Array(cD ? [...cD.offset, ...cD.half] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var DD, ED;
          this.host.qDD(this.id, mD, kD, null !== (DD = null === aD || void 0 === aD ? void 0 : aD.flyClip) && void 0 !== DD ? DD : "", null !== (ED = null === cD || void 0 === cD ? void 0 : cD.opts) && void 0 !== ED ? ED : "", TD)
        }))
      }
      setScene(DD) {
        if (this.closed) return;
        const ED = new Float64Array(DD ? [DD.scale, ...DD.offset, DD.yawOffset] : []);
        this.changed(), this.page.hostCall(void 0, (() => {
          var aD;
          this.host.zDD(this.id, null !== (aD = null === DD || void 0 === DD ? void 0 : DD.model) && void 0 !== aD ? aD : -1, ED)
        }))
      }
      turn(DD) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.turn(this.id, DD)
        })))
      }
      setNametag(DD, ED, aD) {
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.oDD(this.id, DD, ED, aD)
        })))
      }
      setFigure(DD, ED, aD, cD) {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.JDD(this.id, DD, ED, aD, cD))))
      }
      replay() {
        return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.replay(this.id))))
      }
      get orbit() {
        if (this.closed) return null;
        const DD = this.page.hostCall(null, (() => this.host.orbit(this.id)));
        return null === DD || DD.length < 3 ? null : {
          alpha: DD[0],
          beta: DD[1],
          radius: DD[2]
        }
      }
      setOrbit(DD) {
        let {
          alpha: ED,
          beta: aD,
          radius: cD
        } = DD;
        this.closed || (this.changed(), this.page.hostCall(void 0, (() => {
          this.host.LDD(this.id, ED, aD, cD)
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
      setParked(DD) {
        this.closed || DD === this.parked || (this.parked = DD, DD ? (this.resolveShown(), this.isSettled || this.startRestage()) : (this.endRestage(), this.stirIfStill(), this.page.wake()))
      }
      setStill(DD) {
        this.closed || DD === this.still || (this.still = DD, DD || this.page.wake())
      }
      stirIfStill() {
        this.still && !this.closed && (this.quiet = 0, this.shownWhole = !1, this.unshownMs = 0, this.page.wake())
      }
      untilSettled() {
        return this.closed || this.page.isStopped ? Promise.resolve() : (this.stirIfStill(), this.quiet = 0, new Promise((DD => {
          this.settled.push(DD)
        })))
      }
      untilShown() {
        return this.closed || this.page.isStopped || this.parked || this.holdsPicture ? Promise.resolve() : new Promise((DD => {
          this.shownWaits.push(DD), this.page.wake()
        }))
      }
      get lastShown() {
        if (!this.holdsPicture) return null;
        const DD = this.models.lacksModel || this.page.modelsUnavailable && this.models.asking > 0;
        return !this.shownWhole || this.images.lacksImage || DD ? "capped" : "whole"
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
        this.changed(), this.quiet = 0, this.models.refresh(), (0, BD.g)(this.images)
      }
      changed() {
        this.shownWhole = !1, this.unshownMs = 0, this.restageIfParked(), this.stirIfStill()
      }
      restageIfParked() {
        this.parked && !this.closed && (this.quiet = 0, this.startRestage())
      }
      startRestage() {
        this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, KD.l)(), this.page.wake()
      }
      endRestage() {
        var DD;
        this.restaging = !1, null === (DD = this.restageHold) || void 0 === DD || DD.call(this), this.restageHold = null
      }
      feed() {
        this.models.drain(this.write);
        for (const [DD, ED] of this.outcomes) {
          const aD = ED === TE ? [] : [ED === vE ? DD : (DD | HD.d) >>> 0];
          this.models.taken(DD, aD)
        }
        this.outcomes.length = 0, this.images.drain(this.write)
      }
      collect(DD) {
        let ED = !1;
        if (DD) {
          const DD = this.host.hDD(this.id);
          for (const ED of DD) this.models.request(ED);
          const aD = this.host.lDD(this.id);
          aD.length > 0 && this.images.onEvent(aD), ED = DD.length > 0 || aD.length > 0
        }
        this.changedSinceFrame = !1;
        const aD = ED || this.loading;
        this.quiet = aD ? 0 : this.quiet + 1;
        const cD = performance.now(),
          mD = null === this.collectedAt ? 0 : Math.min(Math.max(cD - this.collectedAt, 0), 100);
        if (this.collectedAt = cD, aD) this.shownWhole = !1, this.unshownMs = 0, this.loadUnseen = !0;
        else if (this.page.lastFrameShown && this.loadUnseen) this.loadUnseen = !1;
        else if (this.page.lastFrameShown) {
          var kD;
          this.shownWhole = !0, this.unshownMs = 0, null === (kD = this.debugWatch) || void 0 === kD || kD.shown(cD)
        } else {
          var TD;
          if (this.shownWhole = !1, this.page.lastFrameDrew)
            if (this.unshownMs += mD, this.unshownMs >= 1e4) null === (TD = this.debugWatch) || void 0 === TD || TD.held(cD)
        }
        this.quiet >= 3 ? (this.endRestage(), this.resolveSettled(), this.holdsPicture && this.resolveShown()) : this.restaging && performance.now() - this.restageStart > 1e4 && this.endRestage()
      }
      close() {
        this.closed || (this.closed = !0, this.endRestage(), this.page.closePreview(this), this.resolveSettled(), this.resolveShown())
      }
      abandon() {
        this.models.stop(), this.endRestage(), this.resolveSettled(), this.resolveShown()
      }
      dispose(DD) {
        var ED;
        this.page.hostCall(void 0, (() => {
          const ED = this.host.close(this.id);
          ED.length > 0 && this.images.onEvent(ED), this.page.isBroken || DD.RY(this.id)
        })), this.images.dispose(), this.models.stop(), this.canvas.remove(), null === (ED = this.debugWatch) || void 0 === ED || ED.close()
      }
      resolveSettled() {
        this.settled = jE(this.settled)
      }
      resolveShown() {
        this.shownWaits = jE(this.shownWaits)
      }
    }

    function jE(DD) {
      for (const ED of DD) ED();
      return []
    }
    class VE {
      constructor(DD) {
        this.deps = DD, this.module = null, this.host = null, this.opening = null, this.pageCanvas = null, this.samples = 1, this.binding = null, this.sessionEnds = 0, this.lastEndReturned = !0, this.previews = new Map, this.lastFrameDrew = !0, this.lastFrameShown = !0, this.nextId = 1, this.frameId = null, this.expireTimer = null, this.stopped = !1, this.refused = !1, this.stopCause = null, this.noHostWhy = OD, this.loggedErrors = new Set, this.modelsListener = {
          onUnavailable: DD => {
            this.modelsFailed(DD)
          },
          onWorkerLost: DD => {
            this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${gD} a model worker was lost: ${DD}`))
          },
          onModuleRetry: () => {}
        }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackCall = null, this.idleListeners = new Set, this.yC = {
          setShaderPack: (DD, ED, aD, cD, mD) => this.takeShaderPack((kD => kD.kDD(DD, ED, aD, cD, mD))),
          setShaderPackPreset: (DD, ED) => this.takeShaderPack((aD => aD.hK(DD, ED)))
        }, this.frame = DD => {
          this.frameId = null;
          const ED = this.host;
          if (!(null === ED || 0 === this.previews.size || this.settleIfBroken() || this.stopped || this.allSkipFrames))
            if (this.deps.frameDue(DD)) try {
              this.drawFrame(ED, DD)
            } catch (aD) {
              this.stopIfBroken(aD) || this.stop(`their frame threw: ${(0,hD.g)(aD)}`), console.warn(`${gD} the previews stopped: their frame threw`, aD)
            } else this.startFrames()
        }, DD.pack.onChange((() => {
          this.packChanged()
        })), DD.game.onGameChange((() => {
          this.tellInGame(), this.stirStill()
        })), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "visible" === document.visibilityState && this.stirStill()
        }))
      }
      stirStill() {
        for (const DD of this.previews.values()) DD.stirIfStill()
      }
      packChanged() {
        if (!this.stopped)
          for (const DD of this.previews.values()) DD.packChanged()
      }
      dpr() {
        return this.deps.dpr()
      }
      get sessionBound() {
        var DD, ED;
        return null !== (DD = null === (ED = this.host) || void 0 === ED ? void 0 : ED.attached()) && void 0 !== DD && DD
      }
      get Vy() {
        return null !== this.frameId
      }
      get open() {
        return this.previews.size
      }
      get frameCostMs() {
        return 0 === this.costs.length ? 0 : this.costs.reduce(((DD, ED) => DD + ED), 0) / this.costs.length
      }
      async bindSession(DD, ED, aD) {
        const cD = this.binding,
          mD = this.sessionEnds;
        try {
          const kD = this.hostOf(DD);
          if (!kD.KDD()) {
            const ED = (0, iD.f)().sampleCount,
              TD = await aD(ED);
            if (this.sessionEnds !== mD) return this.keepRendererOfEndedSession(DD, kD, TD, ED, cD), ED;
            if (!kD.cDD(TD)) throw new Error("the page has a renderer already");
            (0, RD.r)(performance.now()), this.samples = ED, (0, pD.e)(ED), (0, fD.g)((0, PD.A)(DD))
          }
          if (!kD.attach(ED)) throw new Error("the page's renderer is lent to another session");
          return this.samples
        } finally {
          this.binding === cD && this.endBinding()
        }
      }
      keepRendererOfEndedSession(DD, ED, aD, cD, mD) {
        if (!this.lastEndReturned || null !== this.binding && this.binding !== mD) try {
          aD.free()
        } catch (kD) {
          console.warn(`${gD} an ended session's renderer didn't free`, kD)
        } else ED.cDD(aD) && ((0, RD.r)(performance.now()), this.samples = cD, (0, pD.e)(cD), (0, fD.g)(this.registryOf(DD)))
      }
      async beginSession() {
        var DD;
        let ED = () => {};
        const aD = new Promise((DD => {
          ED = DD
        }));
        this.binding = {
          done: aD,
          release: ED
        }, await (null === (DD = this.opening) || void 0 === DD ? void 0 : DD.catch((() => null)));
        const cD = this.pageCanvas;
        return this.pageCanvas = null, cD
      }
      endSession(DD) {
        var ED, aD;
        if (this.stirStill(), this.sessionEnds++, this.lastEndReturned = DD, this.endBinding(), DD) {
          try {
            var cD;
            null === (cD = this.host) || void 0 === cD || cD.detach()
          } catch (mD) {
            return void console.warn(`${gD} the session's core kept the page's renderer`, mD)
          }!0 === (null === (ED = this.host) || void 0 === ED ? void 0 : ED.attached()) && console.warn(`${gD} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (aD = this.host) || void 0 === aD ? void 0 : aD.KDD()) && (0, fD.g)(this.registryOf(this.module))
        }
      }
      canDropInstance() {
        return 0 === this.previews.size && null === this.binding && null === this.opening && !this.stopped
      }
      onIdle(DD) {
        return this.idleListeners.add(DD), this.noteIdle(), () => {
          this.idleListeners.delete(DD)
        }
      }
      noteIdle() {
        if (0 === this.idleListeners.size || !this.canDropInstance() && !this.isStopped) return;
        const DD = [...this.idleListeners];
        this.idleListeners.clear();
        for (const aD of DD) try {
          aD()
        } catch (ED) {
          console.warn(`${gD} a wait for the previews to close threw`, ED)
        }
      }
      dropInstance() {
        if (!this.canDropInstance() || this.sessionBound) return !1;
        const DD = this.host;
        this.host = null, this.module = null, this.moduleLoad = null, this.animations = null, this.pageCanvas = null, null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), (0, fD.g)(null);
        try {
          null === DD || void 0 === DD || DD.free()
        } catch (ED) {
          console.warn(`${gD} the previews' host didn't free as the core recycled`, ED)
        }
        return !0
      }
      endBinding() {
        var DD;
        null === (DD = this.binding) || void 0 === DD || DD.release(), this.binding = null, this.noteIdle()
      }
      async openPreview(DD, ED, aD, cD) {
        const mD = await this.renderingHost(),
          kD = this.module;
        if (null === mD || null === kD) throw new Error(`this page can't draw previews: ${this.noHostWhy}`);
        if (this.animations ??= this.loadAnimations(mD), this.deps.pack.wanted(), this.isStopped) throw new Error(`the previews stopped: ${this.whyStopped}`);
        this.guarded((() => {
          this.deps.provideBuiltInAnimationPack(kD)
        }));
        const TD = this.nextId++,
          vD = this.deps.createCanvas(),
          [nD, sD] = (0, UD.h)(ED, aD, this.deps.dpr(), cD);
        vD.width = nD, vD.height = sD;
        const ID = !!(0, yD.n)("preview") && ((0, SD.i)().previewNotes = "1", !0);
        if (!this.guarded((() => (kD.bY(TD, vD), mD.open(TD, nD, sD, DD))))) throw this.hostCall(void 0, (() => {
          kD.RY(TD)
        })), new Error("the page's renderer is lent to a session that is running");
        this.restartModelsIfFailed();
        const uD = new FE(this, mD, TD, vD, [nD, sD], this.deps);
        return ID && (uD.debugWatch = function(DD, ED, aD, cD, mD) {
          return mD.catch((() => null)).then((mD => {
            (0, yD.k)("preview", function(DD, ED, aD, cD, mD) {
              const kD = null === mD ? "unknown" : function(DD) {
                  return !0 === DD ? "on" : !1 === DD ? "off" : "default"
                }(mD.lifeformFold),
                TD = null === mD ? "unknown" : !0 === mD.iosWebKit15 ? "yes" : "no";
              return `open ${DD} framing ${ED} ${aD[0]}x${aD[1]} backend ${null!==cD&&void 0!==cD?cD:"none"} lifeformFold ${kD} iosWebKit15 ${TD}`
            }(DD, ED, aD, cD, mD))
          })), new VD(DD, performance.now())
        }(TD, DD, [nD, sD], (0, RD.E)(), this.deps.openExtras())), this.previews.set(TD, uD), this.startFrames(), uD
      }
      prefetch(DD) {
        if (this.prefetched || !this.mayPrefetch) return;
        this.prefetched = !0;
        (null === this.module ? this.loadModule(DD) : Promise.resolve(this.module)).then((async ED => {
          null !== ED && (await (null === DD || void 0 === DD ? void 0 : DD("preview workers and files")), this.mayPrefetch && (this.startModels(), this.fetchAnimationTable().catch((() => {})), this.prefetchPlayerFiles()))
        }), (() => {}))
      }
      modelFile(DD) {
        return this.prefetchedOr(DD, this.deps.fetchModel)
      }
      imageFile(DD) {
        return this.prefetchedOr(DD, cD.E)
      }
      prefetchedOr(DD, ED) {
        const aD = this.prefetchedFiles.get(DD);
        return void 0 === aD ? ED(DD) : aD.catch((() => ED(DD)))
      }
      async prefetchPlayerFiles() {
        const DD = this.deps.playerFile().then((DD => this.deps.files.url(DD))),
          ED = await Promise.all([DD, this.deps.images.lifeformAtlasUrl(BD.c)]).catch((() => null));
        if (null === ED) return;
        const [aD, cD] = ED, mD = (DD, ED) => {
          if (null === DD) return;
          const aD = ED(DD);
          this.prefetchedFiles.set(DD, aD), aD.catch((() => {
            this.prefetchedFiles.delete(DD)
          }))
        };
        mD(aD, (DD => this.modelFile(DD))), mD(cD, (DD => this.imageFile(DD)))
      }
      loadModule(DD) {
        return this.moduleLoad ??= this.deps.loadModule(DD).then((DD => (null === DD && (this.moduleLoad = null), DD)), (DD => {
          throw this.moduleLoad = null, DD
        })), this.moduleLoad
      }
      fetchAnimationTable() {
        return this.animationTable ??= this.deps.fetchAnimations().catch((DD => {
          throw this.animationTable = null, DD
        })), this.animationTable
      }
      get modelsUnavailable() {
        return this.unavailable
      }
      startModels() {
        this.models ??= this.deps.startModels(this.modelsListener).catch((DD => (this.modelsFailed(DD), () => new Promise((() => {})))))
      }
      buildModel(DD, ED) {
        return this.startModels(), this.models.then((aD => aD(DD, ED))).then((DD => this.unavailable ? new Promise((() => {})) : DD))
      }
      restartModelsIfFailed() {
        const DD = [...this.previews.values()].some((DD => !DD.idleParked));
        !this.unavailable || this.modelsRestarted || DD || (this.modelsRestarted = !0, this.models = null, this.unavailable = !1, this.startModels())
      }
      modelsFailed(DD) {
        this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${gD} the model workers didn't start: models won't draw in the previews`, DD))
      }
      called(DD) {
        return 0 !== DD && this.logError(DD, 0), DD
      }
      closePreview(DD) {
        this.previews.delete(DD.id), null !== this.module && DD.dispose(this.module), 0 === this.previews.size && null !== this.frameId && (this.deps.cancelFrame(this.frameId), this.frameId = null), this.expireClosedLater(), this.noteIdle()
      }
      expireClosedLater() {
        null !== this.expireTimer && (clearTimeout(this.expireTimer), this.expireTimer = null);
        const DD = this.host;
        if (null === DD || this.stopped) return;
        let ED;
        try {
          ED = this.guarded((() => DD.MDD(this.deps.now())))
        } catch {
          return
        }
        ED >= 0 && (this.expireTimer = setTimeout((() => {
          this.expireTimer = null, this.expireClosedLater()
        }), Math.ceil(ED) + 1))
      }
      hostOf(DD) {
        if (null !== this.module && this.module !== DD) throw new Error("a second renderer module on one page");
        return this.module = DD, null === this.host && (this.host = this.guarded((() => new DD.TY)), this.tellInGame(), this.handOverShaderPack()), this.host
      }
      tellInGame() {
        const {
          host: DD
        } = this;
        null !== DD && this.outsideCall("the game's start or end", (() => {
          DD.RDD(this.deps.game.inGame())
        }))
      }
      takeShaderPack(DD) {
        return this.shaderPackCall = DD, this.handOverShaderPack(), !0
      }
      handOverShaderPack() {
        const {
          host: DD,
          shaderPackCall: ED
        } = this;
        null !== DD && null !== ED && (this.outsideCall("the shader pack's hand-over", (() => {
          ED(DD) || console.warn(`${gD} the host refused the shader pack: previews draw without it at home`)
        })), this.stirStill())
      }
      outsideCall(DD, ED) {
        try {
          this.hostCall(void 0, ED)
        } catch (aD) {
          this.stop(`${DD} threw: ${(0,hD.g)(aD)}`), console.warn(`${gD} the previews stopped: ${DD} threw`, aD)
        }
      }
      async loadAnimations(DD) {
        const ED = (0, mD.moduleBuild)(null),
          aD = this.module;
        try {
          ED.wasm = null === aD ? ED.wasm : this.hostCall(ED.wasm, (() => aD.sS()))
        } catch {}
        let cD, kD;
        try {
          cD = await this.fetchAnimationTable()
        } catch (TD) {
          return void this.deps.onAnimationsFailed({
            stage: "fetch",
            error: TD
          }, ED)
        }
        if (!this.settleIfBroken()) {
          try {
            kD = DD.rDD(cD)
          } catch (TD) {
            if (this.stopIfBroken(TD)) return;
            return void this.deps.onAnimationsFailed({
              stage: "decode",
              error: TD
            }, ED)
          }
          kD || this.deps.onAnimationsFailed({
            stage: "decode",
            error: null
          }, ED)
        }
      }
      async renderingHost() {
        var DD;
        if (null !== this.binding && await this.binding.done, this.settleIfBroken()) return this.noHostWhy = null !== (DD = this.whyStopped) && void 0 !== DD ? DD : ZD, null;
        const ED = this.host;
        return null !== ED && this.guarded((() => ED.KDD())) ? ED : (this.opening ??= this.openAtHome().finally((() => {
          this.opening = null, this.noteIdle()
        })), this.opening)
      }
      async openAtHome() {
        var DD;
        const ED = null !== (DD = this.module) && void 0 !== DD ? DD : await this.loadModule();
        if (null === ED) return this.noHostWhy = SE, null;
        const aD = this.hostOf(ED),
          cD = () => this.guarded((() => aD.KDD()));
        if (cD()) return aD;
        const mD = (0, RD.F)();
        if (null !== mD || (0, RD.c)()) return this.noHostWhy = null !== mD ? `its renderer was lost at home: ${mD.why}` : "it is reloading", null;
        const kD = this.deps.createCanvas();
        kD.width = 1, kD.height = 1, this.deps.onPageCanvas(kD);
        const TD = await this.deps.openExtras();
        var vD;
        if (this.settleIfBroken()) return this.noHostWhy = null !== (vD = this.whyStopped) && void 0 !== vD ? vD : ZD, null;
        const nD = (0, iD.f)().sampleCount;
        let sD;
        try {
          sD = await (0, PD.M)(ED, "previewRenderer", kD, nD, lD.b, TD)
        } catch (ID) {
          throw (0, PD.K)(ID) ? await this.deps.onRenderFailed("start_failed", ID) : ID instanceof qD.b && this.stopForTrap(ID), ID
        }
        return this.guarded((() => aD.cDD(sD))) ? ((0, RD.r)(performance.now()), this.samples = nD, (0, pD.e)(nD), this.pageCanvas = kD, (0, fD.g)(this.registryOf(ED)), aD) : cD() ? aD : (this.noHostWhy = "its host refused the renderer it opened", null)
      }
      wake() {
        this.startFrames()
      }
      get allSkipFrames() {
        for (const DD of this.previews.values())
          if (!DD.skipsFrames) return !1;
        return !0
      }
      startFrames() {
        null !== this.frameId || this.isStopped || (this.frameId = this.deps.requestFrame(this.frame))
      }
      drawFrame(DD, ED) {
        for (const vD of this.previews.values()) vD.feed();
        if (this.stopped) return;
        this.module.pY(this.deps.heldLow()), zD.c.beforeFrame(this.module, ED, "home");
        const aD = this.deps.now(),
          cD = DD.frame(ED);
        (0, tD.b)(this.module);
        const mD = this.deps.now() - aD + DD.wDD();
        this.costs.push(mD), this.costs.length > 120 && this.costs.shift();
        const kD = 0 !== (256 & cD),
          TD = 255 & cD;
        this.lastFrameDrew = 0 !== (512 & cD), this.lastFrameShown = this.lastFrameDrew && 0 === (1024 & cD);
        for (const vD of this.previews.values()) {
          if (this.stopped) return;
          vD.collect(kD)
        }
        if (!this.stopped) {
          if (0 !== (512 & cD) && this.deps.onDrew(mD), kD) {
            const ED = DD.fDD();
            for (let DD = 0; DD + 1 < ED.length; DD += 2) ED[DD] === AD.Z.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(ED[DD], ED[DD + 1])
          }
          if (TD === cE) {
            const ED = DD.GDD(),
              aD = ED[2] === AD.td.PIPELINE_FAILED ? "pipeline_failed" : "lost";
            return this.stop(`the renderer asked for a reload (${aD})`), void this.deps.onRenderFailed(aD, void 0, ED[1], ED[2] === AD.td.RESTORE_LOST)
          }
          if (TD === mE) return this.stop(`renderer error ${DD.PDD()} (detail ${DD.NDD()})`), void this.deps.onFatal(DD.PDD(), DD.NDD());
          if (TD === kE) return this.stop("the page's renderer went with its session"), void console.warn(`${gD} the previews stopped: the page's renderer went with its session`);
          (0, eD.c)(ED), this.startFrames()
        }
      }
      get isStopped() {
        return this.stopped || this.isTrapped
      }
      get whyStopped() {
        return null !== this.stopCause ? this.stopCause : this.isTrapped ? ZD : null
      }
      get mayPrefetch() {
        return !this.isStopped && !(0, RD.c)() && null === (0, RD.F)()
      }
      get isTrapped() {
        return null !== this.module && ((0, qD.h)(this.module) || "failed" === (0, ID.x)())
      }
      get isBroken() {
        return this.refused || this.isTrapped
      }
      hostCall(DD, ED) {
        if (this.settleIfBroken()) return DD;
        try {
          return ED()
        } catch (aD) {
          if (this.stopIfBroken(aD)) return DD;
          throw aD
        }
      }
      guarded(DD) {
        if (this.settleIfBroken()) throw new Error(`the previews stopped: ${this.whyStopped}`);
        try {
          return DD()
        } catch (ED) {
          throw this.stopIfBroken(ED), ED
        }
      }
      registryOf(DD) {
        return {
          VY: (ED, aD) => {
            this.hostCall(void 0, (() => {
              DD.VY(ED, aD)
            }))
          },
          JY: ED => {
            this.hostCall(void 0, (() => {
              DD.JY(ED)
            }))
          },
          ...void 0 === DD.rY ? {} : {
            rY: (ED, aD) => {
              this.hostCall(void 0, (() => {
                var cD;
                null === (cD = DD.rY) || void 0 === cD || cD.call(DD, ED, aD)
              }))
            }
          },
          ...void 0 === DD.FY ? {} : {
            FY: ED => {
              this.hostCall(void 0, (() => {
                var aD;
                null === (aD = DD.FY) || void 0 === aD || aD.call(DD, ED)
              }))
            }
          },
          ...void 0 === DD.gDD ? {} : {
            gDD: (ED, aD, cD, mD) => {
              this.hostCall(void 0, (() => {
                var kD;
                null === (kD = DD.gDD) || void 0 === kD || kD.call(DD, ED, aD, cD, mD)
              }))
            }
          },
          ...void 0 === DD.pDD ? {} : {
            pDD: (ED, aD, cD, mD) => {
              this.hostCall(void 0, (() => {
                var kD;
                null === (kD = DD.pDD) || void 0 === kD || kD.call(DD, ED, aD, cD, mD)
              }))
            }
          }
        }
      }
      settleIfBroken() {
        return !!this.isBroken && (this.stopped || (this.stop(ZD), (0, fD.g)(null)), !0)
      }
      stopIfBroken(DD) {
        return (0, PD.J)(DD) ? (this.refused = !0, this.stop(`WebKit refused their WebGPU call: ${(0,hD.g)(DD)}`), (0, fD.g)(null), this.deps.onRenderFailed("frames_refused", DD), !0) : !(null === this.module || !(0, qD.l)(this.module, DD)) && (this.stopForTrap(DD), !0)
      }
      stopForTrap(DD) {
        this.stop(`their module trapped: ${(0,hD.g)(DD)}`), (0, fD.g)(null), (0, YD.e)("previews", DD)
      }
      stop(DD) {
        this.stopped = !0, this.stopCause ??= DD;
        for (const ED of this.previews.values()) ED.abandon();
        this.noteIdle()
      }
      logError(DD, ED) {
        const aD = `${DD}:${ED}`;
        this.loggedErrors.has(aD) || (this.loggedErrors.add(aD), console.warn(`${gD} error ${DD} (detail ${ED})`))
      }
    }
    let eE = null;

    function bE() {
      return eE ??= new VE(function() {
        const DD = (0, QD.r)(uD.clientSideServerUrls.staticUrl, {
          packUrl: DD => {
            var ED, aD;
            return null !== (ED = null === (aD = BD.e.current) || void 0 === aD ? void 0 : aD.modelUrl(DD)) && void 0 !== ED ? ED : null
          }
        });
        return {
          loadModule: CE,
          startModels: async DD => {
            const {
              pageModelPool: ED
            } = await aD.e(61).then((() => aD(56381))), {
              pool: cD
            } = ED(DD);
            return (DD, ED) => cD.build(DD, ED)
          },
          fetchAnimations: async () => (0, mD.gunzipped)(await (0, cD.E)(IE())),
          playerFile: async () => (await (0, QD.n)()).PLAYER_FILE,
          onAnimationsFailed: (DD, ED) => {
            (0, mD.reportDataLoadFailureLater)("previewAnimations", IE(), DD, ED)
          },
          provideBuiltInAnimationPack: DD => {
            nD().provide(DD)
          },
          openExtras: RD.D,
          files: DD,
          images: (0, BD.k)((0, GD.i)(DD.url), (() => BD.e.current)),
          pack: BD.e,
          game: JD.b,
          fetchModel: DD => (0, QD.i)(DD),
          createCanvas: () => document.createElement("canvas"),
          dpr: () => window.devicePixelRatio,
          now: () => performance.now(),
          requestFrame: DD => requestAnimationFrame(DD),
          cancelFrame: DD => {
            cancelAnimationFrame(DD)
          },
          onRenderFailed: uE,
          onFatal: (DD, ED) => {
            console.error(`${gD} the previews stopped: renderer error ${DD} (detail ${ED})`)
          },
          onPageCanvas: DD => {
            xD.c.watch(DD, RD.E)
          },
          onDeviceLost: () => {
            if ((0, RD.E)() === LD.b.webgpu) {
              const DD = (0, ND.f)((0, ID.M)() ? (0, PD.kb)((0, ID.y)()) : null);
              xD.c.lost(LD.b.webgpu, null === DD || void 0 === DD ? void 0 : DD.message, null === DD || void 0 === DD ? void 0 : DD.reason), wD.J.lost(), zD.c.lost((0, ID.M)() ? (0, ID.y)() : null)
            }
          },
          onDrew: DD => {
            wD.J.drew(), xD.c.drew(), (0, KD.o)(DD)
          },
          frameDue: KD.t,
          heldLow: KD.p
        }
      }()), eE
    }
    var WE = aD(421),
      wE = aD(3814),
      ME = aD(42930);
    const AE = {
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
      PE = "[bloxd-previews]";

    function NE(DD, ED) {
      const {
        canvas: aD
      } = ED;
      aD.style.width = "100%", aD.style.height = "100%", aD.style.display = "block", DD.appendChild(aD)
    }

    function GE(DD) {
      const ED = DD.getBoundingClientRect();
      return [ED.width, ED.height]
    }
    const tE = new WeakSet;

    function KE(DD) {
      const ED = (0, ME.h)(DD),
        aD = null === ED ? -1 : QE(ED);
      return -1 !== aD ? aD : (tE.has(DD) || (tE.add(DD), console.warn(`${PE} an animation the previews' table lacks: the mob idles instead`)), -1)
    }

    function HE(DD) {
      return null === DD ? -1 : QE(DD)
    }

    function QE(DD) {
      var ED;
      return null !== (ED = AE[DD]) && void 0 !== ED ? ED : -1
    }
    var rE = aD(55495),
      qE = aD(40138),
      BE = aD(46168);
    const JE = function(DD, ED) {
        const aD = BE.COSMETIC_MODEL_KEYS.get(DD);
        if (void 0 === aD) return console.warn(`[bloxd-previews] scene model ${DD} isn't a Player attachment model`), null;
        return {
          model: aD,
          scale: 1,
          offset: [0, 0, 0],
          yawOffset: ED
        }
      }("preview_scene", wE.k),
      RE = {
        min: 32,
        max: {
          alpha: wE.h.yaw,
          beta: wE.h.pitch,
          radius: wE.h.radius
        }.radius
      };
    class XE {
      constructor() {
        this.pet = null, this.aura = null, this.companions = {
          pet: null,
          aura: null
        }
      }
      of(DD, ED) {
        const aD = void 0 === DD ? null : (0, qE.g)(DD),
          cD = void 0 === ED ? null : (0, qE.f)(ED);
        return aD === this.pet && cD === this.aura || (this.pet = aD, this.aura = cD, this.companions = {
          pet: aD && oE(aD),
          aura: cD && LE(cD)
        }), this.companions
      }
    }

    function oE(DD) {
      var ED;
      const aD = BE.COSMETIC_MODEL_KEYS.get(DD.model);
      if (void 0 === aD) return console.warn(`[bloxd-previews] pet model ${DD.model} isn't a Player attachment model`), null;
      const {
        scale: cD,
        followOffset: mD,
        yawOffset: kD,
        bobAmplitude: TD,
        bobHz: vD,
        clips: nD
      } = DD;
      return {
        model: aD,
        scale: cD,
        offset: mD,
        yawOffset: kD,
        bobAmplitude: TD,
        bobHz: vD,
        flyClip: null !== (ED = null === nD || void 0 === nD ? void 0 : nD.fly) && void 0 !== ED ? ED : null
      }
    }

    function LE(DD) {
      const {
        opts: ED,
        half: aD
      } = (0, rE.d)(DD);
      return {
        opts: JSON.stringify(ED),
        offset: DD.offset,
        half: aD
      }
    }
    var xE = aD(6344),
      iE = aD(42456);

    function zE(DD, ED, aD) {
      return new Promise((cD => {
        const mD = setTimeout((() => {
            kD(), cD(null)
          }), aD),
          kD = ED((() => {
            clearTimeout(mD);
            const ED = DD();
            cD(null === ED ? null : function(DD) {
              if (0 === DD.width || 0 === DD.height) return null;
              const ED = document.createElement("canvas");
              ED.width = DD.width, ED.height = DD.height;
              const aD = ED.getContext("2d");
              return aD ? (aD.drawImage(DD, 0, 0), ED) : null
            }(ED))
          }))
      }))
    }
    var fE = aD(6974);
    const lE = {
      aimed: .533 / 1.15 * 1.1,
      ready: .16 / .85 * 1.1
    };
    class hE {
      constructor(DD, ED, aD, cD, mD) {
        this.onDrawn = mD, this.preview = null, this.closed = !1, this.figure = null, this.emote = null, this.shown = !1, this.order = "", this.span = {
          left: 0,
          width: 0
        }, this.lineup = [0, 0], this.given = null, this.givenEmote = null, this.loaded = !1, DD(aD.width, cD[1], cD).then((DD => {
          if (this.closed) return void DD.close();
          NE(ED, DD);
          const {
            style: aD
          } = DD.canvas;
          aD.position = "absolute", aD.top = "0", aD.visibility = "hidden", this.preview = DD, this.apply()
        })).catch((DD => {
          console.error(`${PE} couldn't open a lineup figure`, DD)
        }))
      }
      isDrawn(DD) {
        return this.loaded && this.given === DD
      }
      update(DD, ED, aD, cD, mD, kD) {
        this.figure = DD, this.emote = ED, this.shown = aD, this.order = cD, this.span = mD, this.lineup = kD, this.apply()
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.preview) || void 0 === DD || DD.close(), this.preview = null
      }
      apply() {
        var DD;
        const {
          preview: ED,
          figure: aD,
          lineup: cD
        } = this;
        if (null === ED || null === aD) return;
        this.given !== aD ? (this.given = aD, this.loaded = !1, this.setFigure(ED, aD), ED.untilSettled().then((() => {
          this.given !== aD || this.closed || ED.isStopped || (this.loaded = !0, this.apply(), this.onDrawn())
        }))) : this.givenEmote !== this.emote && this.setFigure(ED, aD);
        const {
          left: mD,
          width: kD
        } = this.span;
        ED.resize(kD, cD[1], cD);
        const {
          style: TD
        } = ED.canvas;
        TD.top = -(null !== (DD = aD.lift) && void 0 !== DD ? DD : 0) * cD[1] + "px", TD.left = `${mD}px`, TD.width = `${kD}px`, TD.zIndex = this.order, TD.visibility = this.shown && this.loaded ? "visible" : "hidden"
      }
      setFigure(DD, ED) {
        var aD;
        this.givenEmote = this.emote;
        const cD = null === ED.hG ? 0 : null !== (aD = (0, fE.d)(ED.hG)) && void 0 !== aD ? aD : 0,
          mD = null === this.emote ? KE(ED.animation) : HE(this.emote);
        DD.setFigure(function(DD) {
          return JSON.stringify(Object.fromEntries(DD.cosmetics))
        }(ED), cD, mD, ED.size)
      }
    }
    class YE {
      constructor(DD, ED) {
        this.open = ED, this.layer = void 0, this.figures = [], this.view = {
          figures: [],
          shown: []
        }, this.drawnView = null, this.size = void 0, this.size = GE(DD), this.layer = document.createElement("div");
        const {
          style: aD
        } = this.layer;
        aD.position = "relative", aD.isolation = "isolate", aD.overflow = "hidden", aD.width = "100%", aD.height = "100%", aD.pointerEvents = "none", DD.appendChild(this.layer)
      }
      show(DD) {
        this.view = DD, this.place()
      }
      resize(DD, ED) {
        this.size = [DD, ED], this.place()
      }
      close() {
        for (const DD of this.figures) DD.close();
        this.figures = [], this.layer.remove()
      }
      place() {
        const {
          figures: DD,
          shown: ED,
          emotes: aD
        } = this.view;
        for (const mD of this.figures.splice(DD.length)) mD.close();
        const {
          size: cD
        } = this;
        DD.forEach(((mD, kD) => {
          var TD, vD;
          const nD = function(DD, ED, aD, cD) {
            let [mD, kD] = cD;
            const TD = (DD + .5) * mD / ED,
              vD = Math.min(Math.max(mD / ED, 2 * aD * kD), 2 * Math.max(TD, mD - TD));
            return {
              left: TD - vD / 2,
              width: vD
            }
          }(kD, DD.length, function(DD) {
            let {
              animation: ED,
              size: aD
            } = DD;
            const {
              aimed: cD,
              ready: mD
            } = lE;
            return (KE(ED) === AE.gunAimed ? cD : mD) * aD
          }(mD), cD);
          this.figures[kD] ??= new hE(this.open, this.layer, nD, cD, (() => {
            this.checkDrawn()
          })), this.figures[kD].update(mD, null !== (TD = null === aD || void 0 === aD ? void 0 : aD[kD]) && void 0 !== TD ? TD : null, null !== (vD = ED[kD]) && void 0 !== vD && vD, function(DD, ED) {
            return String(Math.round(1e3 * DD) + ED)
          }(mD.size, kD), nD, cD)
        })), this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: DD
        } = this;
        var ED;
        DD.figures.every(((ED, aD) => !DD.shown[aD] || this.figures[aD].isDrawn(ED))) && this.drawnView !== DD && (this.drawnView = DD, null === (ED = DD.onDrawn) || void 0 === ED || ED.call(DD))
      }
    }
    const UE = new Uint32Array(5);

    function pE(DD) {
      return WE.k.indexOf(DD)
    }
    class gE {
      constructor(DD, ED) {
        this.preview = DD, this.showView = ED
      }
      show(DD) {
        this.showView(this.preview, DD)
      }
      resize(DD, ED) {
        this.preview.resize(DD, ED)
      }
      close() {
        this.preview.close()
      }
    }
    class ZE {
      constructor(DD) {
        this.preview = DD, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = UE, this.tunings = new XE, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.zoom = null, this.sceneShown = !1, this.detachControls = (0, xE.e)(DD, (() => {
          var DD;
          return this.sceneShown ? RE : null !== (DD = this.zoom) && void 0 !== DD ? DD : xE.c
        }), (() => this.sceneShown)), this.dev = {
          canvas: () => DD.canvas,
          captureFrame: ED => zE((() => DD.isClosed ? null : DD.canvas), KD.b, ED),
          isolateHead: () => {
            console.warn(`${PE} isolateHead: noa's character preview only`)
          },
          isolatePet: () => {
            console.warn(`${PE} isolatePet: noa's character preview only`)
          },
          fitOutfit: () => {
            console.warn(`${PE} fitOutfit: noa's character preview only`)
          },
          drawAt: ED => {
            DD.drawAt(ED)
          }
        }, this.apply(), this.ready = DD.untilSettled().then((() => {
          if (DD.isStopped) throw new Error(`${PE} the previews stopped before the character drew: ${DD.whyStopped}`);
          this.built = !0
        }))
      }
      isReady() {
        return this.built && !this.preview.isClosed
      }
      setCosmetic(DD, ED) {
        this.cosmetics[DD] = ED, this.apply()
      }
      setArmour(DD) {
        DD.length === this.armour.length && DD.every(((DD, ED) => DD === this.armour[ED])) || (this.armour = DD, this.apply())
      }
      showScene(DD) {
        DD !== this.sceneShown && (this.sceneShown = DD, this.preview.setScene(DD ? JE : null), DD && this.setOrbit(wE.h))
      }
      setParked(DD) {
        this.preview.setParked(DD)
      }
      setStill(DD) {
        this.preview.setStill(DD)
      }
      setNametag(DD) {
        var ED;
        if (this.nametag = DD, null === (ED = this.stopRasteringNametag) || void 0 === ED || ED.call(this), this.stopRasteringNametag = null, null === DD || void 0 === DD || !DD.name) return void this.preview.setNametag("", "null", "null");
        const aD = () => {
          this.preview.setNametag(DD.name, JSON.stringify(DD.nameColour), JSON.stringify(DD.ranks))
        };
        iE.i.untilLoadedFor(DD.name).then((() => {
          this.nametag !== DD || this.preview.isClosed || (aD(), this.stopRasteringNametag = (0, iE.h)(aD))
        }))
      }
      playEmote(DD) {
        null === DD || DD !== this.emote ? (this.emote = DD, this.apply()) : this.preview.replay()
      }
      untilDrawn(DD) {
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
      setOrbit(DD) {
        let {
          yaw: ED,
          pitch: aD,
          radius: cD
        } = DD;
        const mD = this.preview.orbit;
        null !== mD && this.preview.setOrbit({
          alpha: ED,
          beta: aD,
          radius: null !== cD && void 0 !== cD ? cD : mD.radius
        })
      }
      resetCamera() {
        this.zoom = null
      }
      setZoom(DD) {
        this.zoom = DD;
        const ED = this.preview.orbit;
        null !== DD && null !== ED && this.preview.setOrbit({
          ...ED,
          radius: DD.radius
        })
      }
      resize(DD, ED, aD) {
        this.preview.resize(DD, ED, void 0, aD)
      }
      close() {
        var DD;
        null === (DD = this.stopRasteringNametag) || void 0 === DD || DD.call(this), this.detachControls(), this.preview.close()
      }
      apply() {
        this.preview.setPlayer(JSON.stringify(this.cosmetics), this.armour, HE(this.emote));
        const DD = this.tunings.of(this.cosmetics.pet, this.cosmetics.aura);
        DD !== this.companions && (this.companions = DD, this.preview.setCompanions(DD))
      }
    }

    function OE(DD, ED) {
      let {
        mobType: aD,
        variation: cD,
        animation: mD
      } = ED;
      DD.setMob(pE(aD), null !== cD && void 0 !== cD ? cD : "", 1, KE(mD))
    }

    function dE(DD, ED) {
      let {
        mobType: aD,
        variation: cD,
        metaInfo: mD,
        tamed: kD
      } = ED;
      DD.setPet(pE(aD), cD, mD, kD)
    }
    const Da = {
      player: DE,
      store: EE,
      showcase: aE
    };
    class Ea {
      constructor(DD) {
        this.page = DD, this.client = "wasm"
      }
      async openMob(DD) {
        return new gE(await this.open(DD, dD), OE)
      }
      async openPet(DD) {
        return new gE(await this.open(DD, dD), dE)
      }
      openMobLineup(DD) {
        return new YE(DD, ((DD, ED, aD) => this.page.openPreview(dD, DD, ED, aD)))
      }
      async openCharacter(DD, ED) {
        return new ZE(await this.open(DD, Da[ED]))
      }
      async open(DD, ED) {
        const [aD, cD] = GE(DD), mD = await this.page.openPreview(ED, aD, cD);
        return NE(DD, mD), mD
      }
    }
  },
  55486: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/builtInAnimations.anim.0cd473c5d1ff60dcd3fd.gz"
  },
  55493: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/previewAnimations.dat.15a718fb487b3f25a295.gz"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
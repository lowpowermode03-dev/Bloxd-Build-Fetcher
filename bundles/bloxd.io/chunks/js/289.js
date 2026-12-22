export const id = 289;
export const ids = [289];
export const modules = {
  41602: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => RF,
      h: () => qF,
      j: () => fF
    });
    var EF = yF(41591),
      VF = yF(6440),
      UF = yF(41611),
      ZF = yF(6443);
    const pF = new(yF(41620).d)(new URL(yF.p + yF.u(43), yF.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var uF = yF(1059),
      HF = yF(104);
    const NF = 3e4,
      rF = 1e4;
    let AF = null,
      CF = !1,
      JF = 0;
    const GF = new Map;
    const eF = !1;

    function bF() {
      return !CF && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, HF.isWebKit)()
    }

    function vF(FF) {
      var LF;
      CF || console.warn(`[loading-character] pictures are taken on the page, as their worker ${FF}`), CF = !0, null === (LF = AF) || void 0 === LF || LF.then((FF => {
        FF.terminate()
      }), (() => {})), AF = null;
      for (const yF of GF.values()) yF("failed");
      GF.clear()
    }

    function QF() {
      return AF ??= (async () => {
        const FF = await async function() {
          return await pF.ready(), pF.start()
        }(), LF = new Promise(((LF, yF) => {
          FF.onmessage = yF => {
            var EF;
            let {
              data: VF
            } = yF;
            "started" !== VF.type ? "failed" !== VF.type ? (null === (EF = GF.get(VF.id)) || void 0 === EF || EF(VF.url), GF.delete(VF.id)) : vF(`failed a picture (${VF.message})`) : LF(FF)
          }, FF.onerror = FF => {
            FF.preventDefault();
            const LF = FF.message || "its script did not load or run";
            vF(`stopped (${LF})`), yF(new Error(LF))
          }
        }));
        return (0, uF.f)(LF, NF, `did not start in ${NF/1e3} s`).catch((LF => {
          throw FF.terminate(), LF
        }))
      })(), AF
    }
    const MF = 480,
      wF = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function aF(FF, LF) {
      try {
        performance.measure(FF, {
          start: LF,
          end: performance.now()
        })
      } catch {}
    }

    function RF(FF) {
      const LF = Math.min(FF.width, Math.round(FF.height * VF.d));
      return {
        canvas: FF,
        x: Math.round((FF.width - LF) / 2),
        width: LF,
        y: 0,
        height: FF.height
      }
    }

    function qF(FF, LF, yF, VF) {
      return new Promise((UF => {
        let pF = !1;
        const NF = VF => {
          (0, EF.b)((() => {
            if (!LF() || !FF.isConnected) return void UF();
            const EF = RF(FF),
              AF = gF(EF);
            if (null === AF) return void UF();
            if ("Ar" === yF.wanted(AF.height)) return yF.Ar(), void UF();
            const MF = (0, ZF.n)(),
              qF = () => {
                VF > 1 && LF() ? NF(VF - 1) : UF()
              },
              tF = FF => {
                const LF = performance.now();
                yF.taken(FF, AF.height, MF), aF(wF.keep, LF)
              },
              XF = performance.now(),
              kF = !pF && eF && bF() ? function(FF, LF) {
                const {
                  canvas: yF,
                  x: EF,
                  width: VF
                } = FF;
                try {
                  if ((0, HF.isBlink)()) {
                    const FF = {
                      resizeWidth: LF.width,
                      resizeHeight: LF.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(yF, EF, 0, VF, yF.height, FF).then((FF => ({
                      bitmap: FF,
                      crop: {
                        x: 0,
                        width: FF.width
                      }
                    })))
                  }
                  return createImageBitmap(yF).then((FF => ({
                    bitmap: FF,
                    crop: {
                      x: EF,
                      width: VF
                    }
                  })))
                } catch {
                  return null
                }
              }(EF, AF) : null;
            if (null === kF) {
              const FF = fF(EF);
              return aF(wF.page, XF), null === FF ? void qF() : (tF(FF), void UF())
            }
            aF(wF.snapshot, XF);
            (async () => {
              let FF;
              try {
                FF = await kF
              } catch {
                return pF = !0, void qF()
              }
              const LF = await async function(FF, LF, yF, EF) {
                let VF = null;
                if (!CF) try {
                  VF = await QF()
                } catch (NF) {
                  vF(`did not start (${String(NF)})`)
                }
                if (null === VF || CF) return FF.close(), "failed";
                const UF = ++JF,
                  ZF = new Promise((FF => {
                    GF.set(UF, FF)
                  })),
                  pF = {
                    type: "picture",
                    id: UF,
                    bitmap: FF,
                    crop: LF,
                    width: yF,
                    height: EF
                  };
                try {
                  VF.postMessage(pF, [FF])
                } catch (NF) {
                  return GF.delete(UF), FF.close(), vF(`refused a picture (${String(NF)})`), "failed"
                }
                const HF = `did not answer in ${rF/1e3} s`;
                return (0, uF.f)(ZF, rF, HF).catch((() => (vF(HF), "failed")))
              }(FF.bitmap, FF.crop, AF.width, AF.height).catch((() => "failed"));
              aF(wF.worker, XF), null !== LF && "failed" !== LF ? (tF(LF), UF()) : qF()
            })()
          }))
        };
        NF(VF)
      }))
    }

    function gF(FF) {
      let {
        width: LF,
        height: yF
      } = FF;
      if (LF <= 0 || yF <= 0) return null;
      const EF = Math.min(1, MF / yF);
      return {
        width: Math.max(1, Math.round(LF * EF)),
        height: Math.max(1, Math.round(yF * EF))
      }
    }

    function fF(FF) {
      const LF = gF(FF);
      if (null === LF) return null;
      const {
        canvas: yF,
        x: EF,
        width: VF,
        y: ZF,
        height: pF
      } = FF, uF = document.createElement("canvas");
      uF.width = LF.width, uF.height = LF.height;
      const HF = uF.getContext("2d", {
        willReadFrequently: !0
      });
      return HF ? (HF.drawImage(yF, EF, ZF, VF, pF, 0, 0, uF.width, uF.height), (0, UF.c)(HF.getImageData(0, 0, uF.width, uF.height).data) ? uF.toDataURL("image/webp", .85) : null) : null
    }
  },
  41611: (FF, LF, yF) => {
    function EF(FF) {
      for (let LF = 3; LF < FF.length; LF += 4)
        if (0 !== FF[LF]) return !0;
      return !1
    }
    yF.d(LF, {
      c: () => EF
    })
  },
  39380: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      g: () => HF
    });
    var EF = yF(2063),
      VF = yF(4483);

    function UF(FF) {
      var LF;
      return {
        ...VF.c.store,
        yaw: VF.c.store.yaw + (null !== (LF = EF.b[FF].previewYaw) && void 0 !== LF ? LF : 0)
      }
    }

    function ZF(FF, LF) {
      FF instanceof Promise ? FF.then(LF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : LF(FF)
    }
    class pF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, ZF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var LF;
        this.view = FF, null === (LF = this.opened) || void 0 === LF || LF.show(FF)
      }
      resize(FF, LF) {
        var yF;
        this.size = {
          width: FF,
          height: LF
        }, null === (yF = this.opened) || void 0 === yF || yF.resize(FF, LF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class uF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), ZF(FF, (FF => {
          if (this.closed) FF.close();
          else {
            this.opened = FF, null !== this.size && FF.resize(...this.size);
            for (const [LF, yF] of this.cosmetics) FF.setCosmetic(LF, yF);
            null !== this.armour && FF.setArmour(this.armour), this.still && FF.setStill(!0), this.sceneShown && FF.showScene(!0), this.parked && FF.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, LF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF ? void 0 : LF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, LF) {
        var yF;
        this.cosmetics.set(FF, LF), null === (yF = this.opened) || void 0 === yF || yF.setCosmetic(FF, LF)
      }
      setNametag(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setNametag(FF)
      }
      playEmote(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.playEmote(FF)
      }
      setArmour(FF) {
        var LF;
        this.armour = FF, null === (LF = this.opened) || void 0 === LF || LF.setArmour(FF)
      }
      showScene(FF) {
        var LF;
        this.sceneShown = FF, null === (LF = this.opened) || void 0 === LF || LF.showScene(FF)
      }
      setParked(FF) {
        var LF;
        this.parked = FF, null === (LF = this.opened) || void 0 === LF || LF.setParked(FF)
      }
      setStill(FF) {
        var LF;
        this.still = FF, null === (LF = this.opened) || void 0 === LF || LF.setStill(FF)
      }
      setOrbit(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      setZoom(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setZoom(FF)
      }
      async untilDrawn(FF) {
        var LF;
        await this.ready, await (null === (LF = this.opened) || void 0 === LF ? void 0 : LF.untilDrawn(FF))
      }
      async untilShown() {
        var FF, LF;
        await this.ready, await (null === (FF = this.opened) || void 0 === FF || null === (LF = FF.untilShown) || void 0 === LF ? void 0 : LF.call(FF))
      }
      drawWaitState() {
        var FF, LF, yF;
        return null === this.opened ? {
          opened: "false"
        } : null !== (FF = null === (LF = (yF = this.opened).drawWaitState) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : {}
      }
      cantDraw() {
        var FF, LF, yF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF || null === (yF = LF.cantDraw) || void 0 === yF ? void 0 : yF.call(LF)) && void 0 !== FF && FF
      }
      resize() {
        for (var FF, LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        this.size = yF, null === (FF = this.opened) || void 0 === FF || FF.resize(...yF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const HF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new pF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new pF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new pF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      openCharacter(FF, LF) {
        return new uF(this.current().openCharacter(FF, LF))
      }
    }
  },
  39377: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF.d,
      f: () => UF,
      g: () => EF.g
    });
    var EF = yF(39380);
    class VF {
      constructor() {
        this.client = "wasm"
      }
      open(FF) {
        return yF.e(228).then((() => yF(13093))).then((FF => FF.loadWasmPreviews())).then((() => {
          const LF = EF.g.hostNow();
          if (LF === this) throw new Error("the wasm client's previews set no host");
          return FF(LF)
        }))
      }
      openMob(FF) {
        return this.open((LF => LF.openMob(FF)))
      }
      openPet(FF) {
        return this.open((LF => LF.openPet(FF)))
      }
      openMobLineup(FF) {
        return this.open((LF => LF.openMobLineup(FF)))
      }
      openCharacter(FF, LF) {
        return this.open((yF => yF.openCharacter(FF, LF)))
      }
    }

    function UF(FF) {
      return EF.g.openMobLineup(FF)
    }
    EF.g.setDefaultHost((() => new VF))
  },
  41591: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => nF,
      e: () => QF,
      f: () => PF,
      g: () => gF,
      i: () => wF,
      j: () => RF,
      k: () => MF,
      n: () => IF,
      r: () => fF,
      u: () => tF,
      x: () => aF,
      z: () => qF
    });
    var EF = yF(7153);
    const VF = 30,
      UF = 4,
      ZF = 10,
      pF = 5,
      uF = 3;
    let HF = 0,
      NF = [],
      rF = !1,
      AF = !1,
      CF = null,
      JF = !1,
      GF = Number.NEGATIVE_INFINITY,
      eF = [],
      bF = [],
      vF = [];

    function QF() {
      0 === HF && (rF = !1, AF = !1, CF = null, JF = !1), HF++;
      let FF = !1;
      return () => {
        FF || (FF = !0, HF--)
      }
    }

    function MF() {
      var FF;
      let LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VF,
        yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      HF + NF.length === 0 && (rF = !1);
      const EF = {
        fps: LF,
        costAware: null !== (FF = yF.costAware) && void 0 !== FF && FF
      };
      return EF.costAware && !NF.some(XF) && (bF = []), NF.push(EF), () => {
        const FF = NF.indexOf(EF);
        FF >= 0 && NF.splice(FF, 1)
      }
    }

    function wF(FF) {
      FF && !AF && (AF = !0, CF = performance.now())
    }

    function aF() {
      return CF
    }

    function RF(FF) {
      JF = FF
    }

    function qF() {
      return JF
    }

    function gF(FF) {
      rF = FF
    }

    function fF() {
      return HF > 0
    }

    function tF(FF) {
      if ((0, EF.c)(FF), HF + NF.length > 0) {
        const LF = kF() ? bF.length < uF ? 0 : Math.min(...bF) : 0;
        if (rF || FF - GF < function(FF, LF) {
            return Math.max(1e3 / FF, ZF * LF)
          }(Math.min(HF > 0 ? VF : 1 / 0, ...NF.map((FF => FF.fps))), LF) - UF) return !1
      }
      return GF = FF, !0
    }

    function XF(FF) {
      return FF.costAware
    }

    function kF() {
      return 0 === HF && NF.length > 0 && NF.every(XF)
    }

    function PF() {
      const FF = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return vF.push(FF), () => (vF = vF.filter((LF => LF !== FF)), FF)
    }

    function nF(FF) {
      return eF.push(FF), () => {
        eF = eF.filter((LF => LF !== FF))
      }
    }

    function IF(FF) {
      kF() && (bF.push(FF), bF.length > pF && bF.shift());
      for (const EF of vF) EF.draws++, EF.costMs += FF, EF.maxMs = Math.max(EF.maxMs, FF);
      if (0 === eF.length) return;
      const LF = eF;
      eF = [];
      for (const EF of LF) try {
        EF()
      } catch (yF) {
        console.warn("[bloxd-previews] an after-draw callback threw", yF)
      }
    }
  },
  41620: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    const EF = {
      wait: function(FF) {
        return new Promise((LF => {
          setTimeout(LF, FF)
        }))
      },
      stallMs: 2e4
    };
    class VF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EF;
        this.url = FF, this.options = LF, this.timing = yF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((LF => (this.fetchAbort === FF && (this.fetchAbort = null), LF)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(FF) {
        for (let LF = 0;; LF++) {
          const yF = new URL(this.url);
          if (LF > 0 && yF.searchParams.set("cache-bust", `${Date.now()}-${LF}`), await this.fetchWhole(yF, FF)) return this.scriptUrl = yF, !0;
          if (LF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** LF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, LF) {
        const yF = new AbortController;
        let EF;
        const VF = () => {
            clearTimeout(EF), EF = setTimeout((() => {
              yF.abort()
            }), this.timing.stallMs)
          },
          UF = () => {
            yF.abort()
          };
        LF.addEventListener("abort", UF, {
          once: !0
        }), VF();
        try {
          var ZF;
          const LF = await fetch(FF, {
            signal: yF.signal
          });
          if (!LF.ok) return !1;
          const EF = null === (ZF = LF.body) || void 0 === ZF ? void 0 : ZF.getReader();
          if (!EF) return !1;
          for (;;) {
            const {
              done: FF
            } = await EF.read();
            if (FF) return !0;
            VF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(EF), LF.removeEventListener("abort", UF)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);
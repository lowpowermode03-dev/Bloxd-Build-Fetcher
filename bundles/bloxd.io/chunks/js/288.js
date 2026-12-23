export const id = 288;
export const ids = [288];
export const modules = {
  41500: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => qV,
      d: () => AV,
      g: () => cV
    });
    var kV = FV(41492),
      iV = FV(6476),
      lV = FV(41509),
      fV = FV(6482);
    const KV = new(FV(41513).d)(new URL(FV.p + FV.u(43), FV.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var yV = FV(1173),
      IV = FV(116);
    const dV = 3e4,
      XV = 1e4;
    let MV = null,
      LV = !1,
      jV = 0;
    const RV = new Map;
    const eV = !1;

    function gV() {
      return !LV && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, IV.isWebKit)()
    }

    function YV(VV) {
      var GV;
      LV || console.warn(`[loading-character] pictures are taken on the page, as their worker ${VV}`), LV = !0, null === (GV = MV) || void 0 === GV || GV.then((VV => {
        VV.terminate()
      }), (() => {})), MV = null;
      for (const FV of RV.values()) FV("failed");
      RV.clear()
    }

    function wV() {
      return MV ??= (async () => {
        const VV = await async function() {
          return await KV.ready(), KV.start()
        }(), GV = new Promise(((GV, FV) => {
          VV.onmessage = FV => {
            var kV;
            let {
              data: iV
            } = FV;
            "started" !== iV.type ? "failed" !== iV.type ? (null === (kV = RV.get(iV.id)) || void 0 === kV || kV(iV.url), RV.delete(iV.id)) : YV(`failed a picture (${iV.message})`) : GV(VV)
          }, VV.onerror = VV => {
            VV.preventDefault();
            const GV = VV.message || "its script did not load or run";
            YV(`stopped (${GV})`), FV(new Error(GV))
          }
        }));
        return (0, yV.l)(GV, dV, `did not start in ${dV/1e3} s`).catch((GV => {
          throw VV.terminate(), GV
        }))
      })(), MV
    }
    const oV = 480,
      OV = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function tV(VV, GV) {
      try {
        performance.measure(VV, {
          start: GV,
          end: performance.now()
        })
      } catch {}
    }

    function qV(VV) {
      const GV = Math.min(VV.width, Math.round(VV.height * iV.f));
      return {
        canvas: VV,
        x: Math.round((VV.width - GV) / 2),
        width: GV,
        y: 0,
        height: VV.height
      }
    }

    function AV(VV, GV, FV, iV) {
      return new Promise((lV => {
        let KV = !1;
        const dV = iV => {
          (0, kV.c)((() => {
            if (!GV() || !VV.isConnected) return void lV();
            const kV = qV(VV),
              MV = TV(kV);
            if (null === MV) return void lV();
            if ("tX" === FV.wanted(MV.height)) return FV.tX(), void lV();
            const oV = (0, fV.j)(),
              AV = () => {
                iV > 1 && GV() ? dV(iV - 1) : lV()
              },
              pV = VV => {
                const GV = performance.now();
                FV.taken(VV, MV.height, oV), tV(OV.keep, GV)
              },
              aV = performance.now(),
              BV = !KV && eV && gV() ? function(VV, GV) {
                const {
                  canvas: FV,
                  x: kV,
                  width: iV
                } = VV;
                try {
                  if ((0, IV.isBlink)()) {
                    const VV = {
                      resizeWidth: GV.width,
                      resizeHeight: GV.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(FV, kV, 0, iV, FV.height, VV).then((VV => ({
                      bitmap: VV,
                      crop: {
                        x: 0,
                        width: VV.width
                      }
                    })))
                  }
                  return createImageBitmap(FV).then((VV => ({
                    bitmap: VV,
                    crop: {
                      x: kV,
                      width: iV
                    }
                  })))
                } catch {
                  return null
                }
              }(kV, MV) : null;
            if (null === BV) {
              const VV = cV(kV);
              return tV(OV.page, aV), null === VV ? void AV() : (pV(VV), void lV())
            }
            tV(OV.snapshot, aV);
            (async () => {
              let VV;
              try {
                VV = await BV
              } catch {
                return KV = !0, void AV()
              }
              const GV = await async function(VV, GV, FV, kV) {
                let iV = null;
                if (!LV) try {
                  iV = await wV()
                } catch (dV) {
                  YV(`did not start (${String(dV)})`)
                }
                if (null === iV || LV) return VV.close(), "failed";
                const lV = ++jV,
                  fV = new Promise((VV => {
                    RV.set(lV, VV)
                  })),
                  KV = {
                    type: "picture",
                    id: lV,
                    bitmap: VV,
                    crop: GV,
                    width: FV,
                    height: kV
                  };
                try {
                  iV.postMessage(KV, [VV])
                } catch (dV) {
                  return RV.delete(lV), VV.close(), YV(`refused a picture (${String(dV)})`), "failed"
                }
                const IV = `did not answer in ${XV/1e3} s`;
                return (0, yV.l)(fV, XV, IV).catch((() => (YV(IV), "failed")))
              }(VV.bitmap, VV.crop, MV.width, MV.height).catch((() => "failed"));
              tV(OV.worker, aV), null !== GV && "failed" !== GV ? (pV(GV), lV()) : AV()
            })()
          }))
        };
        dV(iV)
      }))
    }

    function TV(VV) {
      let {
        width: GV,
        height: FV
      } = VV;
      if (GV <= 0 || FV <= 0) return null;
      const kV = Math.min(1, oV / FV);
      return {
        width: Math.max(1, Math.round(GV * kV)),
        height: Math.max(1, Math.round(FV * kV))
      }
    }

    function cV(VV) {
      const GV = TV(VV);
      if (null === GV) return null;
      const {
        canvas: FV,
        x: kV,
        width: iV,
        y: fV,
        height: KV
      } = VV, yV = document.createElement("canvas");
      yV.width = GV.width, yV.height = GV.height;
      const IV = yV.getContext("2d", {
        willReadFrequently: !0
      });
      return IV ? (IV.drawImage(FV, kV, fV, iV, KV, 0, 0, yV.width, yV.height), (0, lV.d)(IV.getImageData(0, 0, yV.width, yV.height).data) ? yV.toDataURL("image/webp", .85) : null) : null
    }
  },
  41509: (VV, GV, FV) => {
    function kV(VV) {
      for (let GV = 3; GV < VV.length; GV += 4)
        if (0 !== VV[GV]) return !0;
      return !1
    }
    FV.d(GV, {
      d: () => kV
    })
  },
  39353: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => IV
    });
    var kV = FV(2099),
      iV = FV(4554);

    function lV(VV) {
      var GV;
      return {
        ...iV.e.store,
        yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
      }
    }

    function fV(VV, GV) {
      VV instanceof Promise ? VV.then(GV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : GV(VV)
    }
    class KV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var GV;
        this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
      }
      resize(VV, GV) {
        var FV;
        this.size = {
          width: VV,
          height: GV
        }, null === (FV = this.opened) || void 0 === FV || FV.resize(VV, GV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class yV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), fV(VV, (VV => {
          if (this.closed) VV.close();
          else {
            this.opened = VV, null !== this.size && VV.resize(...this.size);
            for (const [GV, FV] of this.cosmetics) VV.setCosmetic(GV, FV);
            null !== this.armour && VV.setArmour(this.armour), this.still && VV.setStill(!0), this.sceneShown && VV.showScene(!0), this.parked && VV.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, GV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV ? void 0 : GV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, GV) {
        var FV;
        this.cosmetics.set(VV, GV), null === (FV = this.opened) || void 0 === FV || FV.setCosmetic(VV, GV)
      }
      setNametag(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setNametag(VV)
      }
      playEmote(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.playEmote(VV)
      }
      setArmour(VV) {
        var GV;
        this.armour = VV, null === (GV = this.opened) || void 0 === GV || GV.setArmour(VV)
      }
      showScene(VV) {
        var GV;
        this.sceneShown = VV, null === (GV = this.opened) || void 0 === GV || GV.showScene(VV)
      }
      setParked(VV) {
        var GV;
        this.parked = VV, null === (GV = this.opened) || void 0 === GV || GV.setParked(VV)
      }
      setStill(VV) {
        var GV;
        this.still = VV, null === (GV = this.opened) || void 0 === GV || GV.setStill(VV)
      }
      setOrbit(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      setZoom(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setZoom(VV)
      }
      async untilDrawn(VV) {
        var GV;
        await this.ready, await (null === (GV = this.opened) || void 0 === GV ? void 0 : GV.untilDrawn(VV))
      }
      async untilShown() {
        var VV, GV;
        await this.ready, await (null === (VV = this.opened) || void 0 === VV || null === (GV = VV.untilShown) || void 0 === GV ? void 0 : GV.call(VV))
      }
      drawWaitState() {
        var VV, GV, FV;
        return null === this.opened ? {
          opened: "false"
        } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
      }
      cantDraw() {
        var VV, GV, FV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV || null === (FV = GV.cantDraw) || void 0 === FV ? void 0 : FV.call(GV)) && void 0 !== VV && VV
      }
      resize() {
        for (var VV, GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        this.size = FV, null === (VV = this.opened) || void 0 === VV || VV.resize(...FV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const IV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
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
      openMob(VV) {
        return new KV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new KV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new KV(this.current().openMobLineup(VV))
      }
      client() {
        return this.current().client
      }
      openCharacter(VV, GV) {
        return new yV(this.current().openCharacter(VV, GV))
      }
    }
  },
  39350: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV.b,
      e: () => lV,
      f: () => kV.c
    });
    var kV = FV(39353);
    class iV {
      constructor() {
        this.client = "wasm"
      }
      open(VV) {
        return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
          const GV = kV.c.hostNow();
          if (GV === this) throw new Error("the wasm client's previews set no host");
          return VV(GV)
        }))
      }
      openMob(VV) {
        return this.open((GV => GV.openMob(VV)))
      }
      openPet(VV) {
        return this.open((GV => GV.openPet(VV)))
      }
      openMobLineup(VV) {
        return this.open((GV => GV.openMobLineup(VV)))
      }
      openCharacter(VV, GV) {
        return this.open((FV => FV.openCharacter(VV, GV)))
      }
    }

    function lV(VV) {
      return kV.c.openMobLineup(VV)
    }
    kV.c.setDefaultHost((() => new iV))
  },
  41492: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => cV,
      E: () => pV,
      H: () => tV,
      I: () => AV,
      c: () => DV,
      f: () => wV,
      h: () => mV,
      l: () => TV,
      p: () => OV,
      s: () => qV,
      v: () => oV,
      z: () => CV
    });
    var kV = FV(7209);
    const iV = 30,
      lV = 4,
      fV = 10,
      KV = 5,
      yV = 3;
    let IV = 0,
      dV = [],
      XV = !1,
      MV = !1,
      LV = null,
      jV = !1,
      RV = Number.NEGATIVE_INFINITY,
      eV = [],
      gV = [],
      YV = [];

    function wV() {
      0 === IV && (XV = !1, MV = !1, LV = null, jV = !1), IV++;
      let VV = !1;
      return () => {
        VV || (VV = !0, IV--)
      }
    }

    function oV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV,
        FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      IV + dV.length === 0 && (XV = !1);
      const kV = {
        fps: GV,
        costAware: null !== (VV = FV.costAware) && void 0 !== VV && VV
      };
      return kV.costAware && !dV.some(aV) && (gV = []), dV.push(kV), () => {
        const VV = dV.indexOf(kV);
        VV >= 0 && dV.splice(VV, 1)
      }
    }

    function OV(VV) {
      VV && !MV && (MV = !0, LV = performance.now())
    }

    function tV() {
      return LV
    }

    function qV(VV) {
      jV = VV
    }

    function AV() {
      return jV
    }

    function TV(VV) {
      XV = VV
    }

    function cV() {
      return IV > 0
    }

    function pV(VV) {
      if ((0, kV.b)(VV), IV + dV.length > 0) {
        const GV = BV() ? gV.length < yV ? 0 : Math.min(...gV) : 0;
        if (XV || VV - RV < function(VV, GV) {
            return Math.max(1e3 / VV, fV * GV)
          }(Math.min(IV > 0 ? iV : 1 / 0, ...dV.map((VV => VV.fps))), GV) - lV) return !1
      }
      return RV = VV, !0
    }

    function aV(VV) {
      return VV.costAware
    }

    function BV() {
      return 0 === IV && dV.length > 0 && dV.every(aV)
    }

    function mV() {
      const VV = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return YV.push(VV), () => (YV = YV.filter((GV => GV !== VV)), VV)
    }

    function DV(VV) {
      return eV.push(VV), () => {
        eV = eV.filter((GV => GV !== VV))
      }
    }

    function CV(VV) {
      BV() && (gV.push(VV), gV.length > KV && gV.shift());
      for (const kV of YV) kV.draws++, kV.costMs += VV, kV.maxMs = Math.max(kV.maxMs, VV);
      if (0 === eV.length) return;
      const GV = eV;
      eV = [];
      for (const kV of GV) try {
        kV()
      } catch (FV) {
        console.warn("[bloxd-previews] an after-draw callback threw", FV)
      }
    }
  },
  41513: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = {
      wait: function(VV) {
        return new Promise((GV => {
          setTimeout(GV, VV)
        }))
      },
      stallMs: 2e4
    };
    class iV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV;
        this.url = VV, this.options = GV, this.timing = FV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((GV => (this.fetchAbort === VV && (this.fetchAbort = null), GV)))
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
      async fetchWithRetries(VV) {
        for (let GV = 0;; GV++) {
          const FV = new URL(this.url);
          if (GV > 0 && FV.searchParams.set("cache-bust", `${Date.now()}-${GV}`), await this.fetchWhole(FV, VV)) return this.scriptUrl = FV, !0;
          if (GV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** GV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, GV) {
        const FV = new AbortController;
        let kV;
        const iV = () => {
            clearTimeout(kV), kV = setTimeout((() => {
              FV.abort()
            }), this.timing.stallMs)
          },
          lV = () => {
            FV.abort()
          };
        GV.addEventListener("abort", lV, {
          once: !0
        }), iV();
        try {
          var fV;
          const GV = await fetch(VV, {
            signal: FV.signal
          });
          if (!GV.ok) return !1;
          const kV = null === (fV = GV.body) || void 0 === fV ? void 0 : fV.getReader();
          if (!kV) return !1;
          for (;;) {
            const {
              done: VV
            } = await kV.read();
            if (VV) return !0;
            iV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kV), GV.removeEventListener("abort", lV)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);
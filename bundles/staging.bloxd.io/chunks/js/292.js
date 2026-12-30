export const id = 292;
export const ids = [292];
export const modules = {
  42060: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => IK,
      d: () => LK,
      h: () => hK
    });
    var pK = iK(42053),
      aK = iK(7109),
      AK = iK(42064),
      XK = iK(7112);
    const VK = new(iK(42069).d)(new URL(iK.p + iK.u(43), iK.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var rK = iK(1116),
      QK = iK(96);
    const WK = 3e4,
      UK = 1e4;
    let vK = null,
      sK = !1,
      jK = 0;
    const tK = new Map;
    const RK = !1;

    function cK() {
      return !sK && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, QK.isWebKit)()
    }

    function PK(KK) {
      var wK;
      sK || console.warn(`[loading-character] pictures are taken on the page, as their worker ${KK}`), sK = !0, null === (wK = vK) || void 0 === wK || wK.then((KK => {
        KK.terminate()
      }), (() => {})), vK = null;
      for (const iK of tK.values()) iK("failed");
      tK.clear()
    }

    function uK() {
      return vK ??= (async () => {
        const KK = await async function() {
          return await VK.ready(), VK.start()
        }(), wK = new Promise(((wK, iK) => {
          KK.onmessage = iK => {
            var pK;
            let {
              data: aK
            } = iK;
            "started" !== aK.type ? "failed" !== aK.type ? (null === (pK = tK.get(aK.id)) || void 0 === pK || pK(aK.url), tK.delete(aK.id)) : PK(`failed a picture (${aK.message})`) : wK(KK)
          }, KK.onerror = KK => {
            KK.preventDefault();
            const wK = KK.message || "its script did not load or run";
            PK(`stopped (${wK})`), iK(new Error(wK))
          }
        }));
        return (0, rK.l)(wK, WK, `did not start in ${WK/1e3} s`).catch((wK => {
          throw KK.terminate(), wK
        }))
      })(), vK
    }
    const YK = 480,
      qK = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function gK(KK, wK) {
      try {
        performance.measure(KK, {
          start: wK,
          end: performance.now()
        })
      } catch {}
    }

    function IK(KK) {
      const wK = Math.min(KK.width, Math.round(KK.height * aK.f));
      return {
        canvas: KK,
        x: Math.round((KK.width - wK) / 2),
        width: wK,
        y: 0,
        height: KK.height
      }
    }

    function LK(KK, wK, iK, aK) {
      let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pK.c;
      return new Promise((pK => {
        let VK = !1;
        const WK = aK => {
          AK((() => {
            if (!wK() || !KK.isConnected) return void pK();
            const AK = IK(KK),
              vK = HK(AK);
            if (null === vK) return void pK();
            if ("fU" === iK.wanted(vK.height)) return iK.fU(), void pK();
            const YK = (0, XK.n)(),
              LK = () => {
                aK > 1 && wK() ? WK(aK - 1) : pK()
              },
              NK = KK => {
                const wK = performance.now();
                iK.taken(KK, vK.height, YK), gK(qK.keep, wK)
              },
              bK = performance.now(),
              CK = !VK && RK && cK() ? function(KK, wK) {
                const {
                  canvas: iK,
                  x: pK,
                  width: aK
                } = KK;
                try {
                  if ((0, QK.isBlink)()) {
                    const KK = {
                      resizeWidth: wK.width,
                      resizeHeight: wK.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(iK, pK, 0, aK, iK.height, KK).then((KK => ({
                      bitmap: KK,
                      crop: {
                        x: 0,
                        width: KK.width
                      }
                    })))
                  }
                  return createImageBitmap(iK).then((KK => ({
                    bitmap: KK,
                    crop: {
                      x: pK,
                      width: aK
                    }
                  })))
                } catch {
                  return null
                }
              }(AK, vK) : null;
            if (null === CK) {
              const KK = hK(AK);
              return gK(qK.page, bK), null === KK ? void LK() : (NK(KK), void pK())
            }
            gK(qK.snapshot, bK);
            (async () => {
              let KK;
              try {
                KK = await CK
              } catch {
                return VK = !0, void LK()
              }
              const wK = await async function(KK, wK, iK, pK) {
                let aK = null;
                if (!sK) try {
                  aK = await uK()
                } catch (WK) {
                  PK(`did not start (${String(WK)})`)
                }
                if (null === aK || sK) return KK.close(), "failed";
                const AK = ++jK,
                  XK = new Promise((KK => {
                    tK.set(AK, KK)
                  })),
                  VK = {
                    type: "picture",
                    id: AK,
                    bitmap: KK,
                    crop: wK,
                    width: iK,
                    height: pK
                  };
                try {
                  aK.postMessage(VK, [KK])
                } catch (WK) {
                  return tK.delete(AK), KK.close(), PK(`refused a picture (${String(WK)})`), "failed"
                }
                const QK = `did not answer in ${UK/1e3} s`;
                return (0, rK.l)(XK, UK, QK).catch((() => (PK(QK), "failed")))
              }(KK.bitmap, KK.crop, vK.width, vK.height).catch((() => "failed"));
              gK(qK.worker, bK), null !== wK && "failed" !== wK ? (NK(wK), pK()) : LK()
            })()
          }))
        };
        WK(aK)
      }))
    }

    function HK(KK) {
      let {
        width: wK,
        height: iK
      } = KK;
      if (wK <= 0 || iK <= 0) return null;
      const pK = Math.min(1, YK / iK);
      return {
        width: Math.max(1, Math.round(wK * pK)),
        height: Math.max(1, Math.round(iK * pK))
      }
    }

    function hK(KK) {
      const wK = HK(KK);
      if (null === wK) return null;
      const {
        canvas: iK,
        x: pK,
        width: aK,
        y: XK,
        height: VK
      } = KK, rK = document.createElement("canvas");
      rK.width = wK.width, rK.height = wK.height;
      const QK = rK.getContext("2d", {
        willReadFrequently: !0
      });
      return QK ? (QK.drawImage(iK, pK, XK, aK, VK, 0, 0, rK.width, rK.height), (0, AK.d)(QK.getImageData(0, 0, rK.width, rK.height).data) ? rK.toDataURL("image/webp", .85) : null) : null
    }
  },
  42064: (KK, wK, iK) => {
    function pK(KK) {
      for (let wK = 3; wK < KK.length; wK += 4)
        if (0 !== KK[wK]) return !0;
      return !1
    }
    iK.d(wK, {
      d: () => pK
    })
  },
  39896: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      f: () => QK
    });
    var pK = iK(2083),
      aK = iK(3794);

    function AK(KK) {
      var wK;
      return {
        ...aK.d.store,
        yaw: aK.d.store.yaw + (null !== (wK = pK.d[KK].previewYaw) && void 0 !== wK ? wK : 0)
      }
    }

    function XK(KK, wK) {
      KK instanceof Promise ? KK.then(wK).catch((KK => {
        console.error("Couldn't open the preview", KK)
      })) : wK(KK)
    }
    class VK {
      constructor(KK) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, XK(KK, (KK => {
          this.closed ? KK.close() : (this.opened = KK, null !== this.size && KK.resize(this.size.width, this.size.height), null !== this.view && KK.show(this.view))
        }))
      }
      show(KK) {
        var wK;
        this.view = KK, null === (wK = this.opened) || void 0 === wK || wK.show(KK)
      }
      resize(KK, wK) {
        var iK;
        this.size = {
          width: KK,
          height: wK
        }, null === (iK = this.opened) || void 0 === iK || iK.resize(KK, wK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    class rK {
      constructor(KK) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(KK).then((KK => KK.ready)), XK(KK, (KK => {
          if (this.closed) KK.close();
          else {
            this.opened = KK, null !== this.size && KK.resize(...this.size);
            for (const [wK, iK] of this.cosmetics) KK.setCosmetic(wK, iK);
            null !== this.armour && KK.setArmour(this.armour), this.still && KK.setStill(!0), this.sceneShown && KK.showScene(!0), this.parked && KK.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.isReady()) && void 0 !== KK && KK
      }
      setCosmetic(KK, wK) {
        var iK;
        this.cosmetics.set(KK, wK), null === (iK = this.opened) || void 0 === iK || iK.setCosmetic(KK, wK)
      }
      setNametag(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setNametag(KK)
      }
      playEmote(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.playEmote(KK)
      }
      setArmour(KK) {
        var wK;
        this.armour = KK, null === (wK = this.opened) || void 0 === wK || wK.setArmour(KK)
      }
      showScene(KK) {
        var wK;
        this.sceneShown = KK, null === (wK = this.opened) || void 0 === wK || wK.showScene(KK)
      }
      setParked(KK) {
        var wK;
        this.parked = KK, null === (wK = this.opened) || void 0 === wK || wK.setParked(KK)
      }
      setStill(KK) {
        var wK;
        this.still = KK, null === (wK = this.opened) || void 0 === wK || wK.setStill(KK)
      }
      setOrbit(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setOrbit(KK)
      }
      resetCamera() {
        var KK;
        null === (KK = this.opened) || void 0 === KK || KK.resetCamera()
      }
      setZoom(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setZoom(KK)
      }
      async untilDrawn(KK) {
        var wK;
        await this.ready, await (null === (wK = this.opened) || void 0 === wK ? void 0 : wK.untilDrawn(KK))
      }
      async untilShown() {
        var KK, wK;
        await this.ready, await (null === (KK = this.opened) || void 0 === KK || null === (wK = KK.untilShown) || void 0 === wK ? void 0 : wK.call(KK))
      }
      lastShown() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.lastShown()) && void 0 !== KK ? KK : null
      }
      drawWaitState() {
        var KK, wK, iK;
        return null === this.opened ? {
          opened: "false"
        } : null !== (KK = null === (wK = (iK = this.opened).drawWaitState) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : {}
      }
      cantDraw() {
        var KK, wK, iK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK || null === (iK = wK.cantDraw) || void 0 === iK ? void 0 : iK.call(wK)) && void 0 !== KK && KK
      }
      resize() {
        for (var KK, wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        this.size = iK, null === (KK = this.opened) || void 0 === KK || KK.resize(...iK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    const QK = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(KK) {
        this.host = KK
      }
      setDefaultHost(KK) {
        this.makeDefault = KK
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
      openMob(KK) {
        return new VK(this.current().openMob(KK))
      }
      openPet(KK) {
        return new VK(this.current().openPet(KK))
      }
      openMobLineup(KK) {
        return new VK(this.current().openMobLineup(KK))
      }
      client() {
        return this.current().client
      }
      openCharacter(KK, wK) {
        return new rK(this.current().openCharacter(KK, wK))
      }
    }
  },
  39887: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK.d,
      d: () => AK,
      g: () => pK.f
    });
    var pK = iK(39896);
    class aK {
      constructor() {
        this.client = "wasm"
      }
      open(KK) {
        return iK.e(234).then((() => iK(13959))).then((KK => KK.loadWasmPreviews())).then((() => {
          const wK = pK.f.hostNow();
          if (wK === this) throw new Error("the wasm client's previews set no host");
          return KK(wK)
        }))
      }
      openMob(KK) {
        return this.open((wK => wK.openMob(KK)))
      }
      openPet(KK) {
        return this.open((wK => wK.openPet(KK)))
      }
      openMobLineup(KK) {
        return this.open((wK => wK.openMobLineup(KK)))
      }
      openCharacter(KK, wK) {
        return this.open((iK => iK.openCharacter(KK, wK)))
      }
    }

    function AK(KK) {
      return pK.f.openMobLineup(KK)
    }
    pK.f.setDefaultHost((() => new aK))
  },
  42053: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => hK,
      E: () => NK,
      I: () => gK,
      J: () => LK,
      c: () => JK,
      e: () => uK,
      i: () => DK,
      m: () => HK,
      q: () => qK,
      s: () => IK,
      t: () => YK,
      x: () => MK
    });
    var pK = iK(7867);
    const aK = 30,
      AK = 4,
      XK = 10,
      VK = 5,
      rK = 3;
    let QK = 0,
      WK = [],
      UK = !1,
      vK = !1,
      sK = null,
      jK = !1,
      tK = Number.NEGATIVE_INFINITY,
      RK = [],
      cK = [],
      PK = [];

    function uK() {
      0 === QK && (UK = !1, vK = !1, sK = null, jK = !1), QK++;
      let KK = !1;
      return () => {
        KK || (KK = !0, QK--)
      }
    }

    function YK() {
      var KK;
      let wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aK,
        iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      QK + WK.length === 0 && (UK = !1);
      const pK = {
        fps: wK,
        costAware: null !== (KK = iK.costAware) && void 0 !== KK && KK
      };
      return pK.costAware && !WK.some(bK) && (cK = []), WK.push(pK), () => {
        const KK = WK.indexOf(pK);
        KK >= 0 && WK.splice(KK, 1)
      }
    }

    function qK(KK) {
      KK && !vK && (vK = !0, sK = performance.now())
    }

    function gK() {
      return sK
    }

    function IK(KK) {
      jK = KK
    }

    function LK() {
      return jK
    }

    function HK(KK) {
      UK = KK
    }

    function hK() {
      return QK > 0
    }

    function NK(KK) {
      if ((0, pK.d)(KK), QK + WK.length > 0) {
        const wK = CK() ? cK.length < rK ? 0 : Math.min(...cK) : 0;
        if (UK || KK - tK < function(KK, wK) {
            return Math.max(1e3 / KK, XK * wK)
          }(Math.min(QK > 0 ? aK : 1 / 0, ...WK.map((KK => KK.fps))), wK) - AK) return !1
      }
      return tK = KK, !0
    }

    function bK(KK) {
      return KK.costAware
    }

    function CK() {
      return 0 === QK && WK.length > 0 && WK.every(bK)
    }

    function DK() {
      const KK = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return PK.push(KK), () => (PK = PK.filter((wK => wK !== KK)), KK)
    }

    function JK(KK) {
      return RK.push(KK), () => {
        RK = RK.filter((wK => wK !== KK))
      }
    }

    function MK(KK) {
      CK() && (cK.push(KK), cK.length > VK && cK.shift());
      for (const pK of PK) pK.draws++, pK.costMs += KK, pK.maxMs = Math.max(pK.maxMs, KK);
      if (0 === RK.length) return;
      const wK = RK;
      RK = [];
      for (const pK of wK) try {
        pK()
      } catch (iK) {
        console.warn("[bloxd-previews] an after-draw callback threw", iK)
      }
    }
  },
  42069: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    const pK = {
      wait: function(KK) {
        return new Promise((wK => {
          setTimeout(wK, KK)
        }))
      },
      stallMs: 2e4
    };
    class aK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pK;
        this.url = KK, this.options = wK, this.timing = iK, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = KK
      }
      ready() {
        if (null === this.fetched) {
          const KK = new AbortController;
          this.fetchAbort = KK, this.fetched = this.fetchWithRetries(KK.signal).then((wK => (this.fetchAbort === KK && (this.fetchAbort = null), wK)))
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
      async fetchWithRetries(KK) {
        for (let wK = 0;; wK++) {
          const iK = new URL(this.url);
          if (wK > 0 && iK.searchParams.set("cache-bust", `${Date.now()}-${wK}`), await this.fetchWhole(iK, KK)) return this.scriptUrl = iK, !0;
          if (wK >= 3 || KK.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** wK), KK.aborted) return !1
        }
      }
      async fetchWhole(KK, wK) {
        const iK = new AbortController;
        let pK;
        const aK = () => {
            clearTimeout(pK), pK = setTimeout((() => {
              iK.abort()
            }), this.timing.stallMs)
          },
          AK = () => {
            iK.abort()
          };
        wK.addEventListener("abort", AK, {
          once: !0
        }), aK();
        try {
          var XK;
          const wK = await fetch(KK, {
            signal: iK.signal
          });
          if (!wK.ok) return !1;
          const pK = null === (XK = wK.body) || void 0 === XK ? void 0 : XK.getReader();
          if (!pK) return !1;
          for (;;) {
            const {
              done: KK
            } = await pK.read();
            if (KK) return !0;
            aK()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pK), wK.removeEventListener("abort", AK)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);
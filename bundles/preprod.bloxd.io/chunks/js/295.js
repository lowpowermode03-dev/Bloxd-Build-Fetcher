export const id = 295;
export const ids = [295];
export const modules = {
  42563: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => qU,
      e: () => lU,
      f: () => PU
    });
    var EU = aU(42555),
      cU = aU(7266),
      XU = aU(42568),
      dU = aU(7271);
    const HU = new(aU(42577).b)(new URL(aU.p + aU.u(43), aU.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    async function sU() {
      return await HU.ready(), HU.start()
    }
    var hU = aU(1182),
      DU = aU(106);
    const vU = 3e4,
      AU = 1e4;
    let nU = null,
      MU = !1,
      KU = 0;
    const VU = new Map;
    const bU = !1;

    function CU(UU) {
      var pU;
      MU || console.warn(`[loading-character] pictures are taken on the page, as their worker ${UU}`), MU = !0, null === (pU = nU) || void 0 === pU || pU.then((UU => {
        UU.terminate()
      }), (() => {})), nU = null;
      for (const aU of VU.values()) aU("failed");
      VU.clear()
    }
    async function rU(UU, pU, aU, EU) {
      let cU = null;
      if (!MU) try {
        cU = await (nU ??= (async () => {
          const UU = await sU(),
            pU = new Promise(((pU, aU) => {
              UU.onmessage = aU => {
                var EU;
                let {
                  data: cU
                } = aU;
                "started" !== cU.type ? "failed" !== cU.type ? (null === (EU = VU.get(cU.id)) || void 0 === EU || EU(cU.url), VU.delete(cU.id)) : CU(`failed a picture (${cU.message})`) : pU(UU)
              }, UU.onerror = UU => {
                UU.preventDefault();
                const pU = UU.message || "its script did not load or run";
                CU(`stopped (${pU})`), aU(new Error(pU))
              }
            }));
          return (0, hU.l)(pU, vU, `did not start in ${vU/1e3} s`).catch((pU => {
            throw UU.terminate(), pU
          }))
        })(), nU)
      } catch (bU) {
        CU(`did not start (${String(bU)})`)
      }
      if (null === cU || MU) return UU.close(), "failed";
      const XU = ++KU,
        dU = new Promise((UU => {
          VU.set(XU, UU)
        })),
        HU = {
          type: "picture",
          id: XU,
          bitmap: UU,
          crop: pU,
          width: aU,
          height: EU
        };
      try {
        cU.postMessage(HU, [UU])
      } catch (bU) {
        return VU.delete(XU), UU.close(), CU(`refused a picture (${String(bU)})`), "failed"
      }
      const DU = `did not answer in ${AU/1e3} s`;
      return (0, hU.l)(dU, AU, DU).catch((() => (CU(DU), "failed")))
    }
    const TU = 480,
      fU = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function WU(UU, pU) {
      try {
        performance.measure(UU, {
          start: pU,
          end: performance.now()
        })
      } catch {}
    }

    function qU(UU) {
      const pU = Math.min(UU.width, Math.round(UU.height * cU.c));
      return {
        canvas: UU,
        x: Math.round((UU.width - pU) / 2),
        width: pU,
        y: 0,
        height: UU.height
      }
    }

    function lU(UU, pU, aU, cU) {
      let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EU.c;
      return new Promise((EU => {
        let HU = !1;
        const sU = cU => {
          XU((() => {
            if (!pU() || !UU.isConnected) return void EU();
            const XU = qU(UU),
              hU = FU(XU);
            if (null === hU) return void EU();
            if ("pA" === aU.wanted(hU.height)) return aU.pA(), void EU();
            const vU = (0, dU.p)(),
              AU = () => {
                cU > 1 && pU() ? sU(cU - 1) : EU()
              },
              nU = UU => {
                const pU = performance.now();
                aU.taken(UU, hU.height, vU), WU(fU.keep, pU)
              },
              KU = performance.now(),
              VU = HU || !bU || MU || "undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "function" !== typeof OffscreenCanvas.prototype.convertToBlob || "function" !== typeof createImageBitmap || "undefined" === typeof FileReader || (0, DU.isWebKit)() ? null : RU(XU, hU);
            if (null === VU) {
              const UU = PU(XU);
              return WU(fU.page, KU), null === UU ? void AU() : (nU(UU), void EU())
            }
            WU(fU.snapshot, KU);
            (async () => {
              let UU;
              try {
                UU = await VU
              } catch {
                return HU = !0, void AU()
              }
              const pU = await rU(UU.bitmap, UU.crop, hU.width, hU.height).catch((() => "failed"));
              WU(fU.worker, KU), null !== pU && "failed" !== pU ? (nU(pU), EU()) : AU()
            })()
          }))
        };
        sU(cU)
      }))
    }

    function RU(UU, pU) {
      const {
        canvas: aU,
        x: EU,
        width: cU
      } = UU;
      try {
        if ((0, DU.isBlink)()) {
          const UU = {
            resizeWidth: pU.width,
            resizeHeight: pU.height,
            resizeQuality: "low"
          };
          return createImageBitmap(aU, EU, 0, cU, aU.height, UU).then((UU => ({
            bitmap: UU,
            crop: {
              x: 0,
              width: UU.width
            }
          })))
        }
        return createImageBitmap(aU).then((UU => ({
          bitmap: UU,
          crop: {
            x: EU,
            width: cU
          }
        })))
      } catch {
        return null
      }
    }

    function FU(UU) {
      let {
        width: pU,
        height: aU
      } = UU;
      if (pU <= 0 || aU <= 0) return null;
      const EU = Math.min(1, TU / aU);
      return {
        width: Math.max(1, Math.round(pU * EU)),
        height: Math.max(1, Math.round(aU * EU))
      }
    }

    function PU(UU) {
      const pU = FU(UU);
      if (null === pU) return null;
      const {
        canvas: aU,
        x: EU,
        width: cU,
        y: dU,
        height: HU
      } = UU, sU = document.createElement("canvas");
      sU.width = pU.width, sU.height = pU.height;
      const hU = sU.getContext("2d", {
        willReadFrequently: !0
      });
      return hU ? (hU.drawImage(aU, EU, dU, cU, HU, 0, 0, sU.width, sU.height), (0, XU.b)(hU.getImageData(0, 0, sU.width, sU.height).data) ? sU.toDataURL("image/webp", .85) : null) : null
    }
  },
  42568: (UU, pU, aU) => {
    function EU(UU) {
      for (let pU = 3; pU < UU.length; pU += 4)
        if (0 !== UU[pU]) return !0;
      return !1
    }
    aU.d(pU, {
      b: () => EU
    })
  },
  40435: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => hU
    });
    var EU = aU(2125),
      cU = aU(3828);

    function XU(UU) {
      var pU;
      return {
        ...cU.b.store,
        yaw: cU.b.store.yaw + (null !== (pU = EU.c[UU].previewYaw) && void 0 !== pU ? pU : 0)
      }
    }

    function dU(UU, pU) {
      UU instanceof Promise ? UU.then(pU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : pU(UU)
    }
    class HU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, dU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var pU;
        this.view = UU, null === (pU = this.opened) || void 0 === pU || pU.show(UU)
      }
      resize(UU, pU) {
        var aU;
        this.size = {
          width: UU,
          height: pU
        }, null === (aU = this.opened) || void 0 === aU || aU.resize(UU, pU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class sU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), dU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [pU, aU] of this.cosmetics) UU.setCosmetic(pU, aU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.sceneShown && UU.showScene(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, pU) {
        var aU;
        this.cosmetics.set(UU, pU), null === (aU = this.opened) || void 0 === aU || aU.setCosmetic(UU, pU)
      }
      setNametag(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setNametag(UU)
      }
      async untilNametagSet() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilNametagSet) || void 0 === pU ? void 0 : pU.call(UU))
      }
      playEmote(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.playEmote(UU)
      }
      setArmour(UU) {
        var pU;
        this.armour = UU, null === (pU = this.opened) || void 0 === pU || pU.setArmour(UU)
      }
      showScene(UU) {
        var pU;
        this.sceneShown = UU, null === (pU = this.opened) || void 0 === pU || pU.showScene(UU)
      }
      setParked(UU) {
        var pU;
        this.parked = UU, null === (pU = this.opened) || void 0 === pU || pU.setParked(UU)
      }
      setStill(UU) {
        var pU;
        this.still = UU, null === (pU = this.opened) || void 0 === pU || pU.setStill(UU)
      }
      setOrbit(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var pU;
        await this.ready, await (null === (pU = this.opened) || void 0 === pU ? void 0 : pU.untilDrawn(UU))
      }
      async untilShown() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU))
      }
      lastShown() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.lastShown()) && void 0 !== UU ? UU : null
      }
      drawWaitState() {
        var UU, pU, aU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (pU = (aU = this.opened).drawWaitState) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU || null === (aU = pU.cantDraw) || void 0 === aU ? void 0 : aU.call(pU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        this.size = aU, null === (UU = this.opened) || void 0 === UU || UU.resize(...aU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const hU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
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
      openMob(UU) {
        return new HU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new HU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new HU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      openCharacter(UU, pU) {
        return new sU(this.current().openCharacter(UU, pU))
      }
    }
  },
  40427: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU.e,
      f: () => XU,
      g: () => EU.h
    });
    var EU = aU(40435);
    class cU {
      constructor() {
        this.client = "wasm"
      }
      open(UU) {
        return aU.e(236).then((() => aU(14034))).then((UU => UU.loadWasmPreviews())).then((() => {
          const pU = EU.h.hostNow();
          if (pU === this) throw new Error("the wasm client's previews set no host");
          return UU(pU)
        }))
      }
      openMob(UU) {
        return this.open((pU => pU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((pU => pU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((pU => pU.openMobLineup(UU)))
      }
      openCharacter(UU, pU) {
        return this.open((aU => aU.openCharacter(UU, pU)))
      }
    }

    function XU(UU) {
      return EU.h.openMobLineup(UU)
    }
    EU.h.setDefaultHost((() => new cU))
  },
  42555: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => PU,
      E: () => WU,
      F: () => lU,
      c: () => BU,
      e: () => rU,
      g: () => zU,
      k: () => RU,
      n: () => fU,
      r: () => qU,
      u: () => TU,
      y: () => uU,
      z: () => FU
    });
    var EU = aU(7974);
    const cU = 30,
      XU = 4,
      dU = 10,
      HU = 5,
      sU = 3;
    let hU = 0,
      DU = [],
      vU = !1,
      AU = !1,
      nU = null,
      MU = !1,
      KU = Number.NEGATIVE_INFINITY,
      VU = [],
      bU = [],
      CU = [];

    function rU() {
      0 === hU && (vU = !1, AU = !1, nU = null, MU = !1), hU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, hU--)
      }
    }

    function TU() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU,
        aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      hU + DU.length === 0 && (vU = !1);
      const EU = {
        fps: pU,
        costAware: null !== (UU = aU.costAware) && void 0 !== UU && UU
      };
      return EU.costAware && !DU.some(ZU) && (bU = []), DU.push(EU), () => {
        const UU = DU.indexOf(EU);
        UU >= 0 && DU.splice(UU, 1)
      }
    }

    function fU(UU) {
      UU && !AU && (AU = !0, nU = performance.now())
    }

    function WU() {
      return nU
    }

    function qU(UU) {
      MU = UU
    }

    function lU() {
      return MU
    }

    function RU(UU) {
      vU = UU
    }

    function FU() {
      return hU > 0
    }

    function PU(UU) {
      if ((0, EU.b)(UU), hU + DU.length > 0) {
        const pU = xU() ? bU.length < sU ? 0 : Math.min(...bU) : 0;
        if (vU || UU - KU < IU(Math.min(hU > 0 ? cU : 1 / 0, ...DU.map((UU => UU.fps))), pU) - XU) return !1
      }
      return KU = UU, !0
    }

    function IU(UU, pU) {
      return Math.max(1e3 / UU, dU * pU)
    }

    function ZU(UU) {
      return UU.costAware
    }

    function xU() {
      return 0 === hU && DU.length > 0 && DU.every(ZU)
    }

    function zU() {
      const UU = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return CU.push(UU), () => (CU = CU.filter((pU => pU !== UU)), UU)
    }

    function BU(UU) {
      return VU.push(UU), () => {
        VU = VU.filter((pU => pU !== UU))
      }
    }

    function uU(UU) {
      xU() && (bU.push(UU), bU.length > HU && bU.shift());
      for (const EU of CU) EU.draws++, EU.costMs += UU, EU.maxMs = Math.max(EU.maxMs, UU);
      if (0 === VU.length) return;
      const pU = VU;
      VU = [];
      for (const EU of pU) try {
        EU()
      } catch (aU) {
        console.warn("[bloxd-previews] an after-draw callback threw", aU)
      }
    }
  },
  42577: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    const EU = {
      wait: function(UU) {
        return new Promise((pU => {
          setTimeout(pU, UU)
        }))
      },
      stallMs: 2e4
    };
    class cU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU;
        this.url = UU, this.options = pU, this.timing = aU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((pU => (this.fetchAbort === UU && (this.fetchAbort = null), pU)))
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
      async fetchWithRetries(UU) {
        for (let pU = 0;; pU++) {
          const aU = new URL(this.url);
          if (pU > 0 && aU.searchParams.set("cache-bust", `${Date.now()}-${pU}`), await this.fetchWhole(aU, UU)) return this.scriptUrl = aU, !0;
          if (pU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** pU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, pU) {
        const aU = new AbortController;
        let EU;
        const cU = () => {
            clearTimeout(EU), EU = setTimeout((() => {
              aU.abort()
            }), this.timing.stallMs)
          },
          XU = () => {
            aU.abort()
          };
        pU.addEventListener("abort", XU, {
          once: !0
        }), cU();
        try {
          var dU;
          const pU = await fetch(UU, {
            signal: aU.signal
          });
          if (!pU.ok) return !1;
          const EU = null === (dU = pU.body) || void 0 === dU ? void 0 : dU.getReader();
          if (!EU) return !1;
          for (;;) {
            const {
              done: UU
            } = await EU.read();
            if (UU) return !0;
            cU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(EU), pU.removeEventListener("abort", XU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);
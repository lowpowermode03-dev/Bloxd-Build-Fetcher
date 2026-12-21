export const id = 283;
export const ids = [283];
export const modules = {
  41125: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => HE,
      e: () => hE,
      i: () => zE
    });
    var uE = XE(41116),
      OE = XE(6498),
      pE = XE(41134),
      lE = XE(6502);
    const UE = new(XE(41141).c)(new URL(XE.p + XE.u(43), XE.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var DE = XE(1168),
      qE = XE(129);
    const CE = 3e4,
      IE = 1e4;
    let cE = null,
      LE = !1,
      ME = 0;
    const eE = new Map;
    const AE = !1;

    function PE() {
      return !LE && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, qE.isWebKit)()
    }

    function oE(EE) {
      var mE;
      LE || console.warn(`[loading-character] pictures are taken on the page, as their worker ${EE}`), LE = !0, null === (mE = cE) || void 0 === mE || mE.then((EE => {
        EE.terminate()
      }), (() => {})), cE = null;
      for (const XE of eE.values()) XE("failed");
      eE.clear()
    }

    function JE() {
      return cE ??= (async () => {
        const EE = await async function() {
          return await UE.ready(), UE.start()
        }(), mE = new Promise(((mE, XE) => {
          EE.onmessage = XE => {
            var uE;
            let {
              data: OE
            } = XE;
            "started" !== OE.type ? "failed" !== OE.type ? (null === (uE = eE.get(OE.id)) || void 0 === uE || uE(OE.url), eE.delete(OE.id)) : oE(`failed a picture (${OE.message})`) : mE(EE)
          }, EE.onerror = EE => {
            EE.preventDefault();
            const mE = EE.message || "its script did not load or run";
            oE(`stopped (${mE})`), XE(new Error(mE))
          }
        }));
        return (0, DE.j)(mE, CE, `did not start in ${CE/1e3} s`).catch((mE => {
          throw EE.terminate(), mE
        }))
      })(), cE
    }
    const TE = 480,
      yE = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function bE(EE, mE) {
      try {
        performance.measure(EE, {
          start: mE,
          end: performance.now()
        })
      } catch {}
    }

    function HE(EE) {
      const mE = Math.min(EE.width, Math.round(EE.height * OE.g));
      return {
        canvas: EE,
        x: Math.round((EE.width - mE) / 2),
        width: mE,
        y: 0,
        height: EE.height
      }
    }

    function hE(EE, mE, XE, OE) {
      return new Promise((pE => {
        let UE = !1;
        const CE = OE => {
          (0, uE.b)((() => {
            if (!mE() || !EE.isConnected) return void pE();
            const uE = HE(EE),
              cE = jE(uE);
            if (null === cE) return void pE();
            if ("II" === XE.wanted(cE.height)) return XE.II(), void pE();
            const TE = (0, lE.m)(),
              hE = () => {
                OE > 1 && mE() ? CE(OE - 1) : pE()
              },
              QE = EE => {
                const mE = performance.now();
                XE.taken(EE, cE.height, TE), bE(yE.keep, mE)
              },
              SE = performance.now(),
              iE = !UE && AE && PE() ? function(EE, mE) {
                const {
                  canvas: XE,
                  x: uE,
                  width: OE
                } = EE;
                try {
                  if ((0, qE.isBlink)()) {
                    const EE = {
                      resizeWidth: mE.width,
                      resizeHeight: mE.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(XE, uE, 0, OE, XE.height, EE).then((EE => ({
                      bitmap: EE,
                      crop: {
                        x: 0,
                        width: EE.width
                      }
                    })))
                  }
                  return createImageBitmap(XE).then((EE => ({
                    bitmap: EE,
                    crop: {
                      x: uE,
                      width: OE
                    }
                  })))
                } catch {
                  return null
                }
              }(uE, cE) : null;
            if (null === iE) {
              const EE = zE(uE);
              return bE(yE.page, SE), null === EE ? void hE() : (QE(EE), void pE())
            }
            bE(yE.snapshot, SE);
            (async () => {
              let EE;
              try {
                EE = await iE
              } catch {
                return UE = !0, void hE()
              }
              const mE = await async function(EE, mE, XE, uE) {
                let OE = null;
                if (!LE) try {
                  OE = await JE()
                } catch (CE) {
                  oE(`did not start (${String(CE)})`)
                }
                if (null === OE || LE) return EE.close(), "failed";
                const pE = ++ME,
                  lE = new Promise((EE => {
                    eE.set(pE, EE)
                  })),
                  UE = {
                    type: "picture",
                    id: pE,
                    bitmap: EE,
                    crop: mE,
                    width: XE,
                    height: uE
                  };
                try {
                  OE.postMessage(UE, [EE])
                } catch (CE) {
                  return eE.delete(pE), EE.close(), oE(`refused a picture (${String(CE)})`), "failed"
                }
                const qE = `did not answer in ${IE/1e3} s`;
                return (0, DE.j)(lE, IE, qE).catch((() => (oE(qE), "failed")))
              }(EE.bitmap, EE.crop, cE.width, cE.height).catch((() => "failed"));
              bE(yE.worker, SE), null !== mE && "failed" !== mE ? (QE(mE), pE()) : hE()
            })()
          }))
        };
        CE(OE)
      }))
    }

    function jE(EE) {
      let {
        width: mE,
        height: XE
      } = EE;
      if (mE <= 0 || XE <= 0) return null;
      const uE = Math.min(1, TE / XE);
      return {
        width: Math.max(1, Math.round(mE * uE)),
        height: Math.max(1, Math.round(XE * uE))
      }
    }

    function zE(EE) {
      const mE = jE(EE);
      if (null === mE) return null;
      const {
        canvas: XE,
        x: uE,
        width: OE,
        y: lE,
        height: UE
      } = EE, DE = document.createElement("canvas");
      DE.width = mE.width, DE.height = mE.height;
      const qE = DE.getContext("2d", {
        willReadFrequently: !0
      });
      return qE ? (qE.drawImage(XE, uE, lE, OE, UE, 0, 0, DE.width, DE.height), (0, pE.c)(qE.getImageData(0, 0, DE.width, DE.height).data) ? DE.toDataURL("image/webp", .85) : null) : null
    }
  },
  41134: (EE, mE, XE) => {
    function uE(EE) {
      for (let mE = 3; mE < EE.length; mE += 4)
        if (0 !== EE[mE]) return !0;
      return !1
    }
    XE.d(mE, {
      c: () => uE
    })
  },
  38919: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      e: () => qE
    });
    var uE = XE(2093),
      OE = XE(4493);

    function pE(EE) {
      var mE;
      return {
        ...OE.c.store,
        yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
      }
    }

    function lE(EE, mE) {
      EE instanceof Promise ? EE.then(mE).catch((EE => {
        console.error("Couldn't open the preview", EE)
      })) : mE(EE)
    }
    class UE {
      constructor(EE) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, lE(EE, (EE => {
          this.closed ? EE.close() : (this.opened = EE, null !== this.size && EE.resize(this.size.width, this.size.height), null !== this.view && EE.show(this.view))
        }))
      }
      show(EE) {
        var mE;
        this.view = EE, null === (mE = this.opened) || void 0 === mE || mE.show(EE)
      }
      resize(EE, mE) {
        var XE;
        this.size = {
          width: EE,
          height: mE
        }, null === (XE = this.opened) || void 0 === XE || XE.resize(EE, mE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    class DE {
      constructor(EE) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(EE).then((EE => EE.ready)), lE(EE, (EE => {
          if (this.closed) EE.close();
          else {
            this.opened = EE, null !== this.size && EE.resize(...this.size);
            for (const [mE, XE] of this.cosmetics) EE.setCosmetic(mE, XE);
            null !== this.armour && EE.setArmour(this.armour), this.still && EE.setStill(!0), this.sceneShown && EE.showScene(!0), this.parked && EE.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var EE, mE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE ? void 0 : mE.isReady()) && void 0 !== EE && EE
      }
      setCosmetic(EE, mE) {
        var XE;
        this.cosmetics.set(EE, mE), null === (XE = this.opened) || void 0 === XE || XE.setCosmetic(EE, mE)
      }
      setNametag(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setNametag(EE)
      }
      playEmote(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.playEmote(EE)
      }
      setArmour(EE) {
        var mE;
        this.armour = EE, null === (mE = this.opened) || void 0 === mE || mE.setArmour(EE)
      }
      showScene(EE) {
        var mE;
        this.sceneShown = EE, null === (mE = this.opened) || void 0 === mE || mE.showScene(EE)
      }
      setParked(EE) {
        var mE;
        this.parked = EE, null === (mE = this.opened) || void 0 === mE || mE.setParked(EE)
      }
      setStill(EE) {
        var mE;
        this.still = EE, null === (mE = this.opened) || void 0 === mE || mE.setStill(EE)
      }
      setOrbit(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setOrbit(EE)
      }
      resetCamera() {
        var EE;
        null === (EE = this.opened) || void 0 === EE || EE.resetCamera()
      }
      setZoom(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setZoom(EE)
      }
      async untilDrawn(EE) {
        var mE;
        await this.ready, await (null === (mE = this.opened) || void 0 === mE ? void 0 : mE.untilDrawn(EE))
      }
      async untilShown() {
        var EE, mE;
        await this.ready, await (null === (EE = this.opened) || void 0 === EE || null === (mE = EE.untilShown) || void 0 === mE ? void 0 : mE.call(EE))
      }
      drawWaitState() {
        var EE, mE, XE;
        return null === this.opened ? {
          opened: "false"
        } : null !== (EE = null === (mE = (XE = this.opened).drawWaitState) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : {}
      }
      cantDraw() {
        var EE, mE, XE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE || null === (XE = mE.cantDraw) || void 0 === XE ? void 0 : XE.call(mE)) && void 0 !== EE && EE
      }
      resize() {
        for (var EE, mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        this.size = XE, null === (EE = this.opened) || void 0 === EE || EE.resize(...XE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    const qE = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(EE) {
        this.host = EE
      }
      setDefaultHost(EE) {
        this.makeDefault = EE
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
      openMob(EE) {
        return new UE(this.current().openMob(EE))
      }
      openPet(EE) {
        return new UE(this.current().openPet(EE))
      }
      openMobLineup(EE) {
        return new UE(this.current().openMobLineup(EE))
      }
      client() {
        return this.current().client
      }
      openCharacter(EE, mE) {
        return new DE(this.current().openCharacter(EE, mE))
      }
    }
  },
  38912: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE.d,
      g: () => pE,
      h: () => uE.e
    });
    var uE = XE(38919);
    class OE {
      constructor() {
        this.client = "wasm"
      }
      open(EE) {
        return XE.e(218).then((() => XE(12882))).then((EE => EE.loadWasmPreviews())).then((() => {
          const mE = uE.e.hostNow();
          if (mE === this) throw new Error("the wasm client's previews set no host");
          return EE(mE)
        }))
      }
      openMob(EE) {
        return this.open((mE => mE.openMob(EE)))
      }
      openPet(EE) {
        return this.open((mE => mE.openPet(EE)))
      }
      openMobLineup(EE) {
        return this.open((mE => mE.openMobLineup(EE)))
      }
      openCharacter(EE, mE) {
        return this.open((XE => XE.openCharacter(EE, mE)))
      }
    }

    function pE(EE) {
      return uE.e.openMobLineup(EE)
    }
    uE.e.setDefaultHost((() => new OE))
  },
  41116: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => bE,
      D: () => hE,
      b: () => RE,
      f: () => JE,
      j: () => sE,
      l: () => jE,
      n: () => yE,
      p: () => HE,
      q: () => TE,
      u: () => BE,
      w: () => zE,
      z: () => QE
    });
    var uE = XE(7189);
    const OE = 30,
      pE = 4,
      lE = 10,
      UE = 5,
      DE = 3;
    let qE = 0,
      CE = [],
      IE = !1,
      cE = !1,
      LE = null,
      ME = !1,
      eE = Number.NEGATIVE_INFINITY,
      AE = [],
      PE = [],
      oE = [];

    function JE() {
      0 === qE && (IE = !1, cE = !1, LE = null, ME = !1), qE++;
      let EE = !1;
      return () => {
        EE || (EE = !0, qE--)
      }
    }

    function TE() {
      var EE;
      let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE,
        XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      qE + CE.length === 0 && (IE = !1);
      const uE = {
        fps: mE,
        costAware: null !== (EE = XE.costAware) && void 0 !== EE && EE
      };
      return uE.costAware && !CE.some(SE) && (PE = []), CE.push(uE), () => {
        const EE = CE.indexOf(uE);
        EE >= 0 && CE.splice(EE, 1)
      }
    }

    function yE(EE) {
      EE && !cE && (cE = !0, LE = performance.now())
    }

    function bE() {
      return LE
    }

    function HE(EE) {
      ME = EE
    }

    function hE() {
      return ME
    }

    function jE(EE) {
      IE = EE
    }

    function zE() {
      return qE > 0
    }

    function QE(EE) {
      if ((0, uE.d)(EE), qE + CE.length > 0) {
        const mE = iE() ? PE.length < DE ? 0 : Math.min(...PE) : 0;
        if (IE || EE - eE < function(EE, mE) {
            return Math.max(1e3 / EE, lE * mE)
          }(Math.min(qE > 0 ? OE : 1 / 0, ...CE.map((EE => EE.fps))), mE) - pE) return !1
      }
      return eE = EE, !0
    }

    function SE(EE) {
      return EE.costAware
    }

    function iE() {
      return 0 === qE && CE.length > 0 && CE.every(SE)
    }

    function sE() {
      const EE = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return oE.push(EE), () => (oE = oE.filter((mE => mE !== EE)), EE)
    }

    function RE(EE) {
      return AE.push(EE), () => {
        AE = AE.filter((mE => mE !== EE))
      }
    }

    function BE(EE) {
      iE() && (PE.push(EE), PE.length > UE && PE.shift());
      for (const uE of oE) uE.draws++, uE.costMs += EE, uE.maxMs = Math.max(uE.maxMs, EE);
      if (0 === AE.length) return;
      const mE = AE;
      AE = [];
      for (const uE of mE) try {
        uE()
      } catch (XE) {
        console.warn("[bloxd-previews] an after-draw callback threw", XE)
      }
    }
  },
  41141: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    const uE = {
      wait: function(EE) {
        return new Promise((mE => {
          setTimeout(mE, EE)
        }))
      },
      stallMs: 2e4
    };
    class OE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE;
        this.url = EE, this.options = mE, this.timing = XE, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = EE
      }
      ready() {
        if (null === this.fetched) {
          const EE = new AbortController;
          this.fetchAbort = EE, this.fetched = this.fetchWithRetries(EE.signal).then((mE => (this.fetchAbort === EE && (this.fetchAbort = null), mE)))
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
      async fetchWithRetries(EE) {
        for (let mE = 0;; mE++) {
          const XE = new URL(this.url);
          if (mE > 0 && XE.searchParams.set("cache-bust", `${Date.now()}-${mE}`), await this.fetchWhole(XE, EE)) return this.scriptUrl = XE, !0;
          if (mE >= 3 || EE.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** mE), EE.aborted) return !1
        }
      }
      async fetchWhole(EE, mE) {
        const XE = new AbortController;
        let uE;
        const OE = () => {
            clearTimeout(uE), uE = setTimeout((() => {
              XE.abort()
            }), this.timing.stallMs)
          },
          pE = () => {
            XE.abort()
          };
        mE.addEventListener("abort", pE, {
          once: !0
        }), OE();
        try {
          var lE;
          const mE = await fetch(EE, {
            signal: XE.signal
          });
          if (!mE.ok) return !1;
          const uE = null === (lE = mE.body) || void 0 === lE ? void 0 : lE.getReader();
          if (!uE) return !1;
          for (;;) {
            const {
              done: EE
            } = await uE.read();
            if (EE) return !0;
            OE()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(uE), mE.removeEventListener("abort", pE)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);
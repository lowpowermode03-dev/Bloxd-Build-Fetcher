export const id = 289;
export const ids = [289];
export const modules = {
  41480: (II, LI, eI) => {
    eI.d(LI, {
      b: () => wI,
      f: () => mI,
      j: () => sI
    });
    var AI = eI(41471),
      XI = eI(6305),
      aI = eI(41485),
      KI = eI(6310);
    const SI = new(eI(41488).c)(new URL(eI.p + eI.u(43), eI.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var fI = eI(1097),
      GI = eI(121);
    const uI = 3e4,
      yI = 1e4;
    let TI = null,
      HI = !1,
      vI = 0;
    const cI = new Map;
    const JI = !1;

    function BI() {
      return !HI && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, GI.isWebKit)()
    }

    function hI(II) {
      var LI;
      HI || console.warn(`[loading-character] pictures are taken on the page, as their worker ${II}`), HI = !0, null === (LI = TI) || void 0 === LI || LI.then((II => {
        II.terminate()
      }), (() => {})), TI = null;
      for (const eI of cI.values()) eI("failed");
      cI.clear()
    }

    function pI() {
      return TI ??= (async () => {
        const II = await async function() {
          return await SI.ready(), SI.start()
        }(), LI = new Promise(((LI, eI) => {
          II.onmessage = eI => {
            var AI;
            let {
              data: XI
            } = eI;
            "started" !== XI.type ? "failed" !== XI.type ? (null === (AI = cI.get(XI.id)) || void 0 === AI || AI(XI.url), cI.delete(XI.id)) : hI(`failed a picture (${XI.message})`) : LI(II)
          }, II.onerror = II => {
            II.preventDefault();
            const LI = II.message || "its script did not load or run";
            hI(`stopped (${LI})`), eI(new Error(LI))
          }
        }));
        return (0, fI.i)(LI, uI, `did not start in ${uI/1e3} s`).catch((LI => {
          throw II.terminate(), LI
        }))
      })(), TI
    }
    const zI = 480,
      dI = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function CI(II, LI) {
      try {
        performance.measure(II, {
          start: LI,
          end: performance.now()
        })
      } catch {}
    }

    function wI(II) {
      const LI = Math.min(II.width, Math.round(II.height * XI.f));
      return {
        canvas: II,
        x: Math.round((II.width - LI) / 2),
        width: LI,
        y: 0,
        height: II.height
      }
    }

    function mI(II, LI, eI, XI) {
      return new Promise((aI => {
        let SI = !1;
        const uI = XI => {
          (0, AI.c)((() => {
            if (!LI() || !II.isConnected) return void aI();
            const AI = wI(II),
              TI = UI(AI);
            if (null === TI) return void aI();
            if ("my" === eI.wanted(TI.height)) return eI.my(), void aI();
            const zI = (0, KI.t)(),
              mI = () => {
                XI > 1 && LI() ? uI(XI - 1) : aI()
              },
              WI = II => {
                const LI = performance.now();
                eI.taken(II, TI.height, zI), CI(dI.keep, LI)
              },
              FI = performance.now(),
              lI = !SI && JI && BI() ? function(II, LI) {
                const {
                  canvas: eI,
                  x: AI,
                  width: XI
                } = II;
                try {
                  if ((0, GI.isBlink)()) {
                    const II = {
                      resizeWidth: LI.width,
                      resizeHeight: LI.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(eI, AI, 0, XI, eI.height, II).then((II => ({
                      bitmap: II,
                      crop: {
                        x: 0,
                        width: II.width
                      }
                    })))
                  }
                  return createImageBitmap(eI).then((II => ({
                    bitmap: II,
                    crop: {
                      x: AI,
                      width: XI
                    }
                  })))
                } catch {
                  return null
                }
              }(AI, TI) : null;
            if (null === lI) {
              const II = sI(AI);
              return CI(dI.page, FI), null === II ? void mI() : (WI(II), void aI())
            }
            CI(dI.snapshot, FI);
            (async () => {
              let II;
              try {
                II = await lI
              } catch {
                return SI = !0, void mI()
              }
              const LI = await async function(II, LI, eI, AI) {
                let XI = null;
                if (!HI) try {
                  XI = await pI()
                } catch (uI) {
                  hI(`did not start (${String(uI)})`)
                }
                if (null === XI || HI) return II.close(), "failed";
                const aI = ++vI,
                  KI = new Promise((II => {
                    cI.set(aI, II)
                  })),
                  SI = {
                    type: "picture",
                    id: aI,
                    bitmap: II,
                    crop: LI,
                    width: eI,
                    height: AI
                  };
                try {
                  XI.postMessage(SI, [II])
                } catch (uI) {
                  return cI.delete(aI), II.close(), hI(`refused a picture (${String(uI)})`), "failed"
                }
                const GI = `did not answer in ${yI/1e3} s`;
                return (0, fI.i)(KI, yI, GI).catch((() => (hI(GI), "failed")))
              }(II.bitmap, II.crop, TI.width, TI.height).catch((() => "failed"));
              CI(dI.worker, FI), null !== LI && "failed" !== LI ? (WI(LI), aI()) : mI()
            })()
          }))
        };
        uI(XI)
      }))
    }

    function UI(II) {
      let {
        width: LI,
        height: eI
      } = II;
      if (LI <= 0 || eI <= 0) return null;
      const AI = Math.min(1, zI / eI);
      return {
        width: Math.max(1, Math.round(LI * AI)),
        height: Math.max(1, Math.round(eI * AI))
      }
    }

    function sI(II) {
      const LI = UI(II);
      if (null === LI) return null;
      const {
        canvas: eI,
        x: AI,
        width: XI,
        y: KI,
        height: SI
      } = II, fI = document.createElement("canvas");
      fI.width = LI.width, fI.height = LI.height;
      const GI = fI.getContext("2d", {
        willReadFrequently: !0
      });
      return GI ? (GI.drawImage(eI, AI, KI, XI, SI, 0, 0, fI.width, fI.height), (0, aI.b)(GI.getImageData(0, 0, fI.width, fI.height).data) ? fI.toDataURL("image/webp", .85) : null) : null
    }
  },
  41485: (II, LI, eI) => {
    function AI(II) {
      for (let LI = 3; LI < II.length; LI += 4)
        if (0 !== II[LI]) return !0;
      return !1
    }
    eI.d(LI, {
      b: () => AI
    })
  },
  39276: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      g: () => GI
    });
    var AI = eI(1977),
      XI = eI(4388);

    function aI(II) {
      var LI;
      return {
        ...XI.b.store,
        yaw: XI.b.store.yaw + (null !== (LI = AI.c[II].previewYaw) && void 0 !== LI ? LI : 0)
      }
    }

    function KI(II, LI) {
      II instanceof Promise ? II.then(LI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : LI(II)
    }
    class SI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var LI;
        this.view = II, null === (LI = this.opened) || void 0 === LI || LI.show(II)
      }
      resize(II, LI) {
        var eI;
        this.size = {
          width: II,
          height: LI
        }, null === (eI = this.opened) || void 0 === eI || eI.resize(II, LI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class fI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), KI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [LI, eI] of this.cosmetics) II.setCosmetic(LI, eI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.sceneShown && II.showScene(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, LI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI ? void 0 : LI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, LI) {
        var eI;
        this.cosmetics.set(II, LI), null === (eI = this.opened) || void 0 === eI || eI.setCosmetic(II, LI)
      }
      setNametag(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setNametag(II)
      }
      playEmote(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.playEmote(II)
      }
      setArmour(II) {
        var LI;
        this.armour = II, null === (LI = this.opened) || void 0 === LI || LI.setArmour(II)
      }
      showScene(II) {
        var LI;
        this.sceneShown = II, null === (LI = this.opened) || void 0 === LI || LI.showScene(II)
      }
      setParked(II) {
        var LI;
        this.parked = II, null === (LI = this.opened) || void 0 === LI || LI.setParked(II)
      }
      setStill(II) {
        var LI;
        this.still = II, null === (LI = this.opened) || void 0 === LI || LI.setStill(II)
      }
      setOrbit(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setZoom(II)
      }
      async untilDrawn(II) {
        var LI;
        await this.ready, await (null === (LI = this.opened) || void 0 === LI ? void 0 : LI.untilDrawn(II))
      }
      async untilShown() {
        var II, LI;
        await this.ready, await (null === (II = this.opened) || void 0 === II || null === (LI = II.untilShown) || void 0 === LI ? void 0 : LI.call(II))
      }
      drawWaitState() {
        var II, LI, eI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (LI = (eI = this.opened).drawWaitState) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, LI, eI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI || null === (eI = LI.cantDraw) || void 0 === eI ? void 0 : eI.call(LI)) && void 0 !== II && II
      }
      resize() {
        for (var II, LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        this.size = eI, null === (II = this.opened) || void 0 === II || II.resize(...eI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const GI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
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
      openMob(II) {
        return new SI(this.current().openMob(II))
      }
      openPet(II) {
        return new SI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new SI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      openCharacter(II, LI) {
        return new fI(this.current().openCharacter(II, LI))
      }
    }
  },
  39272: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI.c,
      e: () => aI,
      h: () => AI.g
    });
    var AI = eI(39276);
    class XI {
      constructor() {
        this.client = "wasm"
      }
      open(II) {
        return eI.e(228).then((() => eI(12922))).then((II => II.loadWasmPreviews())).then((() => {
          const LI = AI.g.hostNow();
          if (LI === this) throw new Error("the wasm client's previews set no host");
          return II(LI)
        }))
      }
      openMob(II) {
        return this.open((LI => LI.openMob(II)))
      }
      openPet(II) {
        return this.open((LI => LI.openPet(II)))
      }
      openMobLineup(II) {
        return this.open((LI => LI.openMobLineup(II)))
      }
      openCharacter(II, LI) {
        return this.open((eI => eI.openCharacter(II, LI)))
      }
    }

    function aI(II) {
      return AI.g.openMobLineup(II)
    }
    AI.g.setDefaultHost((() => new XI))
  },
  41471: (II, LI, eI) => {
    eI.d(LI, {
      A: () => WI,
      C: () => CI,
      D: () => mI,
      c: () => DI,
      d: () => pI,
      f: () => nI,
      j: () => UI,
      m: () => dI,
      p: () => wI,
      s: () => zI,
      u: () => OI,
      w: () => sI
    });
    var AI = eI(7003);
    const XI = 30,
      aI = 4,
      KI = 10,
      SI = 5,
      fI = 3;
    let GI = 0,
      uI = [],
      yI = !1,
      TI = !1,
      HI = null,
      vI = !1,
      cI = Number.NEGATIVE_INFINITY,
      JI = [],
      BI = [],
      hI = [];

    function pI() {
      0 === GI && (yI = !1, TI = !1, HI = null, vI = !1), GI++;
      let II = !1;
      return () => {
        II || (II = !0, GI--)
      }
    }

    function zI() {
      var II;
      let LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XI,
        eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      GI + uI.length === 0 && (yI = !1);
      const AI = {
        fps: LI,
        costAware: null !== (II = eI.costAware) && void 0 !== II && II
      };
      return AI.costAware && !uI.some(FI) && (BI = []), uI.push(AI), () => {
        const II = uI.indexOf(AI);
        II >= 0 && uI.splice(II, 1)
      }
    }

    function dI(II) {
      II && !TI && (TI = !0, HI = performance.now())
    }

    function CI() {
      return HI
    }

    function wI(II) {
      vI = II
    }

    function mI() {
      return vI
    }

    function UI(II) {
      yI = II
    }

    function sI() {
      return GI > 0
    }

    function WI(II) {
      if ((0, AI.e)(II), GI + uI.length > 0) {
        const LI = lI() ? BI.length < fI ? 0 : Math.min(...BI) : 0;
        if (yI || II - cI < function(II, LI) {
            return Math.max(1e3 / II, KI * LI)
          }(Math.min(GI > 0 ? XI : 1 / 0, ...uI.map((II => II.fps))), LI) - aI) return !1
      }
      return cI = II, !0
    }

    function FI(II) {
      return II.costAware
    }

    function lI() {
      return 0 === GI && uI.length > 0 && uI.every(FI)
    }

    function nI() {
      const II = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return hI.push(II), () => (hI = hI.filter((LI => LI !== II)), II)
    }

    function DI(II) {
      return JI.push(II), () => {
        JI = JI.filter((LI => LI !== II))
      }
    }

    function OI(II) {
      lI() && (BI.push(II), BI.length > SI && BI.shift());
      for (const AI of hI) AI.draws++, AI.costMs += II, AI.maxMs = Math.max(AI.maxMs, II);
      if (0 === JI.length) return;
      const LI = JI;
      JI = [];
      for (const AI of LI) try {
        AI()
      } catch (eI) {
        console.warn("[bloxd-previews] an after-draw callback threw", eI)
      }
    }
  },
  41488: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    const AI = {
      wait: function(II) {
        return new Promise((LI => {
          setTimeout(LI, II)
        }))
      },
      stallMs: 2e4
    };
    class XI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI;
        this.url = II, this.options = LI, this.timing = eI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((LI => (this.fetchAbort === II && (this.fetchAbort = null), LI)))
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
      async fetchWithRetries(II) {
        for (let LI = 0;; LI++) {
          const eI = new URL(this.url);
          if (LI > 0 && eI.searchParams.set("cache-bust", `${Date.now()}-${LI}`), await this.fetchWhole(eI, II)) return this.scriptUrl = eI, !0;
          if (LI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** LI), II.aborted) return !1
        }
      }
      async fetchWhole(II, LI) {
        const eI = new AbortController;
        let AI;
        const XI = () => {
            clearTimeout(AI), AI = setTimeout((() => {
              eI.abort()
            }), this.timing.stallMs)
          },
          aI = () => {
            eI.abort()
          };
        LI.addEventListener("abort", aI, {
          once: !0
        }), XI();
        try {
          var KI;
          const LI = await fetch(II, {
            signal: eI.signal
          });
          if (!LI.ok) return !1;
          const AI = null === (KI = LI.body) || void 0 === KI ? void 0 : KI.getReader();
          if (!AI) return !1;
          for (;;) {
            const {
              done: II
            } = await AI.read();
            if (II) return !0;
            XI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(AI), LI.removeEventListener("abort", aI)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);
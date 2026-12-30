export const id = 294;
export const ids = [294];
export const modules = {
  42351: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => AD,
      f: () => PD,
      j: () => GD
    });
    var cD = aD(42339),
      mD = aD(7178),
      kD = aD(42358),
      TD = aD(7182);
    const vD = new(aD(42366).b)(new URL(aD.p + aD.u(43), aD.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var nD = aD(1144),
      sD = aD(104);
    const ID = 3e4,
      uD = 1e4;
    let yD = null,
      SD = !1,
      CD = 0;
    const FD = new Map;
    const jD = !1;

    function VD() {
      return !SD && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, sD.isWebKit)()
    }

    function eD(DD) {
      var ED;
      SD || console.warn(`[loading-character] pictures are taken on the page, as their worker ${DD}`), SD = !0, null === (ED = yD) || void 0 === ED || ED.then((DD => {
        DD.terminate()
      }), (() => {})), yD = null;
      for (const aD of FD.values()) aD("failed");
      FD.clear()
    }

    function bD() {
      return yD ??= (async () => {
        const DD = await async function() {
          return await vD.ready(), vD.start()
        }(), ED = new Promise(((ED, aD) => {
          DD.onmessage = aD => {
            var cD;
            let {
              data: mD
            } = aD;
            "started" !== mD.type ? "failed" !== mD.type ? (null === (cD = FD.get(mD.id)) || void 0 === cD || cD(mD.url), FD.delete(mD.id)) : eD(`failed a picture (${mD.message})`) : ED(DD)
          }, DD.onerror = DD => {
            DD.preventDefault();
            const ED = DD.message || "its script did not load or run";
            eD(`stopped (${ED})`), aD(new Error(ED))
          }
        }));
        return (0, nD.l)(ED, ID, `did not start in ${ID/1e3} s`).catch((ED => {
          throw DD.terminate(), ED
        }))
      })(), yD
    }
    const WD = 480,
      wD = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function MD(DD, ED) {
      try {
        performance.measure(DD, {
          start: ED,
          end: performance.now()
        })
      } catch {}
    }

    function AD(DD) {
      const ED = Math.min(DD.width, Math.round(DD.height * mD.h));
      return {
        canvas: DD,
        x: Math.round((DD.width - ED) / 2),
        width: ED,
        y: 0,
        height: DD.height
      }
    }

    function PD(DD, ED, aD, mD) {
      let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cD.b;
      return new Promise((cD => {
        let vD = !1;
        const ID = mD => {
          kD((() => {
            if (!ED() || !DD.isConnected) return void cD();
            const kD = AD(DD),
              yD = ND(kD);
            if (null === yD) return void cD();
            if ("Dy" === aD.wanted(yD.height)) return aD.Dy(), void cD();
            const WD = (0, TD.n)(),
              PD = () => {
                mD > 1 && ED() ? ID(mD - 1) : cD()
              },
              tD = DD => {
                const ED = performance.now();
                aD.taken(DD, yD.height, WD), MD(wD.keep, ED)
              },
              KD = performance.now(),
              HD = !vD && jD && VD() ? function(DD, ED) {
                const {
                  canvas: aD,
                  x: cD,
                  width: mD
                } = DD;
                try {
                  if ((0, sD.isBlink)()) {
                    const DD = {
                      resizeWidth: ED.width,
                      resizeHeight: ED.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(aD, cD, 0, mD, aD.height, DD).then((DD => ({
                      bitmap: DD,
                      crop: {
                        x: 0,
                        width: DD.width
                      }
                    })))
                  }
                  return createImageBitmap(aD).then((DD => ({
                    bitmap: DD,
                    crop: {
                      x: cD,
                      width: mD
                    }
                  })))
                } catch {
                  return null
                }
              }(kD, yD) : null;
            if (null === HD) {
              const DD = GD(kD);
              return MD(wD.page, KD), null === DD ? void PD() : (tD(DD), void cD())
            }
            MD(wD.snapshot, KD);
            (async () => {
              let DD;
              try {
                DD = await HD
              } catch {
                return vD = !0, void PD()
              }
              const ED = await async function(DD, ED, aD, cD) {
                let mD = null;
                if (!SD) try {
                  mD = await bD()
                } catch (ID) {
                  eD(`did not start (${String(ID)})`)
                }
                if (null === mD || SD) return DD.close(), "failed";
                const kD = ++CD,
                  TD = new Promise((DD => {
                    FD.set(kD, DD)
                  })),
                  vD = {
                    type: "picture",
                    id: kD,
                    bitmap: DD,
                    crop: ED,
                    width: aD,
                    height: cD
                  };
                try {
                  mD.postMessage(vD, [DD])
                } catch (ID) {
                  return FD.delete(kD), DD.close(), eD(`refused a picture (${String(ID)})`), "failed"
                }
                const sD = `did not answer in ${uD/1e3} s`;
                return (0, nD.l)(TD, uD, sD).catch((() => (eD(sD), "failed")))
              }(DD.bitmap, DD.crop, yD.width, yD.height).catch((() => "failed"));
              MD(wD.worker, KD), null !== ED && "failed" !== ED ? (tD(ED), cD()) : PD()
            })()
          }))
        };
        ID(mD)
      }))
    }

    function ND(DD) {
      let {
        width: ED,
        height: aD
      } = DD;
      if (ED <= 0 || aD <= 0) return null;
      const cD = Math.min(1, WD / aD);
      return {
        width: Math.max(1, Math.round(ED * cD)),
        height: Math.max(1, Math.round(aD * cD))
      }
    }

    function GD(DD) {
      const ED = ND(DD);
      if (null === ED) return null;
      const {
        canvas: aD,
        x: cD,
        width: mD,
        y: TD,
        height: vD
      } = DD, nD = document.createElement("canvas");
      nD.width = ED.width, nD.height = ED.height;
      const sD = nD.getContext("2d", {
        willReadFrequently: !0
      });
      return sD ? (sD.drawImage(aD, cD, TD, mD, vD, 0, 0, nD.width, nD.height), (0, kD.e)(sD.getImageData(0, 0, nD.width, nD.height).data) ? nD.toDataURL("image/webp", .85) : null) : null
    }
  },
  42358: (DD, ED, aD) => {
    function cD(DD) {
      for (let ED = 3; ED < DD.length; ED += 4)
        if (0 !== DD[ED]) return !0;
      return !1
    }
    aD.d(ED, {
      e: () => cD
    })
  },
  40160: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => sD
    });
    var cD = aD(2134),
      mD = aD(3814);

    function kD(DD) {
      var ED;
      return {
        ...mD.d.store,
        yaw: mD.d.store.yaw + (null !== (ED = cD.d[DD].previewYaw) && void 0 !== ED ? ED : 0)
      }
    }

    function TD(DD, ED) {
      DD instanceof Promise ? DD.then(ED).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : ED(DD)
    }
    class vD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, TD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var ED;
        this.view = DD, null === (ED = this.opened) || void 0 === ED || ED.show(DD)
      }
      resize(DD, ED) {
        var aD;
        this.size = {
          width: DD,
          height: ED
        }, null === (aD = this.opened) || void 0 === aD || aD.resize(DD, ED)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class nD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), TD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [ED, aD] of this.cosmetics) DD.setCosmetic(ED, aD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.sceneShown && DD.showScene(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, ED) {
        var aD;
        this.cosmetics.set(DD, ED), null === (aD = this.opened) || void 0 === aD || aD.setCosmetic(DD, ED)
      }
      setNametag(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setNametag(DD)
      }
      playEmote(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.playEmote(DD)
      }
      setArmour(DD) {
        var ED;
        this.armour = DD, null === (ED = this.opened) || void 0 === ED || ED.setArmour(DD)
      }
      showScene(DD) {
        var ED;
        this.sceneShown = DD, null === (ED = this.opened) || void 0 === ED || ED.showScene(DD)
      }
      setParked(DD) {
        var ED;
        this.parked = DD, null === (ED = this.opened) || void 0 === ED || ED.setParked(DD)
      }
      setStill(DD) {
        var ED;
        this.still = DD, null === (ED = this.opened) || void 0 === ED || ED.setStill(DD)
      }
      setOrbit(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setZoom(DD)
      }
      async untilDrawn(DD) {
        var ED;
        await this.ready, await (null === (ED = this.opened) || void 0 === ED ? void 0 : ED.untilDrawn(DD))
      }
      async untilShown() {
        var DD, ED;
        await this.ready, await (null === (DD = this.opened) || void 0 === DD || null === (ED = DD.untilShown) || void 0 === ED ? void 0 : ED.call(DD))
      }
      lastShown() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.lastShown()) && void 0 !== DD ? DD : null
      }
      drawWaitState() {
        var DD, ED, aD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (ED = (aD = this.opened).drawWaitState) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, ED, aD;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED || null === (aD = ED.cantDraw) || void 0 === aD ? void 0 : aD.call(ED)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        this.size = aD, null === (DD = this.opened) || void 0 === DD || DD.resize(...aD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const sD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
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
      openMob(DD) {
        return new vD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new vD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new vD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      openCharacter(DD, ED) {
        return new nD(this.current().openCharacter(DD, ED))
      }
    }
  },
  40156: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD.d,
      h: () => kD,
      j: () => cD.f
    });
    var cD = aD(40160);
    class mD {
      constructor() {
        this.client = "wasm"
      }
      open(DD) {
        return aD.e(235).then((() => aD(13866))).then((DD => DD.loadWasmPreviews())).then((() => {
          const ED = cD.f.hostNow();
          if (ED === this) throw new Error("the wasm client's previews set no host");
          return DD(ED)
        }))
      }
      openMob(DD) {
        return this.open((ED => ED.openMob(DD)))
      }
      openPet(DD) {
        return this.open((ED => ED.openPet(DD)))
      }
      openMobLineup(DD) {
        return this.open((ED => ED.openMobLineup(DD)))
      }
      openCharacter(DD, ED) {
        return this.open((aD => aD.openCharacter(DD, ED)))
      }
    }

    function kD(DD) {
      return cD.f.openMobLineup(DD)
    }
    cD.f.setDefaultHost((() => new mD))
  },
  42339: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => PD,
      b: () => rD,
      d: () => bD,
      e: () => QD,
      f: () => ND,
      h: () => wD,
      j: () => AD,
      l: () => WD,
      o: () => qD,
      p: () => GD,
      t: () => tD,
      x: () => MD
    });
    var cD = aD(7842);
    const mD = 30,
      kD = 4,
      TD = 10,
      vD = 5,
      nD = 3;
    let sD = 0,
      ID = [],
      uD = !1,
      yD = !1,
      SD = null,
      CD = !1,
      FD = Number.NEGATIVE_INFINITY,
      jD = [],
      VD = [],
      eD = [];

    function bD() {
      0 === sD && (uD = !1, yD = !1, SD = null, CD = !1), sD++;
      let DD = !1;
      return () => {
        DD || (DD = !0, sD--)
      }
    }

    function WD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD,
        aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      sD + ID.length === 0 && (uD = !1);
      const cD = {
        fps: ED,
        costAware: null !== (DD = aD.costAware) && void 0 !== DD && DD
      };
      return cD.costAware && !ID.some(KD) && (VD = []), ID.push(cD), () => {
        const DD = ID.indexOf(cD);
        DD >= 0 && ID.splice(DD, 1)
      }
    }

    function wD(DD) {
      DD && !yD && (yD = !0, SD = performance.now())
    }

    function MD() {
      return SD
    }

    function AD(DD) {
      CD = DD
    }

    function PD() {
      return CD
    }

    function ND(DD) {
      uD = DD
    }

    function GD() {
      return sD > 0
    }

    function tD(DD) {
      if ((0, cD.c)(DD), sD + ID.length > 0) {
        const ED = HD() ? VD.length < nD ? 0 : Math.min(...VD) : 0;
        if (uD || DD - FD < function(DD, ED) {
            return Math.max(1e3 / DD, TD * ED)
          }(Math.min(sD > 0 ? mD : 1 / 0, ...ID.map((DD => DD.fps))), ED) - kD) return !1
      }
      return FD = DD, !0
    }

    function KD(DD) {
      return DD.costAware
    }

    function HD() {
      return 0 === sD && ID.length > 0 && ID.every(KD)
    }

    function QD() {
      const DD = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return eD.push(DD), () => (eD = eD.filter((ED => ED !== DD)), DD)
    }

    function rD(DD) {
      return jD.push(DD), () => {
        jD = jD.filter((ED => ED !== DD))
      }
    }

    function qD(DD) {
      HD() && (VD.push(DD), VD.length > vD && VD.shift());
      for (const cD of eD) cD.draws++, cD.costMs += DD, cD.maxMs = Math.max(cD.maxMs, DD);
      if (0 === jD.length) return;
      const ED = jD;
      jD = [];
      for (const cD of ED) try {
        cD()
      } catch (aD) {
        console.warn("[bloxd-previews] an after-draw callback threw", aD)
      }
    }
  },
  42366: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    const cD = {
      wait: function(DD) {
        return new Promise((ED => {
          setTimeout(ED, DD)
        }))
      },
      stallMs: 2e4
    };
    class mD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD;
        this.url = DD, this.options = ED, this.timing = aD, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = DD
      }
      ready() {
        if (null === this.fetched) {
          const DD = new AbortController;
          this.fetchAbort = DD, this.fetched = this.fetchWithRetries(DD.signal).then((ED => (this.fetchAbort === DD && (this.fetchAbort = null), ED)))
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
      async fetchWithRetries(DD) {
        for (let ED = 0;; ED++) {
          const aD = new URL(this.url);
          if (ED > 0 && aD.searchParams.set("cache-bust", `${Date.now()}-${ED}`), await this.fetchWhole(aD, DD)) return this.scriptUrl = aD, !0;
          if (ED >= 3 || DD.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ED), DD.aborted) return !1
        }
      }
      async fetchWhole(DD, ED) {
        const aD = new AbortController;
        let cD;
        const mD = () => {
            clearTimeout(cD), cD = setTimeout((() => {
              aD.abort()
            }), this.timing.stallMs)
          },
          kD = () => {
            aD.abort()
          };
        ED.addEventListener("abort", kD, {
          once: !0
        }), mD();
        try {
          var TD;
          const ED = await fetch(DD, {
            signal: aD.signal
          });
          if (!ED.ok) return !1;
          const cD = null === (TD = ED.body) || void 0 === TD ? void 0 : TD.getReader();
          if (!cD) return !1;
          for (;;) {
            const {
              done: DD
            } = await cD.read();
            if (DD) return !0;
            mD()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(cD), ED.removeEventListener("abort", kD)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);
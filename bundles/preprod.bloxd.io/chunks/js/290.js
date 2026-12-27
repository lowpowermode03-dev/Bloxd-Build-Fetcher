export const id = 290;
export const ids = [290];
export const modules = {
  42100: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => bZ,
      c: () => AZ,
      g: () => SZ
    });
    var aZ = QZ(42087),
      sZ = QZ(6883),
      GZ = QZ(42102),
      pZ = QZ(6890);
    const yZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(43), QZ.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var rZ = QZ(1149),
      NZ = QZ(116);
    const gZ = 3e4,
      IZ = 1e4;
    let CZ = null,
      KZ = !1,
      vZ = 0;
    const uZ = new Map;
    const qZ = !1;

    function zZ() {
      return !KZ && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, NZ.isWebKit)()
    }

    function hZ(ZZ) {
      var fZ;
      KZ || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ZZ}`), KZ = !0, null === (fZ = CZ) || void 0 === fZ || fZ.then((ZZ => {
        ZZ.terminate()
      }), (() => {})), CZ = null;
      for (const QZ of uZ.values()) QZ("failed");
      uZ.clear()
    }

    function oZ() {
      return CZ ??= (async () => {
        const ZZ = await async function() {
          return await yZ.ready(), yZ.start()
        }(), fZ = new Promise(((fZ, QZ) => {
          ZZ.onmessage = QZ => {
            var aZ;
            let {
              data: sZ
            } = QZ;
            "started" !== sZ.type ? "failed" !== sZ.type ? (null === (aZ = uZ.get(sZ.id)) || void 0 === aZ || aZ(sZ.url), uZ.delete(sZ.id)) : hZ(`failed a picture (${sZ.message})`) : fZ(ZZ)
          }, ZZ.onerror = ZZ => {
            ZZ.preventDefault();
            const fZ = ZZ.message || "its script did not load or run";
            hZ(`stopped (${fZ})`), QZ(new Error(fZ))
          }
        }));
        return (0, rZ.i)(fZ, gZ, `did not start in ${gZ/1e3} s`).catch((fZ => {
          throw ZZ.terminate(), fZ
        }))
      })(), CZ
    }
    const nZ = 480,
      JZ = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function cZ(ZZ, fZ) {
      try {
        performance.measure(ZZ, {
          start: fZ,
          end: performance.now()
        })
      } catch {}
    }

    function bZ(ZZ) {
      const fZ = Math.min(ZZ.width, Math.round(ZZ.height * sZ.h));
      return {
        canvas: ZZ,
        x: Math.round((ZZ.width - fZ) / 2),
        width: fZ,
        y: 0,
        height: ZZ.height
      }
    }

    function AZ(ZZ, fZ, QZ, sZ) {
      let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ.d;
      return new Promise((aZ => {
        let yZ = !1;
        const gZ = sZ => {
          GZ((() => {
            if (!fZ() || !ZZ.isConnected) return void aZ();
            const GZ = bZ(ZZ),
              CZ = WZ(GZ);
            if (null === CZ) return void aZ();
            if ("ZC" === QZ.wanted(CZ.height)) return QZ.ZC(), void aZ();
            const nZ = (0, pZ.t)(),
              AZ = () => {
                sZ > 1 && fZ() ? gZ(sZ - 1) : aZ()
              },
              LZ = ZZ => {
                const fZ = performance.now();
                QZ.taken(ZZ, CZ.height, nZ), cZ(JZ.keep, fZ)
              },
              eZ = performance.now(),
              MZ = !yZ && qZ && zZ() ? function(ZZ, fZ) {
                const {
                  canvas: QZ,
                  x: aZ,
                  width: sZ
                } = ZZ;
                try {
                  if ((0, NZ.isBlink)()) {
                    const ZZ = {
                      resizeWidth: fZ.width,
                      resizeHeight: fZ.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(QZ, aZ, 0, sZ, QZ.height, ZZ).then((ZZ => ({
                      bitmap: ZZ,
                      crop: {
                        x: 0,
                        width: ZZ.width
                      }
                    })))
                  }
                  return createImageBitmap(QZ).then((ZZ => ({
                    bitmap: ZZ,
                    crop: {
                      x: aZ,
                      width: sZ
                    }
                  })))
                } catch {
                  return null
                }
              }(GZ, CZ) : null;
            if (null === MZ) {
              const ZZ = SZ(GZ);
              return cZ(JZ.page, eZ), null === ZZ ? void AZ() : (LZ(ZZ), void aZ())
            }
            cZ(JZ.snapshot, eZ);
            (async () => {
              let ZZ;
              try {
                ZZ = await MZ
              } catch {
                return yZ = !0, void AZ()
              }
              const fZ = await async function(ZZ, fZ, QZ, aZ) {
                let sZ = null;
                if (!KZ) try {
                  sZ = await oZ()
                } catch (gZ) {
                  hZ(`did not start (${String(gZ)})`)
                }
                if (null === sZ || KZ) return ZZ.close(), "failed";
                const GZ = ++vZ,
                  pZ = new Promise((ZZ => {
                    uZ.set(GZ, ZZ)
                  })),
                  yZ = {
                    type: "picture",
                    id: GZ,
                    bitmap: ZZ,
                    crop: fZ,
                    width: QZ,
                    height: aZ
                  };
                try {
                  sZ.postMessage(yZ, [ZZ])
                } catch (gZ) {
                  return uZ.delete(GZ), ZZ.close(), hZ(`refused a picture (${String(gZ)})`), "failed"
                }
                const NZ = `did not answer in ${IZ/1e3} s`;
                return (0, rZ.i)(pZ, IZ, NZ).catch((() => (hZ(NZ), "failed")))
              }(ZZ.bitmap, ZZ.crop, CZ.width, CZ.height).catch((() => "failed"));
              cZ(JZ.worker, eZ), null !== fZ && "failed" !== fZ ? (LZ(fZ), aZ()) : AZ()
            })()
          }))
        };
        gZ(sZ)
      }))
    }

    function WZ(ZZ) {
      let {
        width: fZ,
        height: QZ
      } = ZZ;
      if (fZ <= 0 || QZ <= 0) return null;
      const aZ = Math.min(1, nZ / QZ);
      return {
        width: Math.max(1, Math.round(fZ * aZ)),
        height: Math.max(1, Math.round(QZ * aZ))
      }
    }

    function SZ(ZZ) {
      const fZ = WZ(ZZ);
      if (null === fZ) return null;
      const {
        canvas: QZ,
        x: aZ,
        width: sZ,
        y: pZ,
        height: yZ
      } = ZZ, rZ = document.createElement("canvas");
      rZ.width = fZ.width, rZ.height = fZ.height;
      const NZ = rZ.getContext("2d", {
        willReadFrequently: !0
      });
      return NZ ? (NZ.drawImage(QZ, aZ, pZ, sZ, yZ, 0, 0, rZ.width, rZ.height), (0, GZ.d)(NZ.getImageData(0, 0, rZ.width, rZ.height).data) ? rZ.toDataURL("image/webp", .85) : null) : null
    }
  },
  42102: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      for (let fZ = 3; fZ < ZZ.length; fZ += 4)
        if (0 !== ZZ[fZ]) return !0;
      return !1
    }
    QZ.d(fZ, {
      d: () => aZ
    })
  },
  39902: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => NZ
    });
    var aZ = QZ(2017),
      sZ = QZ(4822);

    function GZ(ZZ) {
      var fZ;
      return {
        ...sZ.c.store,
        yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
      }
    }

    function pZ(ZZ, fZ) {
      ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
        console.error("Couldn't open the preview", ZZ)
      })) : fZ(ZZ)
    }
    class yZ {
      constructor(ZZ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
          this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
        }))
      }
      show(ZZ) {
        var fZ;
        this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
      }
      resize(ZZ, fZ) {
        var QZ;
        this.size = {
          width: ZZ,
          height: fZ
        }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    class rZ {
      constructor(ZZ) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
          if (this.closed) ZZ.close();
          else {
            this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
            for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
            null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
      }
      setCosmetic(ZZ, fZ) {
        var QZ;
        this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
      }
      setNametag(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
      }
      playEmote(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
      }
      setArmour(ZZ) {
        var fZ;
        this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
      }
      showScene(ZZ) {
        var fZ;
        this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
      }
      setParked(ZZ) {
        var fZ;
        this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
      }
      setStill(ZZ) {
        var fZ;
        this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
      }
      setOrbit(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
      }
      resetCamera() {
        var ZZ;
        null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
      }
      setZoom(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
      }
      async untilDrawn(ZZ) {
        var fZ;
        await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
      }
      async untilShown() {
        var ZZ, fZ;
        await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
      }
      lastShown() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
      }
      drawWaitState() {
        var ZZ, fZ, QZ;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
      }
      cantDraw() {
        var ZZ, fZ, QZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
      }
      resize() {
        for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    const NZ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ZZ) {
        this.host = ZZ
      }
      setDefaultHost(ZZ) {
        this.makeDefault = ZZ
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
      openMob(ZZ) {
        return new yZ(this.current().openMob(ZZ))
      }
      openPet(ZZ) {
        return new yZ(this.current().openPet(ZZ))
      }
      openMobLineup(ZZ) {
        return new yZ(this.current().openMobLineup(ZZ))
      }
      client() {
        return this.current().client
      }
      openCharacter(ZZ, fZ) {
        return new rZ(this.current().openCharacter(ZZ, fZ))
      }
    }
  },
  39895: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.d,
      g: () => GZ,
      j: () => aZ.h
    });
    var aZ = QZ(39902);
    class sZ {
      constructor() {
        this.client = "wasm"
      }
      open(ZZ) {
        return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
          const fZ = aZ.h.hostNow();
          if (fZ === this) throw new Error("the wasm client's previews set no host");
          return ZZ(fZ)
        }))
      }
      openMob(ZZ) {
        return this.open((fZ => fZ.openMob(ZZ)))
      }
      openPet(ZZ) {
        return this.open((fZ => fZ.openPet(ZZ)))
      }
      openMobLineup(ZZ) {
        return this.open((fZ => fZ.openMobLineup(ZZ)))
      }
      openCharacter(ZZ, fZ) {
        return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
      }
    }

    function GZ(ZZ) {
      return aZ.h.openMobLineup(ZZ)
    }
    aZ.h.setDefaultHost((() => new sZ))
  },
  42087: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => LZ,
      B: () => cZ,
      F: () => AZ,
      d: () => dZ,
      h: () => oZ,
      i: () => XZ,
      j: () => WZ,
      m: () => JZ,
      q: () => bZ,
      r: () => nZ,
      u: () => EZ,
      y: () => SZ
    });
    var aZ = QZ(7599);
    const sZ = 30,
      GZ = 4,
      pZ = 10,
      yZ = 5,
      rZ = 3;
    let NZ = 0,
      gZ = [],
      IZ = !1,
      CZ = !1,
      KZ = null,
      vZ = !1,
      uZ = Number.NEGATIVE_INFINITY,
      qZ = [],
      zZ = [],
      hZ = [];

    function oZ() {
      0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
      let ZZ = !1;
      return () => {
        ZZ || (ZZ = !0, NZ--)
      }
    }

    function nZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
        QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      NZ + gZ.length === 0 && (IZ = !1);
      const aZ = {
        fps: fZ,
        costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
      };
      return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
        const ZZ = gZ.indexOf(aZ);
        ZZ >= 0 && gZ.splice(ZZ, 1)
      }
    }

    function JZ(ZZ) {
      ZZ && !CZ && (CZ = !0, KZ = performance.now())
    }

    function cZ() {
      return KZ
    }

    function bZ(ZZ) {
      vZ = ZZ
    }

    function AZ() {
      return vZ
    }

    function WZ(ZZ) {
      IZ = ZZ
    }

    function SZ() {
      return NZ > 0
    }

    function LZ(ZZ) {
      if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
        const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
        if (IZ || ZZ - uZ < function(ZZ, fZ) {
            return Math.max(1e3 / ZZ, pZ * fZ)
          }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
      }
      return uZ = ZZ, !0
    }

    function eZ(ZZ) {
      return ZZ.costAware
    }

    function MZ() {
      return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
    }

    function XZ() {
      const ZZ = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
    }

    function dZ(ZZ) {
      return qZ.push(ZZ), () => {
        qZ = qZ.filter((fZ => fZ !== ZZ))
      }
    }

    function EZ(ZZ) {
      MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
      for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
      if (0 === qZ.length) return;
      const fZ = qZ;
      qZ = [];
      for (const aZ of fZ) try {
        aZ()
      } catch (QZ) {
        console.warn("[bloxd-previews] an after-draw callback threw", QZ)
      }
    }
  },
  42108: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    const aZ = {
      wait: function(ZZ) {
        return new Promise((fZ => {
          setTimeout(fZ, ZZ)
        }))
      },
      stallMs: 2e4
    };
    class sZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ;
        this.url = ZZ, this.options = fZ, this.timing = QZ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ZZ
      }
      ready() {
        if (null === this.fetched) {
          const ZZ = new AbortController;
          this.fetchAbort = ZZ, this.fetched = this.fetchWithRetries(ZZ.signal).then((fZ => (this.fetchAbort === ZZ && (this.fetchAbort = null), fZ)))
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
      async fetchWithRetries(ZZ) {
        for (let fZ = 0;; fZ++) {
          const QZ = new URL(this.url);
          if (fZ > 0 && QZ.searchParams.set("cache-bust", `${Date.now()}-${fZ}`), await this.fetchWhole(QZ, ZZ)) return this.scriptUrl = QZ, !0;
          if (fZ >= 3 || ZZ.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** fZ), ZZ.aborted) return !1
        }
      }
      async fetchWhole(ZZ, fZ) {
        const QZ = new AbortController;
        let aZ;
        const sZ = () => {
            clearTimeout(aZ), aZ = setTimeout((() => {
              QZ.abort()
            }), this.timing.stallMs)
          },
          GZ = () => {
            QZ.abort()
          };
        fZ.addEventListener("abort", GZ, {
          once: !0
        }), sZ();
        try {
          var pZ;
          const fZ = await fetch(ZZ, {
            signal: QZ.signal
          });
          if (!fZ.ok) return !1;
          const aZ = null === (pZ = fZ.body) || void 0 === pZ ? void 0 : pZ.getReader();
          if (!aZ) return !1;
          for (;;) {
            const {
              done: ZZ
            } = await aZ.read();
            if (ZZ) return !0;
            sZ()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(aZ), fZ.removeEventListener("abort", GZ)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);